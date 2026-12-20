const {chromium}=require('playwright'),assert=require('node:assert/strict'), {pathToFileURL}=require('node:url'),path=require('node:path');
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
