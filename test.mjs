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
