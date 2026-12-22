'use strict';
const crypto=require('node:crypto');
const {Redis}=require('@upstash/redis');
const choices={
 format:['Custom Excel','Standard security questionnaire','Word RFP','Mixed'],
 pain:['Finding approved answers','Getting expert review','Citing evidence','Preserving formatting'],
 budget:['Self-host only · $0','$39–49','$79–99','Replacing a $300+ plan']
};
function validate(body){
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==6)return null;
 const row={};
 for(const field of ['role','format','pain','budget','note','email']){
  const value=body[field];
  if(typeof value!=='string'||!value.trim()||value.length>240||/[\x00-\x1f]/.test(value))return null;
  row[field]=value.trim();
  if(choices[field]&&!choices[field].includes(row[field]))return null;
 }
 if(!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(row.email)||/^\.|\.\.|\.@/.test(row.email))return null;
 return row;
}
// One atomic increment with expiry across serverless instances.
const counter="local n=redis.call('INCR',KEYS[1]) if n==1 then redis.call('EXPIRE',KEYS[1],600) end return n";
module.exports=async function waitlist(req,res){
 res.setHeader('Cache-Control','no-store');
 const reply=status=>res.status(status).json({ok:status===201});
 const remove=req.method==='DELETE';
 if(!remove&&req.method!=='POST'){res.setHeader('Allow','POST, DELETE');return reply(405)}
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return reply(415);
 let validatedRow,token;
 try{
  if(remove){
   token=req.body.token;
   if(typeof token!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(token))return reply(400);
  }else{
   validatedRow=validate(req.body);
   if(!validatedRow)return reply(400);
  }
 }catch{return reply(400)}
 try{
  const redis=Redis.fromEnv({signal:()=>AbortSignal.timeout(2500),retry:{retries:1}});
  const ip=(process.env.VERCEL==='1'&&req.headers['x-vercel-forwarded-for'])||req.socket?.remoteAddress||'unknown';
  const bucket=crypto.createHash('sha256').update(ip).digest('hex');
  const n=await redis.eval(counter,[(remove?'bidflat-delete-rate:':'bidflat-rate:')+bucket],[]);
  if(!Number.isSafeInteger(n)||n<1)return reply(503);
  if(n>5){res.setHeader('Retry-After','600');return reply(429)}
  if(remove){
   const count=await redis.del('bidflat:'+token.toLowerCase());
   if(count!==0&&count!==1)return reply(503);
   return res.status(200).json({ok:true});
  }
  const deletionCode=crypto.randomUUID();
  if(await redis.set('bidflat:'+deletionCode,validatedRow,{ex:365*86400})!=='OK')return reply(503);
  return res.status(201).json({ok:true,deletionCode});
 }catch{return reply(503)}
};
