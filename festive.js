/* FORCE FITNESS CLUB — festive season theme
   Switches itself on from 1 December to 7 January (Cyprus time) and off again afterwards.
   Preview any time with ?xmas=1, or force it off with ?xmas=0. */
(function(){
"use strict";
var START_MD=1201, END_MD=107;   // MMDD: 1 Dec … 7 Jan

function cyprusDate(){
  try{
    var p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Nicosia",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-");
    return {y:+p[0],md:+p[1]*100+ +p[2]};
  }catch(e){var n=new Date();return {y:n.getFullYear(),md:(n.getMonth()+1)*100+n.getDate()}}
}
var q=/[?&]xmas=([01])/.exec(location.search);
var d=cyprusDate();
var inSeason=d.md>=START_MD||d.md<=END_MD;
if(q)inSeason=q[1]==="1";
if(!inSeason)return;

var newYear=d.md>=1201?d.y+1:d.y;            // the year being welcomed
var afterChristmas=d.md>=1227||d.md<=END_MD; // from 27 Dec: New Year greeting
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("festive");

/* ---------- styles ---------- */
var css=document.createElement("style");
css.textContent=[
".xmas-snow{position:fixed;inset:0;z-index:30001;pointer-events:none;width:100%;height:100%}",
".xmas-greet{display:inline-flex;align-items:center;gap:10px;margin:0 0 18px;padding:8px 14px 8px 11px;border:1px solid rgba(245,199,107,.42);background:linear-gradient(90deg,rgba(245,199,107,.14),rgba(7,140,255,.08));color:#f7d58c;font-size:9px;font-weight:800;letter-spacing:.24em;text-transform:uppercase;box-shadow:0 0 26px rgba(245,199,107,.14);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transform:translateY(8px);animation:xmasIn .8s ease .35s forwards}",
".xmas-greet svg{width:15px;height:15px;flex:0 0 auto;color:#f7d58c;filter:drop-shadow(0 0 6px rgba(245,199,107,.8));animation:xmasSpin 9s linear infinite}",
"@keyframes xmasIn{to{opacity:1;transform:none}}",
"@keyframes xmasSpin{to{transform:rotate(360deg)}}",
".xmas-lights{position:absolute;left:0;right:0;bottom:-7px;height:10px;pointer-events:none;overflow:hidden}",
".xmas-lights i{position:absolute;inset:0;background-repeat:repeat-x;background-size:66px 10px;animation:xmasTwinkle 2.4s ease-in-out infinite}",
".xmas-lights i:nth-child(1){background-image:radial-gradient(circle at 11px 5px,#2db6ff 0 2.2px,rgba(45,182,255,.45) 3px,transparent 5px);}",
".xmas-lights i:nth-child(2){background-image:radial-gradient(circle at 33px 5px,#f7c96b 0 2.2px,rgba(247,201,107,.45) 3px,transparent 5px);animation-delay:-.8s}",
".xmas-lights i:nth-child(3){background-image:radial-gradient(circle at 55px 5px,#ff4d5e 0 2.2px,rgba(255,77,94,.45) 3px,transparent 5px);animation-delay:-1.6s}",
".xmas-lights:before{content:'';position:absolute;left:0;right:0;top:4px;height:1px;background:rgba(255,255,255,.08)}",
"@keyframes xmasTwinkle{0%,100%{opacity:1}50%{opacity:.25}}",
"body.menu-open .xmas-lights{opacity:0}",
"@media(max-width:760px){.xmas-greet{font-size:8px;letter-spacing:.18em;padding:7px 12px 7px 9px;margin-bottom:14px}}",
"@media(prefers-reduced-motion:reduce){.xmas-greet,.xmas-greet svg,.xmas-lights i{animation:none;opacity:1;transform:none}}"
].join("");
document.head.appendChild(css);

/* ---------- greeting in the hero ---------- */
var FLAKE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2M3.6 10.2l3.1-.6-1-3M20.4 13.8l-3.1.6 1 3M3.6 13.8l3.1.6-1 3M20.4 10.2l-3.1-.6 1-3"/></svg>';
var greet=document.createElement("div");
greet.className="xmas-greet";
var txt=afterChristmas
  ?{el:"ΚΑΛΗ ΧΡΟΝΙΑ "+newYear,en:"HAPPY NEW YEAR "+newYear}
  :{el:"ΚΑΛΑ ΧΡΙΣΤΟΥΓΕΝΝΑ & ΚΑΛΗ ΧΡΟΝΙΑ "+newYear,en:"MERRY CHRISTMAS & HAPPY "+newYear};
greet.innerHTML=FLAKE+'<span data-el="'+txt.el+'" data-en="'+txt.en+'"></span>';
var greetText=greet.querySelector("span");
function syncLang(){greetText.textContent=document.documentElement.lang==="el"?txt.el:txt.en}
syncLang();
new MutationObserver(syncLang).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
var heroContent=document.querySelector(".hero-content");
if(heroContent)heroContent.insertBefore(greet,heroContent.firstChild);

/* ---------- string of lights under the header ---------- */
var header=document.getElementById("header");
if(header){var lights=document.createElement("div");lights.className="xmas-lights";lights.setAttribute("aria-hidden","true");lights.innerHTML="<i></i><i></i><i></i>";header.appendChild(lights)}

/* ---------- snowfall ---------- */
if(reduce)return;
var canvas=document.createElement("canvas");canvas.className="xmas-snow";canvas.setAttribute("aria-hidden","true");
document.body.appendChild(canvas);
var g=canvas.getContext("2d"),W=0,H=0,DPR=1,flakes=[],running=true,last=0;
function count(){return Math.round(Math.min(110,Math.max(36,W*H/16000)))}
function makeFlake(top){
  var depth=Math.random();                         // 0 = far, 1 = near
  return {
    x:Math.random()*W, y:top?Math.random()*H:-10-Math.random()*H*.3,
    r:.7+depth*2.4, vy:18+depth*46, drift:6+Math.random()*14,
    phase:Math.random()*Math.PI*2, freq:.4+Math.random()*.8,
    a:.25+depth*.55, blue:Math.random()<.35
  };
}
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;
  canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);g.setTransform(DPR,0,0,DPR,0,0);
  var n=count();while(flakes.length<n)flakes.push(makeFlake(true));flakes.length=n;
}
function frame(ts){
  if(!running)return;
  var dt=last?Math.min((ts-last)/1000,.05):.016;last=ts;
  g.clearRect(0,0,W,H);
  for(var i=0;i<flakes.length;i++){
    var f=flakes[i];
    f.phase+=f.freq*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.phase)*f.drift*dt;
    if(f.y>H+10||f.x<-20||f.x>W+20){flakes[i]=makeFlake(false);continue}
    g.beginPath();g.arc(f.x,f.y,f.r,0,6.283);
    g.fillStyle=f.blue?"rgba(150,215,255,"+f.a+")":"rgba(255,255,255,"+f.a+")";
    g.fill();
  }
  requestAnimationFrame(frame);
}
resize();window.addEventListener("resize",resize);
document.addEventListener("visibilitychange",function(){
  if(document.hidden){running=false}else if(!running){running=true;last=0;requestAnimationFrame(frame)}
});
requestAnimationFrame(frame);
})();
