"""Prepare a private upload directory. Never writes to OCI or the source tree."""
import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', required=True, help='OCI Object Storage URI of synthetic fixture directory')
parser.add_argument('--catalog', default='jc_motor_claims', help='Dedicated standard catalog for the demo')
parser.add_argument('--external', default='aidp_external_catalog', help='Registered external Lakehouse catalog')
parser.add_argument('--out', type=Path, default=ROOT/'build'/'upload')
a = parser.parse_args()
if not re.fullmatch(r'oci://[A-Za-z0-9_.-]+@[A-Za-z0-9_-]+/[\w./-]+', a.source) or '..' in a.source:
    parser.error('Use oci://bucket@namespace/prefix without credentials, query or fragment.')
if not re.fullmatch(r'jc_[a-z][a-z0-9_]{2,45}', a.catalog) or not re.fullmatch(r'[a-z][a-z0-9_]{1,49}', a.external):
    parser.error('Use a dedicated jc_ catalog and simple lower-case external catalog name.')
if a.out.exists():
    parser.error('Choose a new --out folder to avoid overwriting prepared files.')
a.out.mkdir(parents=True)
for folder in ('notebooks', 'sql', 'agents', 'config', 'deep-insights', 'ontology', 'rag-corpus'):
    for file in (ROOT/folder).rglob('*'):
        if file.suffix not in {'.json','.ipynb','.md','.txt','.sql','.csv','.py','.html'}:
            continue
        text=file.read_text(encoding='utf-8')
        text=re.sub(r'\bjc_motor_claims\b',a.catalog,text)
        text=text.replace('aidp_external_catalog',a.external)
        if file.name=='01_bronze.ipynb':
            data=json.loads(text)
            found=0
            for cell in data['cells']:
                src=''.join(cell['source'])
                found+=src.count('DEFAULT_SOURCE_DIR = ""')
                cell['source']=src.replace('DEFAULT_SOURCE_DIR = ""','DEFAULT_SOURCE_DIR = '+json.dumps(a.source.rstrip('/'))).splitlines(keepends=True)
            if found!=1:
                raise ValueError('Bronze input configuration is missing or ambiguous.')
            text=json.dumps(data,indent=2)
        dest=a.out/file.relative_to(ROOT)
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_text(text,encoding='utf-8')
print("Prepared",a.out,"for a dedicated catalog. Verify scope and grants before execution.")
