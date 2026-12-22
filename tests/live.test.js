const test=require('node:test'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const origin='https://bidflat.invalid';
const data={role:'Engineer, 3',format:'Mixed',pain:'Citing evidence',budget:'$39–49',note:'Stale links',email:'test@example.invalid'};
const token='00000000-0000-4000-8000-000000000000';
for(const [width,height] of [[390,844],[1440,960]])test('HTTPS waitlist and isolated audit '+width,async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 try{
  const p=await browser.newPage({viewport:{width,height}});
  p.setDefaultTimeout(3500);
  const errors=[],calls=[];
  let loaded=false,status=200;
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{
   if(m.type()==='error'&&!/^Failed to load resource: the server responded with a status of (400|429|503)\b/.test(m.text()))errors.push(m.text());
  });
  await p.route('**/*',async route=>{
   const req=route.request(),url=req.url(),file=url.slice(origin.length+1)||'index.html';
   if(!loaded&&url.startsWith(origin+'/')&&(['index.html','app.js','style.css','fflate.js'].includes(file)||/^fonts\/ibm-plex-sans-latin-[456]00\.woff2$/.test(file)))
    return route.fulfill({path:path.join(root,file)});
   if(url!==origin+'/api/waitlist'){errors.push(url);return route.abort()}
   calls.push([req.method(),req.postDataJSON(),req.headers()['content-type']]);
   await new Promise(resolve=>setTimeout(resolve,120));
   return route.fulfill({status,json:status<300?{ok:true,deletionCode:token}:{ok:false}});
  });
  await p.goto(origin);
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').length),3);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  loaded=true;
  await p.setInputFiles('#file',path.join(root,'sample.xlsx'));
  await p.waitForSelector('text=Workbook audit');
  await p.selectOption('#domain','Access/IAM');
  await p.selectOption('#tab','Security');
  await p.check('#duplicates-only');
  await p.fill('#search','privileged');
  assert.equal(await p.locator('#rows tr').count(),1);
  assert.match(await p.innerText('.preview'),/Empty/);
  const download=p.waitForEvent('download');
  await p.click('#export');await (await download).path();
  await p.click('#team');
  const fill=async()=>{
   for(const [k,v] of Object.entries(data)){
    if(['format','pain','budget'].includes(k))await p.selectOption('#'+k,v.replace('–','-'));
    else await p.fill('#'+k,v);
   }
  };
  await fill();
  assert.deepEqual(calls,[]);assert.deepEqual(errors,[]);
  const layout=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  for(const [code,message] of [[400,'Check your email'],[429,'10 minutes'],[503,'Waitlist unavailable'],[200,'on the waitlist'],[201,'on the waitlist']]){
   status=code;
   if(code===201)await fill();
   const before=calls.length;
   await p.click('#confirm');
   assert.equal(await p.isDisabled('#confirm'),true);
   assert.match(await p.innerText('#receipt'),/Joining/);
   await p.locator('#receipt').filter({hasText:message}).waitFor();
   assert.equal(calls.length,before+1);
   assert.deepEqual(calls.at(-1),['POST',data,'application/json']);
   assert.equal(await p.inputValue('#email'),code>=400?data.email:'');
   await layout();
  }
  status=200;
  await p.click('summary');
  await p.fill('#token',token);
  await p.click('#remove button');
  await p.locator('#removed').filter({hasText:'Entry deleted'}).waitFor();
  assert.deepEqual(calls.at(-1),['DELETE',{token},'application/json']);
  assert.deepEqual(errors,[]);
  await layout();
 }finally{await browser.close()}
});
