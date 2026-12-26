/* Applied econometrics • lesson-local controls. No server writes. */
(() => {
  const body=document.body, id=body.dataset.econId;
  if(!id)return;
  const box=document.querySelector('.sweep'), $=s=>box.querySelector(s);
  const [min,step,initial,values]=JSON.parse(box.dataset.grid);
  const knob=$('input'), svg=$('svg');
  const fmt=v=>Number(v.toPrecision(6)).toLocaleString('zh-CN',{maximumSignificantDigits:6,useGrouping:false});
  const lo=Math.min(...values),hi=Math.max(...values);
  const X=i=>65+i*435/(values.length-1), Y=v=>145-119*(v-lo)/(hi-lo||1);
  const curve=values.map((v,i)=>(i?'L':'M')+X(i).toFixed(2)+' '+Y(v).toFixed(2)).join(' ');
  let marks='';
  for (const v of [lo,(lo+hi)/2,hi]){
    marks+='<path d="M65 '+Y(v)+' H500" stroke="#ccd9e7" stroke-dasharray="3 3"/><text x="56" y="'+(Y(v)+4)+'" font-size="12" text-anchor="end" fill="#344e69">'+fmt(Number(v.toPrecision(4)))+'</text>';
  }
  svg.innerHTML='<defs><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#7861c6" stop-opacity=".20"/><stop offset="1" stop-color="#54b8af" stop-opacity=".04"/></linearGradient></defs>'+marks+
    '<path d="'+curve+' L500 146 H65Z" fill="url(#mist)"/><path d="'+curve+'" stroke="#6754ac" fill="none" stroke-width="2.8"/><line class="barx" y2="146" stroke="#207a71" stroke-dasharray="4 3" stroke-width="1.6"/><circle r="6.3" stroke="white" stroke-width="2.6" fill="#087c74"/>';
  function paint(){
    const i=Number(knob.value),x=X(i),v=values[i],y=Y(v);
    const input=fmt(min+i*step),out=fmt(v);
    $('.dx').textContent=input;$('.dy').textContent=out;
    knob.setAttribute('aria-valuetext',input+'，结果 '+out);
    $('circle').setAttribute('cx',x);$('circle').setAttribute('cy',y);
    for(const a of ['x1','x2'])$('.barx').setAttribute(a,x);
    $('.barx').setAttribute('y1',y);
  }
  knob.addEventListener('input',paint);
  $('.initial').addEventListener('click',()=>{knob.value=initial;paint()});
  paint();
  const key='econ:applied:notes:'+id;
  const notes=document.createElement('details');notes.className='personal';
  notes.innerHTML='<summary>我的笔记</summary><textarea rows="5" aria-label="本节个人笔记" placeholder="记下需要再推一遍的步骤，或可以带回自己研究的问题。"></textarea><small role="status">仅保存在当前浏览器</small>';
  document.querySelector('#s7').prepend(notes);
  const field=notes.querySelector('textarea'),status=notes.querySelector('small');
  try{field.value=localStorage.getItem(key)||'';}catch{status.textContent='浏览器禁止本地存储，笔记需另行保存。'}
  field.addEventListener('input',()=>{try{if(field.value)localStorage.setItem(key,field.value);else localStorage.removeItem(key);status.textContent='已保存在当前浏览器';}catch{status.textContent='未能保存，请复制到本地。'}});
  function finish(){
    const art=document.querySelector('.econ-screenshot-concept-art');
    if(art){
      art.setAttribute('aria-label',svg.getAttribute('aria-label'));
      art.innerHTML='<svg viewBox="0 0 310 185" aria-hidden="true"><defs><linearGradient id="introFill" x2="0" y2="1"><stop stop-color="#8584ea" stop-opacity=".55"/><stop offset="1" stop-color="#7389de" stop-opacity=".04"/></linearGradient></defs><rect width="310" height="185" rx="9" fill="#243665"/>'+
        '<path d="M23 43H284M23 95H284M23 147H284M88 43V147M154 43V147M219 43V147" stroke="#d9deff" fill="none" opacity=".24"/>'+
        '<g transform="translate(-16 21) scale(.6 .87)"><path d="'+curve+' L500 145 H65 Z" fill="url(#introFill)"/><path d="'+curve+'" stroke="#9deada" fill="none" stroke-width="4.2" stroke-linejoin="round"/></g>'+
        '<circle cx="'+(X(initial)*.6-16)+'" cy="'+(Y(values[initial])*.87+21)+'" r="5" fill="#ce9ffc" stroke="#fff" stroke-width="2"/>'+
        '<g font-family="system-ui,sans-serif" font-size="13" fill="#e8edff"><text x="22" y="25" class="result-name"/><text x="22" y="172" class="param-name" /><text x="286" y="172" text-anchor="end" fill="#9deada">'+id+'</text></g></svg>';
      art.querySelector('.result-name').textContent=$('.readout span').textContent+'  '+fmt(values[initial]);
      art.querySelector('.param-name').textContent=$('label').textContent.trim();
    }
    const main=document.querySelector('main');
    const headline=main.querySelector('#s1 h2');
    for (const p of main.querySelectorAll('.econ-screenshot-pillar-copy small'))p.textContent=p.textContent.replace(/^\$\$.*$/,'查看本段推导');
    const overview=main.querySelector('.econ-screenshot-intro-prose');
    if(overview && headline && !overview.querySelector('.go-test')){
      const a=document.createElement('a');a.href='#s4';a.className='go-test';a.textContent='调整参数，观察变化 →';overview.append(a);
    }
    for(const pre of main.querySelectorAll('pre')){
      if (pre.closest('details.cr-reader-codefold')||pre.previousElementSibling?.classList.contains('cr-reader-codebar')) continue;
      const button=document.createElement('button');button.textContent='复制代码';button.type='button';button.className='copy-source';
      button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pre.textContent);button.textContent='已复制'}catch{button.textContent='请选中代码复制'}});
      pre.before(button);
    }
  }
  window.addEventListener('load',finish,{once:true});
})();
