(()=>{"use strict";const KEY="econometrics-core-progress-v1",RESUME="econometrics-core-last-v1";const $=s=>document.querySelector(s);function read(){try{let a=JSON.parse(localStorage.getItem(KEY)||"[]");return new Set(Array.isArray(a)?a.filter(n=>Number.isInteger(n)&&n>=1&&n<=20):[])}catch{return new Set}}function write(s){try{localStorage.setItem(KEY,JSON.stringify([...s]));return true}catch{return false}}let done=read(),n=Number(document.body.dataset.chapter||0),status=$("#completion-status");if(n){try{localStorage.setItem(RESUME,String(n))}catch{}}
function update(){document.querySelectorAll("[data-chapter-card]").forEach(a=>{let on=done.has(Number(a.dataset.chapterCard));a.classList.toggle("completed",on);a.querySelector(".done-dot").textContent=on?"✓":"";a.setAttribute("aria-label",a.dataset.label+(on?"，已完成":"，未完成"))});let p=$("#progress-text");if(p)p.textContent=done.size+" / 20 章 · "+Math.round(done.size/20*100)+"%";let f=$("#progress-fill");if(f){f.style.width=done.size/20*100+"%";f.parentElement.setAttribute("aria-valuenow",String(done.size))}let b=$("#mark-complete");if(b){b.textContent=done.has(n)?"取消本章完成标记":"标记本章已完成";b.setAttribute("aria-pressed",String(done.has(n)))}if(status)status.textContent=done.has(n)?"本章已标记完成":"完成自检题后再标记；进度仅保存在当前浏览器。";let resume=$("#resume");if(resume){let last=0;try{last=Number(localStorage.getItem(RESUME)||0)}catch{}if(!last||last<1||last>20)last=Array.from({length:20},(_,i)=>i+1).find(i=>!done.has(i))||1;resume.href="ch"+String(last).padStart(2,"0")+".html";resume.textContent=last===1&&!done.size?"开始第1章":"继续学习 · 第"+last+"章"}}
update();$("#mark-complete")?.addEventListener("click",()=>{if(!n)return;done.has(n)?done.delete(n):done.add(n);let ok=write(done);update();if(!ok&&status)status.textContent="当前浏览器禁止本地存储；标记仅在本次页面中有效。"});
let search=$("#chapter-search");if(search)search.addEventListener("input",()=>{let q=search.value.trim().toLowerCase(),count=0;document.querySelectorAll(".course-group").forEach(g=>{let visible=0;g.querySelectorAll("[data-chapter-card]").forEach(a=>{let show=!q||(a.textContent+" "+a.dataset.keywords).toLowerCase().includes(q);a.hidden=!show;if(show){visible++;count++}});g.hidden=!visible});$("#search-result").textContent=q?"匹配 "+count+" 章":"共20章"});
window.addEventListener("message",e=>{if(e.origin!==location.origin||!e.data||e.data.type!=="econ-lab-height")return;for(const frame of document.querySelectorAll(".lab-frame"))if(frame.contentWindow===e.source){let h=Number(e.data.height);if(Number.isFinite(h)&&h>0){const next=String(Math.max(240,Math.min(3200,Math.ceil(h)+8)));if(frame.height!==next)frame.height=next}}})})();

/* Reading depth is independent of completion marks; the choice lasts
   only within the current browser tab. Default to the complete text. */
(()=>{
 "use strict";
 const controls=[...document.querySelectorAll("[data-reading-mode]")];
 if(!controls.length)return;
 const explanation=document.querySelector("#reading-mode-description");
 const modeKey="econometrics-core-reading-mode-v2";
 function apply(mode,remember=true){
   const quick=mode==="intuition";
   document.body.classList.toggle("quick-read",quick);
   controls.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.readingMode===(quick?"intuition":"full"))));
   if(explanation)explanation.textContent=quick
    ?"先读白话解释，再看分步例题。保留图示、实验与自检。"
    :"先用白话讲清概念，再举例说明，随后给出定义与推导。";
   if(remember){try{sessionStorage.setItem(modeKey,quick?"intuition":"full")}catch{}}
 }
 let initial="full";
 try{if(sessionStorage.getItem(modeKey)==="intuition")initial="intuition"}catch{}
 const requested=new URLSearchParams(location.search).get("mode");
 if(requested==="full"||requested==="intuition")initial=requested;
 apply(initial);
 controls.forEach(b=>b.addEventListener("click",()=>apply(b.dataset.readingMode)));
})();
