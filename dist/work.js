// Public descriptions only. Omit private repository paths and credentials.
const source = name => 'https://github.com/ThacG/'+name;
const projects = [
  {
    title:'DoubleG Studio', type:'Web', role:'Co-founder · Web development',
    summary:'A game studio website where members can play mini-games and staff can manage Discord bots.',
    problem:'A visitor should be able to try a game straight away. Changing server settings or claiming rewards needs a verified identity.',
    solution:'I built a React site with a guest arcade and a Supabase sign-in flow. The dashboard connects Discord accounts to server roles. A Netlify function handles privileged requests, keeping bot credentials out of the browser.',
    tags:['React','JavaScript','Supabase','Netlify'],site:'https://doubleg.cc',code:source('DoubleG-Website')
  },
  {
    title:'Whisper Desktop', type:'AI', role:'Desktop development · Final-year project rebuild',
    summary:'A Windows app that transcribes a queue of videos locally, even without an internet connection.',
    problem:'Transcribing several recordings by hand meant repeating the same steps for every file. Sending the videos to a remote service would also mean uploading the footage.',
    solution:'I connected a Tkinter interface to FFmpeg and Whisper. Users choose a model, queue files and get a text transcript for each video. The portable Windows build bundles the base model so the first run can work offline on a CPU.',
    tags:['Python','Whisper','PyTorch','FFmpeg'],code:source('Whisper-Project')
  },
  {
    title:'VLCA',type:'Web',role:'Tournament organiser · Web development',
    summary:'A shared pick-and-ban board for competitive Volleyball Legends matches.',
    problem:'In a live draft, both teams need to know who acts next and which choices are still legal. Refreshing the page should never restart a match.',
    solution:'I built the coin flip, pick, ban and swap flows in TypeScript and React. Supabase stores the match state so teams can recover their draft. Admin controls let organisers manage the session.',
    tags:['TypeScript','React','Supabase','PostgreSQL'],site:'https://vlca.net'
  },
  {
    title:'DoubleG AI Studio',type:'AI',role:'Co-founder · Discord automation',
    summary:'Seven Discord bots that help a game studio handle support, moderation and development requests.',
    problem:'A bug report can go to a development team. A private appeal needs a much smaller audience. Putting every request in one queue would expose sensitive conversations.',
    solution:'I configured separate bot roles and built ticket flows around Discord permissions. Staff can claim cases, export transcripts and reopen discussions. Model routing helps manage AI costs, while founders retain approval over spending and merges.',
    tags:['Python','discord.py','Railway','GitHub'],code:source('AI-Game-Studio')
  },
  {
    title:'You Asked For This!',type:'Games',role:'DoubleG · Co-op prototype',
    summary:'A timed supermarket rescue where one teammate can get the entire crew out.',
    problem:'Players can reach the lift at different times. Individual clients could disagree about whether a team made it out before closing.',
    solution:'The Roblox server owns the timer, proximity checks and final result. I separated round rules from the playable floor so they can be tested in Lua. The current prototype uses one supermarket layout with 16 round configurations.',
    tags:['Luau','Rojo','Roblox Studio'],code:source('You-Asked-For-This')
  },
  {
    title:'Anime Ricochet RNG',type:'Games',role:'Independent game · In development',
    summary:'A roguelite about lining up ricochets and drafting upgrades between volleys.',
    problem:'Short runs need room for experimentation, but players also want collecting fighters to matter across sessions.',
    solution:'I separated the design into two loops. Inside an arena, players aim projectiles, draft upgrades and discover fusions. Between runs, the collection gives them a reason to try different combinations. Device testing and balancing are still in progress.',
    tags:['Luau','Roblox Studio','Rojo']
  },
  {
    title:'Raise Chickens',type:'Games',role:'Commission · Team collaboration',
    summary:'Quest tracking and auction interaction design for a shared Roblox game.',
    problem:'An auction needs a clear introduction for new players without slowing down players who already know how to bid.',
    solution:'My contribution focused on the quest tracker and an auction flow with a first-visit introduction. The design uses item-specific starting prices and a variable close time. I worked within the team’s folder structure so changes could be reviewed separately.',
    tags:['Roblox UI','Luau','Rojo']
  },
  {
    title:'Yuki Desktop',type:'AI',role:'Personal experiment · AIRI configuration',
    summary:'A desktop companion experiment combining local inference, voice and screen context.',
    problem:'A conversational model can answer a question about text but needs extra context to discuss what is happening on screen.',
    solution:'I configured AIRI Desktop with Qwen through Ollama and connected an ElevenLabs voice. I tested screen capture and character prompts to explore how much context the assistant needed. AIRI provides the desktop interface and avatar runtime.',
    tags:['AIRI','Ollama','Qwen','ElevenLabs']
  },
  {
    title:'Sword combat sandbox',type:'Games',role:'Gameplay prototype',
    summary:'A practice arena for experimenting with directional movement and three sword styles.',
    problem:'A fast dash is useful for closing distance, but unlimited dashes make timing attacks less important.',
    solution:'I prototyped stamina costs, exhaustion, directional dashes and a soft camera lock. The sandbox lets players switch between katana, odachi and tanto. The Iai attack is the first damage test, with full duelling still to come.',
    tags:['Luau','Roblox Studio']
  },
  {
    title:'Thac.fyi',type:'Web',role:'Personal portfolio · Creative coding',
    summary:'The interactive wire sculpture on this page, drawn from equations in the browser.',
    problem:'How can a visitor turn a knot into a wave without downloading a 3D model or video?',
    solution:'Each shape uses the same 14,080 points. JavaScript moves corresponding points into place, rotates the surface in three dimensions and projects it onto a canvas. Grouping lines by depth reduces drawing calls. Animation stops when the sculpture leaves the screen.',
    tags:['JavaScript','Canvas 2D','CSS','HTML'],code:source('portfolio')
  }
];
const skills=[
  ['TypeScript & JavaScript','I build typed tournament flows, React dashboards and interactive graphics with HTML, CSS and Canvas.',2],
  ['Python','I connect desktop interfaces to local models, process media with FFmpeg and automate Discord workflows with discord.py.',1],
  ['SQL & PostgreSQL','I use Supabase for authentication, relational data and persistent application state across sessions.',0],
  ['Lua & Luau','I build client interfaces, server-controlled game rules and testable modules with Roblox Studio and Rojo.',4],
  ['Development workflow','I use Git and GitHub for version control, Vite for local web development, Netlify for websites and Railway for bots. I use ChatGPT and Codex to explore designs, generate code and troubleshoot implementations.',3]
];
const $=s=>document.querySelector(s);
const arrow='<svg aria-hidden="true"><use href="#out"/></svg>';
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div>';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function cover(i){
  const colours=['#b29aff','#74eccc','#ff9864','#80baff'];
  const art=[
    '<g transform="translate(300 153) skewX(-12)" fill="none" stroke="#eee8ff" stroke-width="25" stroke-linecap="square">'+
      repeat(2,j=>'<path transform="translate('+(j*122-61)+' 0)" d="M37-55H-12Q-52-55-52-12V12Q-52 55-12 55H43V4H10"/>')+'</g>',
    repeat(90,j=>{
      const x=j/89, h=4+Math.pow(Math.sin(x*Math.PI),2)*(30+60*Math.cos(x*19)**2+26*Math.sin(j*45));
      return '<path stroke="#a2ffea" stroke-width="3.2" d="M'+(34+6*j)+' '+(154-h)+'v'+2*h+'"/>';
    }),
    '<g fill="none" stroke="#ffdbbd" stroke-width="3" transform="translate(300 154) rotate(-22)"><circle r="108"/>'+repeat(3,j=>'<g transform="rotate('+120*j+')"><path d="M0 0Q-22-64 42-99M0 0Q44-25 98-45M-3-35Q42-60 77-75"/></g>')+'</g>',
    '<g transform="translate(300 154)">'+repeat(7,j=>'<g transform="rotate('+j*360/7+')"><ellipse rx="38" ry="78" cy="-46" fill="#4088ff12" stroke="#9dd5ff" stroke-width="1.6"/><circle cy="-124" r="6" fill="#d1eeff"/></g>')+'</g>'
  ];
  const c=colours[i];
  return '<div class="cover" aria-hidden="true" style="--shade:'+c+'15"><svg viewBox="0 0 600 308"><defs><radialGradient id="light'+i+'"><stop stop-color="'+c+'" stop-opacity=".32"/><stop offset="1" stop-color="'+c+'" stop-opacity=".02"/></radialGradient></defs><rect width="600" height="308" fill="url(#light'+i+')"/>'+repeat(19,k=>'<path d="M0 '+k*18+'H600M'+k*34+' 0v308" stroke="'+c+'" opacity=".08"/>')+art[i]+'</svg></div>';
}
const modal=$('dialog');
function show(i){
  const p=projects[i];
  $('article').innerHTML='<div class="mono">'+p.role+'</div><h2 id="title">'+p.title+'</h2><p>'+p.summary+'</p><h3>The challenge</h3><p>'+p.problem+'</p><h3>My approach</h3><p>'+p.solution+'</p>'+tags(p)+
    '<div class="actions">'+(p.site?'<a class="btn primary" href="'+p.site+'">Visit site '+arrow+'</a>':'')+(p.code?'<a class="btn" href="'+p.code+'">View source '+arrow+'</a>':'')+'</div>';
  modal.showModal();modal.scrollTop=0;
}
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function render(filter){
  document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter));
  $('#projects').replaceChildren();$('#more').replaceChildren();
  projects.forEach((p,i)=>{
    if(filter!=='All'&&p.type!==filter)return;
    const el=document.createElement('button');
    el.className=i<4?'card':'row';
    el.innerHTML=i<4?cover(i)+'<h3>'+p.title+arrow+'</h3><p>'+p.summary+'</p>'+tags(p):
      '<h3>'+p.title+'</h3><span class="mono">'+p.type+'</span>'+arrow;
    el.onclick=()=>show(i);
    $(i<4?'#projects':'#more').append(el);
  });
}
for(const type of ['All','Web','AI','Games']){
  const b=document.createElement('button');b.textContent=type;b.onclick=()=>render(type);$('.filters').append(b);
}
render('All');
for(const [name,desc,i] of skills){
  const row=document.createElement('div');row.className='skill';
  row.innerHTML='<h3>'+name+'</h3><div><p>'+desc+'</p><button>'+projects[i].title+' ↗</button></div>';
  row.querySelector('button').onclick=()=>show(i);
  $('#stack').append(row);
}
function toggle(open){
  $('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>toggle(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('.email').textContent.trim());$('#copy').textContent='Copied ✓'}
  catch{const r=document.createRange();r.selectNodeContents($('.email'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('#copy').textContent='Selected'}
  setTimeout(()=>$('#copy').textContent='Copy email',1800);
};
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',minute:'2-digit'});
function updateTime(){$('time').textContent=clock.format(new Date())}
updateTime();setInterval(updateTime,10000);
