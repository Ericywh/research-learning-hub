// Validate all original animation lessons, poster files, chapter anchors, and actual browser controls.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),os=require('node:os'),cp=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=path.resolve(process.argv[2]||'_site'),dir=path.join(root,'econometrics-core');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8'),assert=(v,m)=>{if(!v)throw Error(m)};
const catalog=JSON.parse(read('media/catalog.json')),videos=JSON.parse(read('media/videos.json'));
assert(catalog.length===30&&Object.keys(videos).length===17,'Missing animation or video references');
const context=vm.createContext({window:{}});const assets=['motion-engine','part1','part2','part3','part4','part5a','part5b'];
assets.forEach(x=>vm.runInContext(read('media/'+x+'.js'),context,{timeout:5000,filename:x+'.js'}));
const M=context.window.EconMotion;
assert(Object.keys(M.lessons).length===30,'Registered animations mismatch');
let seen=new Set(),steps=0,rendered=0,notes=0,figures=0,labs=0,formulas=0,videoCount=0;
for(let n=1;n<=20;n++){
 const h=read('ch'+String(n).padStart(2,'0')+'.html'),expected=catalog.filter(x=>Number(x.sec.split('.')[0])===n);
 const ids=[...h.matchAll(/data-motion-id="([^"]+)"/g)].map(m=>m[1]);
 assert(ids.length===expected.length&&ids.length>0,'Chapter '+n+' missing animation');
 for(const x of expected){assert(ids.includes(x.id)&&h.includes('id="motion-'+x.id+'"'),'Chapter '+n+' missing '+x.id);assert(!seen.has(x.id),'Duplicate animation '+x.id);seen.add(x.id);assert(read('media/posters/'+x.id+'.svg').startsWith('<svg'),'Missing poster '+x.id);if(videos[x.id])assert(h.includes(videos[x.id][0]),'Missing official video '+x.id)}
 notes+=(h.match(/data-intuition-section="/g)||[]).length;figures+=(h.match(/<figure>/g)||[]).length;labs+=(h.match(/class="lab-frame"/g)||[]).length;formulas+=(h.match(/class="display-math"/g)||[]).length;videoCount+=(h.match(/class="motion-video" href=/g)||[]).length;
}
assert(notes===74&&figures===18&&labs===14&&formulas===55,'Original chapter content changed');
assert(videoCount===17,'Expected 17 direct video cards');
for(const x of catalog){const d=M.lessons[x.id];assert(d&&d.sec===x.sec&&d.steps.length===x.steps,'Metadata mismatch '+x.id);steps+=d.steps.length;for(let k=0;k<d.steps.length;k++)for(const off of [0,.8,1.8,5.9]){const z=M.at(d,k*(d.seconds||8)+off);const svg=M.render(d,z.v,z.k);assert(svg.startsWith('<svg')&&!/NaN|Infinity|undefined/.test(svg),'Invalid frame '+x.id+' '+k+' '+off);rendered++;}}
assert(steps===90&&rendered===360,'Animation step total');
const lib=read('motion.html');assert((lib.match(/data-motion-catalog="/g)||[]).length===30,'Animation directory entries missing');
assert((lib.match(/class="motion-video" href=/g)||[]).length===17,'Video directory entries missing');
console.log('PASS animation content: '+seen.size+' lessons, '+steps+' steps, '+rendered+' finite SVG frames, 30 posters, 17 official videos; original notes/formulas/figures/labs preserved');
const chrome=cp.execFileSync('bash',['-lc','command -v google-chrome || command -v google-chrome-stable || command -v chromium || true'],{encoding:'utf8'}).trim();
assert(chrome,'Chromium missing');
const fixture=path.join(dir,'__motion_smoke.html'),profile=fs.mkdtempSync(path.join(os.tmpdir(),'econ-motion-'));
const test='<script>window.addEventListener("load",function(){const result=document.body;try{const q=(p,s)=>p.querySelector(s),check=(x,m)=>{if(!x)throw Error(m)},a=q(document,"#motion-kernel"),b=q(document,"#motion-rank");check(a.dataset.motionReady==="true"&&b.dataset.motionReady==="true","mount");check(q(a,".motion-screen svg"),"SVG preview");let old=q(a,".motion-screen").innerHTML;q(a,".motion-next").click();check(a.dataset.motionStep==="2"&&q(a,".motion-screen").innerHTML!==old,"next frame");q(a,".motion-prev").click();check(a.dataset.motionStep==="1","previous");q(a,"[data-motion-step=\\"2\\"]").click();check(a.dataset.motionStep==="3"&&q(a,".motion-transcript li:last-child").textContent.length>15,"jump/transcript");let seek=q(a,".motion-seek");seek.value=0;seek.dispatchEvent(new Event("input"));check(a.dataset.motionStep==="1","seek");q(a,".motion-speed").value="1.5";q(a,".motion-speed").dispatchEvent(new Event("change"));q(a,".motion-play").click();check(a.dataset.motionState==="playing","play");q(a,".motion-play").click();check(a.dataset.motionState==="paused","pause");q(a,".motion-reset").click();check(a.dataset.motionState==="playing"&&a.dataset.motionStep==="1","restart");q(a,".motion-play").click();q(document,"[data-reading-mode=intuition]").click();check(getComputedStyle(a).display!=="none","quick mode animation");q(document,"[data-reading-mode=full]").click();const rect=a.getBoundingClientRect();check(rect.left>=-2&&rect.right<=innerWidth+2,"responsive width");result.dataset.motionSmoke="pass";result.dataset.motionWidth=String(innerWidth)}catch(e){result.dataset.motionSmoke="fail";result.dataset.motionError=e.message}})</script>';
try{
 let h=read('ch02.html').replace(/<script defer src="https:\/\/cdn\.jsdelivr\.net\/npm\/mathjax[^"]*"><\/script>/g,'');
 fs.writeFileSync(fixture,h.replace('</body>',test+'</body>'));
 for(const [name,size] of [['desktop','1440,1000'],['mobile','390,844']]){
  const dom=cp.execFileSync(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--allow-file-access-from-files','--user-data-dir='+path.join(profile,name),'--window-size='+size,'--force-device-scale-factor=1','--virtual-time-budget=6000','--dump-dom',pathToFileURL(fixture).href],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:60000,stdio:['ignore','pipe','ignore']});
  const result=dom.match(/data-motion-smoke="([^"]+)"/),error=dom.match(/data-motion-error="([^"]+)"/),width=dom.match(/data-motion-width="([^"]+)"/);
  assert(result&&result[1]==='pass',name+' browser motion test failed: '+(error?.[1]||'no result'));
  console.log('PASS Chromium '+name+' ('+width?.[1]+'px): mount, play/pause, restart, seek, steps, speed, transcript, quick reading, responsive layout');
 }
}finally{fs.rmSync(fixture,{force:true});fs.rmSync(profile,{recursive:true,force:true})}
