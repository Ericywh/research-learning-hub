// Regression test: fresh entry stays at top; deliberate anchors and reading gestures work.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
const dir=path.resolve(process.argv[2]||'_site','econometrics-core'),read=p=>fs.readFileSync(path.join(dir,p),'utf8'),assert=(x,m)=>{if(!x)throw Error(m)};
const names=['index.html','guide.html','appendix-a.html','appendix-b.html','appendix-c.html','motion.html','labs.html',...Array.from({length:20},(_,i)=>'ch'+String(i+1).padStart(2,'0')+'.html')];
let frames=0;
for(const name of names){
 const html=read(name);assert(html.includes('src="page-start.js?v=20261210-top2"'),name+' missing entry guard');
 for(const f of html.matchAll(/<iframe\b[^>]*\bsrc="([^"]+)"/g)){if(f[1].startsWith('labs.html?lab=')){assert(!f[1].includes('#'),name+' contains auto-scroll fragment');frames++}}
}
assert(frames===14,'Expected 14 embedded labs, got '+frames);
assert(read('labs.html').includes('dataset.embeddedLab=id')&&read('labs.html').includes('panel.getBoundingClientRect()'),'Embedded-lab layout guard missing');
cp.execFileSync(process.execPath,['--check',path.join(dir,'page-start.js')],{stdio:'inherit'});
cp.execFileSync(process.execPath,['--check',path.join(dir,'course.js')],{stdio:'inherit'});
const chrome=cp.execFileSync('bash',['-lc','command -v google-chrome || command -v google-chrome-stable || command -v chromium || true'],{encoding:'utf8'}).trim();assert(chrome,'Chromium unavailable');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'econ-top-')),portFile=path.join(tmp,'port');
const fixtures=[];
function fixture(name,source,script){
 const file='__entry_'+name+'.html';
 const html=source.replace(/<script defer src="https:\/\/cdn\.jsdelivr\.net\/npm\/mathjax[^"]*"><\/script>/g,'');
 fs.writeFileSync(path.join(dir,file),html.replace('</body>','<script>'+script+'</script></body>'));
 fixtures.push(file);return file;
}
const normalTest='window.addEventListener("load",()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"});setTimeout(()=>{try{if(scrollY>3)throw Error("automatic opening offset "+scrollY);window.dispatchEvent(new WheelEvent("wheel",{deltaY:400}));window.scrollTo({top:600,behavior:"instant"});setTimeout(()=>{document.body.dataset.entryResult=scrollY>100?"pass":"fail";document.body.dataset.entryDetail=String(scrollY)},400)}catch(e){document.body.dataset.entryResult="fail";document.body.dataset.entryDetail=e.message}},1350)});';
const anchorTest='window.addEventListener("load",()=>setTimeout(()=>{let y=document.getElementById("s2").getBoundingClientRect().top;document.body.dataset.entryResult=scrollY>100&&Math.abs(y)<500?"pass":"fail";document.body.dataset.entryDetail="scroll "+scrollY+" anchor "+y},1400));';
const motionAnchorTest=anchorTest.replace('getElementById("s2")','getElementById("motion-two-stage")');
const embeddedTest='window.addEventListener("load",()=>setTimeout(()=>{const visible=[...document.querySelectorAll(".panel")].filter(e=>getComputedStyle(e).display!=="none");document.body.dataset.entryResult=location.hash===""&&scrollY<=3&&visible.length===1&&visible[0].id==="e10"?"pass":"fail";document.body.dataset.entryDetail=location.hash+" "+scrollY+" "+visible.map(x=>x.id)},1400));';
const sizeTest='window.addEventListener("load",()=>setTimeout(()=>{const f=document.querySelector("iframe"),initial=+f.height,doc=f.contentDocument;setTimeout(()=>{const actual=doc.querySelector("main").getBoundingClientRect().height;document.body.dataset.entryResult=initial===+f.height&&Math.abs(+f.height-Math.max(240,Math.min(3200,Math.ceil(actual)+8)))<=2?"pass":"fail";document.body.dataset.entryDetail="initial "+initial+" final "+f.height+" content "+actual},500)},1400));';
const home=fixture('home',read('index.html'),normalTest),chapter=fixture('chapter',read('ch20.html'),normalTest),anchor=fixture('anchor',read('ch02.html'),anchorTest),embedded=fixture('lab',read('labs.html'),embeddedTest);
const mobileMotion=fixture('motion-anchor',read('ch18.html'),motionAnchorTest);
const frame=fixture('frame','<!doctype html><html><head><meta charset="utf-8"><script defer src="course.js"></script></head><body><iframe class="lab-frame" src="labs.html?lab=e10" width="650" height="710" style="display:block"></iframe></body></html>',sizeTest);
const serverCode='import http.server,sys,os; os.chdir(sys.argv[1]); s=http.server.ThreadingHTTPServer(("127.0.0.1",0),http.server.SimpleHTTPRequestHandler); open(sys.argv[2],"w").write(str(s.server_port)); s.serve_forever()';
const server=cp.spawn('python3',['-c',serverCode,dir,portFile],{stdio:'ignore'});
try{
 for(let i=0;i<100&&!fs.existsSync(portFile);i++)Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,50);
 assert(fs.existsSync(portFile),'Local regression-test HTTP server failed');
 const url='http://127.0.0.1:'+fs.readFileSync(portFile,'utf8').trim()+'/';
 const cases=[['home',home,'1440,1000'],['chapter-mobile',chapter,'390,844'],['explicit-anchor',anchor+'#s2','1440,1000'],['explicit-motion-anchor-mobile',mobileMotion+'#motion-two-stage','390,844'],['legacy-embedded-fragment',embedded+'?lab=e10#e10','650,710'],['stable-iframe-height',frame,'1000,900']];
 for(const [label,file,size] of cases){
  const dom=cp.execFileSync(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--user-data-dir='+path.join(tmp,label),'--window-size='+size,'--force-device-scale-factor=1','--virtual-time-budget=7500','--dump-dom',url+file],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:60000,stdio:['ignore','pipe','ignore']});
  const result=dom.match(/data-entry-result="([^"]+)"/),detail=dom.match(/data-entry-detail="([^"]*)"/);
  assert(result&&result[1]==='pass',label+' failed: '+(detail?.[1]||'no browser result'));
  console.log('PASS page entry: '+label+' ('+(detail?.[1]||'')+')');
 }
}finally{server.kill();for(const f of fixtures)fs.rmSync(path.join(dir,f),{force:true});fs.rmSync(tmp,{recursive:true,force:true})}
