import {spawn,execFileSync} from 'node:child_process';
import {mkdtempSync,readdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
const dir=mkdtempSync(tmpdir()+'/dei-smoke-'),env={...process.env,DEI_DATA_DIR:dir,PORT:'39121'};
execFileSync(process.execPath,['setup.mjs'],{env});
const pins=Object.fromEntries(readFileSync(dir+'/'+readdirSync(dir).find(x=>x.endsWith('.pins.txt')),'utf8').trim().split('\n').slice(1).map(x=>x.split('\t')));
const s=spawn(process.execPath,['server.mjs'],{env,stdio:['ignore','pipe','inherit']});
try{
await new Promise((resolve,reject)=>{s.stdout.once('data',resolve);s.once('error',reject);s.once('exit',reject);});
const base='http://127.0.0.1:39121/api/';
async function call(p,b,cookie='',status=200){const r=await fetch(base+p,{headers:{'Content-Type':'application/json',Cookie:cookie},...(b===undefined?{}:{method:'POST',body:JSON.stringify(b)})});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return [d,r.headers.get('set-cookie')?.split(';')[0]]}
async function login(username){const [u,c]=await call('login',{username,pin:pins[username]});assert.equal(u.temporary,true);await call('articles',undefined,c,403);await call('pin',{old:pins[username],pin:pins[username]==='531824'?'531825':'531824'},c);return c}
const owner=await login('irem'),rep=await login('zeynep'),review=await login('mithat'),unselected=await login('sanem'),lead=await login('hale');
const data={titleTR:'Test',titleEN:'Test EN',textTR:'Özet',textEN:'Summary',type:'announcement',target:'Rehber',featured:true};
let [a]=await call('articles',{data,reviewers:['mithat']},rep);
await call('transition',{id:a.id,revision:a.revision,action:'publish'},rep,403);
[a]=await call('transition',{id:a.id,revision:a.revision,action:'submit'},rep);
await call('transition',{id:a.id,revision:a.revision,action:'approve'},unselected,404);
[a]=await call('transition',{id:a.id,revision:a.revision,action:'approve'},review);assert.equal(a.status,'lead');
[a]=await call('transition',{id:a.id,revision:a.revision,action:'approve'},lead);assert.equal(a.status,'final');
assert(!(await call('public'))[0].some(x=>x.id===a.id));
[a]=await call('transition',{id:a.id,revision:a.revision,action:'publish'},owner);assert.equal(a.status,'published');
assert((await call('public'))[0].some(x=>x.id===a.id));
const old=a;[a]=await call('articles',{id:a.id,revision:a.revision,data:{...data,titleTR:'New draft'},reviewers:['mithat']},owner);
assert.equal((await call('public'))[0].find(x=>x.id===a.id).titleTR,'Test');
await call('transition',{id:a.id,revision:old.revision,action:'submit'},owner,409);
console.log('PASS: isolated accounts, new PIN, role checks, selected approvals, Hale, publish, prior live snapshot, stale revision.');
}finally{s.kill();await new Promise(r=>s.once('exit',r));rmSync(dir,{recursive:true,force:true});}
