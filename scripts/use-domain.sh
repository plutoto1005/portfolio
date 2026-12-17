#!/usr/bin/env bash
# Switch the live site onto a custom domain once DNS is configured.
#
# Usage: bash scripts/use-domain.sh sudarshan.website
#
# It verifies the domain with Vercel, rewrites SITE_URL in src/lib/site.ts,
# rebuilds, deploys to production and then prints whether Google is allowed
# to index the site (the X-Robots-Tag header must be absent).

set -euo pipefail

DOMAIN="${1:-}"
if [ -z "$DOMAIN" ]; then
  echo "Usage: bash scripts/use-domain.sh <domain.com>"
  exit 1
fi

cd "$(dirname "$0")/.."

echo "== 1/4 verifying $DOMAIN with Vercel"
bun x vercel@latest domains verify "$DOMAIN" || true

echo "== 2/4 pointing SITE_URL at https://$DOMAIN"
python3 - "$DOMAIN" <<'PY'
import re, sys
domain = sys.argv[1]
path = "src/lib/site.ts"
source = open(path).read()
updated = re.sub(
    r'export const SITE_URL = "https://[^"]+";',
    f'export const SITE_URL = "https://{domain}";',
    source,
    count=1,
)
if updated == source:
    print("SITE_URL already set, nothing to change")
else:
    open(path, "w").write(updated)
    print("SITE_URL ->", domain)
PY

echo "== 3/4 building and deploying"
bun run typecheck
bun run build
bun x vercel@latest --prod --yes

echo "== 4/4 checking indexability"
sleep 10
if curl -sI -A "Googlebot/2.1" "https://$DOMAIN/" | grep -qi "x-robots-tag: noindex"; then
  echo "WARNING: $DOMAIN still returns x-robots-tag: noindex. Google cannot index it."
  echo "Contact Vercel support if this persists after DNS propagation."
else
  echo "OK: $DOMAIN is indexable (no x-robots-tag header)."
fi
