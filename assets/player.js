const $=s=>document.querySelector(s);
const tracks=[...document.querySelectorAll('audio')], buttons=[...document.querySelectorAll('[data-i]')];
const dock=$('.dock'), slider=$('.dock input'), statusBox=$('[role=status]');
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,'0')).join(':');
let active, origin, lastTrigger;
function draw(){
 if(!active)return;
 const playing=!active.paused;
 dock.classList.toggle('on',playing);
 $('.toggle').setAttribute('aria-label',playing?'暂停':'继续播放');
 for(const b of buttons){
  const on=playing && (b===origin || (!b.dataset.t && tracks[b.dataset.i]===active));
  b.classList.toggle('on',on);
  b.setAttribute('aria-pressed',String(on));
  if(!b.dataset.t)b.setAttribute('aria-label',(on?'暂停':'播放')+tracks[b.dataset.i].getAttribute('aria-label'));
 }
 const duration=active.duration || (active===tracks[0]?382:328);
 slider.max=duration;slider.value=active.currentTime;
 slider.setAttribute('aria-valuetext',clock(active.currentTime));
 $('.dock time').textContent=clock(active.currentTime);
 $('.dock time:last-of-type').textContent=clock(duration);
}
function play(){
 statusBox.textContent='';
 active.play().catch(e=>{if(e.name!=='AbortError')statusBox.textContent='加载失败，请重试。';draw()});
}
for(const b of buttons)b.onclick=()=>{
 const song=tracks[b.dataset.i];
 if(song===active && !song.paused && (origin===b||!b.dataset.t)){song.pause();draw();return}
 if(active!==song){active?.pause();active=song}
 if(b.dataset.t) song.currentTime=Number(b.dataset.t);
 origin=lastTrigger=b;
 dock.hidden=false;dock.classList.toggle('warm',song===tracks[1]);
 $('.dock b').textContent=song.getAttribute('aria-label');
 play();draw();
};
for(const a of tracks)for(const e of ['play','pause','timeupdate','loadedmetadata','ended'])a.addEventListener(e,draw);
slider.oninput=()=>{active.currentTime=+slider.value;draw()};
$('.toggle').onclick=()=>active.paused?play():active.pause();
$('.close').onclick=()=>{active.pause();dock.hidden=true;statusBox.textContent='';lastTrigger.focus({preventScroll:true})};
document.body.classList.add('js');
