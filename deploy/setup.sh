#!/bin/bash
# Prepares an Ubuntu or Debian droplet. It can be run again: it keeps .env and the accounts.
#   sudo bash setup.sh learn.example.com
set -euo pipefail
domain=${1:-}
from=https://raw.githubusercontent.com/cmarin001/Codepath/main/deploy
[ "$(id -u)" = 0 ] || { echo "Run it with sudo."; exit 1; }
[[ $domain =~ ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$ ]] || { echo "Write your domain, without https://  Example: sudo bash setup.sh learn.example.com"; exit 1; }

if ! docker compose version > /dev/null 2>&1; then
  curl -fsSL https://get.docker.com -o /tmp/get-docker.sh
  sh /tmp/get-docker.sh
fi

mkdir -p /opt/codepath
cd /opt/codepath
for f in compose.yaml Caddyfile update.sh; do curl -fsSL "$from/$f" -o "$f.new"; done
for f in compose.yaml Caddyfile update.sh; do mv "$f.new" "$f"; done
chmod 755 update.sh

if [ ! -f .env ]; then
  (umask 077; cat > .env <<X
DOMAIN=$domain
# The public client ID of Google. It is not a secret.
GOOGLE_CLIENT_ID=1005758184686-unt7cp9v1m4ua5irifghgc9hdq74nm53.apps.googleusercontent.com
# Emails that may enter, separated by commas. Empty: anybody with a Google account.
ALLOWED_EMAILS=
# true: visitors may practise without an account. false: everybody signs in first.
CODEPATH_GUESTS=false
X
  )
fi
sed -i "s/^DOMAIN=.*/DOMAIN=$domain/" .env

cat > /etc/systemd/system/codepath-update.service <<X
[Unit]
Description=Install the newest version of Codepath
Wants=network-online.target
After=network-online.target docker.service
[Service]
Type=oneshot
ExecStart=/opt/codepath/update.sh
X
cat > /etc/systemd/system/codepath-update.timer <<X
[Unit]
Description=Look for a new version of Codepath every minute
[Timer]
OnBootSec=1min
OnUnitInactiveSec=1min
[Install]
WantedBy=timers.target
X
systemctl daemon-reload

if ! docker pull -q ghcr.io/cmarin001/codepath:main; then
  echo
  echo "The image cannot be read. Check that the Deploy action finished on GitHub, and that the package is public:"
  echo "https://github.com/users/cmarin001/packages/container/codepath/settings  ->  Change visibility  ->  Public"
  echo "Then run this script again."
  exit 1
fi
./update.sh
# Applies a changed .env, Caddyfile or compose.yaml when this script is run again.
docker compose up -d --wait --wait-timeout 180
docker compose restart caddy
systemctl enable --now codepath-update.timer
echo
echo "Ready: https://$domain"
echo "In Google, authorize the origin https://$domain (see deploy/README.md)."
