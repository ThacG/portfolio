const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export function cover(i){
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
