#!/usr/bin/env bash
# Lighthouse 12, mobile and desktop, one run per page. Prints a score line per run.
# Usage: bash scripts/qa/lighthouse.sh http://localhost:4173 / /plots-for-sale
set -euo pipefail
BASE="${1:?base url}"; shift
PATHS=("${@:-/}")
OUT="${LH_OUT:-/tmp/lighthouse}"; mkdir -p "$OUT"
CHROME="${CHROME_PATH:-$(find /opt/pw-browsers -name chrome -type f 2>/dev/null | head -1)}"
FLAGS="--headless=new --no-sandbox"
PROXY="${HTTPS_PROXY:-${https_proxy:-}}"
[[ "$BASE" == https* && -n "$PROXY" ]] && FLAGS="$FLAGS --proxy-server=$PROXY"
for p in "${PATHS[@]}"; do
  for mode in mobile desktop; do
    name="$(echo "$p" | tr '/?=&' '____')-$mode"
    extra=(); [[ $mode == desktop ]] && extra=(--preset=desktop)
    CHROME_PATH="$CHROME" npx --yes lighthouse@12 "$BASE$p" "${extra[@]}" --quiet \
      --chrome-flags="$FLAGS" --output=json --output=html --output-path="$OUT/$name" >/dev/null 2>&1 || true
    python3 - "$OUT/$name.report.json" "$p" "$mode" <<'PY'
import json, sys
f, p, mode = sys.argv[1:]
try:
    d = json.load(open(f))
except Exception as e:
    print(f"{p} {mode}: no report ({e})"); sys.exit()
c, a = d["categories"], d["audits"]
s = " ".join(f"{k[:4]}={round(v['score']*100) if v['score'] is not None else 'n/a'}" for k, v in c.items())
print(f"{p} {mode}: {s} LCP={a['largest-contentful-paint'].get('displayValue')} TBT={a['total-blocking-time'].get('displayValue')} CLS={a['cumulative-layout-shift'].get('displayValue')}")
PY
  done
done
echo "Reports: $OUT"
