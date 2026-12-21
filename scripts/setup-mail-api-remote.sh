#!/usr/bin/env bash
# Runs on the VPS after rsync. Installs deps, writes .env, starts PM2, proxies /api.
set -euo pipefail

MAIL_DIR="${MAIL_DIR:-/opt/sanketptt-website/mail-api}"
cd "$MAIL_DIR"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required on the VPS for the contact mail API." >&2
  exit 1
fi

if ! command -v pm2 >/dev/null 2>&1; then
  npm install -g pm2
fi

if [ -f package-lock.json ]; then
  npm ci --omit=dev
else
  npm install --omit=dev
fi

# Listen on all interfaces so Docker sanket-web can reach the host gateway.
umask 077
cat > .env <<EOF
SMTP_HOST=${SMTP_HOST}
SMTP_PORT=${SMTP_PORT}
SMTP_USE_TLS=true
SMTP_SUPPORT_USER=${SMTP_SUPPORT_USER}
SMTP_SUPPORT_PASSWORD=${SMTP_SUPPORT_PASSWORD}
SMTP_SUPPORT_FROM_EMAIL=${SMTP_SUPPORT_FROM_EMAIL}
SMTP_SUPPORT_TO=${SMTP_SUPPORT_TO}
MAIL_API_PORT=3001
MAIL_API_HOST=0.0.0.0
EOF

pm2 delete sanket-contact-mail >/dev/null 2>&1 || true
pm2 start index.js --name sanket-contact-mail --cwd "$MAIL_DIR"
pm2 save

# Host nginx snippet (include from the sanketptt.com server block if needed)
if [ -d /etc/nginx/snippets ]; then
  cat > /etc/nginx/snippets/sanket-contact-api.conf <<'NGINX'
location /api/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
NGINX
fi

inject_api_proxy() {
  local gateway="$1"
  local src="$2"
  local dest="$3"

  if grep -q 'location /api/' "$src"; then
    echo "/api location already present"
    # Refresh proxy_pass host in case gateway changed
    sed "s|proxy_pass http://[^:]*:3001;|proxy_pass http://${gateway}:3001;|g" "$src" > "$dest"
    return 0
  fi

  awk -v gw="$gateway" '
    BEGIN { done = 0 }
    /location[[:space:]]+\/[[:space:]]*\{/ && done == 0 {
      print "    location /api/ {"
      print "        proxy_pass http://" gw ":3001;"
      print "        proxy_http_version 1.1;"
      print "        proxy_set_header Host $host;"
      print "        proxy_set_header X-Real-IP $remote_addr;"
      print "        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;"
      print "        proxy_set_header X-Forwarded-Proto $scheme;"
      print "    }"
      print ""
      done = 1
    }
    { print }
    END {
      if (done == 0) {
        exit 2
      }
    }
  ' "$src" > "$dest"
}

# PM2 reports the process as online before Node finishes binding the port.
mail_api_up=0
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fsS "http://127.0.0.1:3001/api/health" >/dev/null; then
    mail_api_up=1
    break
  fi
  sleep 1
done
if [ "$mail_api_up" -ne 1 ]; then
  echo "Mail API health check failed on 127.0.0.1:3001" >&2
  exit 1
fi
echo "Mail API is up on 0.0.0.0:3001"

if docker ps --format '{{.Names}}' 2>/dev/null | grep -qx 'sanket-web'; then
  GATEWAY="$(docker network inspect bridge --format '{{(index .IPAM.Config 0).Gateway}}' 2>/dev/null || true)"
  if [ -z "${GATEWAY}" ]; then
    GATEWAY="$(ip -4 route show default 2>/dev/null | awk '{print $3; exit}')"
  fi
  GATEWAY="${GATEWAY:-172.17.0.1}"
  echo "Using host gateway ${GATEWAY} for Docker → mail API"

  echo "----- sanket-web nginx conf.d listing -----"
  docker exec sanket-web sh -c 'ls -la /etc/nginx/conf.d; echo; nginx -T 2>/dev/null | sed -n "/server_name/,/location/p" | head -n 80 || true'

  CONF_PATH=""
  for candidate in /etc/nginx/conf.d/default.conf /etc/nginx/nginx.conf; do
    if docker exec sanket-web test -f "$candidate"; then
      CONF_PATH="$candidate"
      break
    fi
  done

  # Prefer the conf file that actually contains "location /"
  while IFS= read -r f; do
    if docker exec sanket-web grep -q 'location[[:space:]]\+/[[:space:]]*{' "$f" 2>/dev/null; then
      CONF_PATH="$f"
      break
    fi
  done < <(docker exec sanket-web sh -c 'ls /etc/nginx/conf.d/*.conf 2>/dev/null')

  if [ -n "$CONF_PATH" ]; then
    echo "Patching nginx config: $CONF_PATH"
    TMP_SRC="$(mktemp)"
    TMP_DST="$(mktemp)"
    docker exec sanket-web cat "$CONF_PATH" > "$TMP_SRC"
    echo "----- conf before (head) -----"
    head -n 60 "$TMP_SRC" || true

    if inject_api_proxy "$GATEWAY" "$TMP_SRC" "$TMP_DST"; then
      docker exec sanket-web cp "$CONF_PATH" "${CONF_PATH}.bak-contact" || true
      docker cp "$TMP_DST" "sanket-web:${CONF_PATH}"
      echo "----- conf after (api snippet) -----"
      grep -n -A8 'location /api/' "$TMP_DST" || true
      if docker exec sanket-web nginx -t; then
        docker exec sanket-web nginx -s reload || docker restart sanket-web
        echo "Injected /api proxy into sanket-web nginx"
      else
        echo "nginx -t failed after /api inject; restoring backup"
        docker exec sanket-web cp "${CONF_PATH}.bak-contact" "$CONF_PATH" || true
        docker exec sanket-web nginx -s reload || true
      fi
    else
      echo "Could not find a location / block to patch in $CONF_PATH"
    fi
    rm -f "$TMP_SRC" "$TMP_DST"
  else
    echo "No nginx conf found inside sanket-web to patch"
  fi

  echo "----- connectivity checks -----"
  curl -fsS "http://${GATEWAY}:3001/api/health" && echo " host-gateway OK" || echo " host-gateway FAIL"
  docker exec sanket-web sh -c "wget -qO- http://${GATEWAY}:3001/api/health || curl -fsS http://${GATEWAY}:3001/api/health" \
    && echo " container→gateway OK" || echo " container→gateway FAIL"
fi
