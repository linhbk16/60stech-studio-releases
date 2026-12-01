#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

HOST=root@103.245.236.241
BASE=/var/lib/docker/volumes/deploy_caddy_data/_data/60stech-studio-download
CADDY=/opt/dieukhac/deploy/Caddyfile.ip
NAME="dayo-web.$(git rev-parse --short=12 HEAD).$(date -u +%Y%m%dT%H%M%S)"

npm run build
HASHES=$(python - <<'EOF'
import re, hashlib, base64, glob
found = set()
for page in glob.glob("out/**/*.html", recursive=True):
    for script in re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", open(page, encoding="utf-8").read(), re.S):
        if script.strip():
            found.add("'sha256-" + base64.b64encode(hashlib.sha256(script.encode()).digest()).decode() + "'")
print(" ".join(sorted(found)))
EOF
)

tar -czf - -C out . | ssh "$HOST" "mkdir -p $BASE/$NAME && tar -xzf - -C $BASE/$NAME"

{ printf 'NAME=%q\nHASHES=%q\nCADDY=%q\n' "$NAME" "$HASHES" "$CADDY"; cat <<'EOF'; } | ssh "$HOST" bash -s
set -euo pipefail
cp "$CADDY" "$CADDY.bak-truoc-$NAME"
awk -v name="$NAME" -v hashes="$HASHES" '
  /^dayo\.com\.vn \{/ { inside = 1 }
  inside && /^\}/ { inside = 0 }
  inside && /root \* \/data\/60stech-studio-download\// { sub(/dayo-web\.[^ ]+/, name) }
  inside && /Content-Security-Policy/ { sub(/script-src '\''self'\''[^;]*/, "script-src '\''self'\'' " hashes) }
  { print }
' "$CADDY" > /tmp/Caddyfile.new
diff "$CADDY" /tmp/Caddyfile.new | cut -c1-160 || true
docker exec -i deploy-reverse-proxy-1 sh -c 'cat > /tmp/C && caddy validate --config /tmp/C --adapter caddyfile' < /tmp/Caddyfile.new >/dev/null 2>&1 \
  || { echo "Caddy config is not valid, nothing changed"; exit 1; }
cat /tmp/Caddyfile.new > "$CADDY"
docker exec deploy-reverse-proxy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile </dev/null 2>/dev/null
echo "ROLLBACK: cat $CADDY.bak-truoc-$NAME > $CADDY && docker exec deploy-reverse-proxy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile"
EOF

curl -fsS -o /dev/null https://dayo.com.vn/ && echo "DONE: https://dayo.com.vn is up ($NAME)"
