#!/bin/bash
# Self-test: every check must fire on the broken pages and nothing may fail on the clean page.
cd "$(dirname "$0")"; OUT=$(mktemp -d)
python3 -m http.server 8799 >/dev/null 2>&1 & SRV=$!; sleep 1
node ../vet.mjs --url http://localhost:8799 --routes /bad.html,/noviewport.html --devices se --out "$OUT/bad" >/dev/null
node ../vet.mjs --url http://localhost:8799 --routes /good.html --devices se,pixel --out "$OUT/good" >/dev/null; GOOD=$?
kill $SRV
python3 - "$OUT" "$GOOD" <<'PY'
import json,sys
r=json.load(open(sys.argv[1]+'/bad/report.json'))
got={x['check'] for p in r for x in p['results'] if x['level']=='FAIL'}
need=['viewport-meta','no-sideways-scroll','cut-off-content','tap-target','input-zoom','squeezed-text','stretched-box','table-width']
miss=[n for n in need if n not in got]
for n in need: print(('PASS' if n in got else 'FAIL')+'  fires on broken page: '+n)
print(('PASS' if sys.argv[2]=='0' else 'FAIL')+'  clean page passes')
sys.exit(1 if miss or sys.argv[2]!='0' else 0)
PY
