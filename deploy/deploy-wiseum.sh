#!/usr/bin/env bash
set -euo pipefail

# Usage: WISEUM_SERVER=<your-server-ip> bash deploy/deploy-wiseum.sh
# Optional: WISEUM_SSH_USER (default: root), WISEUM_DOMAIN (default: wiseum.top)
SERVER="${WISEUM_SERVER:?Please set WISEUM_SERVER env var, e.g. WISEUM_SERVER=1.2.3.4 bash deploy/deploy-wiseum.sh}"
USER="${WISEUM_SSH_USER:-root}"
REMOTE_DIR="/var/www/wiseum"
DOMAIN="${WISEUM_DOMAIN:-wiseum.top}"

echo "Building deployment archive..."
tar --exclude='.git' --exclude='deploy' --exclude='.DS_Store' --exclude='._*' -czf /tmp/wiseum-site.tar.gz index.html src package.json

echo "Uploading files to $SERVER..."
scp /tmp/wiseum-site.tar.gz "$USER@$SERVER:/tmp/wiseum-site.tar.gz"
scp deploy/wiseum.nginx.conf "$USER@$SERVER:/tmp/wiseum.nginx.conf"

echo "Installing isolated site on server..."
ssh "$USER@$SERVER" 'bash -s' <<'REMOTE'
set -euo pipefail
mkdir -p /var/www/wiseum
rm -rf /var/www/wiseum/*
tar -xzf /tmp/wiseum-site.tar.gz -C /var/www/wiseum
find /var/www/wiseum -name '._*' -delete
chown -R www-data:www-data /var/www/wiseum 2>/dev/null || chown -R nginx:nginx /var/www/wiseum 2>/dev/null || true
chmod 755 /var/www /var/www/wiseum
chmod -R a+rX /var/www/wiseum

if command -v nginx >/dev/null 2>&1; then
  if [ -d /etc/nginx/conf.d ]; then
    cp /tmp/wiseum.nginx.conf /etc/nginx/conf.d/wiseum.conf
  elif [ -d /etc/nginx/sites-available ]; then
    cp /tmp/wiseum.nginx.conf /etc/nginx/sites-available/wiseum
    ln -sfn /etc/nginx/sites-available/wiseum /etc/nginx/sites-enabled/wiseum
  else
    echo "Cannot find nginx conf directory" >&2
    exit 1
  fi
  nginx -t
  systemctl reload nginx || service nginx reload
else
  echo "nginx is not installed. Please install nginx first." >&2
  exit 1
fi
REMOTE

echo "Done. Open: http://$DOMAIN/  or  http://www.$DOMAIN/"
echo "If it does not open, ensure DNS A records for $DOMAIN and www.$DOMAIN point to $SERVER."
