'use strict';
const el=id=>document.getElementById(id), val=id=>el(id).value, num=id=>el(id).valueAsNumber;
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const show=(id,t)=>el(id).textContent=t;
// Only explicit waitlist actions may contact the same-origin API.
function wire(form,output,remove=false){
 const button=form.querySelector('button');
 form.onsubmit=async event=>{
  event.preventDefault();
  if(button.disabled)return;
  if(location.protocol!=='https:'){
   show(output,'Nothing sent. Use the hosted HTTPS site for the waitlist.');
   return;
  }
  const fields=remove?['token']:['role','format','pain','budget','note','email'];
  const body=Object.fromEntries(fields.map(id=>[id,val(id).trim()]));
  // Keep the existing API budget vocabulary separate from display labels.
  if(!remove)body.budget=({'Self-host only ($0)':'Self-host only · $0','$39-49':'$39–49','$79-99':'$79–99'})[body.budget]??body.budget;
  for(const control of form.elements)control.disabled=true;
  show(output,remove?'Deleting entry…':'Joining waitlist…');
  try{
   const response=await fetch('/api/waitlist',{
    method:remove?'DELETE':'POST',mode:'same-origin',redirect:'error',credentials:'omit',
    headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)
   });
   const errors={
    400:remove?'Check your deletion code.':'Check your email and all five answers, then try again.',
    429:'Too many requests. Please try again in 10 minutes.',
    503:'Waitlist unavailable. We could not confirm your request. Please try again later.'
   };
   if(errors[response.status])return show(output,errors[response.status]);
   if(!response.ok)throw Error();
   const result=await response.json();
   if(result.ok!==true)throw Error();
   form.reset();
   show(output,remove?'Entry deleted or already expired.':'You’re on the waitlist. Thanks for joining!');
   if(!remove&&result.deletionCode){
    const line=document.createElement('p');
    line.textContent='Save this private deletion code before leaving: '+result.deletionCode;
    el('codes').hidden=false;
    el('codes').append(line);
   }
  }catch{
   show(output,'Could not confirm your request. Check your connection and try again.');
  }finally{
   for(const control of form.elements)control.disabled=false;
  }
 };
}
wire(document.querySelector('#waitlist form'),'receipt');
wire(el('remove'),'removed',true);
const formula=Symbol('formula'), manual='Formula, check manually';
const sample=[
 ['Security',2,'Is customer data encrypted at rest?','Yes','Security policy §4'],
 ['Security',3,'Who approves privileged access?','',''],
 ['Security',4,'Do you maintain a SOC 2 report?','Yes',''],
 ['Operations',6,'How often are backups tested?','Quarterly','Recovery plan'],
 ['Operations',7,'Who approves privileged access','IT lead','Access policy'],
 ['Operations',8,'What is the recovery time objective?',formula,''],
 ['Procurement',2,'What payment terms do you offer?','Net 30','Order form'],
 ['Procurement',3,'Is customer data encrypted at rest?','',''],
 ['Procurement',4,'Describe your onboarding process.','Two workshops','']
];
const rules=[
 ['Access/IAM',/\b(access|iam|mfa|sso|rbac|passwords?|authentication|identity|privileged|permissions?|authorization|multi.factor)\b/i],
 ['Compliance/Privacy',/\b(gdpr|privacy|compliance|soc ?[12]|iso|hipaa|dpa|audit|ccpa|pci)\b/i],
 ['Encryption/Data',/\b(encrypt\w*|tls|aes|data|keys?|cipher|retention)\b/i],
 ['Commercial/Legal',/\b(pric\w*|contract\w*|payment|fees?|terms|liability|insurance|costs?|legal|indemn\w*|warranty|sla)\b/i],
 ['Infra/Ops',/\b(infra\w*|ops|backups?|recovery|uptime|incident\w*|network|hosting|cloud|monitoring|availability|patch\w*|disaster)\b/i],
 ['General',/.*/]
];
const marker='[Formula, check manually]';
const key=q=>q===marker?'':q.normalize('NFKC').toLowerCase().replace(/[\p{P}\s]+/gu,' ').trim();
let matrix=[],limit=20,loadId=0;
let coverage={total:0,read:0,tabDetails:[]};
function filterRows({status,domain,tab,search='',duplicatesOnly=false}={}){
 const term=search.trim().toLowerCase();
 return matrix.filter(([sheet,,question,answer,evidence,state,bucket,dup])=>
  (!status||state===status)&&(!domain||bucket===domain)&&(!tab||sheet===tab)&&
  (!duplicatesOnly||dup==='Yes')&&(!term||[question,answer,evidence].some(v=>v.toLowerCase().includes(term))));
}
function node(tag,text,cls=''){
 const item=document.createElement(tag);
 item.className=cls;
 item.textContent=text;
 return item;
}
const tones={'Missing answer':'error','Missing evidence':'warn',[manual]:'formula',Verify:'ok'};
const filters=['search','status','domain','tab','duplicates-only'];
let evidenceTabs=new Set(),formulaAnswers=new Set();
function review(){
 const matches=filterRows({status:val('status'),domain:val('domain'),tab:val('tab'),
  search:val('search'),duplicatesOnly:el('duplicates-only').checked});
 show('count','Showing '+Math.min(limit,matches.length)+' of '+matches.length+' rows');
 el('more').hidden=matches.length<=limit;
 el('empty').hidden=matches.length!==0;
 el('rows').replaceChildren();
 for(const row of matches.slice(0,limit)){
  const [sheet,line,q,a,e,status,domain,dup]=row;
  const tr=el('rows').insertRow();
  const source=tr.insertCell();
  source.title=source.textContent=sheet+' · '+line;
  const question=tr.insertCell();
  question.textContent=q;
  const preview=node('div','','preview');
  for(const [label,value,fallback] of [
   ['Answer',a,formulaAnswers.has(row)?'Formula cell':'Empty'],
   ['Evidence',e,evidenceTabs.has(sheet)?'Missing':'No evidence column']
  ]){
   const item=node('span',label+': ');
   item.append(value?value:node('em',fallback));
   preview.append(item);
  }
  question.append(preview);
  tr.insertCell().textContent=domain;
  const badges=tr.insertCell();
  badges.append(node('span',status,'pill '+tones[status]));
  if(dup==='Yes')badges.append(node('strong','Cross-tab duplicate','pill dup'));
 }
}
function resetFilters(){
 for(const id of filters.slice(0,4))el(id).value='';
 el('duplicates-only').checked=false;
 limit=20;
 review();
}
for(const label of Object.keys(tones))el('status').add(new Option(label));
for(const [label] of rules)el('domain').add(new Option(label));
for(const id of filters)el(id).oninput=()=>{limit=20;review()};
el('reset').onclick=()=>{resetFilters();el('search').focus()};
el('more').onclick=()=>{limit+=20;review()};
function summary(counts,duplicates){
 const metrics=[
  ['Questions',matrix.length,''],
  ['Unanswered',matrix.filter(r=>r[5]==='Missing answer').length,'error'],
  ['Missing evidence',matrix.filter(r=>r[5]==='Missing evidence').length,'warn'],
  ['Cross-tab duplicates',duplicates,'dup'],
  ['Formula reviews',matrix.filter(r=>r[5]===manual).length,'formula']
 ];
 el('stats').replaceChildren();
 for(const [title,n,tone] of metrics){
  const cell=node('div','',tone&&!n?'zero':tone);
  cell.append(node('strong',n),title);
  el('stats').append(cell);
 }
 el('tab').length=1;
 el('tab-coverage').replaceChildren();
 for(const {name,status,rows,hasEvidenceCol} of coverage.tabDetails){
  const chip=node('li','',status);
  const content=node('span',name+' · ');
  if(status==='read'){
   el('tab').add(new Option(name,name));
   content.append('Read · '+rows+' rows · ',node('span',hasEvidenceCol?'Evidence col':'No evidence col',hasEvidenceCol?'':'muted'));
  }else content.append(status==='skipped-hidden'?'Skipped (hidden)':'Skipped (no headers)');
  chip.append(content);
  el('tab-coverage').append(chip);
 }
 el('breakdown').replaceChildren();
 for(const [domain,n] of counts){
  const item=node('li',domain+' ');
  item.append(node('b',n));
  el('breakdown').append(item);
 }
}
function render(data,title,report){
 loadId++;
 const sampleTabs=new Set(data.map(row=>row[0]));
 coverage=report??{total:sampleTabs.size,read:sampleTabs.size,tabDetails:[...sampleTabs].map(name=>({
  name,status:'read',rows:data.filter(row=>row[0]===name).length,hasEvidenceCol:true
 }))};
 evidenceTabs=new Set(coverage.tabDetails.filter(tab=>tab.hasEvidenceCol).map(tab=>tab.name));
 const tabs=new Map(),counts=new Map();
 for(const [sheet,,q] of data){
  const k=key(q);
  if(!k)continue;
  if(!tabs.has(k))tabs.set(k,new Set());
  tabs.get(k).add(sheet);
 }
 const duplicates=new Set([...tabs].filter(([,v])=>v.size>1).map(([k])=>k));
 formulaAnswers=new Set();
 matrix=data.map(([sheet,line,q,a,e])=>{
  const domain=rules.find(([,re])=>re.test(q))[0];
  counts.set(domain,(counts.get(domain)||0)+1);
  const status=q===marker||a===formula?manual:!a?'Missing answer':
   e===marker?manual:!e&&evidenceTabs.has(sheet)?'Missing evidence':'Verify';
  const row=[sheet,String(line),q,a===formula?'':a,e,status,domain,duplicates.has(key(q))?'Yes':'No'];
  if(a===formula)formulaAnswers.add(row);
  return row;
 });
 show('source',title);
 summary(counts,duplicates.size);
 el('export').disabled=!matrix.length;
 resetFilters();
}
function loadedFile(file){
 el('loaded').hidden=!file;
 show('loaded',file?'Loaded: '+file.name+' · '+(file.size/1024).toFixed(1)+' KB':'');
 show('prompt',file?'Choose another .xlsx':'Drop a .xlsx workbook here, or browse files');
}
el('sample').onclick=()=>{
 el('file').value='';
 loadedFile();
 render(sample,'Sample audit · 3 tabs');
 if(el('source').getBoundingClientRect().top>innerHeight-100)el('source').scrollIntoView();
};
render(sample.slice(0,3),'Example · Security tab');
function findColumns(values){
 const eligible=Object.keys(values).filter(k=>!(/\b(id|number|(?<!yes\s*[\/,|]\s*)no|code|type|category|date|ref|status|domain|section|owner|priority|weight)\b|#/i.test(values[k])));
 const choose=(patterns,...exclude)=>{
  for(const re of patterns){
   const col=eligible.find(k=>!exclude.includes(k)&&re.test(values[k]));
   if(col)return col;
  }
 };
 const question=choose([/\b(questions?|requests?|prompts?|requirements?)\b/i,
  /\b(descriptions?|criteria|inquir(?:y|ies)|quer(?:y|ies)|specifications?)\b/i,
  /\b(controls?|topics?)\b/i,/\bitems?\b/i]);
 const answer=choose([/^(?:(?:vendor|your|supplier|company|seller|provider|partner|compliance|bidder|proposer|contractor|respondent)\s*)?(?:responses?|answers?)(?:\s*\/\s*(?:comments?|explanation))?(?:\s*\(\s*y(?:es)?\s*\/\s*no?(?:\s*\/\s*n\s*\/?\s*a)?\s*\))?\s*[:*]?$/i,
  /^y(?:es)?\s*\/\s*no?(?:\s*\/\s*n\s*\/?\s*a)?\s*[:*]?$/i,
  ...(eligible.some(k=>k!==question&&/\b(answers?|responses?|yes|y\s*\/\s*n|complian(?:t|ce)|comply)\b/i.test(values[k]))?[]:[/^explanation$/i])],question);
 if(!question||!answer)return;
 const evidence=choose([/^(?:evidence|references?|sources?|supporting\s+(?:evidence|documentation|docs?)|policy\s+reference|documentation|artifacts?|proof|citation|(?:comments?|notes?)\s*\/\s*evidence|evidence\s*\/\s*(?:comments?|links?)|reference\s*\/\s*link)$/i],question,answer);
 return [question,answer,evidence];
}
function excelText(node){
 for(const phonetic of node.querySelectorAll('rPh'))phonetic.remove();
 return Array.from(node.querySelectorAll('t'),t=>t.textContent).join('');
}
function read(bytes,coverage={}){
 let total=0;
 const zip=fflate.unzipSync(bytes,{filter:f=>{
 if(f.name!=="xl/_rels/workbook.xml.rels"&&!/^xl\/(workbook|sharedStrings|worksheets\/[^/]+)\.xml$/.test(f.name))return false;
 if((total+=f.originalSize)>12000000)throw Error();
 return true;
 }});
 const parse=k=>{
 const xml=new DOMParser().parseFromString(fflate.strFromU8(zip[k]),'application/xml');
 if(xml.querySelector('parsererror'))throw Error();
 return xml;
 };
 const strings=zip['xl/sharedStrings.xml']?Array.from(parse('xl/sharedStrings.xml').querySelectorAll('si'),excelText):[];
 const data=[];
 const sheets=new Map();
 const rels='xl/_rels/workbook.xml.rels';
 if(zip[rels]&&zip['xl/workbook.xml']){
  const paths=new Map();
  for(const rel of parse(rels).getElementsByTagNameNS('*','Relationship')){
   if(rel.getAttribute('TargetMode')==='External')continue;
   const path=new URL(rel.getAttribute('Target'),'https://local.invalid/xl/workbook.xml');
   if(path.origin==='https://local.invalid')paths.set(rel.getAttribute('Id'),decodeURIComponent(path.pathname.slice(1)));
  }
  for(const tab of parse('xl/workbook.xml').getElementsByTagNameNS('*','sheet')){
   const path=paths.get([...tab.attributes].find(a=>a.localName==='id')?.value);
   if(path?.startsWith('xl/worksheets/')&&zip[path])sheets.set(path,{
    name:tab.getAttribute('name'),hidden:['hidden','veryHidden'].includes(tab.getAttribute('state'))
   });
  }
 }
 for(const k of Object.keys(zip))if(k.startsWith('xl/worksheets/')&&!sheets.has(k))sheets.set(k,null);
 coverage.total=sheets.size;
 coverage.read=0;
 coverage.tabDetails=[];
 for(const [path,tab] of sheets){
  const detail={name:tab?.name||path.split('/').pop().slice(0,-4),
   status:tab?.hidden?'skipped-hidden':'skipped-no-headers',rows:0,hasEvidenceCol:false};
  coverage.tabDetails.push(detail);
  if(tab?.hidden)continue;
  let cols;
  for(const row of parse(path).querySelectorAll('row')){
   const vals=Object.create(null);
   for(const cell of row.querySelectorAll('c')){
    const col=cell.getAttribute('r')?.replace(/\d/g,'');
    if(!col||(cols&&!cols.includes(col)))continue;
    const t=cell.getAttribute('t'),raw=cell.querySelector('v')?.textContent??'';
    if(cell.querySelector('f')){
     // Ignore template rows with a cached empty string in the question column.
     if(cols&&!(col===cols[0]&&t==='str'&&!raw.trim()))vals[col]=col===cols[1]?formula:marker;
     continue;
    }
    const value=t==='s'?strings[+raw]??'':t==='inlineStr'?excelText(cell):raw;
    vals[col]=t==='b'&&raw.trim()?(/^(1|true)$/i.test(raw.trim())?'TRUE':'FALSE'):value.trim();
   }
   if(!cols){
    cols=findColumns(vals);
    if(cols){
     detail.hasEvidenceCol=Boolean(cols[2]);
     detail.status='read';
     coverage.read++;
    }
    continue;
   }
   if(!vals[cols[0]])continue;
   detail.rows++;
   data.push([detail.name,row.getAttribute('r'),...cols.map(k=>vals[k]??'')]);
  }
 }
 return data;
}
async function auditFile(file){
 if(!file)return;
 loadedFile();
 render([],'Reading workbook...');
 const current=loadId;
 try{
  if(file.size>5000000||!file.name.toLowerCase().endsWith('.xlsx'))throw Error();
  const bytes=await file.arrayBuffer();
  if(current!==loadId)return;
  const report={};
  const data=read(new Uint8Array(bytes),report);
  loadedFile(file);
  const suffix=' · Read '+report.read+' of '+report.total+' tabs';
  render(data,(data.length?'Workbook audit':'No matching rows. Check headers.')+suffix,report);
 }catch{
  if(current===loadId)render([],'Cannot read file. Try a smaller, unencrypted .xlsx workbook.');
 }
}
el('file').onchange=e=>{const file=e.target.files[0];e.target.value='';auditFile(file)};
const zone=document.querySelector('.dropzone');
zone.ondragover=e=>{e.preventDefault();zone.classList.add('is-dragover')};
zone.ondragleave=e=>{if(!zone.contains(e.relatedTarget))zone.classList.remove('is-dragover')};
zone.ondrop=e=>{
 e.preventDefault();
 zone.classList.remove('is-dragover');
 auditFile(e.dataTransfer.files[0]);
};
el('export').onclick=()=>{
 const csv=[['Sheet','Row','Question','Answer','Evidence','Status','Domain','Cross-tab duplicate'],...matrix].map(r=>r.map(v=>'"'+String(v).replace(/^(?=\s*[=＝+＋－＠@-]|[\t\r\n])/,"'").replaceAll('"','""')+'"').join(',')).join('\r\n');
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv'}));link.download='compliance-matrix.csv';link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),10000);
};
function compare(){
 const x=num('annual');
 for(const [plan,price] of [['team',588],['studio',1188]]){
  show('delta-'+plan,x&&el('annual').validity.valid?usd(Math.max(0,x-price)):'Enter positive whole dollars.');
 }
}
el('annual').oninput=compare;compare();
for(const id of ['team','studio'])el(id).onclick=()=>{
 const budget=el('budget');
 budget.value=id==='team'?'$39-49':'$79-99';
 document.querySelector('#waitlist h2').textContent=(id==='team'?'Team $49':'Studio $99')+' waitlist';
 el('role').focus({preventScroll:true});
 el('waitlist').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 budget.classList.remove('pulse');
 void budget.offsetWidth;
 budget.classList.add('pulse');
};
