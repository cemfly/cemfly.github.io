#!/bin/bash
# Once, on the server (Debian 12+ or Ubuntu 24.04+):
#   sudo bash setup.sh example.com
set -euo pipefail

domain=${1:?usage: sudo bash setup.sh example.com}
root=/var/www/$domain

[ "$(id -u)" = 0 ] || { echo "run it with sudo"; exit 1; }

# nginx or apache may already be there
busy=$(ss -Hltnp '( sport = :80 or sport = :443 )' | grep -v '"caddy"' || true)
[ -z "$busy" ] || { echo "port 80 or 443 is taken:"; echo "$busy"; exit 1; }

apt-get update
apt-get install -y caddy rsync python3 # rrsync needs python

if command -v ufw >/dev/null && ufw status | grep -q '^Status: active'; then
  ufw allow 80/tcp
  ufw allow 443
fi

id deploy >/dev/null 2>&1 || useradd -m -s /bin/bash deploy
install -d -o deploy -g deploy -m 755 "$root"

mkdir -p /etc/caddy/sites
cat > "/etc/caddy/sites/$domain" <<CADDY
$domain {
	root * $root
	encode zstd gzip
	file_server

	header {
		Strict-Transport-Security max-age=31536000
		X-Content-Type-Options nosniff
		X-Frame-Options SAMEORIGIN
		Referrer-Policy strict-origin-when-cross-origin
		-Server
	}
	header /_next/static/* Cache-Control "public, max-age=31536000, immutable"

	handle_errors {
		rewrite * /404.html
		file_server
	}
}

www.$domain {
	redir https://$domain{uri} permanent
}
CADDY

if ! grep -qs '^import sites/' /etc/caddy/Caddyfile; then
  # drop the welcome page that comes with the package
  grep -qs '/usr/share/caddy' /etc/caddy/Caddyfile && mv /etc/caddy/Caddyfile /etc/caddy/Caddyfile.old
  echo 'import sites/*' >> /etc/caddy/Caddyfile
fi
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
systemctl enable --now caddy
systemctl reload caddy

# this key can only write into $root, nothing else
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
ssh-keygen -q -t ed25519 -N '' -C "$domain" -f "$tmp/key"
keys=/home/deploy/.ssh/authorized_keys
install -d -o deploy -g deploy -m 700 /home/deploy/.ssh
touch "$keys"
sed -i "\# $domain\$#d" "$keys"
echo "command=\"$(command -v rrsync) -wo $root\",restrict $(cat "$tmp/key.pub")" >> "$keys"
chown deploy:deploy "$keys"
chmod 600 "$keys"

cat <<DONE

Server is ready. On GitHub: Settings > Secrets and variables > Actions

Variables
  SITE_URL      https://$domain
  VPS_HOST      this server's IP
  VPS_HOST_KEY  $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)

Secret
  VPS_SSH_KEY   (everything below, with the BEGIN and END lines)

$(cat "$tmp/key")
DONE
