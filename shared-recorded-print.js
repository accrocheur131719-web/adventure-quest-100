(() => {
'use strict';
const THEMES={buddy:'なかま集め',jump:'ジャンプアクション'};
const MM=72/25.4, PX=12, CREAM='#FFFCF5', INK='#172A43';
const font='system-ui,-apple-system,"Hiragino Sans","Noto Sans CJK JP",sans-serif';
const pdfPath=theme=>'print/'+theme+'-a4-v1.pdf';
let library;
function pdfLibrary(){
 if(window.PDFLib)return Promise.resolve(window.PDFLib);
 if(!library)library=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='vendor/pdf-lib-1.17.1.min.js';
  script.onload=()=>window.PDFLib?resolve(window.PDFLib):reject(Error('PDF_LIB'));
  script.onerror=()=>reject(Error('PDF_LIB'));
  document.head.append(script);
 }).catch(error=>{library=null;throw error});
 return library;
}
function canvas(w,h){
 const c=document.createElement('canvas');
 c.width=Math.round(w*PX);c.height=Math.round(h*PX);
 const ctx=c.getContext('2d',{alpha:false});
 if(!ctx)throw Error('CANVAS');
 ctx.scale(PX,PX);ctx.fillStyle=CREAM;ctx.fillRect(0,0,w,h);ctx.fillStyle=INK;
 ctx.textBaseline='middle';
 return {c,ctx};
}
function graphemes(str){
 return typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(str),x=>x.segment):Array.from(str);
}
function wrap(ctx,str,width){
 return str.split(/\r\n|[\n\r]/).flatMap(part=>{
  let line='';const lines=[];
  for(const c of graphemes(part)){
   if(line&&ctx.measureText(line+c).width>width){lines.push(line);line=c;}
   else line+=c;
  }
  lines.push(line);return lines;
 });
}
function ellipsis(ctx,text,width){
 if(ctx.measureText(text).width<=width)return text;
 const chars=graphemes(text);
 while(chars.length&&ctx.measureText(chars.join('')+'…').width>width)chars.pop();
 return chars.join('')+'…';
}
function single(ctx,text,width,size,min){
 ctx.font=size+'px '+font;
 while(size>min&&ctx.measureText(text).width>width)ctx.font=(size=Math.max(min,size-.15))+'px '+font;
 const display=ellipsis(ctx,text,width);
 ctx.fillText(display,.18,1.9);
 return display!==text;
}
function jpg(c){
 return new Promise((resolve,reject)=>c.toBlob(blob=>blob?blob.arrayBuffer().then(resolve,reject):reject(Error('ENCODE')),'image/jpeg',.9));
}
async function patch(pdf,page,x,y,w,h,drawing){
 const {c,ctx}=canvas(w,h);
 try{
  const result=await drawing(ctx);
  const img=await pdf.embedJpg(await jpg(c));
  page.drawImage(img,{x:x*MM,y:y*MM,width:w*MM,height:h*MM});
  return result;
 }finally{c.width=c.height=1;}
}
async function picture(ctx,bytes,w,h){
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
 try{
  const img=await new Promise((res,rej)=>{const el=new Image();el.onload=()=>res(el);el.onerror=()=>rej(Error('PHOTO'));el.src=url});
  const k=Math.min(w/img.naturalWidth,h/img.naturalHeight);
  const iw=k*img.naturalWidth,ih=k*img.naturalHeight;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
  ctx.drawImage(img,(w-iw)/2,(h-ih)/2,iw,ih);
 }finally{URL.revokeObjectURL(url);}
}
async function appendMemos(pdf,rows){
 let index=0;
 while(index<rows.length){
  const page=pdf.addPage([210*MM,297*MM]);
  await patch(pdf,page,12,12,186,273,ctx=>{
   ctx.fillStyle='#fff';ctx.fillRect(0,0,186,273);ctx.fillStyle=INK;
   ctx.font='bold 5.5px '+font;ctx.fillText('カードに入りきらなかった記録',0,5);
   ctx.font='3.1px '+font;ctx.fillText('カード本体は先頭24ページです。このページは裁断せず保管できます。',0,15);
   let y=27;
   while(index<rows.length){
    const row=rows[index];
    ctx.font='3.5px '+font;
    const lines=[...(row.place?wrap(ctx,'場所：'+row.place,183):[]),...(row.memo?wrap(ctx,'どんな気持ちだった？ '+row.memo,183):[])];
    if(y+12+lines.length*5>268)break;
    ctx.font='bold 3.8px '+font;
    ctx.fillText(ellipsis(ctx,'No.'+String(row.id).padStart(3,'0')+'　'+row.title+(row.date?'　'+row.date:''),185),0,y);
    y+=6;
    ctx.font='3.5px '+font;
    for(const line of lines){ctx.fillText(line,0,y);y+=5;}
    y+=6;index++;
   }
  });
 }
}
async function withRecords(theme,rows,onProgress){
 const [lib,template]=await Promise.all([pdfLibrary(),fetch(pdfPath(theme),{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>{
  if(!r.ok)throw Error('TEMPLATE');
  return r.arrayBuffer();
 })]);
 const pdf=await lib.PDFDocument.load(template);
 if(pdf.getPageCount()!==24)throw Error('TEMPLATE');
 pdf.setTitle('冒険クエスト100 '+THEMES[theme]+' | 記録入り');
 const additions=[];
 for(const [index,r] of rows.entries()){
  const i=r.id-1, slot=i%9;
  const page=pdf.getPage(2*Math.floor(i/9)+1);
  const x=10.5+63*(2-slot%3),y=16.5+88*(2-Math.floor(slot/3));
  let overflow=false;
  if(r.photo)await patch(pdf,page,x+5.85,y+35.85,51.3,38.3,ctx=>picture(ctx,r.photo,51.3,38.3));
  if(r.date)await patch(pdf,page,x+43.5,y+79.25,14,3.85,ctx=>single(ctx,r.date,13.8,2.85,2.4));
  if(r.place)overflow=await patch(pdf,page,x+13.6,y+27.4,43.9,3.85,ctx=>single(ctx,r.place.replace(/[\n\r]/g,' '),43.5,3.3,2.3));
  if(r.memo){
   const more=await patch(pdf,page,x+5.5,y+6.7,52,12.7,ctx=>{
    ctx.font='3.05px '+font;
    const lines=wrap(ctx,r.memo,51.4);
    const shown=lines.length<=3?lines:[lines[0],lines[1],ellipsis(ctx,lines[2]+'…',51.4)];
    for(const [j,line] of shown.entries())ctx.fillText(line,.18,2.1+j*4.0);
    return lines.length>3;
   });
   overflow=overflow||more;
  }
  if(overflow)additions.push(r);
  onProgress(index+1,rows.length);
 }
 if(additions.length)await appendMemos(pdf,additions);
 pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(lib.PrintScaling.None);
 return {bytes:await pdf.save({useObjectStreams:false}),extras:pdf.getPageCount()-24};
}
const pageMarkup=`<section id="questPrint" aria-labelledby="questPrintTitle">
<h2 id="questPrintTitle" tabindex="-1">カードを印刷</h2>
<p>A4縦・1面9枚。カードは63 × 88 mm。両面なら長辺とじ、倍率は100%にしてください。</p>
<fieldset class="printModes"><legend>裏面</legend>
<label><input name="printMode" type="radio" value="blank" checked>空欄で印刷</label>
<label><input name="printMode" type="radio" value="recorded">記録入りで印刷</label>
</fieldset>
<p id="printChildRow" hidden><label>だれの記録？<select id="printChild"></select></label></p>
<p><label>カードの絵柄<select id="printTheme"><option value="buddy">なかま集め</option><option value="jump">ジャンプアクション</option></select></label></p>
<p id="printCount" hidden></p>
<div class="printButtons"><a class="primary" id="printBlank" target="_blank" rel="noopener noreferrer">空欄のPDFを開く ↗</a>
<button class="primary" id="printMake" type="button" hidden>記録入りPDFを作る</button>
<button class="secondary" id="printBack" type="button">設定にもどる</button></div>
<p id="printFeedback" role="status" aria-live="polite"></p>
<div class="printButtons printResult" id="printResult" hidden><a class="primary" id="printOpen" target="_blank" rel="noopener noreferrer">記録入りPDFを開く ↗</a><a class="secondary" id="printDownload" download="ぼくらの冒険クエスト100-記録入り.pdf">PDFを保存</a></div>
<p>記録入りでは写真・日付・場所・メモが入ります。記録がないカードは空欄のままです。PDFはこのブラウザで作成し、写真やメモを印刷用サーバーへ送りません。</p>
</section>`;
window.openQuestPrint=({dialog,show,back,selected,children,snapshot})=>{
 show(pageMarkup);
 const $=id=>document.getElementById(id);
 const root=$('questPrint'),child=$('printChild'),theme=$('printTheme'),make=$('printMake'),
  blank=$('printBlank'),result=$('printResult'),open=$('printOpen'),download=$('printDownload'),
  count=$('printCount'),feedback=$('printFeedback');
 let working=false,previousURL, closed=false,generation=0;
 const alive=()=>root.isConnected&&dialog.open&&!closed;
 const filledRows=()=>snapshot(+child.value).filter(r=>r.date||r.place||r.memo||r.photo);
 const useTheme=()=>{theme.value=children[+child.value].theme==='jump'?'jump':'buddy'};
 for(const [i,profile] of children.entries())child.add(new Option(profile.label+(i===0?'（上の子）':'（下の子）'),i));
 child.value=String(selected);useTheme();
 function invalidate(){
  generation++;
  if(previousURL)URL.revokeObjectURL(previousURL);
  previousURL=null;result.hidden=true;
  open.removeAttribute('href');download.removeAttribute('href');feedback.textContent='';
 }
 const close=()=>{closed=true;invalidate();dialog.removeEventListener('close',close);};
 dialog.addEventListener('close',close);
 function refresh(){
  invalidate();
  const recorded=root.querySelector('[name=printMode]:checked').value==='recorded';
  $('printChildRow').hidden=count.hidden=make.hidden=!recorded;
  blank.hidden=recorded;blank.href=pdfPath(theme.value);
  if(recorded){
   const n=filledRows().length;
   count.textContent=n?'記録入り '+n+'枚。残りは空欄の裏面で印刷します。':'この子の思い出はまだありません。「空欄で印刷」を選べます。';
   make.disabled=n===0;
  }
 }
 for(const input of root.querySelectorAll('[name=printMode]'))input.addEventListener('change',refresh);
 theme.addEventListener('change',refresh);
 child.addEventListener('change',()=>{useTheme();refresh()});
 $('printBack').addEventListener('click',()=>{close();back()});
 make.addEventListener('click',async()=>{
  if(working)return;
  invalidate();const stamp=generation,rows=filledRows();
  if(!rows.length){refresh();return;}
  working=true;const fields=[...root.querySelectorAll('input,select,button#printMake')];
  for(const f of fields)f.disabled=true;
  feedback.textContent='PDFを準備しています…';
  try{
   const {bytes,extras}=await withRecords(theme.value,rows,(done,total)=>{
    if(!alive()||generation!==stamp)throw Error('CANCEL');
    feedback.textContent='記録を入れています… '+done+' / '+total+'枚';
   });
   if(!alive()||generation!==stamp)return;
   previousURL=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
   open.href=download.href=previousURL;
   result.hidden=false;
   feedback.textContent='PDFができました。開いたら共有メニューから印刷できます。'+(extras?' 長い記録は25ページ目以降にも全文を載せています。':'');
  }catch(error){
   if(alive()&&generation===stamp)feedback.textContent=error.message==='PHOTO'?'読み込めない写真がありました。写真を開けるか確認し、もう一度お試しください。':'PDFを作れませんでした。通信と空き容量を確認し、もう一度お試しください。';
  }finally{
   working=false;
   if(alive()&&generation===stamp)for(const f of fields)f.disabled=false;
  }
 });
 refresh();$('questPrintTitle').focus({preventScroll:true});
};
})();
