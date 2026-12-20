"""Bind four dataset references for review. This script makes no remote changes."""
import argparse,json,re
from pathlib import Path
r=Path(__file__).resolve().parents[1]
s=(r/'analytics/oac/workbook.template.json').read_text()
keys=sorted(set(re.findall(r'\{\{([A-Z_]+_ID)\}\}',s)))
p=argparse.ArgumentParser(description=__doc__)
for k in keys:
    p.add_argument('--'+k.lower().replace('_','-'),required=True,dest=k)
args=vars(p.parse_args())
if len(args)!=4 or len(set(args.values()))!=4:
    p.error('Supply four different dataset IDs')
for k,value in args.items():
    if not re.fullmatch(r'[a-zA-Z0-9_-]{3,100}',value):
        p.error('Use only the dataset identifier')
    s=s.replace('{{'+k+'}}',value)
output=r/'build/workbook.bound.json'
output.parent.mkdir(exist_ok=True)
output.write_text(json.dumps(json.loads(s),indent=2,ensure_ascii=False)+'\n')
print(output)
