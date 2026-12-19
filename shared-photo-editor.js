(() => {
 'use strict';
 const W=960,H=720;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const labels=['写真の向きを整える','大きさと位置を整える','カード裏面をプレビュー'];
 const tips=['右・左に90度ずつ回転できます。','枠に合わせるか、写真全体を入れるか選べます。位置の調整には矢印か「指で写真を動かす」を使えます。','このプレビューの写真がカード裏面に入ります。最後に「保存する」を押すまで、共有先には送られません。'];
 function exportCanvas(c){
  return new Promise((resolve,reject)=>{
   const fallback=()=>{try{
    const value=c.toDataURL('image/jpeg',.88).split(',')[1];
    if(!value)throw Error('ENCODE');
    resolve(new Blob([Uint8Array.from(atob(value),x=>x.charCodeAt(0))],{type:'image/jpeg'}));
   }catch(e){reject(e)}};
   if(!c.toBlob){fallback();return;}
   try{c.toBlob(blob=>blob?.size?resolve(blob):fallback(),'image/jpeg',.88)}catch{fallback()}
  });
 }
 window.openSharedPhotoEditor=async ({host,source,apply,cancel,isCurrent})=>{
  const raw=URL.createObjectURL(source);
  let img;
  try{img=await loadImage(raw).catch(async()=>loadImage(await photoURL(source)))}finally{URL.revokeObjectURL(raw)}
  if(!isCurrent())return;
  host.innerHTML=`<h4 id="cropTitle" tabindex="-1"></h4><div id="cropBody" role="region" aria-label="写真の調整項目" tabindex="0"><p id="cropHint"></p>
   <canvas width="${W}" height="${H}" id="cropFrame" role="img" aria-label="写真のプレビュー"></canvas>
   <div id="rotateControls" class="cropControls"><button type="button" data-action="left">↶ 左に90°</button><button type="button" data-action="right">↷ 右に90°</button></div>
   <div id="resizeControls" hidden>
    <div class="cropControls" role="group" aria-label="写真の収まり"><button type="button" data-action="fit">全体を入れる</button><button type="button" data-action="fill">枠いっぱい</button></div>
    <label id="zoomLabel">拡大・縮小 <output id="zoomValue">100%</output><input type="range" id="photoZoom" min="100" max="300" step="5" value="100"></label>
    <div class="cropControls"><button type="button" data-action="drag" aria-pressed="false">指で写真を動かす</button></div>
    <div class="cropControls cropPosition" role="group" aria-label="写真の位置"><button type="button" data-action="nudge-left" aria-label="左へ">←</button><button type="button" data-action="nudge-up" aria-label="上へ">↑</button><button type="button" data-action="nudge-down" aria-label="下へ">↓</button><button type="button" data-action="nudge-right" aria-label="右へ">→</button><button type="button" data-action="center">中央に戻す</button></div>
   </div>
   <p id="cropError" role="status"></p></div>
   <div class="cropControls cropNav"><button type="button" data-action="back">戻る</button><button type="button" data-action="cancel">やめる</button><button type="button" class="primary" data-action="next">次へ</button></div>`;
  const el=id=>host.querySelector('#'+id), action=k=>host.querySelector('[data-action="'+k+'"]');
  const canvas=el('cropFrame'),context=canvas.getContext('2d',{alpha:false});
  if(!context)throw Error('ENCODE');
  let step=0, turns=0, mode='fit',zoom=1,dx=0,dy=0,drag=null,busy=false,movePhoto=false;
  const width=img.naturalWidth,height=img.naturalHeight;
  if(!width||!height)throw Error('READ');
  function draw(){
   const swap=turns%2!==0,rw=swap?height:width,rh=swap?width:height;
   const size=(mode==='fit'?Math.min:Math.max)(W/rw,H/rh)*zoom;
   const maxX=Math.abs(W-rw*size)/2,maxY=Math.abs(H-rh*size)/2;
   dx=clamp(dx,-maxX,maxX);dy=clamp(dy,-maxY,maxY);
   context.setTransform(1,0,0,1,0,0);context.fillStyle='#fff';context.fillRect(0,0,W,H);
   context.translate(W/2+dx,H/2+dy);context.rotate(turns*Math.PI/2);
   context.drawImage(img,-width*size/2,-height*size/2,width*size,height*size);
   context.setTransform(1,0,0,1,0,0);
  }
  function update(){
   el('cropTitle').textContent=(step+1)+' / 3　'+labels[step];
   el('cropHint').textContent=tips[step];
   el('rotateControls').hidden=step!==0;
   el('resizeControls').hidden=step!==1;
   canvas.classList.toggle('positionable',step===1&&movePhoto);
   action('drag').setAttribute('aria-pressed',String(movePhoto));
   action('drag').textContent=movePhoto?'スクロールに戻す':'指で写真を動かす';
   canvas.dataset.rotation=String(turns*90);
   action('back').hidden=step===0;
   action('next').textContent=step===2?'この写真を使う':'次へ';
   action('fit').setAttribute('aria-pressed',String(mode==='fit'));
   action('fill').setAttribute('aria-pressed',String(mode==='fill'));
   const slider=el('photoZoom');slider.min=mode==='fit'?'60':'100';slider.value=String(Math.round(zoom*100));
   el('zoomValue').textContent=Math.round(zoom*100)+'%';
   draw();
  }
  const last=()=>{el('cropBody').scrollTop=0;el('cropTitle').focus({preventScroll:true})};
  action('left').onclick=()=>{turns=(turns+3)%4;dx=dy=0;update()};
  action('right').onclick=()=>{turns=(turns+1)%4;dx=dy=0;update()};
  for(const k of ['fit','fill'])action(k).onclick=()=>{mode=k;zoom=1;dx=dy=0;update()};
  el('photoZoom').oninput=e=>{zoom=Number(e.currentTarget.value)/100;update()};
  for(const [key,x,y] of [['left',-32,0],['up',0,-32],['down',0,32],['right',32,0]])action('nudge-'+key).onclick=()=>{dx+=x;dy+=y;draw()};
  action('drag').onclick=()=>{movePhoto=!movePhoto;drag=null;update();if(movePhoto)canvas.scrollIntoView({block:'nearest'});};
  action('center').onclick=()=>{dx=dy=0;draw()};
  canvas.onpointerdown=e=>{
   if(step!==1||!movePhoto||drag||!e.isPrimary)return;
   const area=canvas.getBoundingClientRect();
   if(!area.width||!area.height)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,kx:W/area.width,ky:H/area.height};
   try{canvas.setPointerCapture(e.pointerId)}catch{}
  };
  canvas.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   dx=drag.dx+(e.clientX-drag.x)*drag.kx;dy=drag.dy+(e.clientY-drag.y)*drag.ky;draw();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
  action('back').onclick=()=>{if(!busy){step--;drag=null;movePhoto=false;update();last()}};
  action('cancel').onclick=()=>{if(!busy)cancel()};
  action('next').onclick=async ()=>{
   if(busy)return;
   if(step<2){step++;drag=null;movePhoto=false;update();last();return;}
   busy=true;for(const b of host.querySelectorAll('.cropNav button'))b.disabled=true;
   try{const blob=await exportCanvas(canvas);if(isCurrent())apply(blob,source);}
   catch{el('cropError').textContent='写真を調整できませんでした。別の写真でお試しください。';}
   finally{busy=false;for(const b of host.querySelectorAll('.cropNav button'))b.disabled=false;}
  };
  update();last();
 };
})();
