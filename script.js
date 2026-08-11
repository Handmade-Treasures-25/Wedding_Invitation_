/* ==============================
   EDIT ONLY THIS CONFIG FOR CLIENT ORDERS
   ============================== */
const WEDDING_CONFIG={
  brideName:"Charlotte Elise",
  groomName:"Julian Michael",
  weddingDate:"2026-09-26T16:00:00",
  displayDate:"September 26, 2026",
  venue:"Villa d'Este",
  location:"Lake Como, Italy",
  mapsUrl:"https://www.google.com/maps/search/?api=1&query=Villa+d%27Este+Lake+Como+Italy",
  musicUrl:"assets/music/wedding-song.mp3"
};

const $=s=>document.querySelector(s);
window.addEventListener("load",()=>{
  applyConfig();initOpening();initScratch();initLock();initRings();initCountdown();initCalendar();initShare();initMusic();
  setTimeout(()=>{$("#loader").style.opacity="0";setTimeout(()=>$("#loader").remove(),800)},1100);
});
function applyConfig(){
 const c=WEDDING_CONFIG;
 $("#bride").textContent=c.brideName;$("#groom").textContent=c.groomName;
 $("#heroDate").textContent=c.displayDate;$("#heroVenue").textContent=`${c.venue} · ${c.location}`;
 $("#scratchDate").textContent=c.displayDate;$("#scratchVenue").textContent=c.location;
 $("#venue").textContent=c.venue;$("#location").textContent=c.location;
 $("#closingNames").textContent=`${c.brideName} & ${c.groomName}`;
 $("#mapBtn").href=c.mapsUrl;
 $("#music").src=c.musicUrl||"";
}
function initOpening(){
 $("#seal").onclick=()=>{
   const env=$("#envelope");
   if(env.classList.contains("open"))return;
   env.classList.add("open");petals(38);
   setTimeout(()=>{$("#opening").style.opacity="0";$("#opening").style.pointerEvents="none";$("#content").hidden=false;window.scrollTo({top:0,behavior:"smooth"});startMusic()},1700);
 };
}
function initScratch(){
 const canvas=$("#scratch"),ctx=canvas.getContext("2d",{willReadFrequently:true}),card=canvas.parentElement;
 let drawing=false,last=null,revealed=false;
 function resize(){
   const r=card.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
   canvas.width=r.width*d;canvas.height=r.height*d;canvas.style.width=r.width+"px";canvas.style.height=r.height+"px";
   ctx.setTransform(d,0,0,d,0,0);paint(r.width,r.height);
 }
 function paint(w,h){
   const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#f1c7bd");g.addColorStop(.45,"#a6656b");g.addColorStop(.7,"#e2aba4");g.addColorStop(1,"#855158");
   ctx.globalCompositeOperation="source-over";ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   ctx.globalAlpha=.3;ctx.strokeStyle="#fff";ctx.lineWidth=1;
   for(let x=-h;x<w+h;x+=18){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h,h);ctx.stroke()}
   ctx.globalAlpha=1;ctx.fillStyle="#fff";ctx.textAlign="center";ctx.font='600 9px "DM Sans"';ctx.fillText("SCRATCH TO REVEAL",w/2,h/2+4);
 }
 function point(e){const r=canvas.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:t.clientX-r.left,y:t.clientY-r.top}}
 function erase(p){ctx.save();ctx.globalCompositeOperation="destination-out";ctx.beginPath();ctx.arc(p.x,p.y,28,0,Math.PI*2);ctx.fill();ctx.restore()}
 function pct(){
   const t=document.createElement("canvas");t.width=80;t.height=80;const x=t.getContext("2d");x.drawImage(canvas,0,0,80,80);
   const d=x.getImageData(0,0,80,80).data;let clear=0;for(let i=3;i<d.length;i+=4)if(d[i]<60)clear++;
   const p=clear/6400*100;$("#scratchProgress").style.width=Math.min(p,100)+"%";
   if(p>=60&&!revealed){revealed=true;canvas.style.transition="opacity .8s";canvas.style.opacity="0";petals(55);burst();setTimeout(()=>canvas.style.pointerEvents="none",900)}
 }
 function start(e){if(revealed)return;drawing=true;last=point(e);erase(last);e.preventDefault()}
 function move(e){if(!drawing||revealed)return;const p=point(e),dx=p.x-last.x,dy=p.y-last.y,d=Math.max(Math.abs(dx),Math.abs(dy));for(let i=0;i<=d;i+=6)erase({x:last.x+dx*i/Math.max(d,1),y:last.y+dy*i/Math.max(d,1)});last=p;pct();e.preventDefault()}
 canvas.addEventListener("mousedown",start);window.addEventListener("mousemove",move);window.addEventListener("mouseup",()=>drawing=false);
 canvas.addEventListener("touchstart",start,{passive:false});window.addEventListener("touchmove",move,{passive:false});window.addEventListener("touchend",()=>drawing=false);
 resize();window.addEventListener("resize",()=>{if(!revealed)resize()});
}
function burst(){
 for(let i=0;i<34;i++){
  const s=document.createElement("i");s.style.cssText=`position:fixed;left:50%;top:48%;width:${3+Math.random()*6}px;height:${6+Math.random()*10}px;border-radius:2px;background:${Math.random()>.5?"#d7b37c":"#b87978"};z-index:95;pointer-events:none`;
  document.body.appendChild(s);const a=Math.random()*Math.PI*2,d=120+Math.random()*330;
  requestAnimationFrame(()=>{s.style.transition="1.2s";s.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${Math.random()*720}deg)`;s.style.opacity=0});
  setTimeout(()=>s.remove(),1300);
 }
}
function initLock(){
 $("#lockBtn").onclick=()=>{if($("#lockBtn").classList.contains("unlocked"))return;$("#lockBtn").classList.add("unlocked");petals(20);setTimeout(()=>$("#lockReveal").classList.add("show"),450)}
}
function initRings(){
 $("#ringsBtn").onclick=()=>{$("#ringsBtn").classList.toggle("joined");if($("#ringsBtn").classList.contains("joined"))petals(15)}
}
function initCountdown(){
 const target=new Date(WEDDING_CONFIG.weddingDate).getTime();
 const update=()=>{
  let d=target-Date.now();if(d<=0){$("#countdown").style.display="none";$("#today").style.display="block";return}
  $("#days").textContent=String(Math.floor(d/86400000)).padStart(2,"0");
  $("#hours").textContent=String(Math.floor(d/3600000)%24).padStart(2,"0");
  $("#minutes").textContent=String(Math.floor(d/60000)%60).padStart(2,"0");
  $("#seconds").textContent=String(Math.floor(d/1000)%60).padStart(2,"0");
 };update();setInterval(update,1000);
}
function initCalendar(){
 $("#calendarBtn").onclick=()=>{
  const c=WEDDING_CONFIG,start="20260926T160000Z",end="20260926T190000Z";
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT",`DTSTART:${start}`,`DTEND:${end}`,`SUMMARY:${c.brideName} & ${c.groomName} — Wedding`,`LOCATION:${c.venue}, ${c.location}`,"END:VEVENT","END:VCALENDAR"].join("\r\n");
  const u=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})),a=document.createElement("a");a.href=u;a.download="wedding-save-the-date.ics";a.click();URL.revokeObjectURL(u);
 }
}
function initShare(){
 $("#shareBtn").onclick=async()=>{
  const text=`You're invited to celebrate the wedding of ${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName}. 💍✨`;
  if(navigator.share){try{await navigator.share({title:"Wedding Invitation",text,url:location.href})}catch(e){}}
  else window.open(`https://wa.me/?text=${encodeURIComponent(text+"\n"+location.href)}`,"_blank");
 }
}
function initMusic(){
 const a=$("#music");
 const btn=$("#musicBtn");
 btn.onclick=()=>{
   if(!a.src){alert("Add your licensed MP3 at assets/music/wedding-song.mp3");return;}
   if(a.paused){
     a.play().then(()=>musicState(true)).catch(()=>alert("Music could not start. Make sure wedding-song.mp3 is uploaded in assets/music/."));
   }else{
     a.pause();musicState(false);
   }
 };
 a.addEventListener("ended",()=>musicState(false));
 a.addEventListener("error",()=>{btn.title="Add assets/music/wedding-song.mp3";});
 function musicState(on){
   btn.classList.toggle("playing",on);
   btn.innerHTML=on?"♫ <span>MUSIC ON</span>":"♪ <span>MUSIC</span>";
 }
}
function startMusic(){
 const a=$("#music");
 if(!a.src)return;
 a.volume=.8;
 a.play().then(()=>{
   $("#musicBtn").classList.add("playing");
   $("#musicBtn").innerHTML="♫ <span>MUSIC ON</span>";
 }).catch(()=>{
   // Browsers block autoplay; user can tap the Music button.
 });
}
function petals(n){
 for(let i=0;i<n;i++){const p=document.createElement("span");p.className="petal";p.style.left=Math.random()*100+"vw";p.style.top=(-10-Math.random()*20)+"vh";p.style.setProperty("--drift",(Math.random()-.5)*240+"px");p.style.animationDuration=4.5+Math.random()*5+"s";$("#petals").appendChild(p);setTimeout(()=>p.remove(),11000)}
}