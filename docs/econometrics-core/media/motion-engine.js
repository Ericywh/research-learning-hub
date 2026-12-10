/* Original browser animation lessons. No external assets, trackers or autoplay. */
(function(global){
"use strict";
const lessons={}, W=640,H=320,C={ink:"#273a55",sub:"#62758f",grid:"#dfe8f3",axis:"#9aacc2",blue:"#476bd5",purple:"#7756cc",teal:"#168a86",amber:"#d48a32",red:"#c95472",soft:"#f1f5fb",white:"#fff"};
const esc=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"), n=v=>Math.round(v*1000)/1000,fmt=(v,k=2)=>Number((Math.abs(v)<.5*Math.pow(10,-k)?0:v).toFixed(k)).toString(), lerp=(a,b,t)=>a+(b-a)*t;
function txt(x,y,s,fill=C.ink,size=16,anchor="start",weight=550){return '<text x="'+n(x)+'" y="'+n(y)+'" fill="'+fill+'" font-size="'+size+'" text-anchor="'+anchor+'" font-weight="'+weight+'">'+esc(s)+'</text>'}
function line(x,y,a,b,stroke=C.axis,sw=1.6,dash="",op=1){return '<line x1="'+n(x)+'" y1="'+n(y)+'" x2="'+n(a)+'" y2="'+n(b)+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" opacity="'+n(op)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
function rect(x,y,w,h,fill=C.white,stroke="none",radius=9,op=1){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(Math.max(0,w))+'" height="'+n(Math.max(0,h))+'" rx="'+radius+'" fill="'+fill+'" stroke="'+stroke+'" opacity="'+n(op)+'"/>'}
function dot(x,y,r=4,fill=C.blue,op=1,stroke="none"){return '<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(Math.max(0,r))+'" fill="'+fill+'" opacity="'+n(op)+'" stroke="'+stroke+'" stroke-width="1.6"/>'}
function poly(points,stroke=C.blue,sw=2.8,fill="none",close=false,dash="",op=1){return '<path d="'+points.map((p,i)=>(i?"L":"M")+n(p[0])+" "+n(p[1])).join(" ")+(close?" Z":"")+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+n(op)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
function arrow(x,y,a,b,c=C.teal,sw=2.8,dash=""){const angle=Math.atan2(b-y,a-x),s=10,dist=Math.hypot(a-x,b-y);if(dist<.01)return "";return line(x,y,a,b,c,sw,dash)+poly([[a,b],[a-s*Math.cos(angle-.45),b-s*Math.sin(angle-.45)],[a-s*Math.cos(angle+.45),b-s*Math.sin(angle+.45)]],c,1,c,true)}
function seq(a,b,num=100){return Array.from({length:num},(_,i)=>lerp(a,b,i/(num-1)))}
function panel(x,y,w,h,label,sub=""){let s=rect(x,y,w,h,C.white,"#dfe7f2",12)+txt(x+15,y+25,label,C.ink,15,"start",700);if(sub)s+=txt(x+15,y+45,sub,C.sub,12);return s}
function badge(x,y,w,label,val,accent=C.teal){return rect(x,y,w,70,"#fff","#dce6f2",10)+txt(x+12,y+21,label,C.sub,12)+txt(x+12,y+51,val,accent,22,"start",750)}
function box(x,y,w,h,label,sub="",color=C.blue){return rect(x,y,w,h,"#fff","#dce5f2",10)+rect(x,y,5,h,color,"none",3)+txt(x+w/2,y+(sub?25:h/2+5),label,C.ink,16,"middle",700)+(sub?txt(x+w/2,y+49,sub,C.sub,12,"middle"):"")}
let renderKey="preview",clipNumber=0;
function plot(o={}){
 const {x=50,y=45,w=540,h=220,xmin=-2,xmax=2,ymin=-2,ymax=2,xLabel="",yLabel="",xTicks=[],yTicks=[],equal=false}=o;
 let sx=w/(xmax-xmin),sy=h/(ymax-ymin),ww=w,hh=h,xx=x,yy=y;
 if(equal){sx=sy=Math.min(sx,sy);ww=(xmax-xmin)*sx;hh=(ymax-ymin)*sy;xx=x+(w-ww)/2;yy=y+(h-hh)/2;}
 const X=v=>xx+(v-xmin)*sx,Y=v=>yy+hh-(v-ymin)*sy;
 const clipID="motion-clip-"+renderKey+"-"+(++clipNumber),clip=svg=>'<g clip-path="url(#'+clipID+')">'+svg+'</g>';let s='<defs><clipPath id="'+clipID+'"><rect x="'+xx+'" y="'+yy+'" width="'+ww+'" height="'+hh+'"/></clipPath></defs>'+rect(xx,yy,ww,hh,"#ffffff","#e2e9f3",3);
 for(let a of xTicks){if(a>=xmin&&a<=xmax)s+=line(X(a),yy,X(a),yy+hh,C.grid,1)+txt(X(a),yy+hh+18,Number(a.toFixed(2)),C.sub,11,"middle")}
 for(let a of yTicks){if(a>=ymin&&a<=ymax)s+=line(xx,Y(a),xx+ww,Y(a),C.grid,1)+txt(xx-8,Y(a)+4,Number(a.toFixed(2)),C.sub,11,"end")}
 if(xmin<=0&&xmax>=0)s+=line(X(0),yy,X(0),yy+hh,C.axis,1.4);
 if(ymin<=0&&ymax>=0)s+=line(xx,Y(0),xx+ww,Y(0),C.axis,1.4);
 if(xLabel)s+=txt(xx+ww/2,yy+hh+33,xLabel,C.sub,12,"middle");
 if(yLabel)s+=txt(xx,yy-10,yLabel,C.sub,12);
 return {s,X,Y,x:xx,y:yy,w:ww,h:hh,seg:(a,b,c,d,col=C.blue,sw=2.5,ds="",op=1)=>clip(line(X(a),Y(b),X(c),Y(d),col,sw,ds,op)),
 pt:(a,b,r=4,col=C.blue,op=1)=>clip(dot(X(a),Y(b),r,col,op)),
 arr:(a,b,c,d,col=C.teal,sw=2.7)=>clip(arrow(X(a),Y(b),X(c),Y(d),col,sw)),
 curve:(f,a=xmin,b=xmax,col=C.blue,sw=2.7,ds="",samples=100)=>clip(poly(seq(a,b,samples).map(z=>[X(z),Y(f(z))]),col,sw,"none",false,ds)),
 path:(ps,col=C.blue,sw=2.7,fill="none",close=false,ds="",op=1)=>clip(poly(ps.map(p=>[X(p[0]),Y(p[1])]),col,sw,fill,close,ds,op)),
 label:(a,b,l,col=C.ink,size=13,anchor="start")=>txt(X(a),Y(b),l,col,size,anchor),
 bar:(a,b,width,col=C.blue,base=0,op=1)=>clip(rect(X(a-width/2),Math.min(Y(base),Y(b)),Math.abs(X(a+width/2)-X(a-width/2)),Math.abs(Y(b)-Y(base)),col,"none",2,op))};
}
const normal=(x,m=0,s=1)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
const gammaInt=(x,k)=>{if(x<0)return 0;let logf=-x+(k-1)*Math.log(Math.max(x,1e-50));for(let i=2;i<k;i++)logf-=Math.log(i);return Math.exp(logf)};
function seedRandom(seed){let a=seed>>>0;return ()=>((a=(Math.imul(a,1664525)+1013904223)>>>0)+.5)/4294967296}
function randomNormal(r){return Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())}
function linfit(xs,ys){const mean=a=>a.reduce((z,v)=>z+v,0)/a.length,mx=mean(xs),my=mean(ys),b=xs.reduce((z,v,i)=>z+(v-mx)*(ys[i]-my),0)/xs.reduce((z,v)=>z+(v-mx)**2,0);return [my-b*mx,b]}
const U={C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,normal,gammaInt,seedRandom,randomNormal,linfit,lerp,fmt,n};
function add(def){if(!def||!def.id||lessons[def.id]||!Array.isArray(def.steps)||def.steps.length<3||typeof def.draw!=="function")throw Error("Invalid lesson "+def?.id);lessons[def.id]=def}
function render(def,v,k){renderKey=def.id;clipNumber=0;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(def.title+' · '+def.steps[k].title)+'" font-family="system-ui, PingFang SC, Microsoft YaHei, sans-serif"><rect width="640" height="320" rx="12" fill="#f3f7fc"/>'+def.draw(v,k,U)+'</svg>'}
function at(def,time,reduced=false){let dur=def.seconds||8,k=Math.max(0,Math.min(def.steps.length-1,Math.floor(time/dur))),x=time-k*dur,step=def.steps[k],prev=def.steps[Math.max(0,k-1)].v||[],to=step.v||[],u=reduced||k===0?1:Math.min(1,x/1.8);u=u*u*(3-2*u);let v=to.map((z,i)=>typeof z==="number"&&typeof prev[i]==="number"?lerp(prev[i],z,u):z);return {k,v,step}}
function mount(node){
 if(node.dataset.motionReady)return;const d=lessons[node.dataset.motionId];if(!d){node.dataset.motionReady="missing";return;}
 const q=s=>node.querySelector(s),dur=d.seconds||8,total=dur*d.steps.length;
 node.innerHTML='<div class="motion-head"><div class="motion-head-copy"><span class="motion-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/></svg>动画精讲 · '+esc(d.sec)+'</span><h3>'+esc(d.title)+'</h3></div><span class="motion-duration">'+total+' 秒 · '+d.steps.length+' 步</span></div><div class="motion-screen" tabindex="0" aria-label="数学动画图像，可横向滚动"></div><div class="motion-caption"><div class="motion-step-label"></div><p class="motion-caption-text"></p><div class="motion-formula"></div></div><div class="motion-controls"><button type="button" class="motion-play" aria-label="播放动画">▶ 播放</button><button type="button" class="motion-prev" aria-label="上一步">‹ 上一步</button><button type="button" class="motion-next" aria-label="下一步">下一步 ›</button><button type="button" class="motion-reset" aria-label="重新播放">↺</button><label class="motion-speed-label">速度 <select class="motion-speed" aria-label="播放速度"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label><span class="motion-time"></span><input class="motion-seek" type="range" min="0" max="'+total+'" step="0.1" value="0" aria-label="动画播放进度"></div><div class="motion-step-nav" aria-label="按步骤跳转">'+d.steps.map((s,i)=>'<button type="button" data-motion-step="'+i+'" aria-label="第'+(i+1)+'步 '+esc(s.title)+'"><span>'+String(i+1).padStart(2,"0")+'</span>'+esc(s.title)+'</button>').join("")+'</div><details class="motion-transcript"><summary>查看完整中文动画解说</summary><ol>'+d.steps.map(s=>'<li><strong>'+esc(s.title)+'</strong><p>'+esc(s.caption)+'</p>'+(s.formula?'<small>'+esc(s.formula)+'</small>':'')+'</li>').join("")+'</ol></details><div class="motion-endnote">'+esc(d.takeaway)+'</div>';
 const screen=q(".motion-screen"),play=q(".motion-play"),seek=q(".motion-seek"),speed=q(".motion-speed"),buttons=[...node.querySelectorAll("[data-motion-step]")],reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 let time=0,playing=false,raf=0,last=0,drawAt=-999,shown=-1,rate=1;
 const clock=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
 function paint(force=false){let st=at(d,time,reduced);if(force||shown!==st.k||Math.abs(time-drawAt)>.045){screen.innerHTML=render(d,st.v,st.k);drawAt=time}if(shown!==st.k||force){shown=st.k;q(".motion-step-label").textContent="第 "+(st.k+1)+" / "+d.steps.length+" 步 · "+st.step.title;q(".motion-caption-text").textContent=st.step.caption;q(".motion-formula").textContent=st.step.formula||"";q(".motion-formula").hidden=!st.step.formula;buttons.forEach((b,i)=>{b.classList.toggle("active",i===st.k);b.setAttribute("aria-current",i===st.k?"step":"false")});node.dataset.motionStep=String(st.k+1)}seek.value=time;q(".motion-time").textContent=clock(time)+" / "+clock(total);q(".motion-prev").disabled=st.k===0;q(".motion-next").disabled=st.k===d.steps.length-1}
 function pause(){playing=false;cancelAnimationFrame(raf);play.textContent=time>=total-.001?"▶ 重播":"▶ 播放";play.setAttribute("aria-label",time>=total-.001?"重新播放动画":"播放动画");node.dataset.motionState="paused";if(activePlayer===pause)activePlayer=null}
 function tick(now){if(!playing)return;if(!last)last=now;time=Math.min(total,time+(now-last)/1000*rate);last=now;paint();if(time>=total){pause();return}raf=requestAnimationFrame(tick)}
 function start(){if(activePlayer&&activePlayer!==pause)activePlayer();if(time>=total-.001){time=0;paint(true)}playing=true;activePlayer=pause;last=0;play.textContent="Ⅱ 暂停";play.setAttribute("aria-label","暂停动画");node.dataset.motionState="playing";raf=requestAnimationFrame(tick)}
 function jump(i){pause();time=Math.min(total,Math.max(0,i*dur+(i?1.81:0)));paint(true)}
 play.addEventListener("click",()=>playing?pause():start());q(".motion-prev").addEventListener("click",()=>jump(shown-1));q(".motion-next").addEventListener("click",()=>jump(shown+1));q(".motion-reset").addEventListener("click",()=>{pause();time=0;paint(true);start()});seek.addEventListener("input",()=>{pause();time=Number(seek.value);paint(true)});speed.addEventListener("change",()=>{rate=Number(speed.value)||1});buttons.forEach((b,i)=>b.addEventListener("click",()=>jump(i)));
 if(typeof IntersectionObserver==="function")new IntersectionObserver(es=>{if(playing&&!es[0].isIntersecting)pause()},{threshold:.06}).observe(node);
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)pause()});
 node.dataset.motionReady="true";node.dataset.motionState="paused";paint(true);
}
let activePlayer=null;
function init(){document.querySelectorAll("[data-motion-id]").forEach(mount)}
global.EconMotion={add,U,lessons,render,at,init};
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else setTimeout(init,0)}
})(typeof window!=="undefined"?window:globalThis);