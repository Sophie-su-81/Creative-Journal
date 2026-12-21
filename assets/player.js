const $=s=>document.querySelector(s);
const tracks=[...document.querySelectorAll('audio')], buttons=[...document.querySelectorAll('[data-i]')];
const dock=$('.dock'), slider=$('.dock input'), statusBox=$('[role=status]');
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,'0')).join(':');
let active, origin, lastTrigger;
function draw(){
 if(!active)return;
 const playing=pending!==null||!active.paused;
 dock.classList.toggle('on',playing);
 $('.toggle').setAttribute('aria-label',playing?'暂停':'继续播放');
 for(const b of buttons){
  const on=playing && (b===origin || (!b.dataset.t && tracks[b.dataset.i]===active));
  b.classList.toggle('on',on);
  b.setAttribute('aria-pressed',String(on));
  if(!b.dataset.t)b.setAttribute('aria-label',(on?'暂停':'播放')+tracks[b.dataset.i].getAttribute('aria-label'));
 }
 const duration=active.duration || (active===tracks[0]?382:328);
 slider.max=duration;slider.value=pending??active.currentTime;
 slider.setAttribute('aria-valuetext',clock(pending??active.currentTime));
 $('.dock time').textContent=clock(pending??active.currentTime);
 $('.dock time:last-of-type').textContent=clock(duration);
}
// A server can return 200 to a byte-range request and silently reset a seek.
// Keep the track muted until playback is verified at the requested time.
const localFiles=new Map();
let ticket=0, pending=null;
function cacheFile(song){
 const url=song.src;
 if(!localFiles.has(url)){
  localFiles.set(url,fetch(url,{cache:'no-store'}).then(async response=>{
   if(!response.ok)throw Error('media');
   return URL.createObjectURL(new Blob([await response.blob()],{type:'audio/mpeg'}));
  }).catch(err=>{localFiles.delete(url);throw err}));
 }
 return localFiles.get(url);
}
function stop(){
 ++ticket;
 pending=null;
 active?.pause();
 if(active)active.muted=false;
 statusBox.textContent='';
 draw();
}
async function start(song,at,resume=true){
 stop();
 active=song;
 const id=ticket;
 const current=()=>ticket===id;
 pending=at;
 const wait=async (ok,timeout)=>{
  const end=performance.now()+timeout;
  while(current()&&!ok()){
   if(song.error||performance.now()>end)throw Error('seek');
   await new Promise(r=>setTimeout(r,35));
  }
 };
 const attempt=()=>{
  song.muted=at>0;
  if(song.readyState>=1&&at<=song.duration)song.currentTime=at;
  if(resume)song.play().catch(()=>{});
 };
 try{
  statusBox.textContent='正在载入音频，请稍候。';
  attempt();
  await wait(()=>song.readyState>=1,30000);
  if(!current())return;
  if(at>0){
   const verify=async timeout=>{
    song.currentTime=at;
    await wait(()=>!song.seeking && song.readyState>=2 && Math.abs(song.currentTime-at)<0.65,timeout);
   };
   try{await verify(song.seekable.length&&song.seekable.end(0)===0?150:2200)}
   catch(e){
    if(!current()||song.src.startsWith('blob:')||song.src.startsWith('file:'))throw e;
    song.pause();
    const src=await cacheFile(song);
    if(!current())return;
    song.src=src;
    attempt();
    await wait(()=>song.readyState>=1,15000);
    if(!current())return;
    await verify(6000);
   }
  }else song.currentTime=0;
  if(!current())return;
  if(resume&&song.paused)await song.play();
  if(!current())return;
  song.muted=false;
  pending=null;
  statusBox.textContent='';
  draw();
 }catch(e){
  if(!current())return;
  stop();
  statusBox.textContent='无法定位，请重试。';
 }
}
for(const b of buttons)b.onclick=()=>{
 const song=tracks[b.dataset.i];
 if(song===active && (pending!==null||!song.paused) && (origin===b||!b.dataset.t)){stop();return}
 origin=lastTrigger=b;
 dock.hidden=false;dock.classList.toggle('warm',song===tracks[1]);
 $('.dock b').textContent=song.getAttribute('aria-label');
 start(song,Number(b.dataset.t||0));
};
for(const a of tracks)for(const e of ['play','pause','timeupdate','loadedmetadata','ended'])a.addEventListener(e,draw);
slider.oninput=()=>{
 const at=Number(slider.value);
 start(active,at,!active.paused);
};
$('.toggle').onclick=()=>active.paused&&pending===null?start(active,active.ended?0:active.currentTime):stop();
$('.close').onclick=()=>{stop();dock.hidden=true;lastTrigger.focus({preventScroll:true})};
document.body.classList.add('js');
