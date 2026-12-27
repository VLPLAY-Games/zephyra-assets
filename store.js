'use strict';
const $=s=>document.querySelector(s), modal=$('dialog'), form=$('form');
let packages=[];
function add(parent,tag,text,style){
  const el=document.createElement(tag);
  if(style)el.className=style;
  if(text)el.textContent=text;
  parent.append(el);
  return el;
}
function summary(el,p){
  const img=add(add(el,'div','','art'),'img');
  img.src=p.preview||'mark.png';
  img.alt=p.name;
  add(el,'small',p.categories.join(' · '));
  add(el,'h2',p.name);
  add(el,'span',p.version+' · '+p.license+' · '+(p.bytes/1024).toFixed(1)+' KiB');
  add(el,'p',p.description);
}
function details(){
  const p=packages.find(item=>item.id===location.hash.slice(1));
  if(!p){modal.close();return;}
  const article=$('article');
  article.replaceChildren();
  summary(article,p);
  const list=add(article,'ul');
  for(const text of p.contents||[])add(list,'li',text);
  add(article,'p','Engine '+p.engine+' · '+p.hosts.join(', '));
  add(article,'code','SHA-256 '+p.sha256);
  add(article,'br');
  if(p.url.startsWith('https://github.com/VLPLAY-Games/')){
    const a=add(article,'a','Download ZIP ↓','download');a.href=p.url;
  }
  modal.showModal();
}
function render(){
  const query=$('input').value.trim().toLowerCase(),kind=$('#kind').value;
  const results=packages.filter(p=>(!kind||p.kind===kind)&&
    (!$('#host').value||p.hosts.includes($('#host').value))&&
    (!$('#category').value||p.categories.includes($('#category').value))&&
    [p.name,p.description,...p.categories].join(' ').toLowerCase().includes(query));
  $('section').replaceChildren();
  $('[role=status]').textContent=results.length?results.length+' available':'No matching packages. Try another filter.';
  for(const p of results){
    const link=add($('section'),'a','','card');link.href='#'+p.id;summary(link,p);
  }
}
form.oninput=render;form.onreset=()=>setTimeout(render);form.onsubmit=e=>e.preventDefault();
window.onhashchange=details;
$('.close').onclick=()=>modal.close();
modal.onclose=()=>history.replaceState(null,'',location.pathname+location.search);
fetch('index.json').then(r=>r.json()).then(data=>{
  packages=data.packages;
  for(const name of [...new Set(packages.flatMap(p=>p.categories))].sort())add($('#category'),'option',name);
  render();details();
}).catch(()=>{$('[role=status]').textContent='Catalog unavailable. Reload to retry.';});
