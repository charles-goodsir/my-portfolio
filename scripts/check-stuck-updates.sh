#!/usr/bin/env bash
# Fails if a Dependabot PR that should have merged itself is still open.
# Minor and patch updates auto-merge as soon as CI passes, so one that is still
# open after two days is stuck, whatever the reason. Major updates wait for a
# person, so they are left out.
# Usage: scripts/check-stuck-updates.sh [time]
# The optional time (2026-11-16T09:00:00Z) replays the check against the past.
set -euo pipefail

now="${1:-$(date -u +%Y-%m-%dT%H:%M:%SZ)}"

# --state all, not open, so a replay sees PRs that have closed since.
prs=$(gh pr list --state all --author app/dependabot --limit 200 \
  --json number,title,createdAt,closedAt,headRefName)

stuck=$(jq -r --arg now "$now" '
  ($now | fromdateiso8601) as $t
  | .[]
  | select(.headRefName | contains("npm-major") | not)
  | select((.createdAt | fromdateiso8601) < $t - 2 * 86400)
  | select(.closedAt == null or (.closedAt | fromdateiso8601) > $t)
  | "#\(.number) opened \(.createdAt[:10]): \(.title)"
' <<<"$prs")

if [[ -n "$stuck" ]]; then
  echo "FAIL: these updates should have merged themselves by now:"
  echo "$stuck"
  exit 1
fi
echo "ok: no stuck Dependabot updates"
