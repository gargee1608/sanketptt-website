# Deploy sanketptt-website to Hostinger with GitHub Actions

This repo builds the Vite + React app in `sanket-ptt-react/` and deploys the `dist/` folder to Hostinger.

## What runs on each push to `main`

1. GitHub Actions checks out the code, runs `npm ci` and `npm run build`.
2. The workflow uploads `sanket-ptt-react/dist/` to your Hostinger web root (default: `public_html/`).

| Workflow | When it runs |
|----------|----------------|
| [.github/workflows/promote-production.yml](.github/workflows/promote-production.yml) | Push to `production` → merges into `main` |
| [.github/workflows/deploy-hostinger-ssh.yml](.github/workflows/deploy-hostinger-ssh.yml) | Push to `main` → build + SSH deploy to VPS |
| [.github/workflows/deploy-hostinger.yml](.github/workflows/deploy-hostinger.yml) | Manual only — legacy FTP |

---

## Part 1 — Hostinger setup

### A. Shared hosting (Web / Business — FTP)

1. Log in to [Hostinger hPanel](https://hpanel.hostinger.com/).
2. **Websites** → your site → **File Manager** and note the document root (usually `public_html` for the main domain).
3. **Advanced** → **FTP Accounts** (or **Files** → **FTP Accounts**):
   - Create or use the main FTP user.
   - Note **hostname** (e.g. `ftp.yourdomain.com` or an IP from hPanel).
   - Note **username** and **password**.
4. Optional: open **File Manager**, go to `public_html`, delete old test files if this is a fresh deploy (back up first).

### B. VPS (SSH + rsync)

1. Enable SSH in hPanel for the VPS.
2. Add your deploy public key, or generate a key pair only for CI (see Part 3).
3. Find the site path (often `/home/username/domains/yourdomain.com/public_html/`).
4. Copy [.github/workflows/deploy-hostinger-ssh.yml.example](.github/workflows/deploy-hostinger-ssh.yml.example) to `deploy-hostinger-ssh.yml`, set `YOUR_DOMAIN`, and disable or remove the FTP workflow if you only use SSH.

---

## Part 2 — GitHub repository secrets

Repo: `https://github.com/gargee1608/sanketptt-website`

1. **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.

### FTP workflow (shared hosting)

| Secret name       | Example value              |
|-------------------|----------------------------|
| `FTP_SERVER`      | `ftp.yourdomain.com`       |
| `FTP_USERNAME`    | `u123456789`               |
| `FTP_PASSWORD`    | your FTP password          |

### SSH workflow (VPS — required for auto-deploy)

| Secret name        | Example / notes                      |
|--------------------|--------------------------------------|
| `SSH_HOST`         | `145.223.18.157`                     |
| `SSH_USER`         | `root`                               |
| `SSH_PRIVATE_KEY`  | Full `hostinger_sanketptt` private key (PEM) |
| `SSH_PORT`         | Optional; default `22`               |

Deploy paths on the server:

- Live site: `/var/www/sanket/html/` (Docker `sanket-web` → sanketptt.com)
- Build copy: `/opt/sanketptt-website/sanket-ptt-react/dist/`

### Git flow

1. Push commits to **`production`** → **Promote production to main** merges into `main`.
2. Push to **`main`** (including after promote) → **Deploy to Hostinger (VPS SSH)** builds and rsyncs.

You can also push directly to `main`; deploy still runs (skip promote).

**Repo settings:** *Settings → Actions → General → Workflow permissions* → **Read and write permissions** (needed for promote merge).

Never commit passwords or private keys to the repository.

---

## Part 3 — Fix `server-dir` (important)

In `deploy-hostinger.yml`, `server-dir` must match Hostinger’s path for your site:

- Main domain on shared hosting: often `./public_html/`
- Addon domain: may be `./domains/yourdomain.com/public_html/`

If deploy “succeeds” but the site does not update, open File Manager and compare the path with `server-dir`.

### FTP over TLS

If login fails, set in the workflow:

```yaml
protocol: ftps
port: 21
```

Or try port `990` if your panel specifies implicit FTPS (uncommon on Hostinger shared).

---

## Part 4 — Push the workflow and deploy

1. Commit and push `.github/workflows/deploy-hostinger.yml` to `main` (if not already there).
2. **Actions** tab → **Deploy to Hostinger** → confirm the run is green.
3. Open your domain in a browser; hard-refresh (Ctrl+F5) if you still see an old page.

Manual deploy: **Actions** → **Deploy to Hostinger** → **Run workflow**.

---

## Part 5 — Generate SSH key for VPS (optional)

On your PC (PowerShell):

```powershell
ssh-keygen -t ed25519 -C "github-actions-sanketptt" -f $env:USERPROFILE\.ssh\hostinger_deploy -N '""'
```

- Paste `hostinger_deploy.pub` into Hostinger SSH authorized keys.
- Put the contents of `hostinger_deploy` (private key) into GitHub secret `SSH_PRIVATE_KEY`.

---

## Troubleshooting

| Issue | What to check |
|-------|----------------|
| FTP connection timeout | Firewall, correct `FTP_SERVER`, try FTPS |
| 530 Login incorrect | Username/password; some accounts need full FTP username from hPanel |
| Empty or 403 site | Wrong `server-dir`; index must be `index.html` from Vite build |
| Build fails | Run locally: `cd sanket-ptt-react && npm ci && npm run build` |
| Old assets in browser | Cache; confirm new files in File Manager under `public_html` |

---

## Local build (same as CI)

```powershell
cd sanket-ptt-react
npm ci
npm run build
```

Output: `sanket-ptt-react/dist/` — upload manually via File Manager if you are not using Actions yet.