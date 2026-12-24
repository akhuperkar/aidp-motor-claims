const {chromium}=require('playwright'),assert=require('node:assert/strict'), {pathToFileURL}=require('node:url'),path=require('node:path');

async function checkModelEvidence(page, test) {
  const click = key => test(key).click();
  const read = key => test(key).innerText();
  const url = page.url().split('#')[0];

  // Independent expected outcomes for the pinned 154-claim test set.
  const scenarios = [
    [20, 11, 9, 25, 109, 3, '55.0%', '15.0%', '30.6%'],
    [60, 23, 37, 13, 81, 11, '38.3%', '18.3%', '63.9%'],
    [39, 17, 22, 19, 96, 7, '43.6%', '17.9%', '47.2%'],
  ];
  async function checkCapacity([slots, tp, fp, fn, tn, rule, precision, rulePrecision, recall]) {
    const key = 'capacity-' + slots;
    await click(key);
    assert.equal(await test(key).getAttribute('aria-pressed'), 'true');
    assert.equal(await read('review-slots'), String(slots));
    const cells = await Promise.all(['tp','fp','fn','tn'].map(id => read('matrix-' + id)));
    assert.deepEqual(cells.map(Number), [tp, fp, fn, tn]);
    assert.equal(tp + fp, slots);
    assert.equal(tp + fn, 36);
    assert.equal(fp + tn, 118);
    const bars = await test('holdout-chart').locator('.bar-label').allTextContents();
    assert.deepEqual(bars.map(text => text.replace(/\s/g, '')), [tp + '/' + slots, rule + '/' + slots]);
    assert.deepEqual(await test('precision').locator('strong').allTextContents(), [precision, rulePrecision]);
    assert.ok((await read('model-recall')).includes(recall));
    assert.ok((await read('model-result')).includes((tp - rule) + ' more late claims'));
  }

  await click('nav-claims');
  await click('claims-model');
  assert.equal(page.url(), url + '#claims/model');
  assert.equal(await read('review-slots'), '39');
  assert.match(await read('model-distribution'), /527.*70\.8%.*29\.2%/);
  const rows = await test('model-distribution').locator('tbody tr, tfoot tr').evaluateAll(
    trs => trs.map(tr => Array.from(tr.querySelectorAll('td'), td => td.textContent)));
  assert.deepEqual(rows, [
    ['373', '76', '297', '20.4%'], ['53', '17', '36', '32.1%'],
    ['154', '36', '118', '23.4%'], ['580', '129', '451', '22.2%'],
  ]);
  assert.deepEqual(await test('feature-importance').locator('.ml-weight strong').allTextContents(),
    ['+0.851', '+0.452', '+0.234']);
  assert.deepEqual(await test('feature-importance').locator('.ml-weight > span').allTextContents(),
    ['Status requests in the first 48h', 'Contacts in the first 48h', 'Repair estimate pending at 48h']);
  assert.match(await read('model-example'), /56\.2% score/);
  assert.match(await read('holdout-chart'), /17\s*\/\s*39/);
  assert.match(await read('holdout-chart'), /7\s*\/\s*39/);
  assert.match(await read('cutoff-queue'), /12 eligible/);
  for (const scenario of scenarios) await checkCapacity(scenario);
  await click('cutoff-tighten');
  assert.match(await read('cutoff-queue'), /3 eligible.*50\.0%/);
  assert.equal(await read('matrix-tp'), '17');
  await checkCapacity(scenarios[0]);
  assert.match(await read('cutoff-queue'), /3 eligible/);
  await click('cutoff-published');
  assert.match(await read('cutoff-queue'), /12 eligible.*24\.8%/);
  await click('model-review');
  assert.equal(await test('review-case-select').inputValue(), 'CLM-1042');
  await page.goBack();
  assert.equal(await read('review-slots'), '20');

  await page.reload();
  assert.equal(await read('review-slots'), '39');
  assert.equal(await read('matrix-tp'), '17');
  for (const width of [320, 390, 768, 1024, 1280, 1512]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, 'model width ' + width);
    for (const key of ['confusion-matrix', 'feature-importance', 'model-distribution', 'capacity']) {
      assert.ok(await test(key).evaluate(el => el.scrollWidth <= el.clientWidth + 1), key + ' overflow at ' + width);
    }
  }
  await page.setViewportSize({width: 1550, height: 940});
  console.log('Model distribution, coefficients, three matrices, queue cutoff, drill-down and six widths passed');
}

(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const page=await browser.newPage({viewport:{width:1550,height:940}});page.setDefaultTimeout(4500);
const errors=[];page.on('pageerror',e=>{errors.push(e.message); console.log(e.message)});
await page.context().setOffline(true);
const go=f=>page.goto(pathToFileURL(path.resolve(__dirname,'..',f,'index.html')).href);
const test=k=>page.locator('[data-test="'+k+'"]');
await go('apps/offline-claims-app');
await test('open-claims').click();await test('review-priority').click();
assert.match(await test('agent-evidence').innerText(),/GX-1042-04/);
await test('run-agent').click();await test('approve-task').click();assert.match(await test('task-receipt').innerText(),/CLM-1042/);
console.log('Offline queue to simulated approval passed');
await checkModelEvidence(page, test);
await go('analytics/dashboard-preview');const nav=page.locator('nav button');
assert.equal(await nav.count(),6);
for(let i=0;i<6;i++){await nav.nth(i).click();assert((await page.locator('#content').innerText()).length>50)}
assert.match(await page.innerText('body'),/53 eligible cases/);
await nav.nth(2).click();assert.match(await page.innerText('body'),/37.5%/);
await page.getByRole('button',{name:'Pune',exact:true}).click();
await page.locator('#content select').selectOption({label:'At risk'});
assert.match(await page.innerText('body'),/6 eligible cases/);
await page.getByRole('button',{name:'CLM-1042'}).click();assert.match(await page.innerText('#detail'),/4 contacts/);
assert.equal(await page.locator('tbody tr:has-text("Yes")').count(),5);
console.log('Six canvases, branch drill, status filter, five estimates and CLM-1042 passed');
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
