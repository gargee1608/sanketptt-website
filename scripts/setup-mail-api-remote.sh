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
MAIL_API_HOST=127.0.0.1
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
    cp "$src" "$dest"
    return 0
  fi

  awk -v gw="$gateway" '
    BEGIN { done = 0 }
    /location \/ \{/ && done == 0 {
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
  ' "$src" > "$dest"
}

# Docker sanket-web: pull nginx conf to host, inject /api, copy back
if docker ps --format '{{.Names}}' 2>/dev/null | grep -qx 'sanket-web'; then
  GATEWAY="$(docker network inspect bridge --format '{{(index .IPAM.Config 0).Gateway}}' 2>/dev/null || echo 172.17.0.1)"
  if docker exec sanket-web test -f /etc/nginx/conf.d/default.conf; then
    TMP_SRC="$(mktemp)"
    TMP_DST="$(mktemp)"
    docker exec sanket-web cat /etc/nginx/conf.d/default.conf > "$TMP_SRC"
    inject_api_proxy "$GATEWAY" "$TMP_SRC" "$TMP_DST"
    if ! cmp -s "$TMP_SRC" "$TMP_DST"; then
      docker exec sanket-web cp /etc/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf.bak-contact
      docker cp "$TMP_DST" sanket-web:/etc/nginx/conf.d/default.conf
      if docker exec sanket-web nginx -t; then
        docker exec sanket-web nginx -s reload || docker restart sanket-web
        echo "Injected /api proxy into sanket-web nginx (gateway ${GATEWAY})"
      else
        echo "nginx -t failed after /api inject; restoring backup"
        docker exec sanket-web mv /etc/nginx/conf.d/default.conf.bak-contact /etc/nginx/conf.d/default.conf
        docker exec sanket-web nginx -s reload || true
      fi
    fi
    rm -f "$TMP_SRC" "$TMP_DST"
  else
    echo "sanket-web has no /etc/nginx/conf.d/default.conf — wire /api manually if needed"
  fi
fi

curl -fsS "http://127.0.0.1:3001/api/health" >/dev/null
echo "Mail API is up on 127.0.0.1:3001"
