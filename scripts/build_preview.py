"""Rebuild the standalone dashboard from the pinned score extract."""
import csv, json
from pathlib import Path
from datetime import date
base=Path(__file__).resolve().parents[1]
rows=[]
with (base/'data/synthetic/gold_claim_features.csv').open(encoding='utf-8') as fh:
    for r in csv.DictReader(fh):
        d=date.fromisoformat(r['intimated_at'][:10])
        rows.append([r['claim_id'],r['branch'],r['risk_band'],r['status']=='OPEN',int(r['contacts_as_of']),int(r['repair_estimate_pending_as_of']),r['due_at'][:16].replace('T',' '),d.strftime('%G-W%V'),float(r['score'] or 0)])
template=(base/'analytics/dashboard-preview/template.html').read_text()
data=json.dumps(rows,separators=(',',':')).replace('<','\\u003c')
(base/'analytics/dashboard-preview/index.html').write_text(template.replace('__ROWS__',data))
