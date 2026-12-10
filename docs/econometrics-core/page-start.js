/* Course page entry position. Normal opens start at the heading; explicit links retain their anchor. */
(()=>{
  "use strict";
  const hasAnchor=()=>location.hash.length>1;
  // Set this in the head, before the browser restores a historical scroll offset.
  try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(_){}
  let stopped=false, timers=[], frames=[], settleTimer, entryDeadline;
  let entryHash=location.hash, restoreBehavior=null;
  const root=document.documentElement;
  function prepare(){
    if(entryHash.length<=1||restoreBehavior)return;
    const previous=root.style.getPropertyValue("scroll-behavior");
    const priority=root.style.getPropertyPriority("scroll-behavior");
    // Native fragment navigation otherwise starts a smooth animation before late layout.
    root.style.setProperty("scroll-behavior","auto","important");
    restoreBehavior=()=>{if(previous)root.style.setProperty("scroll-behavior",previous,priority);
      else root.style.removeProperty("scroll-behavior")};
  }
  prepare();
  if(hasAnchor())entryDeadline=setTimeout(stop,6000);
  function clear(){timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);clearTimeout(settleTimer);timers=[];frames=[]}
  function stop(){stopped=true;clear();clearTimeout(entryDeadline);restoreBehavior?.();restoreBehavior=null}
  function reset(){
    if(stopped||location.hash!==entryHash)return;
    if(hasAnchor()){
      let id=entryHash.slice(1);
      try{id=decodeURIComponent(id)}catch(_){}
      const target=document.getElementById(id);
      if(target)target.scrollIntoView({block:"start",behavior:"instant"});
      return;
    }
    // CSS smooth scrolling is useful for deliberate links, not initial positioning.
    try{window.scrollTo({left:0,top:0,behavior:"instant"})}
    catch(_){window.scrollTo(0,0)}
  }
  function schedule(afterLoad=false){
    if(stopped||location.hash!==entryHash)return;
    clear();
    reset();
    // Cover the browser's initial layout/restoration and late-loading embedded content.
    frames.push(requestAnimationFrame(()=>{reset();frames.push(requestAnimationFrame(reset))}));
    for(const ms of (hasAnchor()?[80,250,600,1000,1600]:[80,250,600,1000]))
      timers.push(setTimeout(reset,ms));
    // Keep startup corrections bounded, and preserve in-page smooth navigation thereafter.
    if(afterLoad&&hasAnchor())settleTimer=setTimeout(stop,1700);
  }
  // Any deliberate navigation or reading gesture immediately disarms the startup reset.
  for(const event of ["wheel","touchstart","pointerdown","keydown"])
    window.addEventListener(event,stop,{capture:true,passive:true});
  window.addEventListener("hashchange",stop);
  document.addEventListener("DOMContentLoaded",()=>schedule(),{once:true});
  window.addEventListener("load",()=>{
    schedule(true);
    if(hasAnchor()){
      document.fonts?.ready.then(reset,()=>{});
      window.MathJax?.startup?.promise?.then(reset,()=>{});
    }
  },{once:true});
  window.addEventListener("pageshow",event=>{
    if(!event.persisted)return;
    // Preserve the user’s location on Back/Forward for deep-link entries.
    if(hasAnchor())return;
    clear();stopped=false;entryHash=location.hash;schedule();
  });
  // User gestures within same-origin embedded experiments also disarm the parent.
  window.addEventListener("message",event=>{
    if(event.origin!==location.origin||event.data?.type!=="econ-lab-user-interaction")return;
    const isLab=[...document.querySelectorAll("iframe.lab-frame")].some(f=>f.contentWindow===event.source);
    if(isLab)stop();
  });
})();