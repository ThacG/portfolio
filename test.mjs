import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {notes} from './src/notes.mjs';
import contact from './netlify/functions/contact.mjs';
import activity from './netlify/functions/activity.mjs';
test('All project pages, local links and SEO metadata',()=>{
 assert.equal(notes.length,10);
 for(const path of ['',...notes.map(([slug])=>'projects/'+slug+'/')]){
  const html=readFileSync('dist/'+path+'index.html','utf8');
  assert.ok(html.includes('rel="canonical" href="https://thac.fyi/'+path+'"'));
  for(const [,link] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) assert.ok(existsSync('dist'+link),link);
  assert.ok(html.includes('og:image'));
  assert.ok(!html.includes('gmail.com'));
 }
});
test('Contact form validation, Turnstile and delivery with mocked providers',async t=>{
 process.env.RESEND_API_KEY='test';
 process.env.TURNSTILE_SECRET='test';
 const calls=[];
 let valid=false;
 t.mock.method(global,'fetch',async (url,options)=>{
  calls.push({url,options});
  return url.includes('siteverify')?Response.json({success:valid,hostname:'thac.fyi',action:'contact'}):Response.json({id:'test'});
 });
 const data={name:'Test',email:'test@example.org',message:'Example',token:'demo',receipt:true};
 const send=async (args={},origin='https://thac.fyi')=> (await contact(new Request('https://thac.fyi/api/contact',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({...data,...args})}))).status;
 assert.equal(await send({},'https://example.org'),403);
 assert.equal(await send({website:'bot'}),400);
 assert.equal(await send({email:'test@example.org,spam@example.org'}),400);
 assert.equal(await send({message:' '}),400);
 assert.equal(calls.length,0);
 assert.equal(await send(),403);
 assert.equal(calls.length,1);
 valid=true;
 assert.equal(await send(),200);
 const main=JSON.parse(calls[2].options.body);
 assert.deepEqual(main.to,['hello@thac.fyi']);
 assert.equal(main.reply_to,data.email);
 const receipt=JSON.parse(calls[3].options.body);
 assert.deepEqual(receipt.to,[data.email]);
 assert.ok(!receipt.text.includes(data.message));
 assert.equal(await send({receipt:false}),200);
 assert.equal(calls.length,6);
});
test('Only selected GitHub metadata can appear in activity',async t=>{
 t.mock.method(global,'fetch',async ()=>Response.json([{sha:'a'.repeat(40),commit:{committer:{date:'2026-12-01',email:'test@example.org'}}}]));
 const items=await (await activity({method:'GET'})).json();
 assert.equal(items.length,5);
 assert.deepEqual(Object.keys(items[0]),['name','sha','date']);
});
import {runInNewContext} from 'node:vm';

test('Wireframe parks during scrolling, resumes once and respects pause and visibility',()=>{
 const listeners={},elements={'#motion':{setAttribute(){}},'#form':{},'#change':{}};
 let resize,intersect,draws=0,segments=0,next=0;
 const frames=new Map(),timeouts=new Map();
 const ctx={setTransform(){},clearRect(){draws++;segments=0},fillRect(){},stroke(){}};
 const canvas=elements['#shape']={getContext:()=>ctx};
 const window={addEventListener:(name,fn)=>listeners[name]=fn};
 runInNewContext(readFileSync('dist/sculpture.js','utf8'),{
  document:{...window,querySelector:s=>elements[s],documentElement:{dataset:{}}},
  window,devicePixelRatio:3,matchMedia:()=>({matches:false}),
  Path2D:class{moveTo(){} lineTo(){segments++}},
  ResizeObserver:class{constructor(fn){resize=fn} observe(){}},
  IntersectionObserver:class{constructor(fn){intersect=fn} observe(){}},
  requestAnimationFrame:cb=>{frames.set(++next,cb);return next},
  cancelAnimationFrame:id=>frames.delete(id),
  setTimeout:cb=>{timeouts.set(++next,cb);return next},
  clearTimeout:id=>timeouts.delete(id)
 });
 function flush(queue,t){
  const current=[...queue.values()];queue.clear();
  for(const fn of current)fn(t);
 }
 resize([{contentRect:{width:390,height:350}}]);
 intersect([{isIntersecting:true}]);
 flush(frames,100);
 assert.equal(canvas.width,585);
 assert.equal(segments,10560);
 const before=draws;
 for(let i=1;i<=120;i++){listeners.scroll();flush(frames,100+i*1000/120)}
 assert.equal(draws,before);
 assert.equal(timeouts.size,1);
 flush(timeouts);flush(frames,1300);
 assert.equal(draws,before+1);
 elements['#motion'].onclick();
 flush(frames,1400);
 assert.equal(frames.size,0);
 elements['#motion'].onclick();
 resize([{contentRect:{width:700,height:550}}]);
 assert.equal(segments,21120);
 for(const label of ['Bloom','Wave','Orbit','Shell','Knot']){
  elements['#change'].onclick();flush(frames,1500);
  assert.equal(elements['#form'].textContent,label);
 }
 intersect([{isIntersecting:false}]);
 assert.equal(frames.size,0);
});
