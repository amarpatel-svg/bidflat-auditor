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
let matrix=[],limit=20;
function review(){
 const matches=matrix.filter(r=>(!val('status')||r[5]===val('status'))&&(!val('domain')||r[6]===val('domain')));
 show('count',Math.min(limit,matches.length)+' of '+matches.length+' matching rows');
 el('more').hidden=matches.length<=limit;
 el('rows').replaceChildren();
 for(const [sheet,line,q,,,status,domain,dup] of matches.slice(0,limit)){
  const tr=el('rows').insertRow();
  for(const t of [sheet+' / '+line,q,domain,status])tr.insertCell().textContent=t;
  if(dup==='Yes'){
   const flag=document.createElement('strong');
   flag.textContent='Cross-tab duplicate';
   tr.lastChild.append(flag);
  }
 }
}
for(const [id,options] of [['status',['Missing answer','Missing evidence',manual,'Verify']],['domain',rules.map(r=>r[0])]]){
 for(const label of options)el(id).add(new Option(label));
 el(id).onchange=()=>{limit=20;review()};
}
el('more').onclick=()=>{limit+=20;review()};
function render(data,title){
 const tabs=new Map(),counts=new Map();
 for(const [sheet,,q] of data){
  const k=key(q);
  if(!k)continue;
  if(!tabs.has(k))tabs.set(k,new Set());
  tabs.get(k).add(sheet);
 }
 const duplicates=new Set([...tabs].filter(([,v])=>v.size>1).map(([k])=>k));
 matrix=data.map(([sheet,line,q,a,e])=>{
  const domain=rules.find(([,re])=>re.test(q))[0];
  counts.set(domain,(counts.get(domain)||0)+1);
  const status=a===formula?manual:!a?'Missing answer':!e?'Missing evidence':e===marker?manual:'Verify';
  return [sheet,String(line),q,a===formula?'':a,e,status,domain,duplicates.has(key(q))?'Yes':'No'];
 });
 show('source',title);
 show('stats',matrix.length+(matrix.length===1?' question · ':' questions · ')+duplicates.size+' cross-tab duplicates · '+matrix.filter(r=>r[5]==='Missing answer').length+' unanswered · '+matrix.filter(r=>r[5]==='Missing evidence').length+' missing evidence · '+matrix.filter(r=>r[5]===manual).length+' formula reviews');
 show('breakdown',[...counts].map(([d,n])=>d+' '+n).join(' · '));
 el('export').disabled=!matrix.length;
 el('domain').value=el('status').value='';
 limit=20;
 review();
}
el('sample').onclick=()=>{el('file').value='';render(sample,'Sample audit · 3 tabs');el('source').scrollIntoView()};
render(sample.slice(0,3),'Example · Security tab');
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
 const strings=zip['xl/sharedStrings.xml']?Array.from(parse('xl/sharedStrings.xml').querySelectorAll('si'),s=>s.textContent):[];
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
   if(path?.startsWith('xl/worksheets/')&&zip[path])sheets.set(path,tab.getAttribute('name'));
  }
 }
 for(const k of Object.keys(zip))if(k.startsWith('xl/worksheets/')&&!sheets.has(k))sheets.set(k,null);
 coverage.total=sheets.size;
 coverage.read=0;
 for(const [name,label] of sheets){
 const start=data.length;
 let cols;
 for(const row of parse(name).querySelectorAll('row')){
 const vals={};
 for(const cell of row.querySelectorAll('c')){
 if(cell.querySelector('f')){
 const col=cell.getAttribute('r').replace(/\d/g,'');
 if(cols&&cols.includes(col)&&!(col===cols[0]&&cell.getAttribute('t')==='str'&&!cell.querySelector('v')?.textContent.trim()))vals[col]=col===cols[1]?formula:marker;
 continue;
 }
 const t=cell.getAttribute('t'), raw=cell.querySelector('v')?.textContent??'';
 vals[cell.getAttribute('r').replace(/\d/g,'')]=(t==='s'?strings[+raw]??'':t==='inlineStr'?cell.textContent:raw).trim();
 }
 if(!cols){
 const locate=re=>Object.keys(vals).find(k=>re.test(vals[k]));
 const eligible=Object.keys(vals).filter(k=>!(/\b(id|number|(?<!yes\s*\/\s*)no|code|type|category|date|ref)\b|#/i.test(vals[k])));
 const q=[/\b(question|request|prompt|requirement)s?\b/i,/\bdescriptions?\b/i,/\bitems?\b/i]
  .map(re=>eligible.find(k=>re.test(vals[k]))).find(Boolean);
 const ans=locate(/^(vendor )?(responses?|answers?)$/i);
 if(q&&ans)cols=[q,ans,locate(/^(evidence|reference|source)$/i)];
 continue;
 }
 if(vals[cols[0]])data.push([label||name.split('/').pop().slice(0,-4),row.getAttribute('r'),...cols.map(k=>vals[k]||'')]);
 }
 if(data.length>start)coverage.read++;
 }
 return data;
}
el('file').onchange=async e=>{
 const f=e.target.files[0];
 if(!f)return render(sample,'Example audit');
 render([],'Reading workbook…');
 try{
 if(f.size>5000000||!f.name.toLowerCase().endsWith('.xlsx'))throw Error();
 const coverage={};
 const data=read(new Uint8Array(await f.arrayBuffer()),coverage);
 if(el('file').files[0]!==f)return;
 const suffix=coverage.read<coverage.total?' · Read '+coverage.read+' of '+coverage.total+' tabs':'';
 render(data,(data.length?'Workbook audit':'No matching rows. Check headers.')+suffix);
 }catch{if(el('file').files[0]!==f)return;render([],'Cannot read file. Try a smaller, unencrypted .xlsx workbook.')}
};
el('export').onclick=()=>{
 const csv=[['Sheet','Row','Question','Answer','Evidence','Status','Domain','Cross-tab duplicate'],...matrix].map(r=>r.map(v=>'"'+String(v).replace(/^(?=\s*[=＝+@-]|[\t\r\n])/,"'").replaceAll('"','""')+'"').join(',')).join('\r\n');
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv'}));link.download='compliance-matrix.csv';link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),10000);
};
function compare(){
 const x=num('annual');
 show('delta',x&&el('annual').validity.valid?['Team '+usd(Math.max(0,x-588)),'Studio '+usd(Math.max(0,x-1188))].join(' · '):'Enter positive whole dollars.');
}
el('annual').oninput=compare;compare();
for(const id of ['team','studio'])el(id).onclick=()=>{
 document.querySelector('#waitlist h2').textContent=(id==='team'?'Team $49':'Studio $99')+' waitlist';
 el('role').focus();el('waitlist').scrollIntoView();
};
