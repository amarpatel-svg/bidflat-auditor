const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {createHash} = require('node:crypto');
const path = require('node:path');
const {chromium} = require('playwright-core');

const root = path.resolve(__dirname,'..');
const read = file => readFileSync(path.join(root,file),'utf8');
const base = 'https://bidflat-auditor.vercel.app/';
const local = 'https://bidflat.invalid/';
const guides = [
 ['excel-security-questionnaire-qa/', 'Excel Security Questionnaire QA Checker | BidFlat Auditor'],
 ['rfp-spreadsheet-duplicate-checker/', 'RFP Spreadsheet Duplicate Checker & CSV | BidFlat Auditor'],
 ['zero-upload-rfp-auditor/', 'Zero-Upload Offline .xlsx RFP Auditor | BidFlat Auditor']
];
const paths = ['', ...guides.map(([slug])=>slug)];
const policy = "default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'";

test('Discovery files, one-hop guide links and copy restrictions',()=>{
 const home = read('index.html');
 const llms = read('llms.txt');
 assert.equal(createHash('sha256').update(llms).digest('hex'),'17b76bd523054e1c63db8fc105f489c3687267db6f30a17ae10114c6d56cad96');
 assert.equal(read('robots.txt').trim(),'User-agent: *\nAllow: /\n\nSitemap: '+base+'sitemap.xml');
 for(const file of [...paths.map(p=>p+'index.html'),'llms.txt','sitemap.xml','robots.txt']){
  assert.doesNotMatch(read(file),/\u2014|SIG\s*Lite|CAIQ|AI[ -]*auto[ -]*fill|\bAPA\b/i);
 }
 for(const file of [...paths.slice(1),'llms.txt']) assert.ok(home.includes('href="'+file+'"'));
 for(const slug of paths) assert.ok(llms.includes(']('+base+slug+')'));
});

test('Chrome guide checks',async t=>{
 const browser = await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 t.after(()=>browser.close());
 const xml = await browser.newPage();
 const locations = await xml.evaluate(source=>{
  const doc = new DOMParser().parseFromString(source,'application/xml');
  if(doc.documentElement.namespaceURI!=='http://www.sitemaps.org/schemas/sitemap/0.9') throw Error('Invalid sitemap');
  return [...doc.querySelectorAll('urlset > url > loc')].map(el=>el.textContent);
 },read('sitemap.xml'));
 assert.deepEqual(locations,paths.map(p=>base+p));
 await xml.close();

 for(const [slug,title] of guides) for(const [width,height] of [[1440,960],[768,1024],[390,844]]){
  await t.test(slug+' '+width,async sub=>{
   const p=await browser.newPage({viewport:{width,height}});
   sub.after(()=>p.close());
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
   await p.addInitScript(()=>{
    window.violations=[];
    document.addEventListener('securitypolicyviolation',e=>window.violations.push(e.violatedDirective));
   });
   await p.route('**/*',route=>{
    const url=route.request().url(), file=url.slice(local.length);
    if(url===local+slug)return route.fulfill({path:path.join(root,slug,'index.html')});
    if(url.startsWith(local) && (file==='style.css'||/^fonts\/ibm-plex-sans-latin-[456]00\.woff2$/.test(file)))
     return route.fulfill({path:path.join(root,file)});
    errors.push(url);
    return route.abort();
   });
   await p.goto(local+slug);
   await p.evaluate(()=>document.fonts.ready);
   assert.equal(await p.title(),title);
   const result=await p.evaluate(()=>{
    const get=s=>document.querySelector(s);
    const all=s=>[...document.querySelectorAll(s)];
    return {
     csp:get('meta[http-equiv="Content-Security-Policy"]').content,
     canonical:get('link[rel=canonical]').href,
     description:get('meta[name=description]').content,
     fonts:[...document.fonts].filter(f=>f.status==='loaded').length,
     schema:JSON.parse(get('script[type="application/ld+json"]').textContent),
     visible:all('#faq h3').map(h=>[h.innerText,h.nextElementSibling.innerText]),
     overflow:document.documentElement.scrollWidth-innerWidth,
     badLinks:all('a').filter(a=>{
      const r=a.getBoundingClientRect();
      return r.width<44||r.height<44||r.left<0||r.right>innerWidth||
       (a.getAttribute('href').startsWith('#')&&!get(a.hash));
     }).map(a=>a.outerHTML),
     assets:[get('.primary').href,get('a[download]').href,get('link[rel=stylesheet]').href],
     violations:window.violations
    };
   });
   assert.deepEqual([...errors,...result.violations],[]);
   assert.equal(result.csp,policy);
   assert.equal(result.canonical,base+slug);
   assert.ok(result.description.length>100 && result.description.length<=160);
   assert.equal(result.fonts,3);
   assert.equal(result.overflow,0);
   assert.deepEqual(result.badLinks,[]);
   assert.deepEqual(result.assets,[local,local+'sample.xlsx',local+'style.css']);
   assert.equal(result.visible.length,5);
   assert.deepEqual(result.schema,{
    '@context':'https://schema.org','@type':'FAQPage',
    mainEntity:result.visible.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))
   });
  });
 }
});
