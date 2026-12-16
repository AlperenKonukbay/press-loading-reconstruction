'use strict';
const measuredLoads=[[251.5, 315.96], [371.16, 198.6], [404.61, 165.8], [414.71, 155.95], [423.14, 147.58], [427.48, 141.25], [430.57, 131.7], [429.22, 139.5], [418.14, 158.06], [412.03, 163.65], [424.53, 161.11], [424.24, 159.48], [419.11, 160.07], [433.32, 156.41], [426.29, 156.19], [416.64, 156.75], [437.23, 140.47], [456.78, 130.89], [435.99, 143.51], [413.7, 152.91], [416.41, 144.08], [447.52, 123.41], [427.86, 144.58], [395.75, 175.61], [363.31, 206.51], [336.11, 231.88], [325.93, 238.0], [332.19, 230.49], [336.42, 230.1], [356.61, 209.82], [382.12, 189.06], [386.65, 193.37], [383.11, 198.89], [383.91, 199.69], [379.44, 196.12], [378.71, 195.22], [379.04, 194.87], [379.47, 194.44], [379.96, 193.96], [379.42, 193.77], [379.98, 193.23], [380.56, 192.09], [383.51, 190.25], [384.45, 189.5], [384.75, 189.83], [389.83, 192.46], [386.78, 192.35], [382.5, 186.66], [368.82, 193.53], [348.77, 215.49], [338.47, 224.37], [314.52, 247.39], [322.13, 242.39], [355.48, 212.77], [391.17, 180.66], [414.76, 159.57], [367.94, 204.34], [457.03, 114.75], [531.4, 15.18], [434.72, 137.22], [434.65, 154.5], [430.57, 153.05], [424.74, 153.8], [428.91, 150.95], [432.01, 147.11], [442.39, 139.2], [463.5, 124.07], [447.98, 135.06], [425.87, 150.01], [405.06, 162.86], [387.88, 172.85], [394.25, 171.4], [403.12, 168.11], [406.58, 165.87], [413.65, 160.06], [423.34, 151.74], [440.45, 135.82], [470.79, 106.17], [459.83, 116.72], [432.98, 142.31], [401.86, 171.78], [371.14, 200.62], [344.65, 225.27], [323.18, 245.59], [303.81, 264.93], [283.65, 284.8], [263.67, 304.4], [244.16, 323.51], [226.76, 339.81], [230.43, 328.94], [229.4, 332.66], [215.6, 357.94], [207.47, 376.68], [206.61, 375.25], [211.04, 363.25], [218.29, 355.18], [219.99, 353.28], [217.44, 355.76], [212.96, 359.77], [205.91, 375.48], [198.23, 385.8], [205.03, 349.32], [213.95, 330.8], [172.24, 387.14], [163.46, 409.91], [189.69, 392.47], [182.75, 390.48], [164.94, 414.0], [153.12, 434.02], [139.81, 436.37], [140.34, 426.59], [169.56, 395.64], [176.34, 404.46], [176.3, 432.28], [171.13, 426.64], [166.76, 407.84], [168.55, 387.77], [161.71, 405.88], [135.43, 443.81], [123.54, 457.44], [154.29, 418.44], [187.55, 373.88], [185.07, 371.86], [181.89, 383.38], [168.25, 414.04], [166.25, 413.23], [166.56, 407.8], [165.52, 408.86], [165.19, 409.36], [166.11, 407.71], [167.26, 407.57], [166.88, 417.26], [170.09, 409.13], [185.59, 372.16], [198.23, 351.36], [171.05, 389.02], [166.78, 404.24], [183.56, 397.02], [191.58, 383.64], [187.71, 387.62], [191.47, 398.23], [189.15, 397.55], [175.66, 400.18], [158.42, 417.83], [149.79, 426.62], [152.45, 428.4], [162.69, 429.96], [179.2, 406.33], [200.66, 372.44], [225.35, 334.9], [235.08, 322.41], [240.81, 325.82], [273.27, 294.29], [312.38, 255.07], [356.06, 210.79], [392.18, 170.72], [438.72, 125.32], [490.93, 77.95], [490.98, 80.29], [454.69, 121.39], [443.44, 135.98], [425.79, 156.03], [406.99, 177.29], [386.5, 190.52], [375.29, 199.1], [370.98, 203.16], [368.53, 204.81], [367.79, 204.76], [370.67, 204.07], [381.5, 202.56], [382.64, 205.16], [374.49, 194.44], [380.15, 169.64], [445.62, 109.57], [461.0, 102.79], [440.1, 129.05], [405.52, 167.75], [363.86, 212.78], [329.56, 243.79], [318.26, 245.28], [284.61, 287.71], [262.0, 316.55], [245.56, 337.84], [242.83, 335.38], [258.7, 310.11], [275.71, 288.83], [286.44, 275.21], [292.53, 268.77], [293.87, 267.47], [292.45, 268.9], [289.76, 271.56], [287.1, 274.19], [301.64, 259.95]];
const icons={
 play:'<path d="M7 4v16l13-8z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
 prev:'<path d="M4 5h2v14H4zM19 5v14L8 12z"/>',next:'<path d="M18 5h2v14h-2zM5 5v14l11-7z"/>',
 full:'<path d="M3 9V3h6v2H5v4zm12-6h6v6h-2V5h-4zm6 12v6h-6v-2h4v-4zM9 21H3v-6h2v4h4z"/>'
};
const svg=key=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[key]+'</svg>';
const videos=[...document.querySelectorAll('video')];
const players=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rate=24000/1001;
for(const box of document.querySelectorAll('.player')){
 const v=box.querySelector('video'), kind=box.dataset.kind, slow=kind==='wrist', fps=slow?rate/2:rate;
 const c=document.createElement('div');c.className='controls';
 c.innerHTML='<button class="play" aria-label="Play">'+svg("play")+'</button><div class="time"><b>0.00</b><span>/ 8.05 s</span></div><input type="range" aria-label="Video frame" min="0" max="192" value="0" step="1"><div class="step"><button class="previous" title="Previous frame" aria-label="Previous frame">'+svg("prev")+'</button><button class="next" title="Next frame" aria-label="Next frame">'+svg("next")+'</button></div><button class="speed" aria-label="Change playback speed" title="Change playback speed"></button><button class="expand" aria-label="Full screen" title="Full screen">'+svg("full")+'</button>';
 box.append(c);v.controls=false;
 const find=s=>c.querySelector(s),toggle=find('.play'),slider=find('input'),time=find('.time b'),speed=find('.speed');
 const play=()=>{v.play().catch(()=>{})};
 function pauseOrPlay(){box.dataset.intent=v.paused?'play':'pause';if(v.paused)play();else v.pause()}
 function label(){toggle.innerHTML=svg(v.paused?'play':'pause');toggle.setAttribute('aria-label',v.paused?'Play':'Pause');toggle.title=v.paused?'Play':'Pause'}
 function frame(){return Math.max(0,Math.min(192,Math.floor(v.currentTime*fps+.001)))}
 function show(n){
  slider.value=n;slider.style.setProperty('--frac',(100*n/192)+'%');
  time.textContent=(n/rate).toFixed(2);
  slider.setAttribute('aria-valuetext','Frame '+(n+1)+' of 193, '+(n/rate).toFixed(2)+' seconds');
  if(kind==='main'){
   const [l,r]=measuredLoads[n];
   document.getElementById('lf').textContent=Math.round(l)+' N';
   document.getElementById('rf').textContent=Math.round(r)+' N';
   document.querySelector('.meter i').style.width=100*l/(l+r)+'%';
  }
  if(kind==='source')document.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.frame===n));
 }
 function seek(n){
  n=Math.max(0,Math.min(192,n));box.dataset.intent='pause';v.pause();
  v.currentTime=(n+.125)/fps;show(n);
 }
 let loopId=0;
 function tick(){show(frame());if(!v.paused)loopId=requestAnimationFrame(tick)}
 v.addEventListener('play',()=>{videos.filter(other=>other!==v).forEach(other=>other.pause());label();cancelAnimationFrame(loopId);tick()});
 v.addEventListener('pause',()=>{cancelAnimationFrame(loopId);label();show(frame())});
 v.addEventListener('seeked',()=>show(frame()));
 toggle.onclick=pauseOrPlay;v.onclick=pauseOrPlay;
 slider.oninput=()=>seek(+slider.value);
 find('.previous').onclick=()=>seek(frame()-1);find('.next').onclick=()=>seek(frame()+1);
 function setSpeed(s){v.playbackRate=s*(slow?2:1);speed.textContent=s+'×';speed.setAttribute('aria-label','Playback speed '+s+' times. Click to change')}
 setSpeed(slow ? .5 : 1);
 speed.onclick=()=>{const s=v.playbackRate/(slow?2:1);setSpeed(s===1 ? .5 : s===.5 ? .25 : 1)};
 find('.expand').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(box.requestFullscreen)await box.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else window.open(v.currentSrc,'_blank','noopener')}
  catch{if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()}
 };
 box.addEventListener('keydown',e=>{
  if(e.target===slider)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();seek(frame()+(e.key==='ArrowRight'?1:-1))}
 });
 if(kind==='source')document.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>seek(+b.dataset.frame));
 if(kind!=='wrist'){
  const mq=matchMedia('(max-width: 650px)');
  let selected='replay';
  function chooseSize(){
    const stem=kind==='main'&&selected!=='replay'?selected:(kind==='main'?'replay':'matched')+(mq.matches?'-small':'');
    const file=ext=>typeof getMedia==='function'?getMedia(stem+ext):stem+ext;
    const resume=!v.paused,pos=v.currentTime,prevSpeed=v.playbackRate;
    v.poster=file('.jpg');v.src=file('.mp4');v.defaultPlaybackRate=prevSpeed;v.playbackRate=prevSpeed;
    if(pos>0)v.addEventListener('loadedmetadata',()=>{v.currentTime=pos;if(resume)play()},{once:true});
    else if(resume)play();
    if(kind==='main'){
     box.classList.toggle('solo',selected!=='replay');
     v.setAttribute('aria-label',selected==='external'?'Full robot and workstation':selected==='pov'?'Robot head camera':mq.matches?'External view and head camera, synchronized':'Synchronized external, head and wrist camera views of the simulated robot');
    }
  }
  chooseSize();mq.addEventListener('change',chooseSize);
  if(kind==='main')document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
    if(selected===b.dataset.view)return;
    selected=b.dataset.view;
    document.querySelectorAll('[data-view]').forEach(item=>item.setAttribute('aria-pressed',item===b));
    chooseSize();
  });
 }
 players.push({v,box,play});show(0);label();
}
for(const t of document.querySelectorAll('.ticks')){t.setAttribute('aria-hidden','true');for(let i=0;i<6;i++){const bit=document.createElement('i');if(i<+t.dataset.n)bit.className='pass';t.append(bit)}}
let queued=false,chosen=null;
function observe(){
 queued=false;
 const map=players.map(p=>{const r=p.v.getBoundingClientRect(),vis=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));return [p,vis/Math.min(r.height,innerHeight)-Math.abs((r.top+r.bottom)/2-innerHeight/2)/(3*innerHeight)]});
 map.sort((a,b)=>b[1]-a[1]);const target=map[0][1]>.35?map[0][0]:null;
 if(target===chosen)return;
 chosen=target;
 for(const p of players){if(p!==target)p.v.pause();else if(p.box.dataset.intent!=='pause'&&!reduced&&!document.hidden)p.play()}
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(observe)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
document.addEventListener('visibilitychange',()=>{chosen=null;if(document.hidden)videos.forEach(v=>v.pause());else schedule()});
schedule();

