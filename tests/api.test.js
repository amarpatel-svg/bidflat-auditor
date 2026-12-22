const test=require('node:test'),assert=require('node:assert/strict');
const {Redis}=require('@upstash/redis'),handler=require('../api/waitlist');
const good={email:'test@example.invalid',role:'2 per month',format:'Mixed',pain:'Citing evidence',budget:'$39–49',note:'Stale links'};
async function post(body=good,method='POST'){
 let code;
 await handler({method,body,headers:{'content-type':'application/json'}},{setHeader(){},status(n){code=n;return this},json(v){assert.equal(v.ok,code===201)}});
 return code;
}
test('reject invalid fields before storage',async t=>{
 const stub=t.mock.method(Redis,'fromEnv',()=>{throw Error()});
 assert.equal(await post(good,'GET'),405);
 for(const key in good)assert.equal(await post({...good,[key]:'  '}),400);
 for(const bad of [{email:'bad@'},{format:'xls'},{budget:'0'},{pain:'other'},{note:'x'.repeat(241)},{file:'bytes'}])assert.equal(await post({...good,...bad}),400);
 assert.equal(stub.mock.callCount(),0);
});
test('five accepted, sixth limited',async t=>{
 let n=0,writes=0;
 t.mock.method(Redis,'fromEnv',()=>({eval:()=>++n,set:(key,row)=>{
  assert.match(key,/^bidflat:[a-f0-9-]{36}$/);assert.deepEqual(row,good);writes++;return 'OK';
 }}));
 for(let i=0;i<5;i++)assert.equal(await post(),201);
 assert.equal(await post(),429);assert.equal(writes,5);
});
test('fail closed on storage errors',async t=>{
 const fail=()=>{throw Error('offline')};
 for(const factory of [fail,()=>({eval:fail}),()=>({eval:()=>1,set:fail}),()=>({eval:()=>1,set:()=>null})]){
  const m=t.mock.method(Redis,'fromEnv',factory);
  assert.equal(await post(),503);m.mock.restore();
 }
});
test('throwing body getter returns 400 without Redis',async t=>{
 const stub=t.mock.method(Redis,'fromEnv',()=>{throw Error()});
 let code;
 await handler({method:'POST',headers:{'content-type':'application/json'},get body(){throw SyntaxError()}},
 {setHeader(){},status(n){code=n;return this},json(v){assert.deepEqual(v,{ok:false})}});
 assert.equal(code,400);
 assert.equal(stub.mock.callCount(),0);
});
test('2500ms Redis timeout with one retry returns 503',async t=>{
 const timer=t.mock.method(AbortSignal,'timeout',()=>AbortSignal.abort(new DOMException('Timeout','TimeoutError')));
 const factory=t.mock.method(Redis,'fromEnv',config=>({eval:()=>config.signal().throwIfAborted()}));
 assert.equal(await post(),503);
 assert.deepEqual(factory.mock.calls[0].arguments[0].retry,{retries:1});
 assert.deepEqual(timer.mock.calls[0].arguments,[2500]);
});
test('join sets expiry and returns a private code that deletes only that entry',async t=>{
 let saved,deleted,ttl;
 t.mock.method(Redis,'fromEnv',()=>({
  eval:()=>1,set:(key,row,opts)=>{saved=key;ttl=opts.ex;return 'OK'},
  del:key=>{deleted=key;return 1}
 }));
 const call=async(method,body)=>{
  const res={setHeader(){},status(n){this.code=n;return this},json(data){this.data=data}};
  await handler({method,body,headers:{'content-type':'application/json'}},res);
  return res;
 };
 const join=await call('POST',good);
 assert.equal(join.code,201);
 assert.equal(ttl,31536000);
 assert.equal(saved,'bidflat:'+join.data.deletionCode);
 assert.equal((await call('DELETE',{token:'*'})).code,400);
 assert.equal(deleted,undefined);
 const result=await call('DELETE',{token:join.data.deletionCode});
 assert.equal(result.code,200);
 assert.equal(deleted,saved);
});
