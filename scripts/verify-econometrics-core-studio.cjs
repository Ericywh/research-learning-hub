// Verify visual-reader assets and UI using Chromium on the generated site.
// The local fixture excludes only the remote MathJax CDN so the smoke test is offline;
// the production HTML, formulas, and lab code remain unmodified.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=path.resolve(process.argv[2]||'_site'),dir=path.join(root,'econometrics-core');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const themes=['algebra','calculus','probability','statistics','econometrics'];
const group=n=>n<=4?0:n<=7?1:n<=11?2:n<=15?3:4;
const notes=JSON.parse(read('intuition-notes.json'));
let count=0,figures=0,labFrames=0,formulaBlocks=0;
for(let n=1;n<=20;n++){
 const name='ch'+String(n).padStart(2,'0')+'.html',html=read(name),theme=themes[group(n)];
 const total=(html.match(/data-intuition-section="/g)||[]).length;
 assert(total===notes[n-1].notes.length,name+' lost intuition notes');
 assert((html.match(/class="formal-label"/g)||[]).length===total,name+' missing formal labels');
 assert((html.match(/class="lesson-heading"/g)||[]).length===total,name+' missing section headers');
 for(const marker of ['data-theme="'+theme+'"','class="chapter-hero-main"','class="chapter-art"','art/'+theme+'.svg','class="reader-toc"','class="mobile-nav-toggle"','reader-studio.css','reader-studio.js','data-reading-mode="full"','data-reading-mode="intuition"','id="self-check"'])assert(html.includes(marker),name+' missing '+marker);
 count+=total;figures+=(html.match(/<figure>/g)||[]).length;labFrames+=(html.match(/class="lab-frame"/g)||[]).length;formulaBlocks+=(html.match(/class="display-math"/g)||[]).length;
}
assert(count===74,'Expected 74 notes');
const examples=read('examples.html'),source=read('source.md');
assert(examples.includes('page-start.js?') && examples.includes('worked-examples.css?') && read('worked-examples.css').includes('.worked-example'),'Missing example reader assets');
assert((examples.match(/data-terms="/g)||[]).length===count,'Example index size');
let worked=0;
for(let n=1;n<=20;n++){
 const file='ch'+String(n).padStart(2,'0')+'.html',html=read(file);
 const keys=[...html.matchAll(/data-intuition-section="([^"]+)"/g)].map(m=>m[1]);
 const sections=[...html.matchAll(/<section class="worked-example" id="([^"]+)" data-worked-example="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
 assert(sections.length===keys.length && html.includes('worked-examples.css?'),file+' missing worked examples');
 for(const [i,[,id,key,body]] of sections.entries()){
   assert(key===keys[i] && examples.includes('href="'+file+'#'+id+'"') && source.includes('**白话例题 '+key+'｜'),'Missing example link or text '+key);
   assert((body.match(/<li>/g)||[]).length===3 && body.includes('class="prompt"') && body.includes('<details><summary>') && body.includes('</summary><p>'),'Missing steps, practice or solution '+key);
   const intro=body.match(/^\s*<aside class="intuition-note" data-intuition-section="([^"]+)"[^>]*>([\s\S]*?)<\/aside>/);
   assert(intro && intro[1]===key && intro[2].includes('白话解释') && (intro[2].match(/<p>/g)||[]).length===2,'Missing plain-language introduction '+key);
   assert(body.indexOf('举例说明')>intro[0].length && body.indexOf('举例说明')<body.indexOf('<ol'),'Worked example out of order '+key);
   assert(notes[n-1].notes[i].every(t=>source.includes(t)),'Missing introductory text in source '+key);
   worked++;
 }
}
console.log('PASS '+worked+' sections with plain explanation first, then example, practice and answer.');
assert(figures===18,'Expected original 18 figures');
assert(labFrames===14,'Expected original 14 embedded lab instances');
assert(formulaBlocks>40,'Display equations missing');
for(const t of [...themes,'course-cover'])assert(read('art/'+t+'.svg').startsWith('<svg'),'Missing artwork '+t);
const home=read('index.html');
assert((home.match(/class="course-group" data-theme=/g)||[]).length===5,'Course index themes missing');
assert((home.match(/data-chapter-card="/g)||[]).length===20,'Course index chapters missing');
assert((read('labs.html').match(/<section class="panel" id="e\d+" data-theme=/g)||[]).length===10,'Lab panel themes missing');
assert(read('reader-studio.css').includes('Reader Studio v3'),'Stylesheet missing');
cp.execFileSync(process.execPath,['--check',path.join(dir,'reader-studio.js')],{stdio:'inherit'});
console.log('PASS static studio:',{chapters:20,notes:count,figures,labFrames,formulaBlocks,themes:5,art:6});
const chrome=cp.execFileSync('bash',['-lc','command -v google-chrome || command -v google-chrome-stable || command -v chromium || command -v chromium-browser || true'],{encoding:'utf8'}).trim();
assert(chrome,'Chromium not installed');
const fixture=path.join(dir,'__studio_layout_smoke.html'),profile=fs.mkdtempSync(path.join(os.tmpdir(),'studio-chrome-'));
const script='<script>window.addEventListener("load",function(){try{const q=s=>document.querySelector(s),visible=e=>e&&getComputedStyle(e).display!=="none",check=(x,m)=>{if(!x)throw Error(m)},mobile=innerWidth<901;check(document.body.classList.contains("studio-ready"),"studio not initialized");check(getComputedStyle(q(".chapter-heading")).backgroundImage.includes("linear-gradient"),"cover style");check(getComputedStyle(q(".chapter-heading")).color==="rgb(255, 255, 255)","cover color");check(q(".chapter-art img").naturalWidth>0,"missing image");check(visible(q(".reader-toc"))===(!mobile&&innerWidth>=1390),"TOC responsive");check(visible(q(".mobile-nav-toggle"))===mobile,"mobile nav visibility");if(mobile){check(!visible(q(".sidebar-content")),"mobile menu must be collapsed");q(".mobile-nav-toggle").click();check(visible(q(".sidebar-content")),"mobile menu open");q(".mobile-nav-toggle").click();check(!visible(q(".sidebar-content")),"mobile menu close")}const rect=q(".reader").getBoundingClientRect();check(rect.left>=-2&&rect.right<=innerWidth+2,"reader width");q("[data-reading-mode=intuition]").click();check(document.body.classList.contains("quick-read")&&!visible(q(".formal-label"))&&visible(q(".intuition-note"))&&visible(q(".prose figure"))&&visible(q(".worked-example")),"quick read layout");q("[data-reading-mode=full]").click();check(!document.body.classList.contains("quick-read")&&visible(q(".formal-label")),"full read restore");const sample=q(".worked-example"),solution=sample.querySelector("details");check(sample.querySelector(".intuition-note").getBoundingClientRect().bottom<=sample.querySelector(".example-head").getBoundingClientRect().top,"explanation must precede example");check(visible(sample)&&sample.scrollWidth<=sample.clientWidth+2&&!solution.open,"example layout");solution.querySelector("summary").click();check(solution.open&&solution.querySelector("p").getBoundingClientRect().height>0,"example solution");solution.querySelector("summary").click();check(!solution.open,"close solution");const zoom=q(".figure-zoom");check(zoom,"figure zoom unavailable");zoom.click();check(q(".figure-dialog").open,"figure dialog did not open");q(".zoom-close").click();check(!q(".figure-dialog").open,"figure dialog did not close");document.body.setAttribute("data-studio-smoke","pass");document.body.setAttribute("data-studio-width",String(innerWidth))}catch(e){document.body.setAttribute("data-studio-smoke","fail");document.body.setAttribute("data-studio-error",e.message)}});</script>';
try{
 const orig=read('ch03.html').replace(/<script defer src="https:\/\/cdn\.jsdelivr\.net\/npm\/mathjax[^"]*"><\/script>/g,'');
 fs.writeFileSync(fixture,orig.replace('</body>',script+'</body>'));
 for(const [label,size] of [['desktop','1440,1000'],['mobile','390,844']]){
  const html=cp.execFileSync(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--allow-file-access-from-files','--user-data-dir='+path.join(profile,label),'--window-size='+size,'--force-device-scale-factor=1','--virtual-time-budget=6000','--dump-dom',pathToFileURL(fixture).href],{encoding:'utf8',maxBuffer:16*1024*1024,timeout:60000,stdio:['ignore','pipe','ignore']});
  const result=html.match(/data-studio-smoke="([^"]+)"/),width=html.match(/data-studio-width="([^"]+)"/),err=html.match(/data-studio-error="([^"]+)"/);
  assert(result&&result[1]==='pass',label+' browser smoke failed: '+(err?.[1]||'no test result'));
  assert(width&&(label==='desktop'?+width[1]>=1390:+width[1]<901),label+' unexpected viewport');
  console.log('PASS Chromium '+label+' layout ('+width[1]+'px), navigation, reading mode, worked example, solution and figure dialog.');
 }
}finally{fs.rmSync(fixture,{force:true});fs.rmSync(profile,{recursive:true,force:true})}
