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
".xmas-lights{position:absolute;left:0;right:0;bottom:-3px;height:30px;pointer-events:none;overflow:visible}",
".xmas-lights svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}",
".xmas-lights .wire{fill:none;stroke:rgba(255,236,200,.22);stroke-width:.8}",
".xmas-lights .bulb{transform-box:fill-box;transform-origin:center;animation:xmasGlow var(--d,3s) ease-in-out var(--o,0s) infinite}",
"@keyframes xmasGlow{0%,100%{opacity:.35}45%{opacity:1}60%{opacity:.9}}",
".xmas-spark{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;color:#fff6dc;pointer-events:none;filter:drop-shadow(0 0 4px rgba(255,214,140,.95)) drop-shadow(0 0 10px rgba(255,200,110,.6));animation:xmasSpark .95s cubic-bezier(.3,.7,.4,1) forwards}",
".xmas-spark svg{width:100%;height:100%;display:block}",
"@keyframes xmasSpark{0%{opacity:0;transform:scale(.1) rotate(0)}35%{opacity:1;transform:scale(1) rotate(45deg)}100%{opacity:0;transform:scale(.2) rotate(110deg)}}",
".xmas-greet{position:relative;overflow:hidden}",
".xmas-greet:after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,236,190,.35),transparent);transform:skewX(-18deg);animation:xmasSheen 5.5s ease-in-out 1.6s infinite}",
"@keyframes xmasSheen{0%{left:-40%}28%,100%{left:130%}}",
"body.menu-open .xmas-lights{opacity:0}",
".xmas-hat{position:absolute;pointer-events:none;z-index:2;transform-origin:30% 90%;filter:drop-shadow(0 3px 6px rgba(0,0,0,.45))}",
".xmas-hat svg{display:block;width:100%;height:100%;overflow:visible}",
".xmas-hat-logo{transform:rotate(-16deg);animation:xmasHatIn .7s cubic-bezier(.34,1.56,.64,1) .5s both}",
"@keyframes xmasHatIn{from{opacity:0;transform:translateY(-14px) rotate(-30deg)}to{opacity:1;transform:rotate(-16deg)}}",
".xmas-hat-btn{width:30px;height:27px;left:-6px;top:-12px;transform:rotate(-22deg)}",
".back-to-top{overflow:visible}",
".xmas-hat .pom{transform-box:fill-box;transform-origin:center;animation:xmasPom 3.6s ease-in-out infinite}",
"@keyframes xmasPom{0%,100%{transform:rotate(0)}50%{transform:rotate(8deg) translateY(1px)}}",
"@media(max-width:760px){.xmas-greet{font-size:8px;letter-spacing:.18em;padding:7px 12px 7px 9px;margin-bottom:14px}}",
"@media(prefers-reduced-motion:reduce){.xmas-greet,.xmas-greet svg,.xmas-greet:after,.xmas-lights .bulb{animation:none;opacity:1;transform:none}.xmas-spark{display:none}}"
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

/* ---------- Santa hats on the logo and the floating button ---------- */
var HAT='<svg viewBox="0 0 64 56" aria-hidden="true"><defs>'+
  '<linearGradient id="xhR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a57"/><stop offset=".55" stop-color="#d71f33"/><stop offset="1" stop-color="#8f1222"/></linearGradient>'+
  '<linearGradient id="xhW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e3ec"/></linearGradient>'+
  '<radialGradient id="xhP" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfdbe6"/></radialGradient></defs>'+
  '<path d="M9 42 C12 24 24 9 41 6 C50 5 57 10 58 17 C55 13 49 12 45 15 C40 19 44 31 50 42 Z" fill="url(#xhR)"/>'+
  '<path d="M41 6 C50 5 57 10 58 17 C55 13 49 12 45 15 C43 17 42.5 21 43.5 25 C38 18 37 10 41 6Z" fill="#000" opacity=".16"/>'+
  '<rect x="4" y="38" width="52" height="13" rx="6.5" fill="url(#xhW)"/>'+
  '<path d="M9 41.5h42" stroke="#b9c7d4" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="1.2 3.2" opacity=".8"/>'+
  '<circle class="pom" cx="58" cy="19" r="6.2" fill="url(#xhP)"/></svg>';
function hatOnLogo(){
  var logo=document.querySelector(".header .logo");if(!logo)return;
  var a=logo.parentNode;if(getComputedStyle(a).position==="static")a.style.position="relative";
  a.style.display="inline-block";
  var hat=a.querySelector(".xmas-hat-logo");
  if(!hat){hat=document.createElement("span");hat.className="xmas-hat xmas-hat-logo";hat.innerHTML=HAT;a.appendChild(hat)}
  // the logo image is drawn 3:1 inside its box (object-fit: contain, left aligned)
  var bw=logo.offsetWidth,bh=logo.offsetHeight,dh=Math.min(bh,bw/3),dw=dh*3,top=logo.offsetTop+(bh-dh)/2,left=logo.offsetLeft;
  var mono=dw*.279,hw=mono*.78;
  hat.style.width=hw+"px";hat.style.height=(hw*56/64)+"px";
  hat.style.left=(left+dw*.073-hw*.1)+"px";hat.style.top=(top-hw*.2)+"px";
}
function hatOnButton(){
  var b=document.getElementById("backToTop");if(!b||b.querySelector(".xmas-hat-btn"))return;
  var hat=document.createElement("span");hat.className="xmas-hat xmas-hat-btn";hat.innerHTML=HAT;b.appendChild(hat);
}
function placeHats(){hatOnLogo();hatOnButton()}
var logoImg=document.querySelector(".header .logo");
if(logoImg&&!logoImg.complete)logoImg.addEventListener("load",hatOnLogo);
placeHats();window.addEventListener("resize",hatOnLogo);

/* ---------- draped garland of twinkling lights under the header ---------- */
var header=document.getElementById("header"),garland=null,bulbPts=[];
var SVGNS="http://www.w3.org/2000/svg";
var BULB_COLORS=[["#fff3d6","rgba(255,226,170,"],["#f7c96b","rgba(247,190,90,"],["#fff3d6","rgba(255,226,170,"],["#bfe6ff","rgba(120,200,255,"]];
function buildGarland(){
  if(!header)return;
  if(!garland){garland=document.createElement("div");garland.className="xmas-lights";garland.setAttribute("aria-hidden","true");header.appendChild(garland)}
  var w=Math.max(320,header.clientWidth||window.innerWidth),span=w<760?96:132,n=Math.max(3,Math.round(w/span));span=w/n;
  var sag=w<760?8:10,top=3,svg='<svg xmlns="'+SVGNS+'" viewBox="0 0 '+w+' 30" preserveAspectRatio="none"><defs>';
  BULB_COLORS.forEach(function(c,i){svg+='<radialGradient id="xg'+i+'"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".25" stop-color="'+c[1]+'.85)"/><stop offset="1" stop-color="'+c[1]+'0)"/></radialGradient>'});
  svg+='</defs><path class="wire" d="';
  for(var k=0;k<n;k++){var x0=k*span;svg+=(k?"":"M"+x0+" "+top)+" Q"+(x0+span/2)+" "+(top+sag*2)+" "+(x0+span)+" "+top}
  svg+='"/>';
  bulbPts=[];var idx=0;
  for(k=0;k<n;k++){
    [.18,.5,.82].forEach(function(tt){
      var x0=k*span,x=(1-tt)*(1-tt)*x0+2*(1-tt)*tt*(x0+span/2)+tt*tt*(x0+span),y=(1-tt)*(1-tt)*top+2*(1-tt)*tt*(top+sag*2)+tt*tt*top;
      y+=2.2;var c=idx%BULB_COLORS.length,d=(2.2+Math.random()*2.8).toFixed(2),o=(-Math.random()*5).toFixed(2);
      svg+='<g class="bulb" style="--d:'+d+'s;--o:'+o+'s"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="8" fill="url(#xg'+c+')"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.6" fill="'+BULB_COLORS[c][0]+'"/></g>';
      bulbPts.push([x/w,y]);idx++;
    });
  }
  garland.innerHTML=svg+"</svg>";
}
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z"/></svg>';
function sparkle(){
  if(!garland||!bulbPts.length||document.hidden||document.body.classList.contains("menu-open"))return;
  var p=bulbPts[Math.floor(Math.random()*bulbPts.length)],el=document.createElement("span");
  el.className="xmas-spark";el.innerHTML=STAR;
  var sz=14+Math.random()*12;el.style.width=el.style.height=sz+"px";el.style.margin=(-sz/2)+"px 0 0 "+(-sz/2)+"px";
  el.style.left=(p[0]*100)+"%";el.style.top=p[1]+"px";
  garland.appendChild(el);setTimeout(function(){el.remove()},1000);
}
if(header){
  buildGarland();
  var rT;window.addEventListener("resize",function(){clearTimeout(rT);rT=setTimeout(buildGarland,150)});
  if(!reduce)(function loop(){sparkle();if(Math.random()<.35)setTimeout(sparkle,180);setTimeout(loop,380+Math.random()*520)})();
}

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
