const test=require('node:test'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const url=require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href;
for(const [width,height] of [[390,844],[1440,960]])test('parser and private preview '+width,async t=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 try{
 const p=await browser.newPage({viewport:{width,height}}),errors=[];
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
 await p.goto(url);
 const layout=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await layout();
 await p.click('#sample');
 await layout();
 assert.match(await p.innerText('#stats'),/9 questions · 2 cross-tab duplicates/);
 assert.equal(await p.locator('td strong').count(),4);
 assert.equal(await p.evaluate(()=>new Set(matrix.map(r=>r[6])).size),6);
 await p.selectOption('#domain','Access/IAM');
 await p.selectOption('#status','Missing answer');
 assert.equal(await p.locator('tbody tr').count(),1);
 const bytes=await p.evaluate(()=>{
 const zip=obj=>fflate.zipSync(Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,fflate.strToU8(v)])));
 const sheet=(q,a)=>'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="inlineStr"><is><t>Answer</t></is></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>'+q+'</t></is></c><c r="B2">'+a+'</c></row></sheetData></worksheet>';
 const files={'xl/sharedStrings.xml':'<sst><si><t>Question/Request</t></si></sst>','xl/worksheets/sheet2.xml':sheet('Access review?','<f>1+1</f><v>2</v>'),'xl/worksheets/sheet1.xml':sheet('ACCESS   review','<v>1</v>')};
 if(read(zip(files))[0][0]!=='sheet2')throw Error('fallback');
 files['xl/workbook.xml']='<workbook xmlns:r="urn:rels"><sheets><sheet name="Risk &amp; IT" r:id="r9"/><sheet name="Legal" r:id="r8"/></sheets></workbook>';
 files['xl/_rels/workbook.xml.rels']='<Relationships><Relationship Id="r8" Target="/xl/worksheets/sheet2.xml"/><Relationship Id="r9" Target="worksheets/sheet1.xml"/></Relationships>';
 return [...zip(files)];
 });
 await p.setInputFiles('#file',{name:'fixture.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:Buffer.from(bytes)});
 await p.waitForSelector('text=Workbook audit');
 assert.deepEqual(await p.evaluate(()=>matrix.map(r=>[r[0],r[5],r[7]])),[['Risk & IT','Missing evidence','Yes'],['Legal','Formula, check manually','Yes']]);
 const download=p.waitForEvent('download');
 await p.click('#export');
 const csv=require('node:fs').readFileSync(await (await download).path(),'utf8');
 assert.match(csv,/"Formula, check manually","Access\/IAM","Yes"/);
 await p.fill('#role','Engineer, 3');await p.fill('#note','Links');await p.fill('#email','test@example.invalid');
 await p.click('#confirm');assert.match(await p.innerText('#receipt'),/Nothing sent/);
 // Round 2 fixtures contain only worksheet XML and no cached formula values.
 async function upload(tabs){
  const payload=await p.evaluate(tabs=>{
   const files={};
   tabs.forEach((rows,i)=>{
    const xml=rows.map((cells,j)=>'<row r="'+(j+1)+'">'+cells.map((v,k)=>{
     const ref=String.fromCharCode(65+k)+(j+1);
     return '<c r="'+ref+'" '+(v.startsWith('=')?'><f>'+v.slice(1)+'</f>':'t="inlineStr"><is><t>'+v+'</t></is>')+'</c>';
    }).join('')+'</row>').join('');
    files['xl/worksheets/sheet'+(i+1)+'.xml']=fflate.strToU8('<worksheet><sheetData>'+xml+'</sheetData></worksheet>');
   });
   return [...fflate.zipSync(files)];
  },tabs);
  await p.setInputFiles('#file',{name:'review.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:Buffer.from(payload)});
  await p.waitForFunction(()=>document.querySelector('#source').textContent.startsWith('Workbook audit'));
  return p.evaluate(()=>matrix);
 }
 await t.test('prefer question text over metadata and item',async()=>{
  const rows=await upload([
   [['Item','Requirement description','Response'],['1','First','Yes']],
   [['Item No.','Requirement type','Requirement text','Answers'],['2','IT','Second','No']],
   [['Item','Description','Response'],['3','Third','Yes']],
   [['Question ID','Question number','Item code','Prompt category','Request date','Question ref','Question #','Item','Answer'],['1','2','3','4','5','6','7','Fourth','Yes']]
  ]);
  assert.deepEqual(rows.map(r=>r[2]),['First','Second','Third','Fourth']);
 });
 await t.test('keep formula questions without duplicate flags',async()=>{
  const tab=[['Question','Answer'],['=A4','Yes']];
  const rows=await upload([tab,tab]);
  assert.deepEqual(rows.map(r=>[r[2],r[7]]),Array(2).fill(['[Formula, check manually]','No']));
  assert.match(await p.innerText('#stats'),/0 cross-tab duplicates/);
 });
 await t.test('retain hyperlink formula evidence for manual review',async()=>{
  const rows=await upload([[['Question','Answers','Evidence'],['Access?','Yes','=HYPERLINK("https://example.invalid","Proof")']]]);
  assert.deepEqual(rows[0].slice(4,6),['[Formula, check manually]','Formula, check manually']);
  assert.match(await p.innerText('#stats'),/0 missing evidence/);
 });
 await t.test('skipped tabs, grammar, CSV neutralization and savings floor',async()=>{
  await upload([[['Question','Answers'],['＝1+1','No']],[['Intro']]]);
  assert.match(await p.innerText('#source'),/Read 1 of 2 tabs/);
  assert.match(await p.innerText('#stats'),/^1 question ·/);
  const save=p.waitForEvent('download');
  await p.click('#export');
  assert.match(require('node:fs').readFileSync(await (await save).path(),'utf8'),/"'＝1[+]1"/);
  await p.fill('#annual','1');
  assert.equal(await p.innerText('#delta'),'Team $0 · Studio $0');
 });
 await t.test('actual downloadable sample matches one-click audit',async()=>{
  await p.click('#sample');
  const expected=await p.evaluate(()=>matrix);
  const save=p.waitForEvent('download');
  await p.click('a[href="sample.xlsx"]');
  const file=await save;
  await p.setInputFiles('#file',{name:file.suggestedFilename(),mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:require('node:fs').readFileSync(await file.path())});
  await p.waitForSelector('text=Workbook audit');
  assert.deepEqual(await p.evaluate(()=>matrix),expected);
 });
 await layout();assert.deepEqual(errors,[]);
 }finally{await browser.close()}
});
