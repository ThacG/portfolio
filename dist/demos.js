(()=>{
const $=s=>document.querySelector(s),box=$('.sandbox'),slug=$('#demo').dataset.id;
const id=(s)=>box.querySelector(s);
const buttons=names=>'<div class="choices">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div>';
const flow=[...document.querySelectorAll('.flow button')];
flow.forEach(b=>b.onclick=()=>{
 flow.forEach(x=>x.setAttribute('aria-pressed',x===b));
 $('#explain').textContent=b.dataset.note;
});
if(['chickens','ricochet'].includes(slug)){
 box.append($('.flow'),$('#explain'));$('#flow').hidden=true;
}
if(slug==='doubleg'){
 const screens=[
  ['Homepage','studio-v2.jpg','/','The studio homepage brings the game trailer, arcade and community into one place.'],
  ['Contract Lab','arcade.jpg','/lab','Choose a task, target, location, threat and twist to build a playable contract.'],
  ['AI Crew','teamshot.jpg','/crew','Explore seven Discord assistants, hear their voices and see which commands each one handles.']
 ];
 box.innerHTML=buttons(screens.map(s=>s[0]))+'<div class="frame"><img width="1348" height="926" decoding="async"></div><p aria-live="polite"></p><a class="external" target="_blank" rel="noopener"></a>';
 const choices=box.querySelectorAll('button');
 // example doubleg
 function preview(index){
  const [title,image,path,summary]=screens[index];
  id('img').src='/media/'+image;
  id('img').alt='DoubleG Studio — '+title;
  id('p').textContent=summary;
  id('a').href='https://doubleg.cc'+path;
  id('a').textContent='Open '+title+' ↗';
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 }
 // end
 choices.forEach((b,i)=>b.onclick=()=>preview(i));
 preview(0);
}
if(slug==='whisper'||slug==='yuki'){
 const isWhisper=slug==='whisper';
 box.innerHTML='<div class="sound">'+Array.from({length:70},(_,i)=>'<i style="height:'+(10+Math.abs(66*Math.sin(i*.17)*Math.cos(i*2.2)))+'%"></i>').join('')+'</div><audio controls preload="metadata" src="/media/yuki.mp3"></audio><div id="transcript"></div><p>'+(isWhisper?'Sample playback with a prepared transcript. The Windows app performs the actual transcription locally.':'Original character voice generated with ElevenLabs. This is a recorded sample of Yuki.')+'</p>';
 const audio=id('audio'),bars=box.querySelectorAll('i');
 const cues=[[0,'Hi, I’m Yuki.'],[1.6,'Your code compiled on the first try.'],[4,'Should I be worried?']];
 id('#transcript').innerHTML=cues.map(([,line])=>'<button>'+line+'</button>').join(' ');
 const lines=box.querySelectorAll('#transcript button');
 lines.forEach((b,i)=>b.onclick=()=>{audio.currentTime=cues[i][0];audio.play()});
 // example whisper
 audio.ontimeupdate=()=>{
  const t=audio.currentTime;
  const active=cues.findLastIndex(([start])=>start<=t);
  lines.forEach((line,i)=>line.classList.toggle('spoken',i===active));
  bars.forEach((bar,i)=>bar.classList.toggle('spoken',i/bars.length<t/audio.duration));
 };
 // end
}
if(slug==='vlca'){
 const players=['Kazana','Yogan','Akari','Encho','Mikage','The Twins'];
 const turns=['Mint bans','Blue bans','Mint picks','Blue picks'];
 let draft=[];
 box.innerHTML='<p>Play both teams in this short sample draft. A style can only be used once.</p><h3 id="turn" aria-live="polite"></h3>'+buttons(players)+'<ol></ol><button class="btn">Reset draft</button><details><summary>View the tournament bracket</summary><img src="/media/tournament-v2.jpg" alt="VLCA bracket with 16 teams"></details>';
 const choices=box.querySelectorAll('.choices button');
 // example vlca
 function pick(name){
   if(draft.includes(name)||draft.length===turns.length)return;
   draft.push(name);
   render();
 }
 // end
 function render(){
  id('#turn').textContent=turns[draft.length]||'Draft complete';
  id('ol').innerHTML=draft.map((n,i)=>'<li>'+turns[i]+' '+n+'</li>').join('');
  choices.forEach(b=>b.disabled=draft.includes(b.textContent)||draft.length===4);
 }
 choices.forEach(b=>b.onclick=()=>pick(b.textContent));
 id('.btn').onclick=()=>{draft=[];render()};render();
}
if(slug==='ai-studio'){
 const routes={'Bug report':'Support staff','Appeal':'Moderators','Business enquiry':'Founders'};
 box.innerHTML='<p>Local Discord simulation · No messages leave this page.</p>'+buttons(Object.keys(routes))+'<div class="chat" aria-live="polite"></div>';
 // example ai-studio
 function route(type){
  const team=routes[type];
  id('.chat').innerHTML='<b>You</b> /new '+type+
   '<hr><b>Studio bot</b> Private ticket opened. Assigned to '+team+
   '.<br><button class="btn">Claim as staff</button>';
 }
 // end
 box.querySelectorAll('.choices button').forEach(b=>b.onclick=()=>{
  route(b.textContent);const action=id('.chat button');
  action.onclick=()=>{action.textContent='Close ticket';action.onclick=()=>{action.replaceWith('Ticket closed · Transcript ready for staff.')}};
 });id('.choices button').click();
}
if(slug==='contracts'){
 box.innerHTML='<p>Illustrative contract generator · The playable prototype currently uses the supermarket.</p><div class="chat" aria-live="polite"></div><button class="btn primary">Roll contract ↻</button>';
 // example contracts
 const choose=items=>items[Math.floor(Math.random()*items.length)];
 function roll(){
   const bird=choose(['chicken','duck']);
   const rule=choose(['avoid red tiles','stay together','take the long route']);
   return 'Catch the '+bird+', '+rule+' and return in '+choose([30,45,60])+' seconds.';
 }
 // end
 id('button').onclick=()=>{let next=roll();if(next===id('.chat').textContent)next=roll();id('.chat').textContent=next};
 id('button').click();
}
if(slug==='combat'){
 box.innerHTML='<p>Moves share a single stamina pool. Try a dash followed by two attacks.</p><progress max="100" value="100"></progress><h3 aria-live="polite">100 / 100</h3>'+buttons(['Dash −25','Iai −40','Rest +35','Reset']);
 let stamina=100;
 // example combat
 function move(cost){
   if(cost>stamina)return 'Exhausted · rest first';
   stamina=Math.min(100,stamina-cost);
   return stamina+' / 100';
 }
 // end
 box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  id('h3').textContent=move([25,40,-35,-100][i]);
  id('progress').value=stamina;
 });
}
if(slug==='portfolio'){
 box.innerHTML='<canvas id="inspect" width="900" height="380" aria-label="Trefoil centre line projected from three dimensions"></canvas><label>Rotation <input type="range" min="0" max="360" value="35"></label><p>Drag the slider to reveal the curve inside the homepage sculpture. Each of its 220 rings contains 64 points.</p><a href="/#top" class="external">Try all five surfaces ↗</a>';
 const canvas=id('canvas'),ctx=canvas.getContext('2d');
 // example portfolio
 function centre(t){
  return [Math.sin(t)+2*Math.sin(2*t),
          Math.cos(t)-2*Math.cos(2*t),
          -1.32*Math.sin(3*t)];
 }
 // end
 id('input').oninput=()=>{
  const a=id('input').value*Math.PI/180;
  ctx.clearRect(0,0,900,380);
  for(let i=0;i<220;i++){
   const [x,y,z]=centre(i*Math.PI/110);
   ctx.beginPath();ctx.arc(450+(x*Math.cos(a)+z*Math.sin(a))*61,210+y*55,6+z*2,0,7);
   ctx.strokeStyle='#76ffd6';ctx.stroke();
  }
 };id('input').oninput();
}
})();
