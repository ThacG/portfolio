// Only production receives the credentials. Neither API key is exposed to clients.
export const config = { path: '/api/contact', rateLimit: {
  windowLimit: 4, windowSize: 120, aggregateBy: ['ip','domain']
}};
const origin='https://thac.fyi';
const address='hello@thac.fyi';
const json=(status,success=false)=>Response.json({success},{status,headers:{'Cache-Control':'no-store'}});
export default async function contact(req) {
  if(req.method!=='POST') return json(405);
  if(req.headers.get('origin')!==origin || !req.headers.get('content-type')?.startsWith('application/json'))return json(403);
  const key=process.env.RESEND_API_KEY, secret=process.env.TURNSTILE_SECRET;
  if(!key||!secret)return json(503);
  if(Number(req.headers.get('content-length'))>16000)return json(413);
  let data;
  try {
    const raw=await req.text();
    if(raw.length>16000)return json(413);
    data=JSON.parse(raw);
  } catch{return json(400)}
  if(!data||data.website||!['name','email','message','token'].every(k=>typeof data[k]==='string'&&data[k].trim()))return json(400);
  const {name,email,message,token}=data;
  if(name.length>80||/[\r\n<>]/.test(name)||email.length>254||!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||message.length>3000||token.length>2048)return json(400);
  try {
    const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',body:new URLSearchParams({secret,response:token}),signal:AbortSignal.timeout(5000)
    });
    const proof=await verify.json();
    if(!verify.ok||!proof.success||proof.hostname!=='thac.fyi'||proof.action!=='contact')return json(403);
    const send=async payload=>{
      const response=await fetch('https://api.resend.com/emails',{
        method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
        body:JSON.stringify({from:'Thac <'+address+'>',...payload}),signal:AbortSignal.timeout(7000)
      });
      return response.ok;
    };
    if(!await send({to:[address],reply_to:email,subject:'Portfolio enquiry from '+name,text:name+' <'+email+'>\n\n'+message}))return json(502);
    // Fixed receipt copy prevents relaying visitor-supplied links to other inboxes.
    if(data.receipt===true&&email.toLowerCase()!==address){
      await send({to:[email],reply_to:address,subject:'Your message to Thac',text:'Thanks for getting in touch through thac.fyi. Your message was submitted. You can reply here to add anything.\n\nThac\nhttps://thac.fyi'}).catch(()=>false);
    }
    return json(200,true);
  } catch{return json(502)}
}
