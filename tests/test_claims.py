"""Offline acceptance tests. No Oracle account or network connection required."""
import base64
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile
import zlib

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/synthetic'
APP = ROOT / 'apps/offline-claims-app'
sys.path.insert(0, str(ROOT/'agents/tools/backlog-chart'))
from chart_data import backlog_chart


def read(path):
    return json.loads((ROOT/path).read_text(encoding='utf-8'))


def app_payload(path):
    """Read a bundled window assignment as JSON without running JavaScript."""
    return json.loads(path.read_text(encoding='utf-8').split('=', 1)[1].strip().removesuffix(';'))


def run(*args):
    subprocess.run([sys.executable,*args],cwd=ROOT,check=True)


def csv_rows(path):
    with path.open(encoding='utf-8',newline='') as f:
        return list(csv.DictReader(f))


class ClaimsDemo(unittest.TestCase):
    def test_01_pipeline(self):
        run('scripts/verify_workbench.py')
        for path in ROOT.rglob('*.py'):
            if '.venv' not in path.parts and 'build' not in path.parts:
                compile(path.read_text(),str(path),'exec')
        books=sorted((ROOT/'notebooks').glob('*.ipynb'))
        self.assertEqual(len(books),8)
        for book in books:
            cells=read(book)['cells']
            self.assertEqual(len(cells),len(set(c['id'] for c in cells)))
            for c in cells:
                if c['cell_type']=='code':
                    self.assertFalse(c['outputs'])
                    self.assertIsNone(c['execution_count'])
                    body=''.join(c['source'])
                    compile(body,book.name,'exec')
                    if 'packed = """' in body:
                        pack=re.search('packed = """(.*?)"""',body,re.S)[1]
                        template=zlib.decompress(base64.b64decode(pack))
                        self.assertEqual(template,(ROOT/'ontology/explorer-template.html').read_bytes())
                        self.assertIn(hashlib.sha256(template).hexdigest(),body)
        self.assertEqual(len(read('config/workflow.json')['tasks']),5)

    def test_02_rebuild(self):
        with tempfile.TemporaryDirectory() as d:
            run('data/generator/build_demo_data.py','--output-root',d)
            out=Path(d)/'data'
            for f in DATA.glob('*.csv'):
                if f.name!='gold_claim_features.csv':
                    self.assertEqual((out/'source'/f.name).read_bytes(),f.read_bytes())
            for key in ['kpis','quality','sourceSha256']:
                self.assertEqual(read(out/'quality_checks.json')[key],read(DATA/'quality_checks.json')[key])
            regenerated=csv_rows(out/'gold_claim_features.csv')
            original=csv_rows(DATA/'gold_claim_features.csv')
            self.assertEqual(len(regenerated),len(original))
            for new,old in zip(regenerated,original):
                self.assertAlmostEqual(float(new.pop('score') or -1),float(old.pop('score') or -1),places=8)
                self.assertEqual(new,old)

            rebuilt = app_payload(out.parent / 'app/demo-data.js')['modelEvidence']
            shipped = app_payload(APP / 'claims-data.js')['modelEvidence']
            for actual, expected in zip(rebuilt.pop('features'), shipped.pop('features'), strict=True):
                self.assertEqual(actual['name'], expected['name'])
                self.assertAlmostEqual(actual['weight'], expected['weight'], places=8)
            self.assertEqual(rebuilt, shipped)

            rankings = csv_rows(out / 'holdout_rankings.csv')
            self.assertCountEqual(app_payload(APP / 'claims-reference.js')['rankings'], [
                dict(id=row['claim_id'], breached=int(row['breached_target']),
                     modelRank=int(row['model_rank']), baselineRank=int(row['baseline_rank']))
                for row in rankings
            ])

    def test_03_metrics(self):
        data=csv_rows(DATA/'gold_claim_features.csv')
        self.assertEqual(len(set(x['claim_id'] for x in data)),727)
        o=[x for x in data if x['status']=='OPEN']
        risk=[x for x in o if x['risk_band']=='At risk']
        queue=[x for x in o if x['risk_band'] in ('Overdue','At risk') or int(x['contacts_as_of'])>=2 or x['repair_estimate_pending_as_of']=='1']
        expected=read('data/expected-results/snapshot.json')
        self.assertEqual((len(o),len(risk),len(queue)),(expected['open'],expected['at_risk'],expected['queue']))
        self.assertEqual(sum(x['risk_band']=='Overdue' for x in o),17)
        self.assertEqual(sum(int(x['contacts_as_of'])>=2 for x in o),41)
        self.assertEqual(len({(x['branch'],__import__('datetime').date.fromisoformat(x['intimated_at'][:10]).isocalendar()[:2]) for x in data}),81)
        for branch,n,r in [('Pune',16,6),('Mumbai',10,3)]:
            self.assertEqual(sum(x['branch']==branch for x in o),n)
            self.assertEqual(sum(x['branch']==branch for x in risk),r)
        self.assertEqual(sum(x['branch']=='Pune' and x['repair_estimate_pending_as_of']=='1' for x in risk),5)
        case=next(x for x in risk if x['claim_id']=='CLM-1042')
        contacts=[x for x in csv_rows(DATA/'genesys_contacts.csv') if x['claim_id']==case['claim_id']]
        self.assertEqual([x['interaction_id'] for x in contacts if x['contact_at']>case['score_at']],['GX-1042-04'])
        self.assertEqual((len(contacts),case['contacts_48h'],case['due_at']),(4,'3',expected['claim']['due']))
        self.assertEqual(sum(x['event_id']=='FT-1042-02' for x in csv_rows(DATA/'fast_track_events.csv')),2)

    def test_04_visual(self):
        base=read('agents/tools/Backlog_Chart.json')['test_defaults']
        c=backlog_chart(**base)['component']
        self.assertEqual(c['component'],'OAChart')
        self.assertEqual([x['value'] for x in c['items']],[17,12,32])
        for bad in [dict(fixture_id='unknown'),dict(open_claims=10),dict(overdue_claims=-1),dict(at_risk_claims=3.5),dict(open_claims=True)]:
            with self.assertRaises(ValueError):
                backlog_chart(**(base|bad))
        self.assertIsNone(backlog_chart(**(base|dict(open_claims=0,overdue_claims=0,at_risk_claims=0)))['component'])
        run('scripts/package_tool.py')
        with zipfile.ZipFile(ROOT/'build/Backlog_Chart.zip') as z:
            self.assertEqual(set(z.namelist()),{'chart_data.py','tool_implementation.py','tool_config.json'})
            for name in z.namelist():
                self.assertEqual(z.read(name),(ROOT/'agents/tools/backlog-chart'/name).read_bytes())

    def test_05_agent_contracts(self):
        flow=read('agents/workflow/flow.json')
        self.assertFalse(flow['writeback'])
        for item in flow['nodes']:
            node=read(item)
            self.assertTrue((ROOT/item).with_name(node['instructions']).is_file())
            for skill in node['skills']:
                self.assertTrue((ROOT/'agents/skills'/skill/'SKILL.md').is_file())
        for item in flow['tools']:
            self.assertTrue((ROOT/read(item)['definition']).is_file())
        model=read('ontology/reviewed-model.json')
        self.assertEqual((len(model['entities']),len(model['edges'])),(4,5))
        for edge in model['edges']:
            for k in ['source','target']:
                self.assertTrue(set(edge['keys']).issubset(model['entities'][edge[k]]['fields']))
        qs=csv_rows(ROOT/'deep-insights/evaluations/questions.csv')
        gold=csv_rows(ROOT/'deep-insights/golden-questions/candidates.csv')
        self.assertEqual(len(qs),4)
        self.assertEqual([q['question'] for q in qs],[g['question'] for g in gold])
        self.assertTrue(all('gold.mc_jc01_' in x['query'].lower() for x in gold))
        self.assertEqual(len(read('analytics/oac/canvases.json')['canvases']),6)
        self.assertEqual(len(read('analytics/ai-descriptions/datasets.json')),4)
        self.assertIn('READY',(ROOT/'sql/open_backlog.sql').read_text())

    def test_06_private_copy(self):
        with tempfile.TemporaryDirectory() as d:
            dest=Path(d)/'upload'
            run('scripts/configure.py','--source','oci://sample@example/fixture','--catalog','jc_example','--external','lab_ext','--out',str(dest))
            self.assertIn('oci://sample@example/fixture',(dest/'notebooks/01_bronze.ipynb').read_text())
            self.assertIn('jc_example.serving.',(dest/'sql/claim_timeline.sql').read_text())
            self.assertIn('lab_ext',(dest/'notebooks/07_ontology_explorer.ipynb').read_text())
        run('scripts/bind_oac.py','--portfolio-kpis-id','snapshot','--branch-operations-id','branch','--weekly-intake-id','week','--action-register-id','action')
        self.assertNotIn('{{',(ROOT/'build/workbook.bound.json').read_text())

    def test_07_public_docs(self):
        for file in ROOT.rglob('*.md'):
            if {'build','.git','.venv','node_modules'}&set(file.parts):
                continue
            for ref in re.findall(r'\]\(([^()\s]+)\)',file.read_text()):
                if ref.startswith(('http:','https:','#','mailto:')):
                    continue
                dest=(file.parent/ref.split('#')[0]).resolve()
                self.assertTrue(dest.is_relative_to(ROOT) and dest.exists(), (file.name,ref))
        with zipfile.ZipFile(ROOT/'slides/motor-claims.pptx') as z:
            self.assertIsNone(z.testzip())
            self.assertEqual(len([n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml',n)]),10)

    def test_08_walkthrough(self):
        readme = (ROOT / 'README.md').read_text()
        url = 'https://youtu.be/yNqOMabnPNQ'
        self.assertIn(f']({url})', readme)
        for name, second in [('investigation', 326), ('evidence', 283)]:
            image = f'media/{name}.gif'
            self.assertIn(f']({image})]({url}?t={second})', readme)
            self.assertTrue((ROOT / image).read_bytes().startswith(b'GIF89a'))
        self.assertFalse((ROOT / 'video').exists())
        for path in ('README.md', 'docs/demo-guide.md', 'slides/README.md'):
            text = (ROOT / path).read_text()
            self.assertIn(url, text, path)
            self.assertNotRegex(text, r'(?i)\.mp4\b|video/README\.md')

    def test_09_model_evidence(self):
        payload = app_payload(APP / 'claims-data.js')
        evidence = payload['modelEvidence']
        report = read(DATA / 'model_evaluation.json')
        for key in ('trainCount', 'testCount', 'testBreachCount', 'selectedCount', 'scoreThreshold'):
            self.assertEqual(payload['model'][key], report[key])
        claims = csv_rows(DATA / 'gold_claim_features.csv')
        for cohort in ('train', 'maturity_gap', 'holdout'):
            rows = [r for r in claims if r['model_cohort'] == cohort]
            days = [r['intimated_at'][:10] for r in rows]
            self.assertEqual(evidence['cohorts'][cohort], dict(
                start=min(days), end=max(days), count=len(rows),
                late=sum(int(r['breached_target']) for r in rows)))
        self.assertEqual(evidence['unscored'], sum(r['model_cohort'] == 'ineligible' for r in claims))
        self.assertEqual(evidence['awaitingOutcome'], sum(r['model_cohort'] == 'immature' for r in claims))
        case = next(r for r in claims if r['claim_id'] == 'CLM-1042')
        self.assertEqual(evidence['heroStatusRequests'], int(case['status_chasers_48h']))
        weights = zip(report['features'], report['fit']['standardizedCoefficients'], strict=True)
        self.assertEqual([(f['name'], f['weight']) for f in evidence['features']],
                         sorted(weights, key=lambda pair: abs(pair[1]), reverse=True))

        rankings = app_payload(APP / 'claims-reference.js')['rankings']
        self.assertEqual(len(rankings), report['testCount'])
        self.assertEqual(sum(r['breached'] for r in rankings), report['testBreachCount'])
        # Columns are selected late, selected on time, missed late, excluded on time, rule hits.
        for slots, expected in [(20, (11, 9, 25, 109, 3)), (39, (17, 22, 19, 96, 7)),
                                (60, (23, 37, 13, 81, 11))]:
            with self.subTest(slots=slots):
                chosen = [r for r in rankings if r['modelRank'] <= slots]
                others = [r for r in rankings if r['modelRank'] > slots]
                hits = sum(r['breached'] for r in chosen)
                missed = sum(r['breached'] for r in others)
                rule = sum(r['breached'] for r in rankings if r['baselineRank'] <= slots)
                self.assertEqual((hits, len(chosen) - hits, missed, len(others) - missed, rule), expected)


if __name__=='__main__':
    unittest.main()
