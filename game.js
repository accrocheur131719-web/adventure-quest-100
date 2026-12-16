'use strict'
let blocked=false;

const groups=[["自然・生き物","🌳","テントで一晩寝る|自分で魚を釣って食べる|山の頂上でおにぎりを食べる|流れ星を見つける|川で生き物を探す|雪でかまくらを作る|鍾乳洞を探検する|潮だまりで生き物を探す|カブトムシを捕まえる|イルカと触れ合う"],["スポーツ・身体","⛷️","スキーで滑れるようになる|アイススケートをする|トランポリンで遊ぶ|自転車で遠くまで出かける|ボルダリングで頂上まで登る|アーチェリーを体験する|ダンスを一曲踊れるようになる|大きなアスレチックを制覇する|馬に乗って散歩する|ゴーカートを運転する"],["ものづくり・創造","🎨","自分だけの秘密基地を作る|木材で宝箱を作る|オリジナルTシャツを作る|手品を3つ覚えてマジックショーを開く|オリジナルのゲームを作る|ロボットを作って動かす|自分の漫画や絵本を作る|自分で作った凧を飛ばす|巨大なシャボン玉を作る|自分で映画を撮って編集する"],["料理・食べ物","🍳","家族全員の晩ごはんを作る|焚き火でマシュマロを焼く|野菜を育てて食べる|自分でパンを焼く|うどんを粉から作る|ピザを生地から作る|果物狩りをする|自分でケーキを作る|田植えや稲刈りを体験する|自分でお寿司を握る"],["旅行・知らない世界","🌏","外国へ旅行する|外国の人と英語で話す|新幹線で遠くの街へ行く|大きな船で旅をする|飛行機で知らない街へ行く|離島を探検する|高い展望台から街を見渡す|大きな滝を見に行く|広い砂丘を歩く|世界の料理を食べ比べる"],["科学・宇宙・発見","🔬","望遠鏡で月のクレーターを見る|化石の発掘を体験する|顕微鏡で小さな世界を見る|プラネタリウムで星座を覚える|スライムを自分で作る|電気で動く工作を作る|宝石の発掘体験をする|恐竜の骨格標本を見る|火山や地球の不思議を学ぶ|飛行機の操縦シミュレーターを体験する"],["芸術・文化","🎭","楽器で一曲演奏する|本物のミュージカルを見る|プロの演奏を生で聴く|美術館でお気に入りの絵を見つける|浴衣を着てお祭りに行く|お城を探検する|自分で抹茶をたてる|陶芸で自分のお皿を作る|太鼓を演奏する|家族全員の似顔絵を描く"],["自立・お金・仕事","🧭","自分で家族旅行を計画する|1000円で好きなものを買い物する|お店の仕事を体験する|自分で切符を買って電車に乗る|工場の中を見学する|フリーマーケットで物を売る|消防署の仕事を見学する|警察官の仕事を体験する|お金を貯めて欲しいものを買う|地図を見ながら目的地へ行く"],["遊び・エンターテインメント","🎢","本格的な謎解き・脱出ゲームを攻略する|巨大迷路を攻略する|ボウリングでストライクを取る|忍者になって修行する|宝の地図を頼りに宝物を探す|大きなジェットコースターに乗る|家族で卓球大会を開く|VRの世界を体験する|プロスポーツの試合を生で見る|大きなウォータースライダーを滑る"],["非日常・特別な体験","⭐","山や海から日の出を見る|豪華なホテルに泊まる|ナイトサファリに行く|水族館の裏側を探検する|蒸気機関車に乗る|ツリーハウスに泊まる|ホエールウォッチングで野生のクジラを見る|大きな花火大会を間近で見る|ペンギンに餌をあげる|寝台列車に乗って旅をする"]],colors=['#397454','#a65340','#99742d','#a56638','#396b9c','#347f85','#80528e','#546b87','#ad627b','#7e7940'];
const all=groups.flatMap((g,k)=>g[2].split('|').map((n,i)=>({id:k*10+i+1,n,k})));let p=0,s;try{s=JSON.parse(localStorage.getItem('quest100-v2'));if(!s){const prev=JSON.parse(localStorage.getItem('quest100'));const map=[1,2,3,4,5,6,7,null,null,9,11,12,13,14,15,null,17,18,19,null,21,22,23,24,25,26,27,29,68,30,31,32,33,34,35,null,37,38,39,null,41,42,null,44,45,46,null,48,49,50,51,52,53,54,null,56,null,58,null,null,61,62,63,64,65,66,67,null,null,null,71,72,73,74,75,76,77,null,79,80,null,null,null,null,null,null,null,null,null,null,91,81,89,null,null,null,null,null,null,null];if(prev)s=prev.map(x=>({wish:[...new Set(x.wish.map(i=>map[i-1]).filter(Boolean))],done:[...new Set(x.done.map(i=>map[i-1]).filter(Boolean))]}))}}catch(e){blocked=true}s=s||[{wish:[],done:[]},{wish:[],done:[]}];const $=id=>document.getElementById(id);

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
function save(change){
 if(blocked){alert('保存データを読み取れません。元の記録を守るため変更を止めました。');return false}
 const before=JSON.stringify(s)
 try{change();localStorage.setItem('quest100-v2',JSON.stringify(s));return true}
 catch(e){s=JSON.parse(before);alert('保存できませんでした。端末の空き容量とブラウザの設定を確認してね。');return false}
}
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
function show(html,kind=''){box.classList.toggle('memoryDialog',kind==='memory');$('inside').innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0;memories(box)}
function toggle(id){
 if(save(()=>me().wish=wish(id)?me().wish.filter(x=>x!==id):[...me().wish,id])){render();if(box.open)detail(id)}
}
function setBuddy(id){if(save(()=>me().buddy=id))go(2)}
function clearQuest(id){
 if(done(id))return
 const old=growth()
 if(!save(()=>{turned.delete(id);me().done.push(id);(me().notes??={})[id]={...me().notes?.[id],date:me().notes?.[id]?.date||today()}}))return
 render()
 const g=growth(),bonus=g.extras.filter(v=>!old.extras.includes(v))
 show(`<div class="prize reveal"><strong>QUEST CLEAR!</strong>${pet(id)}<h3>${names[id-1]} が仲間になった！</h3>
 <p>${all[id-1].n}</p>${g.dragon!==old.dragon?`<p>ドラゴンが成長！　${names[g.dragon-1]}</p>`:''}
 ${bonus.map(v=>`<p>★ ${names[v-1]} も仲間に！</p>`).join('')}
 ${g.n===100?'<h3>100の冒険、全クリア！</h3>':''}
 <div class="actions">${btn('思い出を残す','edit('+id+')')}${button('相棒にする','setBuddy('+id+')')}${button('図鑑を見る','go(1)')}</div></div>`)
}
function undo(id){
 if(!confirm('クリアを取り消す？ 仲間と成長も元に戻るよ。写真とメモは次のクリアまで残ります。'))return
 if(save(()=>{turned.delete(id);me().done=me().done.filter(v=>v!==id);if(me().buddy===id)delete me().buddy})){box.close();render()}
}
const palette=['#096854','#a83224','#704392','#b64a12','#155da0','#116a85','#9c3272','#445379','#6941ae','#433f98']
function frame(c){
 const id=c.id,ok=done(id)
 const tone=palette[c.k],note=me().notes?.[id]||{}
 const back=ok!==turned.has(id)
 return `<button class="face" aria-pressed="${back}" onclick="flip(this,${id})">
 <span class="turner">
 <span aria-hidden="${back}" class="battle front ${ok?'foil':''}" style="--tone:${tone}">
  <span class="crest">No.${num(id)}　${groups[c.k][0]}</span>
  <span class="scene"><img loading="${id<=5?'eager':'lazy'}" decoding="async" src="${art(id)}" alt="">${ok?`<span class="portrait">${pet(id)}</span>`:''}</span>
  <span class="questName">${c.n}</span>
  <span class="mark">${ok?(both(id)?'★ ふたりでクリア':'★ QUEST CLEAR'):common(id)?'♥ ふたりともやりたい':wish(id)?'♥ やりたい':'◆ ADVENTURE　'+num(id)+' / 100'}</span>
 <span class="hint">↻　思い出の面へ</span></span>
 <span aria-hidden="${!back}" class="battle reverse ${ok?'foil':''}" style="--tone:${tone}">
  <span class="memoryTop"><img loading="lazy" src="${art(id)}" alt=""><span>No.${num(id)}<br>${c.n}</span></span>
 <span class="snapshot"><span class="snap" data-key="${p}-${id}"></span><span>ここに写真をはろう</span></span>
 <span class="entry">${esc(note.date)||'　　年　　 月　　 日'}</span>
 <span class="entry">ばしょ　${esc(note.place)}</span>
 <span class="feeling">どんな気もちだった？</span><span class="words">${esc(note.memo)}</span>
 <span class="hint">↻　表にもどる</span></span>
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
 <label>呼び名（任意）<input name="nickname${i}" maxlength="16" value="${esc(x.profile?.nickname)}" placeholder="${defaultNames[i]}" autocomplete="off"></label>
 <label>年齢（任意）<input name="age${i}" type="number" inputmode="numeric" min="0" max="120" step="1" value="${esc(x.profile?.age)}"></label></fieldset>`).join('')
 show(`<form id="profileForm" class="panel"><h3>ふたりのプロフィール</h3><p>ニックネームだけでもOK。空欄で保存すると登録を外せます。カードや思い出は消えません。</p>${fields}<p><small>このブラウザだけに保存します。外部に送信しません。</small></p><div class="actions"><button class="primary" type="submit">保存する</button><button type="button" class="secondary" onclick="box.close()">戻る</button></div></form>`)
 const form=$('profileForm');
 form.onsubmit=e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const profiles=s.map((_,i)=>{
   const nickname=form.elements['nickname'+i].value.trim().slice(0,16)
   const raw=form.elements['age'+i].value
   return {...(nickname?{nickname}:{}),...(raw!==''?{age:Number(raw)}:{})}
  })
  if(save(()=>s.forEach((x,i)=>{if(Object.keys(profiles[i]).length)x.profile=profiles[i];else delete x.profile}))){box.close();render()}
 }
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


// Only local photo blobs are stored in IndexedDB.
let photoDB
function openPhotoDB(){
 if(!photoDB)photoDB=new Promise((resolve,reject)=>{
  const req=indexedDB.open('quest100-photos',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('photos')
  req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();photoDB=null};resolve(req.result)}
  req.onerror=()=>reject(req.error)
 }).catch(err=>{photoDB=null;throw err})
 return photoDB
}
async function photo(key,value){
 const db=await openPhotoDB()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('photos',value===undefined?'readonly':'readwrite'),store=tx.objectStore('photos')
  const req=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key)
  tx.oncomplete=()=>{
   const result=req.result
   if(value===undefined&&result?.format==='photo-bytes-v1'&&result.bytes instanceof ArrayBuffer){
    resolve(new Blob([result.bytes],{type:result.type||'image/jpeg'}))
   }else resolve(result)
  }
  tx.onabort=()=>reject(tx.error||req.error||new Error('STORAGE'))
 })
}
async function persistPhoto(key,blob){
 if(blob===null)return photo(key,null)
 try{await photo(key,blob)}catch(err){
  if(err?.name==='QuotaExceededError')throw err
  // Some WebKit environments cannot persist a Blob directly.
  await photo(key,{format:'photo-bytes-v1',bytes:await blob.arrayBuffer(),type:blob.type})
 }
}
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
 const owner=p,key=owner+'-'+id;let note=s[owner].notes?.[id]||{}
 show(`<form id="memory">
 <div class="memoryTopBar">
  <div class="memoryTitleRow"><h3>思い出を残す</h3><button class="primary" type="submit">保存する</button></div>
  <p id="photoStatus" class="photoStatus" role="status" aria-live="polite"></p>
 </div>
 <div id="memoryBody">
  <p class="memorySubtitle">${all[id-1].n} · ${esc(playerName(owner))}</p>
  <label class="choosePhoto">写真を1枚えらぶ<input type="file" id="file" accept="image/*"></label>
  <img class="photo" id="preview" alt="選んだ思い出の写真" hidden>
  <p><button type="button" id="remove" hidden>写真を外す</button></p>
  <label>体験した日<input type="date" id="day" max="${today()}" value="${esc(note.date||'')}"></label>
  <label>ばしょ<input id="place" maxlength="40" value="${esc(note.place)}"></label>
  <label>どんな気もちだった？<textarea maxlength="350" id="memo" rows="3" placeholder="なにがいちばん楽しかった？">${esc(note.memo)}</textarea></label>
  <p><small>写真はこの端末のブラウザだけに保存。元の写真も残してね。</small></p>
  <div class="actions"><button type="button" onclick="box.close()" class="secondary">カードにもどる</button></div>
 </div></form>`,'memory')
 const form=$('memory'),img=$('preview'),file=$('file'),remove=$('remove'),status=$('photoStatus')
 const say=(text,kind='')=>{status.textContent=text;status.dataset.kind=kind}
 let del=false,prepared=null,generation=0
 if(focus==='photo')say('「ファイルを選択」を押して写真を選んでね。')
 photo(key).then(blob=>{if(blob&&!generation&&!del&&!file.files.length){display(img,blob).catch(()=>{});remove.hidden=false}}).catch(()=>{})
 file.onchange=()=>{
  const fileData=file.files[0]
  if(!fileData)return
  const token=++generation
  del=false;remove.hidden=false;say('写真を読み込み中…')
  const ready=thumbnail(fileData)
  prepared=ready
  ready.then(async blob=>{
   const url=await photoURL(blob)
   if(token===generation&&img.isConnected){img.src=url;img.hidden=false;say('写真を選択しました。「保存する」を押してね。')}
  }).catch(err=>{if(token===generation)say(photoProblem(err),'error')})
 }
 remove.onclick=()=>{++generation;del=true;prepared=null;file.value='';img.removeAttribute('src');img.hidden=true;remove.hidden=true;say('「保存する」を押すと写真が外れます。')}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(blocked){say('このブラウザでは記録を読み書きできません。いつも使っているSafariで開いてみてね。','error');return}
  const data={...note,date:$('day').value,place:$('place').value,memo:$('memo').value},selected=file.files[0]
  const controls=[...form.elements];controls.forEach(el=>el.disabled=true)
  let changed=false,before,stage='',savedBlob;const removing=del
  say(selected?'写真を保存中…':'保存中…')
  try{
   if(selected||del){
    stage='format'
    const next=removing?null:await (prepared||thumbnail(selected))
    stage='storage'
    before=await photo(key)
    await persistPhoto(key,next);changed=true
    savedBlob=await photo(key)
    if(next?savedBlob?.size!==next.size:!!savedBlob)throw new Error('READBACK')
    data.hasPhoto=Boolean(next)
   }
   if(save(()=>{
    if(!doneFor(owner,id)&&!data.date&&!data.place&&!data.memo.trim()&&data.hasPhoto===false){if(s[owner].notes)delete s[owner].notes[id]}
    else if(doneFor(owner,id)||data.date||data.place||data.memo.trim()||data.hasPhoto||Object.hasOwn(s[owner].notes||{},id)){(s[owner].notes??={})[id]=data}
   })){
    note=s[owner].notes?.[id]||{}
    ++generation;file.value='';del=false;prepared=null
    if(savedBlob){display(img,savedBlob).catch(()=>{});remove.hidden=false}
    if(removing){img.hidden=true;remove.hidden=true}
    render();say(selected?'写真を保存しました。裏面に表示されます。':removing?'写真を外しました。':'メモを保存しました。','ok')
   }else{
    if(changed)await persistPhoto(key,before||null)
    say('保存できませんでした。ブラウザの設定や端末の空き容量を確認してね。','error')
   }
  }catch(err){
   if(changed){try{await persistPhoto(key,before||null)}catch{}}
   say(stage==='format'?photoProblem(err):'このブラウザに写真を保存できません。Safariで開いているか、端末の空き容量を確認してね。','error')
  }
  finally{controls.forEach(el=>el.disabled=false)}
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
$('icon').innerHTML=pet(121)
render()
