(() => {
  'use strict';
  const selector='.front .scene';
  const pending=new Set();
  const ready=el=>el.setAttribute('data-theme-art-ready','');
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      ready(entry.target);
      observer.unobserve(entry.target);
      pending.delete(entry.target);
    }
  },{rootMargin:'300px 0px'}):null;
  const sync=()=>{
    for(const el of pending) if(!el.isConnected){observer?.unobserve(el);pending.delete(el);}
    for(const el of document.querySelectorAll(selector)){
      if(el.hasAttribute('data-theme-art-ready')||pending.has(el))continue;
      if(observer){pending.add(el);observer.observe(el);}else ready(el);
    }
  };
  let queued=false;
  const later=()=>{
    if(queued)return;
    queued=true;
    requestAnimationFrame(()=>{queued=false;sync();});
  };
  sync();
  if(typeof MutationObserver==='function')new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
})();
