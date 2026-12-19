'use strict'


const groups=[["自然・生き物","🌳","テントで一晩寝る|自分で魚を釣って食べる|山の頂上でおにぎりを食べる|流れ星を見つける|川で生き物を探す|雪でかまくらを作る|鍾乳洞を探検する|潮だまりで生き物を探す|カブトムシを捕まえる|イルカと触れ合う"],["スポーツ・身体","⛷️","スキーで滑れるようになる|アイススケートをする|トランポリンで遊ぶ|自転車で遠くまで出かける|ボルダリングで頂上まで登る|アーチェリーを体験する|ダンスを一曲踊れるようになる|大きなアスレチックを制覇する|馬に乗って散歩する|ゴーカートを運転する"],["ものづくり・創造","🎨","自分だけの秘密基地を作る|木材で宝箱を作る|オリジナルTシャツを作る|手品を3つ覚えてマジックショーを開く|オリジナルのゲームを作る|ロボットを作って動かす|自分の漫画や絵本を作る|自分で作った凧を飛ばす|巨大なシャボン玉を作る|自分で映画を撮って編集する"],["料理・食べ物","🍳","家族全員の晩ごはんを作る|焚き火でマシュマロを焼く|野菜を育てて食べる|自分でパンを焼く|うどんを粉から作る|ピザを生地から作る|果物狩りをする|自分でケーキを作る|田植えや稲刈りを体験する|自分でお寿司を握る"],["旅行・知らない世界","🌏","外国へ旅行する|外国の人と英語で話す|新幹線で遠くの街へ行く|大きな船で旅をする|飛行機で知らない街へ行く|離島を探検する|高い展望台から街を見渡す|大きな滝を見に行く|広い砂丘を歩く|世界の料理を食べ比べる"],["科学・宇宙・発見","🔬","望遠鏡で月のクレーターを見る|化石の発掘を体験する|顕微鏡で小さな世界を見る|プラネタリウムで星座を覚える|スライムを自分で作る|電気で動く工作を作る|宝石の発掘体験をする|恐竜の骨格標本を見る|火山や地球の不思議を学ぶ|飛行機の操縦シミュレーターを体験する"],["芸術・文化","🎭","楽器で一曲演奏する|本物のミュージカルを見る|プロの演奏を生で聴く|美術館でお気に入りの絵を見つける|浴衣を着てお祭りに行く|お城を探検する|自分で抹茶をたてる|陶芸で自分のお皿を作る|太鼓を演奏する|家族全員の似顔絵を描く"],["自立・お金・仕事","🧭","自分で家族旅行を計画する|1000円で好きなものを買い物する|お店の仕事を体験する|自分で切符を買って電車に乗る|工場の中を見学する|フリーマーケットで物を売る|消防署の仕事を見学する|警察官の仕事を体験する|お金を貯めて欲しいものを買う|地図を見ながら目的地へ行く"],["遊び・エンターテインメント","🎢","本格的な謎解き・脱出ゲームを攻略する|巨大迷路を攻略する|ボウリングでストライクを取る|忍者になって修行する|宝の地図を頼りに宝物を探す|大きなジェットコースターに乗る|家族で卓球大会を開く|VRの世界を体験する|プロスポーツの試合を生で見る|大きなウォータースライダーを滑る"],["非日常・特別な体験","⭐","山や海から日の出を見る|豪華なホテルに泊まる|ナイトサファリに行く|水族館の裏側を探検する|蒸気機関車に乗る|ツリーハウスに泊まる|ホエールウォッチングで野生のクジラを見る|大きな花火大会を間近で見る|ペンギンに餌をあげる|寝台列車に乗って旅をする"]],colors=['#397454','#a65340','#99742d','#a56638','#396b9c','#347f85','#80528e','#546b87','#ad627b','#7e7940'];
const all=groups.flatMap((g,k)=>g[2].split('|').map((n,i)=>({id:k*10+i+1,n,k})));let p=0,s=[{wish:[],done:[]},{wish:[],done:[]}];const $=id=>document.getElementById(id);

const names=`ユメバク ツリフィン ヤマコロ ホシルナ カワッポ
ユキモフ キラバット シオマキ カブトス ドルフィア
スノーヒョウ スベリン ピョンネ ホイロン ノボルン
マトフク リズミィ ツタモン ポニカ カートラ
キチリス タカラメ イロカゲ マジピョン パッドン
ロボワン スミカ イカイト アワケロ シネマル
クマシェフ マロホ コロニン パンコギ ウドンリュウ
ピザード イチゴモウ ケキニャ イナチュン スシマル
チキュガメ ハロッコ ハヤレール フネクジラ ソラハヤテ
シマカニ ミハリン タキリュウ スナラク タコルマ
ツキミミ ホリガイ ミクロム シカボシ プルミン
ビリナギ キラゴン ホネザウル マグドン パイロウ
ピアンダ ブタイオウ バイオリンネ パレットリ マツリキン
シロガオ チャコン ツボポン ドンドラ エガック
タビバト コゼニン ミセニャ キップル ギアゴム
ウリテン ヒケシビ ケイワン タメブー ミチフク
カギボウ メイギュウ ストライクル シノケロ トレジャオ
コスタン ピンポンパ バチャコン ゴルガオ スライッコ
アサヒナ ホテルネ クロヨル クラリィ キカンモウ
コアハウス シオフキ ハナビドリ ペンキング ネムレール
ふしぎなタマゴ コドラ ハネドラ カゼドラ ソラリオン
モリノオウ ライトラ ハグルギア ドルチェル テンクウ
ギンガリュウ オトニジ ゴールドン ピエロア ヨゾラオウ
ツインハート ヒノライオ ツキオウ ニジノリュウ アカツキ`.trim().split(/\s+/)
const types='森 風 ものづくり グルメ 旅 ふしぎ 芸術 まち 遊び 夢'.split(' ')
const box=$('box'), hero=$('hero'),list=$('list'),tools=$('tools')
const defaultNames=['上の子','下の子']
const playerName=i=>s[i]?.profile?.nickname||defaultNames[i]
const me=()=>s[p], done=id=>me().done.includes(id), wish=id=>me().wish.includes(id)
const both=id=>s.every(x=>x.done.includes(id)), common=id=>s.every(x=>x.wish.includes(id))
const either=id=>s.some(x=>x.wish.includes(id))
const num=id=>String(id).padStart(3,'0')
const today=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pet=(id,hide=false)=>`<span aria-hidden="true" class="pet ${hide?'hiddenPet':''}" style="background-image:url(pets/${Math.floor((id-1)/5)}.webp);background-position:${(id-1)%5*25}% center"></span>`
const art=id=>`art/${num(id)}.webp`
const button=(title,action,cls='secondary')=>`<button class="${cls}" onclick="${action}">${title}</button>`
const btn=(title,action)=>button(title,action,'primary')
let page=0,filter=0,category=-1
function growth(){
 const counts=groups.map((_,k)=>all.filter(c=>c.k===k&&done(c.id)).length)
 const n=me().done.length,shared=all.filter(c=>both(c.id)).length
 const stages=[0,1,5,10,20],level=stages.filter(v=>n>=v).length
 const dragon=n>=20?(counts.every(v=>v>=2)?119:106+counts.indexOf(Math.max(...counts))):100+level
 const extras=counts.map((v,k)=>v===10?106+k:0).filter(Boolean)
 if(shared)extras.push(116)
 if(shared>=10)extras.push(117)
 if(shared>=30)extras.push(118)
 if(counts.every(v=>v>=2))extras.push(119)
 if(n===100)extras.push(120)
 const available=[dragon,...me().done,...extras]
 return {counts,n,shared,dragon,extras,next:stages[level],buddy:available.includes(me().buddy)?me().buddy:dragon}
}
function go(i){if(box.open)box.close();turned.clear();page=i;filter=0;category=-1;render();window.scrollTo(0,0)}
function player(i){p=i;go(page)}
function show(html,kind=''){box.classList.toggle('memoryDialog',kind==='memory');box.classList.toggle('profileDialog',kind==='profile'); const scrollable=kind!=='memory'&&kind!=='profile';box.classList.toggle('scrollDialog',scrollable); const inner=$('inside'); if(scrollable){inner.tabIndex=0;inner.setAttribute('role','region');inner.setAttribute('aria-label','カードと詳細')}else{for(const attr of ['tabindex','role','aria-label'])inner.removeAttribute(attr)}inner.innerHTML=html;
 const print=$('openQuestPrint');
 if(print)print.addEventListener('click',()=>window.openQuestPrint({
  dialog:box,show,back:()=>$('settings').click(),selected:p,
  children:[0,1].map(i=>({label:playerName(i),theme:s[i].profile?.theme})),
  snapshot:i=>all.map(({id,n})=>({id,title:n,...deckSync.row(i+'-'+id)}))
 }));
 if(!box.open)box.showModal();inner.scrollTop=box.scrollTop=0;memories(box)}
async function toggle(id){
 const owner=p,key=owner+'-'+id, base=deckSync.row(key);
 try {await deckSync.save(key,base,{wish:!base.wish}); if(p===owner&&box.open&&box.querySelector('.split'))detail(id)}
 catch(e){deckSync.feedback(e)}
}
let choosingBuddy=false
const buddyEligible=(id,state)=>id===0||id===state.dragon||done(id)||state.extras.includes(id)
async function setBuddy(id){
 if(choosingBuddy||!Number.isInteger(id)||id<0||id>120)return;
 const slot=p, dialog=$('buddyConfirm'), current=growth(), target=id||current.dragon;
 if(!buddyEligible(id,current))return;
 choosingBuddy=true;
 try{
  dialog.returnValue='cancel';
  $('buddyConfirmPic').innerHTML=pet(target);
  $('buddyConfirmText').textContent=playerName(slot)+'の相棒を「'+names[target-1]+'」にする？';
  const approved=await new Promise((resolve,reject)=>{
   const onClose=()=>resolve(dialog.returnValue==='yes');
   dialog.addEventListener('close',onClose,{once:true});
   try{dialog.showModal()}catch(e){dialog.removeEventListener('close',onClose);reject(e)}
  });
  if(!approved||p!==slot)return;
  if(!buddyEligible(id,growth())||id===0&&growth().dragon!==target){
   alert('仲間の状況が変わりました。もう一度選んでね。');return;
  }
  await deckSync.profile(slot,{buddy:id});go(2)
 }catch(e){deckSync.feedback(e)}
 finally{choosingBuddy=false}
}
async function clearQuest(id){
 if(done(id))return
 const old=growth()
 const owner=p,key=owner+'-'+id, base=deckSync.row(key);
 try{await deckSync.save(key,base,{done:true,...(!base.date?{date:today()}:{})})}catch(e){deckSync.feedback(e);return}
 if(p!==owner)return;
 turned.delete(id);
 render()
 const g=growth(),bonus=g.extras.filter(v=>!old.extras.includes(v))
 show(`<div class="prize reveal"><strong>QUEST CLEAR!</strong>${pet(id)}<h3>${names[id-1]} が仲間になった！</h3>
 <p>${all[id-1].n}</p>${g.dragon!==old.dragon?`<p>ドラゴンが成長！　${names[g.dragon-1]}</p>`:''}
 ${bonus.map(v=>`<p>★ ${names[v-1]} も仲間に！</p>`).join('')}
 ${g.n===100?'<h3>100の冒険、全クリア！</h3>':''}
 <div class="actions">${btn('思い出を残す','edit('+id+')')}${button('相棒にする','setBuddy('+id+')')}${button('図鑑を見る','go(1)')}</div></div>`)
}
async function undo(id){
 if(!confirm('クリアを取り消す？ 仲間と成長も元に戻るよ。写真とメモは次のクリアまで残ります。'))return
 const owner=p,key=owner+'-'+id,base=deckSync.row(key);
 try {await deckSync.save(key,base,{done:false});turned.delete(id);if(box.open)box.close();render()}
 catch(e){deckSync.feedback(e)}
}
const palette=['#096854','#a83224','#704392','#b64a12','#155da0','#116a85','#9c3272','#445379','#6941ae','#433f98']
function miniGoalDescription(id){
 return 'クリアするには？ '+(questMiniGoals[id]||[]).map((goal,i)=>(i+1)+'、'+goal).join('。');
}
function miniGoalPanel(id){
 const steps=questMiniGoals[id]||[];
 return `<span class="miniQuests"><span class="miniHeading">クリアするには？</span><span class="miniSteps" role="list">${steps.map((goal,i)=>`<span role="listitem" class="miniStep"><span class="miniNo">${i+1}</span><span class="miniText">${esc(goal)}</span></span>`).join('')}</span></span>`;
}
function frame(c){
 const id=c.id,ok=done(id)
 const tone=palette[c.k],note=me().notes?.[id]||{}
 const back=ok!==turned.has(id)
 return `<button class="face" aria-label="${esc(c.n)}のカードを裏返す" aria-description="${back?'':esc(miniGoalDescription(id))}" aria-pressed="${back}" onclick="flip(this,${id})">
 <span class="turner">
 <span aria-hidden="${back}" class="battle front ${ok?'foil':''}" style="--tone:${tone}">
  <span class="crest">No.${num(id)}　${groups[c.k][0]}</span>
  <span class="scene"><img loading="${id<=5?'eager':'lazy'}" decoding="async" src="${art(id)}" alt="">${ok?`<span class="portrait">${pet(id)}</span>`:''}</span>
  <span class="questName">${c.n}</span>
  ${miniGoalPanel(id)}
 </span>
 <span aria-hidden="${!back}" class="battle reverse commonBack">
  <span class="backTop"><span class="backHeading">ぼうけんの思い出</span><span class="backDate"><span>日付</span><time${note.date?` datetime="${esc(note.date)}"`:''}>${esc(note.date)||'――'}</time></span></span>
  <span class="snapshot"><span class="snap" data-key="${p}-${id}"></span><span>ここに写真をはろう</span></span>
  <span class="entry backPlace"><span>場所</span><span>${esc(note.place)}</span></span>
  <span class="feeling">どんな気持ちだった？</span><span class="words">${esc(note.memo)}</span>
 </span></button>
 <div class="backActions" role="group" aria-label="${c.n}の思い出">
 <button type="button" onclick="edit(${id},'photo')">写真をえらぶ</button>
 <button type="button" onclick="edit(${id},'memo')">メモを書く</button></div>`
}
const turned=new Set()
function flip(el,id){
 const back=el.getAttribute('aria-pressed')!=='true'
 if(back!==done(id))turned.add(id);else turned.delete(id)
 for(const face of document.querySelectorAll('[data-quest="'+id+'"] .face')){
  face.setAttribute('aria-pressed',back)
  face.setAttribute('aria-description',back?'':miniGoalDescription(id))
  face.querySelector('.front').setAttribute('aria-hidden',back)
  face.querySelector('.reverse').setAttribute('aria-hidden',!back)
 }
}
function memories(root){
 root.querySelectorAll('.snap').forEach(img=>{
  const id=Number(img.dataset.key.split('-')[1]);if(!done(id)&&!me().notes?.[id])return
  photo(img.dataset.key).then(async blob=>{
   if(!blob||!img.isConnected)return
   const source=await photoURL(blob)
   if(!img.isConnected)return
   const tag=await loadImage(source);tag.alt='思い出の写真'
   if(img.isConnected)img.parentElement.replaceChildren(tag)
  }).catch(()=>{if(img.isConnected)img.nextElementSibling.textContent='写真を表示できません'})
 })
}
function detail(id){
 const c=all[id-1],ok=done(id),name=names[id-1]
 show(`<div class="split"><div class="showcard" data-quest="${id}">${frame(c)}</div><div class="info">
 <small>No.${num(id)}　${groups[c.k][0]}</small><h3>${c.n}</h3>
 ${pet(id,!ok)}<b>${ok?name:'？？？'}</b>
 <p>${ok?(both(id)?'ふたりでクリア！':'★ QUEST CLEAR!'):'体験すると仲間になるよ'}</p>
 <div class="actions">${ok?btn('思い出を見る・書く','edit('+id+')')+button('相棒にする','setBuddy('+id+')'):btn('できた！ 裏返す','clearQuest('+id+')')}
 ${button(wish(id)?'♥ やりたいから外す':'♡ やってみたい！','toggle('+id+')')}</div>
 ${ok?button('クリアを取り消す','undo('+id+')',''):''}</div></div>`)
}
function card(c){
 const id=c.id,ok=done(id),w=wish(id)
 if(page===1)return `<button class="tile ${ok?'discovered':'undiscovered'}" onclick="detail(${id})"><small>No.${num(id)}</small>${pet(id,!ok)}<b>${ok?names[id-1]:'？？？'}</b>${ok?'':`<span class="dexHint">ヒント：${c.n}</span>`}</button>`
 return `<article data-quest="${id}" class="card ${ok?'done':''}">${frame(c)}
 <button class="openQuest" onclick="detail(${id})">${ok?'思い出・詳細':'くわしく見る・記録'}　›</button>
 <button class="heart" aria-label="${c.n}をやりたい" aria-pressed="${w}" onclick="toggle(${id})">${w?'♥':'♡'}</button></article>`
}
function choose(i){filter=i;render()}
function questMatch(id, scope=filter){
 return [()=>true,wish,common,done,either][scope](id)
}
function areaMatch(c){return category<0||category===c.k}
function familyScope(scope){return scope===2||scope===4}
function pendingQuests(scope){
 return all.filter(c=>areaMatch(c)&&questMatch(c.id,scope)&&!(familyScope(scope)?both(c.id):done(c.id)))
}
function pickOptions(scope=filter, random=Math.random){
 const family=familyScope(scope)
 const cards=pendingQuests(scope)
 const tiers=family
  ? [cards.filter(c=>common(c.id)),cards.filter(c=>!common(c.id))]
  : [cards.filter(c=>common(c.id)),cards.filter(c=>wish(c.id)&&!common(c.id)),cards.filter(c=>!wish(c.id))]
 return tiers.flatMap(pool=>{
  const chosen=[]
  while(pool.length&&chosen.length<3)chosen.push(pool.splice(Math.floor(random()*pool.length),1)[0])
  return chosen
 }).slice(0,3)
}
function openPick(id,scope){
 if(familyScope(scope)&&done(id)&&!both(id)){p=1-p;turned.clear();render()}
 detail(id)
}
const questLabels=['すべて','やりたい','ふたり共通','クリア','どちらかがやりたい']
function pick(scope=filter){
 if(scope===3)return
 const cs=pickOptions(scope)
 const label=questLabels[scope]
 const area=category<0?'全エリア':groups[category][0]
 const heading='<h3>次はどれにする？</h3><p>'+label+' ・ '+area+'</p>'
 if(!cs.length){
  const alternative=scope!==0&&pickOptions(0).length?btn('このエリアの全クエストから選ぶ','pick(0)'):''
  return show('<div class="info">'+heading+'<p>この条件で、まだできる冒険はないよ。</p><div class="actions">'+alternative+button('一覧に戻る','box.close()')+'</div></div>')
 }
 show('<div class="info">'+heading+cs.map(c=>'<button class="row pickResult" onclick="openPick('+c.id+','+scope+')"><img src="'+art(c.id)+'" alt="">'+c.n+(common(c.id)?' ♥':'')+(familyScope(scope)&&done(c.id)?'（'+esc(playerName(1-p))+'）':'')+'　›</button>').join('')+'<div class="actions">'+(pendingQuests(scope).length>3?btn('もう一度えらぶ','pick('+scope+')'):'')+button('一覧に戻る','box.close()')+'</div></div>')
}
function quests(){
 const labels=page?['すべて','仲間','未発見']:questLabels
 tools.innerHTML=`<div class="chips">${labels.map((v,i)=>button(v,'choose('+i+')',filter===i?'on':'')).join('')}
 <select aria-label="エリア" onchange="category=Number(this.value);render()"><option value="-1">全エリア</option>
 ${groups.map((g,k)=>`<option value="${k}" ${category===k?'selected':''}>${g[0]}</option>`).join('')}</select></div>`
 const match=page?[()=>true,done,id=>!done(id)][filter]:id=>questMatch(id)
 list.innerHTML=groups.map((g,k)=>{
  const cs=all.filter(c=>c.k===k&&match(c.id)&&(category===-1||category===k))
  return cs.length?`<h2><small>AREA ${String(k+1).padStart(2,'0')}</small>${g[0]} <small>${cs.filter(c=>done(c.id)).length} / ${cs.length}</small></h2><div class="grid ${page?'dex':''}">${cs.map(card).join('')}</div>`:''
 }).join('')||`<div class="panel">${!page&&filter===1?'カードのハートを押して、やりたい冒険を集めよう。':!page&&filter===2?'ふたりが同じカードのハートを押すと、ここに並ぶよ。':!page&&filter===4?'どちらかがハートを押すと、ここに並ぶよ。':'ここに並ぶ冒険はまだないよ。'}<div class="actions">${btn('冒険をえらぶ','go(0)')}</div></div>`
 if(!page)list.innerHTML+=`<div class="actions">${button('ふたりのリストをコピー','copyList()')}</div>`
}
async function copyList(){
 const text=[...s.map((x,i)=>playerName(i)+'：'+all.filter(c=>x.wish.includes(c.id)).map(c=>c.id+' '+c.n).join('、')),'共通：'+all.filter(c=>common(c.id)).map(c=>c.n).join('、')].join('\n')
 try{await navigator.clipboard.writeText(text);alert('コピーしました')}catch{prompt('選択結果をコピーしてください',text)}
}
function growthPage(g){
 const rewards=Array.from({length:15},(_,i)=>106+i)
 const rules=[...groups.map(x=>x[0]+'を全クリア'),'同じ冒険をふたりで1つ','ふたりで10個','ふたりで30個','全分野で各2つ','100個クリア']
 list.innerHTML=`<div class="panel"><h2>育てているドラゴン</h2><div class="row">${pet(g.dragon)}${names[g.dragon-1]} ${g.buddy===g.dragon?'（相棒）':button('相棒に戻す','setBuddy(0)')}</div>
 <p>1回でタマゴがかえり、5・10・20回で進化。20回からは一番多く体験した分野の姿になるよ。全分野で2回ずつ体験すると虹の姿に！</p>
 <div class="grid">${[0,1,5,10,20].map((n,i)=>`<div class="tile">${pet(i===4&&g.n>=20?g.dragon:101+i,g.n<n)}${n} 回</div>`).join('')}</div></div>
 <h2>ふたりの冒険　${g.shared} / 100</h2><p>同じ冒険をふたりがクリアすると特別な仲間に出会えるよ。</p>
 <h2>伝説の仲間　${g.extras.length} / 15</h2>
 <div class="grid">${rewards.map((id,i)=>{const ok=g.extras.includes(id);return `<button class="tile" ${ok?`onclick="setBuddy(${id})"`:'disabled'}>${pet(id,!ok)}${ok?names[id-1]:'？？？'}<small>${rules[i]}</small>${ok?'相棒にする':''}</button>`}).join('')}</div>
 ${g.n===100?'<div class="prize">'+pet(120)+'<h3>100の冒険をこえたきみへ</h3>仲間たちと歩いた道は、きみだけの物語。次は、自分で冒険を考えてみよう！</div>':''}`
}
function settings(){
 const fields=s.map((x,i)=>`<fieldset><legend>${defaultNames[i]}</legend>
 <label>呼び名（任意）<input name="nickname${i}" maxlength="16" value="${esc(x.profile.nickname)}" autocomplete="off"></label>
 <label>年齢（任意）<input name="age${i}" type="number" inputmode="numeric" min="0" max="120" step="1" value="${esc(x.profile.age)}"></label>
 <label>続柄<input name="relation${i}" value="${esc(x.profile.relation)}" maxlength="16"></label></fieldset>`).join('');
 show(`<form id="profileForm">
 <div class="profileTop"><div class="profileTitle"><h3>ふたりのプロフィール</h3><button class="primary" type="submit">保存する</button></div><p role="status" id="profileStatus"></p></div>
 <div id="profileBody" role="region" aria-label="プロフィールの入力欄" tabindex="0"><p>この共有リンクを開く人に、ここでの変更が反映されます。</p><button type="button" class="printEntry" id="openQuestPrint">カードを印刷</button>${fields}<div class="actions"><button type="button" class="secondary" onclick="box.close()">戻る</button></div></div>
 </form>`,'profile');
 $('profileBody').scrollTop=0;
 const form=$('profileForm'),base=s.map(x=>x.profile);
 form.onsubmit=async e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const fields=[...form.elements];fields.forEach(el=>el.disabled=true);
   try{
    const changes=base.map((row,i)=>{
     const nickname=form.elements['nickname'+i].value.trim();
     const raw=form.elements['age'+i].value,age=raw===''?null:Number(raw);
     const relation=form.elements['relation'+i].value.trim()||defaultNames[i];
     return Object.fromEntries(Object.entries({nickname,age,relation}).filter(([k,v])=>v!==row[k]));
    });
    await deckSync.profiles(base,changes);if(form.isConnected)box.close();
   }catch(e){if($('profileStatus'))$('profileStatus').textContent=deckSync.message(e)}
   finally{fields.forEach(el=>el.disabled=false)}
 };
}
function render(){
 const g=growth()
 $('players').innerHTML=defaultNames.map((_,i)=>`<button onclick="player(${i})" aria-pressed="${p===i}" class="${p===i?'on':''}">${esc(playerName(i))}</button>`).join('')
 $('journeyAction').innerHTML=page===0&&filter!==3?`<button type="button" class="compass" onclick="pick()"><span aria-hidden="true">🧭</span>次の冒険をえらぶ</button><small>${questLabels[filter]} · ${category<0?'全エリア':groups[category][0]}</small>`:''
 $('journeyAction').hidden=page!==0||filter===3
 hero.innerHTML=`<div><small>${esc(playerName(p))}の相棒　◆　${names[g.buddy-1]}　›</small><b>なかま図鑑　${g.n} / 100</b><span class="track"><i style="width:${g.n}%"></i></span>${g.next?'あと '+(g.next-g.n)+' つで'+(g.n?'進化！':'タマゴがかえる！'):'伝説の仲間 '+g.extras.length+' / 15'}　♥ ${me().wish.length}</div>${pet(g.buddy)}`
 document.querySelector('nav').innerHTML=['クエスト','なかま図鑑','成長・伝説','思い出'].map((v,i)=>button(pet([121,122,124,123][i])+v,'go('+i+')',page===i?'on':'')).join('')
 tools.innerHTML=''
 if(page<2)quests()
 else if(page===2)growthPage(g)
 else journal();memories(list)
}


async function photo(key){const bytes=deckSync.row(key).photo;return bytes?new Blob([bytes],{type:'image/jpeg'}):null}
function photoURL(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=reader.onabort=()=>reject(new Error('READ'))
  reader.readAsDataURL(file)
 })
}
function loadImage(src){
 return new Promise((resolve,reject)=>{
  const image=new Image()
  image.onload=()=>image.naturalWidth&&image.naturalHeight?resolve(image):reject(new Error('FORMAT'))
  image.onerror=()=>reject(new Error('FORMAT'))
  image.src=src
 })
}
async function thumbnail(file){
 if(!file.size)throw new Error('READ')
 if(file.size>30*1024*1024)throw new Error('LARGE')
 const objectURL=URL.createObjectURL(file)
 try{
  const img=await loadImage(objectURL).catch(async()=>loadImage(await photoURL(file)))
  const canvas=document.createElement('canvas'),scale=Math.min(1,1440/Math.max(img.naturalWidth,img.naturalHeight))
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale))
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('ENCODE')
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(img,0,0,canvas.width,canvas.height)
  let blob
  try{blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.83))}catch{}
  if(blob?.size)return blob
  const encoded=canvas.toDataURL('image/jpeg',.83).split(',')[1]
  if(!encoded)throw new Error('ENCODE')
  return new Blob([Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))],{type:'image/jpeg'})
 }finally{URL.revokeObjectURL(objectURL)}
}
async function display(img,blob){
 if(!blob||!img?.isConnected)return
 const url=await photoURL(blob)
 if(img.isConnected){img.src=url;img.hidden=false}
}
function edit(id,focus){
 const owner=p,key=owner+'-'+id;let base=deckSync.row(key),note=base
 show(`<form id="memory">
 <div class="memoryTopBar">
  <div class="memoryTitleRow"><h3>思い出を残す</h3><button class="primary" type="submit">保存する</button></div>
  <p id="photoStatus" class="photoStatus" role="status" aria-live="polite"></p>
 </div>
 <section id="photoEditor" aria-label="写真の調整" hidden></section>
 <div id="memoryBody">
  <p class="memorySubtitle">${all[id-1].n} · ${esc(playerName(owner))}</p>
  <div id="memoryFields"><label class="choosePhoto">写真を1枚えらぶ<input type="file" id="file" accept="image/*"></label>
  <img class="photo" id="preview" alt="選んだ思い出の写真" hidden>
  <p><button type="button" id="reframe" hidden>写真を調整</button> <button type="button" id="remove" hidden>写真を外す</button></p>
  <div class="memoryDateRow"><label>体験した日<input type="date" id="day" max="${today()}" value="${esc(note.date||'')}"></label><button type="button" id="clearDay" class="secondary">日付を消す</button></div>
  <label>ばしょ<input id="place" maxlength="40" value="${esc(note.place)}"></label>
  <label>どんな気もちだった？<textarea maxlength="350" id="memo" rows="3" placeholder="なにがいちばん楽しかった？">${esc(note.memo)}</textarea></label>
  <p><small>保存すると共有した相手にも反映されます。</small></p>
  <div class="actions"><button type="button" onclick="box.close()" class="secondary">カードにもどる</button></div>
 </div></div></form>`,'memory')
 const form=$('memory'),img=$('preview'),file=$('file'),remove=$('remove'),status=$('photoStatus'),
       reframe=$('reframe'), host=$('photoEditor'), fields=$('memoryBody'), submit=form.querySelector('button[type=submit]'), day=$('day'), clearDay=$('clearDay')
 const say=(text,kind='')=>{status.textContent=text;status.dataset.kind=kind}
 let del=false,prepared=null,source=null,generation=0,editing=false,saving=false
 const updateClearDay=()=>{clearDay.disabled=saving||!day.value}
 day.addEventListener('input',updateClearDay);day.addEventListener('change',updateClearDay)
 clearDay.onclick=()=>{day.value='';updateClearDay();say('日付を空欄にしました。「保存する」を押してね。')}
 updateClearDay()
 const oldPhoto=()=>base.photo?new Blob([base.photo],{type:'image/jpeg'}):null
 let previewToken=0
 const preview=blob=>{
  const v=++previewToken
  if(blob)photoURL(blob).then(url=>{if(v===previewToken&&img.isConnected){img.src=url;img.hidden=false}}).catch(()=>{})
  else{img.hidden=true;img.removeAttribute('src')}
  reframe.hidden=remove.hidden=!blob
 }
 const leave=()=>{
  editing=false;host.hidden=true;host.replaceChildren();fields.hidden=false;submit.disabled=false;
  $('memoryBody').scrollTop=0;
 }
 const adjust=async (blob,convert)=>{
  if(!blob||editing||saving)return
  const token=++generation
  const isCurrent=()=>form.isConnected&&box.open&&generation===token
  editing=true;submit.disabled=true;fields.hidden=true;host.hidden=false;
  host.textContent='写真を読み込み中…';$('memoryBody').scrollTop=0;say('')
  try{
   const normalized=convert?await thumbnail(blob):blob
   if(!isCurrent())return
   await openSharedPhotoEditor({host,source:normalized,isCurrent,cancel:()=>{
    if(!isCurrent())return;
    ++generation;leave();say(prepared?'前に調整した写真を残しています。':'写真を変更していません。')
   },apply:(result,original)=>{
    if(!isCurrent())return;
    ++generation;prepared=result;source=original;del=false;leave();preview(result)
    say('写真を調整しました。「保存する」を押してね。')
   }});
  }catch(err){if(isCurrent()){leave();say(photoProblem(err),'error')}}
 }
 if(focus==='photo')say('写真を選ぶと、回転や切り抜きができます。')
 preview(oldPhoto())
 file.onchange=()=>{
  const selected=file.files?.[0];file.value='';
  if(selected)adjust(selected,true)
 }
 reframe.onclick=()=>adjust(source||oldPhoto(),false)
 remove.onclick=()=>{++generation;del=true;prepared=null;source=null;file.value='';preview(null);say('「保存する」を押すと写真が外れます。')}
 form.onsubmit=async e=>{
  e.preventDefault()
   if(editing||saving)return;saving=true;
   const values={date:$('day').value,place:$('place').value,memo:$('memo').value}, selected=prepared;
   const controls=[...form.elements];controls.forEach(el=>el.disabled=true);
   const removing=del;
   say(selected?'写真を保存中…':'保存中…');
   try{
    const changes=Object.fromEntries(Object.entries(values).filter(([k,v])=>v!==base[k]));
    if(selected)changes.photo=await deckSync.prepare(selected);
    else if(removing)changes.photo=null;
    base=await deckSync.save(key,base,changes);
    ++generation;file.value='';del=false;prepared=null;source=null;
    preview(oldPhoto());
    $('day').value=base.date;$('place').value=base.place;$('memo').value=base.memo;
    say(selected?'写真を保存しました。':removing?'写真を外しました。':'共有デッキに保存しました。','ok');
   }catch(err){say(['LARGE','READ'].includes(err?.message)?photoProblem(err):deckSync.message(err),'error')}
   finally{saving=false;controls.forEach(el=>el.disabled=false);updateClearDay()}

 }
 if(focus==='memo')$('memo').focus()
}
function photoProblem(err){
 if(err?.message==='LARGE')return '写真が大きすぎます。30MB以下の写真を選んでね。'
 if(err?.message==='READ')return '写真を読み込めませんでした。端末にある別の写真を選んでね。'
 return 'この写真を開けませんでした。JPEGまたはPNG（スクリーンショットなど）で試してね。'
}
function doneFor(owner,id){return s[owner].done.includes(id)}
function journal(){
 const saved=Object.keys(me().notes||{}).map(Number).filter(id=>Number.isInteger(id)&&id>=1&&id<=all.length)
 const ids=[...new Set([...me().done,...saved])].reverse().sort((a,b)=>(me().notes?.[b]?.date||'').localeCompare(me().notes?.[a]?.date||''))
 list.innerHTML=`<h2>冒険の思い出　${ids.length}件</h2><div class="panel">${ids.map(id=>{
  const note=me().notes?.[id]||{}
  return `<button class="row" onclick="edit(${id})"><img id="pic${id}" loading="lazy" src="${art(id)}" alt=""><span><small>${esc(note.date)||'日付を入れる'}　◆ ${names[id-1]}</small>${all[id-1].n}<br>${esc(note.memo)||'写真・ひとことを書く'}</span></button>`
 }).join('')||'カードを裏返して、写真やメモを残してみよう。'}</div>`
 ids.forEach(id=>{const img=$('pic'+id);photo(p+'-'+id).then(b=>display(img,b)).catch(()=>{})})
}
window.applySharedClassic=(view)=>{
 s=view;
 if(document.querySelector('main').hidden&&$('buddyConfirm').open)$('buddyConfirm').close('cancel');
 render();
}
$('icon').innerHTML=pet(121);
