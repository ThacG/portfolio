(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const theme=()=>{
 const root=document.documentElement;
 root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
 try{localStorage.setItem('thac-theme',root.dataset.theme)}catch{}
 window.dispatchEvent(new Event('themechange'));
};
$('#theme').onclick=theme;
function toggle(open){
 $('#links').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>toggle(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)});
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',minute:'2-digit'});
function updateTime(){$('time').textContent=clock.format(new Date())}
updateTime();setInterval(updateTime,15000);
const palette=$('#palette'),query=$('#query'),reply=$('#reply'),opts=all('#options>*');
const search=()=>{
 const q=query.value.trim().toLowerCase();
 reply.textContent='';
 opts.forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q));
 if(opts.every(el=>el.hidden))reply.textContent='No matches. Try projects or whoami.';
};
function openPalette(){
 if(palette.open)return palette.close();
 query.value='';search();palette.showModal();query.focus();
 reply.textContent='Type a command or search for a project.';
}
$('#search').onclick=$('.terminal').onclick=openPalette;
$('.close').onclick=()=>palette.close();
palette.onclick=e=>{if(e.target===palette||e.target.closest('a'))palette.close()};
query.oninput=search;
opts.forEach(el=>{
 if(!el.dataset.cmd)return;
 el.onclick=()=>{
  const cmd=el.dataset.cmd;
  if(cmd==='whoami'||cmd==='theme'){
   if(cmd==='theme')theme();
   reply.textContent=cmd==='whoami'?'Thac · Software developer in Singapore. Co-founder of DoubleG Studio. Available for full-time roles.':'Theme switched.';
   query.select();return;
  }
  palette.close();location.href='/#'+(cmd==='projects'?'work':cmd);
 };
});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}
 if(e.key==='Escape')toggle(false);
 if(!palette.open)return;
 const choices=opts.filter(el=>!el.hidden);
 if(e.key==='Enter'&&e.target===query){e.preventDefault();choices[0]?.click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();
  const list=[query,...choices], i=list.indexOf(document.activeElement);
  list[(i+list.length+(e.key==='ArrowUp'?-1:1))%list.length].focus();
 }
});
if(!reduce.matches){
 const observe=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('enter');observe.unobserve(e.target)}
 }),{threshold:0.04});
 all('.section,.demo').forEach(x=>observe.observe(x));
 if(matchMedia('(pointer:fine)').matches)all('.btn,.card').forEach(el=>{
  el.onpointermove=e=>{
   const box=el.getBoundingClientRect(),x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
   const photo=el.querySelector('.cover');
   if(photo)photo.style.transform='perspective(850px) rotateY('+x*9+'deg) rotateX('+(-y*9)+'deg)';
   else el.style.translate=x*7+'px '+y*7+'px';
  };
  el.onpointerleave=()=>{el.style.translate='';const photo=el.querySelector('.cover');if(photo)photo.style.transform=''};
 });
}
if(!$('#work'))return;
const filters=all('.filters button');
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',b===btn));
 all('[data-type]').forEach(a=>a.hidden=btn.textContent!=='All'&&btn.textContent!==a.dataset.type);
 $('#projects').hidden=!$('.card:not([hidden])');
});
const groups=[
 ['TypeScript','Typed match state, live subscriptions and draft phases in React.',2],
 ['JavaScript','Canvas geometry, keyboard commands and progressive UI in this portfolio.',9],
 ['Python','Batch processing with Whisper, Tkinter and FFmpeg on Windows.',1],
 ['Lua & Luau','Server-side round rules, client prompts and tests independent of Studio.',4],
 ['SQL','PostgreSQL migrations and persistent tournament data with Supabase.',2],
 ['React','Account linking, protected dashboard routes and guest play.',0],
 ['HTML & CSS','Semantic pages, responsive grids, theme variables and reduced-motion support.',9],
 ['Tailwind CSS','Utility classes for responsive spacing and layouts in web projects. See my web work.',2],
 ['Node.js','Server-side form validation and transactional mail in Netlify Functions.',9],
 ['AI tools','I use ChatGPT and Codex to draft code, compare designs and troubleshoot. I use local models through Ollama for desktop experiments.',7],
 ['Deployment','GitHub for version control, Netlify for web deployment, Railway for bot services and Cloudflare for DNS.',3],
 ['Rojo','Syncing Roblox projects from source control while keeping server and client modules separate.',4]
];
const projectLinks=all('#options a[href^="/projects/"]').slice(1);
groups.forEach(([name,desc,i],n)=>{
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed','false');
 $('#technologies').append(b);
 b.onclick=()=>{
  all('#technologies button').forEach(el=>el.setAttribute('aria-pressed',el===b));
  const p=projectLinks[i];
  $('#evidence').innerHTML='<div class="mono">In practice</div><h3>'+name+'</h3><p>'+desc+'</p><a href="'+p.pathname+'">'+p.textContent+' ↗</a>';
 };
 if(n===0)b.click();
});
const projects=['portfolio','DoubleG-Website','Whisper-Project','AI-Game-Studio','You-Asked-For-This'];
async function activity(){
 const el=$('#activity');
 el.innerHTML=projects.map(name=>'<a target="_blank" rel="noopener" href="https://github.com/ThacG/'+name+'">'+name+' ↗</a>').join('');
 try{
  const res=await fetch('/api/activity');
  if(!res.ok)return;
  const recent=(await res.json()).filter(e=>projects.includes(e.name)&&/^[a-f0-9]{40}$/.test(e.sha));
  const date=new Intl.DateTimeFormat('en-SG',{day:'numeric',month:'short',year:'numeric'});
  if(recent.length)el.innerHTML=recent.map(e=>'<a href="https://github.com/ThacG/'+e.name+'/commit/'+e.sha+'"><b>'+e.name+'</b><span>'+e.sha.slice(0,7)+'</span><small>'+date.format(new Date(e.date))+' ↗</small></a>').join('');
 }catch{}
}
const lazy=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){activity();lazy.disconnect()}},{rootMargin:'500px'});
lazy.observe($('#activity'));
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('hello@thac.fyi');$('#copy').textContent='Copied ✓'}
 catch{$('#copy').textContent='Select email';const r=document.createRange();r.selectNodeContents($('.email'));window.getSelection().removeAllRanges();window.getSelection().addRange(r)}
 setTimeout(()=>$('#copy').textContent='Copy email',1700);
};
const form=$('#enquiry'),feedback=form.querySelector('output'),submit=form.querySelector('button');
let widget,ready=false;
function loadCheck(){
 if(ready||location.hostname!=='thac.fyi')return;
 ready=true;
 const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
 const fail=()=>feedback.textContent='The spam check could not load. Email hello@thac.fyi directly.';
 script.onerror=fail;
 script.onload=()=>{widget=turnstile.render('#security',{sitekey:'0x4AAAAAAHD9_7V0z5WZJaRh',action:'contact',size:'flexible',theme:'auto',callback:()=>feedback.textContent='','error-callback':fail})};
 document.head.append(script);
}
form.addEventListener('focusin',loadCheck);
form.onsubmit=async e=>{
 e.preventDefault();loadCheck();
 if(location.hostname!=='thac.fyi'){feedback.textContent='Email delivery runs on thac.fyi. Use the email link here.';return}
 const token=widget!==undefined&&turnstile.getResponse(widget);
 if(!token){feedback.textContent='Finish the spam check, then press Send again.';return}
 const values=Object.fromEntries(new FormData(form));
 submit.disabled=true;feedback.textContent='Sending…';
 try{
  const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,receipt:values.receipt==='on',token})});
  if(!res.ok||!(await res.json()).success)throw Error();
  form.reset();feedback.textContent='Thanks. Your message was submitted.';
 }catch{feedback.textContent='Delivery could not be confirmed. Please email hello@thac.fyi directly.'}
 finally{submit.disabled=false;turnstile.reset(widget)}
};
})();
