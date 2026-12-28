#!/usr/bin/env bash
# Checks the deployed site for the controls GitHub Pages lets us have:
# an HTTP to HTTPS redirect, the CSP meta tag the build adds, and a real
# page (not the 404 fallback) at a deep link.
# Usage: scripts/check-live-site.sh https://charlesgoodsir.com
set -euo pipefail

site="${1:?usage: $0 https://example.com}"
host="${site#https://}"

redirect=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "http://$host/")
if [[ "$redirect" != "301 https://$host/" ]]; then
  echo "FAIL: http://$host/ should 301 to https://$host/, got: $redirect"
  exit 1
fi
echo "ok: HTTP redirects to HTTPS"

# The query string skips the CDN cache, so this reads the build just deployed.
html=$(curl -sf "$site/?v=${GITHUB_SHA:-local}")
if ! grep -q "http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'" <<<"$html"; then
  echo "FAIL: no CSP meta tag with default-src 'self' on $site"
  exit 1
fi
echo "ok: CSP meta tag present"

# curl -f fails on a 404, which is what a missing pre-rendered page returns.
page=$(curl -sf "$site/projects?v=${GITHUB_SHA:-local}") || page=""
if ! grep -q "<h1[^>]*>My Projects</h1>" <<<"$page"; then
  echo "FAIL: $site/projects is not a pre-rendered page"
  exit 1
fi
echo "ok: /projects is a real page"
