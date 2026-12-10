/* Course page entry position. Normal opens start at the heading; explicit links retain their anchor. */
(()=>{
  "use strict";
  const hasAnchor=()=>location.hash.length>1;
  // Set this in the head, before the browser restores a historical scroll offset.
  try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(_){}
  let stopped=hasAnchor(), timers=[], frames=[];
  function clear(){timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);timers=[];frames=[]}
  function stop(){stopped=true;clear()}
  function reset(){
    if(stopped||hasAnchor())return;
    // CSS smooth scrolling is useful for deliberate links, not initial positioning.
    try{window.scrollTo({left:0,top:0,behavior:"instant"})}
    catch(_){window.scrollTo(0,0)}
  }
  function schedule(){
    if(stopped||hasAnchor())return;
    reset();
    // Cover the browser's initial layout/restoration and late-loading embedded content.
    frames.push(requestAnimationFrame(()=>{reset();frames.push(requestAnimationFrame(reset))}));
    for(const ms of [80,250,600,1000])timers.push(setTimeout(reset,ms));
  }
  // Any deliberate navigation or reading gesture immediately disarms the startup reset.
  for(const event of ["wheel","touchstart","pointerdown","keydown"])
    window.addEventListener(event,stop,{capture:true,passive:true});
  window.addEventListener("hashchange",stop);
  document.addEventListener("DOMContentLoaded",schedule,{once:true});
  window.addEventListener("load",schedule,{once:true});
  window.addEventListener("pageshow",event=>{
    if(event.persisted){clear();stopped=hasAnchor()}
    schedule();
  });
  // User gestures within same-origin embedded experiments also disarm the parent.
  window.addEventListener("message",event=>{
    if(event.origin!==location.origin||event.data?.type!=="econ-lab-user-interaction")return;
    const isLab=[...document.querySelectorAll("iframe.lab-frame")].some(f=>f.contentWindow===event.source);
    if(isLab)stop();
  });
})();