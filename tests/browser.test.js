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
 assert.equal(await p.innerText('#stats div:nth-child(1) strong'),'9');
 assert.equal(await p.locator('td strong').count(),4);
 assert.equal(await p.evaluate(()=>new Set(matrix.map(r=>r[6])).size),6);
 await p.selectOption('#domain','Access/IAM');
 await p.selectOption('#status','Missing answer');
 assert.equal(await p.locator('tbody tr').count(),1);
 const bytes=await p.evaluate(()=>{
 const zip=obj=>fflate.zipSync(Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,fflate.strToU8(v)])));
 const sheet=(q,a)=>'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="inlineStr"><is><t>Answer</t></is></c><c r="C1" t="inlineStr"><is><t>Evidence</t></is></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>'+q+'</t></is></c><c r="B2">'+a+'</c></row></sheetData></worksheet>';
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
  assert.equal(await p.innerText('#stats div:nth-child(4) strong'),'0');
 });
 await t.test('retain hyperlink formula evidence for manual review',async()=>{
  const rows=await upload([[['Question','Answers','Evidence'],['Access?','Yes','=HYPERLINK("https://example.invalid","Proof")']]]);
  assert.deepEqual(rows[0].slice(4,6),['[Formula, check manually]','Formula, check manually']);
  assert.equal(await p.innerText('#stats div:nth-child(3) strong'),'0');
 });
 await t.test('skipped tabs, grammar, CSV neutralization and savings floor',async()=>{
  await upload([[['Question','Answers'],['＝1+1','No']],[['Intro']]]);
  assert.match(await p.innerText('#source'),/Read 1 of 2 tabs/);
  assert.equal(await p.innerText('#stats div:nth-child(1) strong'),'1');
  const save=p.waitForEvent('download');
  await p.click('#export');
  assert.match(require('node:fs').readFileSync(await (await save).path(),'utf8'),/"'＝1[+]1"/);
  await p.fill('#annual','1');
  assert.deepEqual(await p.locator('#delta strong').allTextContents(),['$0','$0']);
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
 await t.test('evidence is required only on tabs with that header',async()=>{
  const rows=await upload([[['Question','Response'],['A','Yes'],['B','']],[['Question','Response','Evidence'],['C','Yes']]]);
  assert.deepEqual(rows.map(r=>r[5]),['Verify','Missing answer','Missing evidence']);
  assert.deepEqual(await p.evaluate(()=>coverage.tabDetails.map(t=>[t.rows,t.hasEvidenceCol])),[[2,false],[1,true]]);
 });
 await t.test('real RFP header variants and metadata exclusions',async()=>{
  const questions=['Control','Control Question','Security Question','Assessment Question','Criteria','Inquiry','Query','Topic','Specification','Compliance Question'];
  const answers=['Vendor Response','Your Response','Supplier Response','Company Answers','Seller Response','Provider Answers','Partner Answer','Compliance Responses','Answer / Comments','Response / Comments','Answer / Explanation','Explanation','Yes / No'];
  const evidence=['Evidence','References','Sources','Supporting Evidence','Supporting Documentation','Supporting Doc','Supporting Docs','Policy Reference','Documentation','Artifact','Artifacts','Proof','Citation','Comments / Evidence','Evidence / Comment','Evidence / Links','Reference / Link','Note / Evidence'];
  const tabs=evidence.map((ev,i)=>[[questions[i%questions.length],answers[i%answers.length],ev],['Check','Yes','Policy']]);
  tabs.push([['Yes/No','Control','Your Response','Supporting Documentation'],['No','Check','Yes','Policy']]);
  const rows=await upload(tabs);
  assert.equal(rows.length,tabs.length);
  for(const row of rows)assert.deepEqual(row.slice(2,6),['Check','Yes','Policy','Verify']);
  for(const meta of ['ID','Number','No','Code','Type','Category','Date','Ref','#','Status','Domain','Section','Owner','Priority','Weight']){
   assert.deepEqual(await p.evaluate(m=>findColumns({A:'Question '+m,B:'Topic',C:'Yes/No'}).slice(0,2),meta),['B','C']);
  }
 });
 await t.test('question formula overrides complete plain answer and evidence',async()=>{
  const rows=await upload([[['Question','Response','Evidence'],['=A9','Yes','Policy']]]);
  assert.equal(rows[0][5],'Formula, check manually');
  assert.equal(await p.innerText('#stats div:nth-child(5) strong'),'1');
 });
 await t.test('strip phonetics and decode boolean answers in CSV',async()=>{
  await p.evaluate(()=>{
   const files={
    'xl/sharedStrings.xml':'<sst><si><r><t>Access</t></r><rPh sb="0" eb="1"><t>phonetic</t></rPh><r><t> review?</t></r></si></sst>',
    'xl/worksheets/sheet1.xml':'<worksheet><row r="1"><c r="A1"><v>Control</v></c><c r="B1"><v>Answer</v></c></row>'+[1,0].map((v,i)=>'<row r="'+(i+2)+'"><c r="A'+(i+2)+'" t="s"><v>0</v></c><c r="B'+(i+2)+'" t="b"><v>'+v+'</v></c></row>').join('')+'</worksheet>'
   };
   const zip=fflate.zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,fflate.strToU8(v)])));
   return auditFile(new File([zip],'bool.xlsx'));
  });
  const saved=p.waitForEvent('download');
  await p.click('#export');
  const csv=require('node:fs').readFileSync(await (await saved).path(),'utf8');
  for(const answer of ['TRUE','FALSE'])assert.ok(csv.includes('"Access review?","'+answer+'"'));
  assert.ok(!csv.includes('phonetic'));
 });
 await t.test('hidden worksheets never reappear via filename fallback',async()=>{
  const report=await p.evaluate(async()=>{
   const files={},states=['visible','hidden','veryHidden','visible'];
   files['xl/workbook.xml']='<workbook xmlns:r="urn:rels"><sheets>'+states.map((state,i)=>'<sheet name="Tab'+i+'" state="'+state+'" r:id="r'+i+'"/>').join('')+'</sheets></workbook>';
   files['xl/_rels/workbook.xml.rels']='<Relationships>'+states.map((_,i)=>'<Relationship Id="r'+i+'" Target="worksheets/sheet'+i+'.xml"/>').join('')+'</Relationships>';
   states.forEach((_,i)=>files['xl/worksheets/sheet'+i+'.xml']=i===3?'<worksheet/>':'<worksheet><row r="1"><c r="A1"><v>Control</v></c><c r="B1"><v>Answer</v></c></row><row r="2"><c r="A2"><v>Access?</v></c></row></worksheet>');
   const bytes=fflate.zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,fflate.strToU8(v)])));
   await auditFile(new File([bytes],'states.xlsx'));
   return [coverage.total,coverage.read,coverage.tabDetails.map(t=>[t.name,t.status,t.rows,t.hasEvidenceCol]),matrix.length];
  });
  assert.deepEqual(report,[4,1,[['Tab0','read',1,false],['Tab1','skipped-hidden',0,false],['Tab2','skipped-hidden',0,false],['Tab3','skipped-no-headers',0,false]],1]);
 });
 await t.test('empty file change preserves the current report',async()=>{
  await upload([[['Question','Answer'],['Keep this','Yes']]]);
  const before=await p.evaluate(()=>[matrix,coverage]);
  await p.setInputFiles('#file',[]);
  assert.deepEqual(await p.evaluate(()=>[matrix,coverage]),before);
 });
 await t.test('plan actions select the corresponding budget',async()=>{
  for(const [id,budget] of [['studio','$79-99'],['team','$39-49']]){
   await p.click('#'+id);
   assert.equal(await p.inputValue('#budget'),budget);
  }
 });
 await t.test('tab, answer and evidence search and duplicate filters compose',async()=>{
  await p.click('#sample');
  const result=await p.evaluate(()=>filterRows({tab:'Security',search:'POLICY',duplicatesOnly:true}));
  assert.equal(result.length,1);
  assert.deepEqual(result[0].slice(3,5),['Yes','Security policy §4']);
  assert.equal(await p.evaluate(()=>filterRows({search:'Quarterly'}).length),1);
 });
 await t.test('local font weights, keyboard access and drop feedback',async()=>{
  assert.deepEqual(await p.evaluate(async()=>{
   await document.fonts.ready;
   return [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.weight).sort();
  }),['400','500','600']);
  const kp=await browser.newPage({viewport:{width,height}});
  try{
   await kp.goto(url,{waitUntil:'load'});
   await kp.bringToFront();
   const [chooser]=await Promise.all([kp.waitForEvent('filechooser'),kp.locator('#file').press('Space')]);
   await chooser.setFiles([]);
  }finally{await kp.close()}
  const bytes=[...require('node:fs').readFileSync('sample.xlsx')];
  const transfer=await p.evaluateHandle(data=>{
   const dt=new DataTransfer();
   dt.items.add(new File([new Uint8Array(data)],'dragged.xlsx'));
   return dt;
  },bytes);
  await p.dispatchEvent('.dropzone','dragover',{dataTransfer:transfer});
  assert.equal(await p.locator('.is-dragover').count(),1);
  await p.dispatchEvent('.dropzone','drop',{dataTransfer:transfer});
  await p.waitForSelector('text=Loaded: dragged.xlsx');
  assert.equal(await p.locator('.is-dragover').count(),0);
  assert.equal(await p.innerText('#source'),'Workbook audit · Read 3 of 3 tabs');
  assert.equal(await p.locator('#tab-coverage .read').count(),3);
  assert.deepEqual(await p.locator('#stats strong').allTextContents(),['9','2','2','2','1']);
  await layout();
 });
 await t.test('combined UI filters, preview, empty state and reset',async()=>{
  await p.selectOption('#tab','Security');
  await p.check('#duplicates-only');
  assert.equal(await p.locator('#rows tr').count(),2);
  await p.fill('#search','policy');
  assert.equal(await p.locator('#rows tr').count(),1);
  assert.match(await p.textContent('.preview'),/Answer: YesEvidence: Security policy/);
  await p.fill('#search','absent phrase');
  assert.equal(await p.isVisible('#empty'),true);
  await p.click('#reset');
  assert.equal(await p.locator('#rows tr').count(),9);
  assert.match(await p.innerText('#rows'),/Formula cell/);
  await layout();
 });
 await t.test('coverage, no-evidence preview and pagination',async()=>{
  await upload([[['Question','Answer'],...Array.from({length:21},(_,i)=>['Q'+i,'Yes'])],[['Intro']]]);
  assert.match(await p.innerText('#tab-coverage'),/No evidence col/);
  assert.match(await p.innerText('#tab-coverage'),/Skipped .no headers./);
  assert.match(await p.innerText('#rows'),/Evidence: No evidence column/);
  assert.equal(await p.locator('#rows tr').count(),20);
  await p.click('#more');
  assert.equal(await p.locator('#rows tr').count(),21);
  await layout();
 });
 for(const header of ['Yes/No','Y/N','Y / N','Y/N/NA','Response (Yes/No)','Response (Y/N/NA)','Answer (Yes/No/NA)','Answer (Y/N/N/A)','Yes/No*','Yes/No:','Bidder Response','Answer*','Vendor Response:']){
  await t.test(header+' takes priority over Explanation in preview and CSV',async()=>{
   const rows=await upload([[['Question',header,'Explanation'],['MFA enforced?','Yes',''],['Pen test?','No','Planned']]]);
   assert.deepEqual(rows.map(r=>r.slice(3,6)),[['Yes','','Verify'],['No','','Verify']]);
   assert.deepEqual(await p.locator('.preview span:first-child').allTextContents(),['Answer: Yes','Answer: No']);
   const save=p.waitForEvent('download');
   await p.click('#export');
   const csv=require('node:fs').readFileSync(await (await save).path(),'utf8');
   assert.ok(csv.includes('"MFA enforced?","Yes",""')&&csv.includes('"Pen test?","No",""'));
  });
 }
 await t.test('Explanation does not steal unrecognised answer headers, still reads alone',async()=>{
  const skipped=await upload([[['Question','Compliant (Y/N)','Explanation'],['MFA enforced?','Yes','']],
   [['Question','Response Details','Explanation'],['Encrypted?','Yes','']],
   [['Question','Explanation'],['Backup cadence?','Daily']]]);
  assert.deepEqual(skipped.map(r=>[r[2],r[3],r[5]]),[['Backup cadence?','Daily','Verify']]);
  assert.match(await p.innerText('#source'),/Read 1 of 3 tabs/);
 });
 await t.test('additional prefixes, suffixes and fallback order',async()=>{
  const headers=['Proposer Answer (Y/N)*','Contractor Response (Yes/No/N/A):','Respondent Answers','Yes / No / NA','Yes/No/N/A'];
  const rows=await upload(headers.map(h=>[['Question','Explanation',h],['Q','Later','No']]));
  assert.deepEqual(rows.map(r=>r[3]),headers.map(()=> 'No'));
 });
 await t.test('CSV guards all fullwidth formula prefixes',async()=>{
  const chars=['＝','＋','－','＠'];
  await upload([[['Question','Answer'],...chars.map(c=>['Q',c+'123'])]]);
  const save=p.waitForEvent('download');
  await p.click('#export');
  const csv=require('node:fs').readFileSync(await (await save).path(),'utf8');
  for(const c of chars)assert.ok(csv.includes('"'+"'"+c+'123"'));
 });
 await t.test('row number stays inside source cell at native and tablet widths',async()=>{
  await p.evaluate(()=>render([['SecurityAndComplianceControls',1048576,'Q','Yes','Proof']],'Long source'));
  for(const w of [768,width]){
   await p.setViewportSize({width:w,height});
   assert.ok(await p.locator('#rows td:first-child').evaluate(cell=>{
    const r=document.createRange(),box=cell.getBoundingClientRect();
    r.setStart(cell.firstChild,cell.textContent.indexOf('1048576'));
    r.setEnd(cell.firstChild,cell.textContent.length);
    return [...r.getClientRects()].every(rect=>rect.right<=box.right+1&&rect.bottom<=box.bottom+1);
   }));
   await layout();
  }
 });
 await t.test('long evidence URL starts on visible first line',async()=>{
  await upload([[['Question','Answer','Evidence'],['Q','Yes','https://example.invalid/'+ 'a'.repeat(200)]]]);
  assert.ok(await p.locator('.preview span+span').evaluate(cell=>{
   const r=document.createRange(),box=cell.getBoundingClientRect();
   r.setStart(cell.lastChild,0);
   r.setEnd(cell.lastChild,8);
   const rect=r.getBoundingClientRect();
   return rect.width>0&&rect.bottom<=box.bottom+1&&rect.right<=box.right;
  }));
 });
 await layout();assert.deepEqual(errors,[]);
 }finally{await browser.close()}
});
