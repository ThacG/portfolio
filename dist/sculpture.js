(()=>{
// Build five closed surfaces. Each vertex shares a grid index across shapes.
const canvas = document.querySelector('#shape');
const ctx = canvas.getContext('2d');
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const {sin, cos, PI} = Math;
const tau = PI*2, rows = 220, cols = 64, count = rows*cols;
function centre(t) {
  return [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.32*sin(3*t)];
}
function vertex(t,v,k) {
  if(k===3){
    const radius=2.18+.8*cos(v+4*t);
    return [radius*cos(t),radius*sin(t),.87*sin(v+4*t)+.85*cos(2*t)];
  }
  if(k===4){
    const r=1.5+.96*cos(v), a=t*2;
    return [r*cos(a)+.65*cos(t),r*sin(a)+.65*sin(t),1.28*sin(t)+sin(v)];
  }
  if(k===1) {
    const r=2.78+.29*cos(6*t+3*v);
    return [r*cos(t)*sin(v),r*sin(t)*sin(v),r*cos(v)];
  }
  if(k===2) {
    const a=2.15+.94*cos(v);
    return [1.12*a*cos(t),a*sin(t),1.18*sin(3*t)+.95*sin(v)];
  }
  // Perpendicular frame along a trefoil curve.
  const [x,y,z]=centre(t);
  const [a,b,c]=centre(t+.001).map((p,i)=>p-[x,y,z][i]);
  const h=Math.hypot(a,b), l=Math.hypot(a,b,c);
  const u=.86*cos(v), w=.86*sin(v);
  return [x-b*u/h-a*c*w/(h*l),y+a*u/h-b*c*w/(h*l),z+w*h/l];
}
const surfaces=[];
function surface(k){
  return surfaces[k]??=Array.from({length:count},(_,i)=>
    vertex(Math.floor(i/cols)*tau/rows,i%cols*tau/cols,k));
}
const points=surface(0).map(p=>p.slice());
const dust=Array.from({length:470},()=>[Math.random(),Math.random(),Math.random()]);
let yaw=-.25, pitch=.36, rotation=-.51, current=0, paused=reduced.matches;
let drag, visible=false, frame=0, previous=0, blending=0;
const X=new Float32Array(count),Y=new Float32Array(count),Z=new Float32Array(count);
let width=0,height=0,step=1,scrollTimer=0;
function draw(){
  const scale=Math.min(width*.12,height*.107);
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle='#a0ffdf';
  for(const [u,v,d] of dust){
    ctx.globalAlpha=d*d*.66;
    ctx.fillRect(width*(u+.014*cos(yaw+v*20)),height*(v+.016*sin(yaw+u*22)),1.45*d,1.45*d);
  }
  const s=sin(yaw),c=cos(yaw),a=sin(pitch),b=cos(pitch),f=cos(rotation),g=sin(rotation);
  for(let i=0;i<count;i++){
    const p=points[i];
    if(blending){
      const target=surfaces[current][i];
      for(let j=0;j<3;j++) p[j]+=(target[j]-p[j])*(blending===1?1:.15);
    }
    const x=p[0]*c+p[2]*s, z=p[2]*c-p[0]*s, y=p[1]*b-z*a;
    Z[i]=p[1]*a+z*b;
    const size=scale*(1+Z[i]*.035);
    X[i]=width*.51+(x*f-y*g)*size;
    Y[i]=height*.46+(x*g+y*f)*size;
  }
  if(blending) blending--;
  const light=document.documentElement.dataset.theme==='light';
  ctx.globalCompositeOperation=light?'multiply':'lighter';
  ctx.globalAlpha=1;
  // Batch longitudinal and transverse wires by depth.
  const paths=Array.from({length:16},()=>new Path2D());
  for(let row=0;row<rows;row+=step){
   for(let i=row*cols;i<(row+1)*cols;i++){
    const k=Math.min(7,Math.max(0,Math.floor(Z[i]*1.35+4)));
    // Sample every other ring on compact screens.
    const next=(i+step*cols)%count;
    paths[k].moveTo(X[i],Y[i]); paths[k].lineTo(X[next],Y[next]);
    if(row%(2*step)===0){
      const j=i%cols===cols-1?i-cols+1:i+1;
      paths[k+8].moveTo(X[i],Y[i]); paths[k+8].lineTo(X[j],Y[j]);
    }
   }
  }
  paths.forEach((path,i)=>{
    const t=(i%8)/7;
    ctx.lineWidth=(i<8?.88:.58)*Math.min(1.25,scale/55+.22);
    ctx.strokeStyle=light?'rgba(0,110,89,'+(.08+.49*t*t)+')':'rgba('+Math.floor(22+86*t)+',255,'+Math.floor(202+20*t)+','+((.065+.56*t*t)*(i<8?1:.56))+')';
    ctx.stroke(path);
  });
  ctx.fillStyle=light?'#087c65':'#acfde8';
  for(let i=0;i<count;i+=7*step){
    const d=.95+.17*Z[i];
    ctx.globalAlpha=Math.min(1,d*d*.48);
    ctx.fillRect(X[i],Y[i],d,d);
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function schedule(){
  if(!frame && !scrollTimer && visible && width && height && !document.hidden)frame=requestAnimationFrame(tick);
}
function tick(now){
  frame=0;
  if(!visible || document.hidden || scrollTimer)return;
  // Limit idle rotation independently of the display refresh rate.
  if(!paused && !drag && !blending && now-previous<1000/30-1){
    schedule();return;
  }
  if(!paused && !drag)yaw+=Math.min(50,now-previous)*.00019;
  previous=now;
  draw();
  if((!paused && !drag)||blending)schedule();
}
new ResizeObserver(([entry])=>{
  ({width,height}=entry.contentRect);
  if(!width||!height)return;
  step=width<500?2:1;
  const d=Math.min(devicePixelRatio,1.5);
  canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);
  ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
  draw();schedule();
}).observe(canvas);
function stop(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;
}
function resume(){
  scrollTimer=0;
  schedule();
}
window.addEventListener('scroll',()=>{
  if(!scrollTimer && (!visible || (paused && !blending && !frame)))return;
  stop();
  clearTimeout(scrollTimer);
  scrollTimer=setTimeout(resume,160);
},{passive:true});
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(visible)schedule();else stop();
}).observe(canvas);
document.addEventListener('visibilitychange',schedule);
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drag=[e.clientX,e.clientY,yaw,pitch];
};
canvas.onpointermove=e=>{
  if(!drag)return;
  yaw=drag[2]+(e.clientX-drag[0])*.012;
  pitch=drag[3]-(e.clientY-drag[1])*.012;schedule();
};
canvas.onlostpointercapture=()=>{drag=null;schedule()};
canvas.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  yaw+=e.key==='ArrowRight'?.18:e.key==='ArrowLeft'?-.18:0;
  pitch+=e.key==='ArrowUp'?.18:e.key==='ArrowDown'?-.18:0;schedule();
};
function sync(){
  motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');
  motion.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(paused?'M7 4l12 8-12 8Z':'M8 5v14M16 5v14')+'"/></svg>';
  schedule();
}
motion.onclick=()=>{paused=!paused;sync()};
reduced.onchange=()=>{paused=reduced.matches;sync()};
document.querySelector('#change').onclick=()=>{
  current=(current+1)%5;
  surface(current);
  document.querySelector('#form').textContent=['Knot','Bloom','Wave','Orbit','Shell'][current];
  blending=reduced.matches?1:32;schedule();
};
sync();

window.addEventListener("themechange",schedule);
})();
