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
const me=()=>s[p], done=id=>me().done.includes(id), wish=id=>me().wish.includes(id)
const both=id=>s.every(x=>x.done.includes(id)), common=id=>s.every(x=>x.wish.includes(id))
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
function go(i){if(box.open)box.close();page=i;filter=0;category=-1;render();window.scrollTo(0,0)}
function player(i){p=i;go(page)}
function show(html){$('inside').innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0}
function toggle(id){
 if(save(()=>me().wish=wish(id)?me().wish.filter(x=>x!==id):[...me().wish,id])){render();if(box.open)detail(id)}
}
function setBuddy(id){if(save(()=>me().buddy=id))go(2)}
function clearQuest(id){
 if(done(id))return
 const old=growth()
 if(!save(()=>{me().done.push(id);(me().notes??={})[id]={...me().notes?.[id],date:me().notes?.[id]?.date||today()}}))return
 render()
 const g=growth(),bonus=g.extras.filter(v=>!old.extras.includes(v))
 show(`<div class="prize"><strong>QUEST CLEAR!</strong>${pet(id)}<h3>${names[id-1]} が仲間になった！</h3>
 <p>${all[id-1].n}</p><b>必殺技「${moves[id-1][0]}」をおぼえた！</b>${g.dragon!==old.dragon?`<p>ドラゴンが成長！　${names[g.dragon-1]}</p>`:''}
 ${bonus.map(v=>`<p>★ ${names[v-1]} も仲間に！</p>`).join('')}
 ${g.n===100?'<h3>100の冒険、全クリア！</h3>':''}
 <div class="actions">${btn('思い出を残す','edit('+id+')')}${button('相棒にする','setBuddy('+id+')')}${button('図鑑を見る','go(1)')}</div></div>`)
}
function undo(id){
 if(!confirm('クリアを取り消す？ 仲間と成長も元に戻るよ。写真とメモは次のクリアまで残ります。'))return
 if(save(()=>{me().done=me().done.filter(v=>v!==id);if(me().buddy===id)delete me().buddy})){box.close();render()}
}
const moves=[
["星空キャンプ","テントに星の屋根をかけ、朝までに仲間全員の元気を満タンにする。"],
["大物フィッシュ","自分で釣った魚を焼く。ひと口で泳ぐ速さが２倍になる。"],
["山頂むすび","雲の上でおにぎりをほおばり、登った高さだけ力がわく。"],
["流星のねがい","流れ星が消える前にとなえた願いが、一つだけかなう。"],
["川底スコープ","水面のきらめきを消し、石の下の小さな生き物を見つける。"],
["雪のひみつ部屋","雪を丸く固めて、吹雪の中でもあたたかい部屋を作る。"],
["こだまライト","洞窟に声をひびかせると、出口までの鍾乳石が光りだす。"],
["しおだまり王国","岩場の小さな海に飛びこみ、カニの王さまから話を聞く。"],
["樹液レーダー","甘いにおいをたどり、カブトムシが集まる木を探し出す。"],
["イルカの合図","イルカと心を合わせ、波をこえて空までジャンプする。"],
["粉雪スラローム","雪の坂に大きなＳをえがき、白い竜巻を起こす。"],
["氷のくるりん","片足でくるりと回る。すべったあとに氷の花がさく。"],
["天までバウンド","はずむたびに高く飛び、雲の上の宝箱に手が届く。"],
["追い風ペダル","ペダルをこぐたびに風が集まり、遠くの町までひとっ走り。"],
["カベのぼりの極意","次につかむ石が光る。最後の一手で頂上のベルを鳴らす。"],
["どまんなかの星","心が静かになると、的のまん中に金の星がともる。"],
["リズム全開","一曲おどりきると、見ていた仲間も同じステップをふめる。"],
["森の身がる術","ゆれる橋もロープの道も、リスのようにかけぬける。"],
["ひづめのワルツ","馬の歩くリズムに合わせると、草原に花の道がのびる。"],
["いなずまカート","カーブを曲がるたびに電気をため、直線で光になる。"],
["かくれ家づくり","枝と葉っぱを組み合わせ、仲間だけが入れる基地を作る。"],
["木の宝箱","自分で作った箱に大切な物を入れると、百年たっても色あせない。"],
["着がえマジック","シャツにかいた絵が動きだし、一日だけその力を使える。"],
["三つの手品","消す、出す、変える。三つの手品でみんなの目をくぎづけにする。"],
["ルールメーカー","自作ゲームの世界に入り、好きなルールを一つ加える。"],
["ロボ起動！","自分で組み立てたロボが動きだし、むずかしい仕事を手伝う。"],
["とびだす物語","最後のページをかき終えると、主人公が本から飛び出す。"],
["たこ乗りジェット","たこが風をつかむと、空の上から町を見わたせる。"],
["虹色バブル","巨大なシャボン玉で仲間を包み、ふわふわ川をわたる。"],
["とっておきの一秒","自分で撮った映画の名場面を切り出し、何度でも再生する。"],
["家族のごちそう","食卓にみんなの好物を並べる。笑顔の数だけ元気がわく。"],
["こんがり雲の術","火であぶったマシュマロが大きくふくらみ、雲のベッドになる。"],
["太陽のひとくち","育てた野菜をかじると、葉っぱが集めた日光が体を照らす。"],
["ふっくらベーカリー","焼きたてパンの香りで、眠っている仲間を全員起こす。"],
["コシあり五段","粉からねったうどんがぐんぐんのびて、谷に白い橋をかける。"],
["まんまるピザ","生地を広げて好きな具をのせる。切り分けた数だけ分身する。"],
["完熟サーチ","果物に手をかざすと、いちばん甘い実だけが金色に光る。"],
["クリームの城","スポンジを重ね、いちごの旗が立つお城を作る。"],
["黄金の稲穂","田んぼに植えた一本の苗が、百人分のおむすびに変わる。"],
["にぎりの名人","すしを一つにぎるたび、魚が泳いでいた海の景色が見える。"],
["国境ジャンプ","旅のかばんを開くと、まだ訪れたことのない国につながる。"],
["こんにちはの魔法","勇気を出して英語で話すと、初めて会う人と友だちになれる。"],
["光のレール","新幹線の窓を流れる景色を一本の光に変え、遠くの町へ走る。"],
["海の大行進","船の汽笛を鳴らすと、魚の群れが次の港まで案内してくれる。"],
["雲のとびら","飛行機のつばさで雲を開き、知らない町を空から見つける。"],
["島の足あと","砂浜に残した足あとが、島のひみつを教える地図に変わる。"],
["見晴らし千里眼","展望台から町を見下ろし、遠くの小さな目印まで見つける。"],
["滝の虹わたり","滝のしぶきを集め、七色の階段で滝の上まで登る。"],
["砂丘の足どり","砂の山を一歩進むたびに、足もとから小さな泉がわく。"],
["ひとくち世界旅行","各国の料理を食べ比べ、香りをたよりに世界をめぐる。"],
["月面ズーム","望遠鏡でのぞいたクレーターに、月のうさぎの足あとを発見する。"],
["太古のめざめ","化石についた砂をはらうと、大昔の海が目の前によみがえる。"],
["ミクロダイブ","顕微鏡をのぞき、水一滴の中に広がる森を探検する。"],
["星つなぎ","ドームの星を線で結ぶと、覚えた星座が夜空をかける。"],
["ぷるぷる変身","手作りスライムがすきまに入りこみ、なくした物を拾ってくる。"],
["ひらめき回路","自作の回路に電気が流れると、小さな風車が大風を起こす。"],
["原石のかがやき","掘り出した石をみがくと、中に眠っていた光があふれ出す。"],
["骨のパレード","恐竜の骨を頭からしっぽまでたどると、足音がひびきだす。"],
["地球の鼓動","火山のしくみを知り、地面の下を流れるマグマの道を見通す。"],
["大空リトライ","空のシミュレーターで何度も練習し、雲をぬけて滑走路に着陸する。"],
["勇気のメロディ","最後の一音まで演奏すると、仲間の勇気が一段上がる。"],
["歌うステージ","舞台で聞いた歌を口ずさむと、目の前に物語の幕が開く。"],
["音のかさなり","生演奏から楽器の音を聞き分け、一つずつ光の色に変える。"],
["絵の中さんぽ","お気に入りの絵をじっと見ると、額の向こうの世界に入れる。"],
["夜店のきらめき","浴衣のそでをふると、祭りのちょうちんがいっせいにともる。"],
["天守のひみつ","お城の石垣に残った印をたどり、かくしとびらを見つける。"],
["お茶のしずく","自分でたてた抹茶の泡が、ざわざわした心をしずめる。"],
["土のうつわ","土をこねて焼いたお皿に、季節のごちそうが一品現れる。"],
["どんどこ雷鳴","太鼓を三回打ち鳴らし、遠くの雲とリズムを合わせる。"],
["笑顔のにがお絵","家族の顔を一人ずつかくと、絵の中のみんなが笑いだす。"],
["旅の作戦会議","みんなの行きたい場所をつなぎ、家族だけの旅の道を作る。"],
["千円の知恵","千円で買える組み合わせを見ぬき、ほしい物をぴったりそろえる。"],
["いらっしゃいませ","お客さんの話を聞くと、探している商品が棚から顔を出す。"],
["切符のとびら","自分で買った切符を改札に通すと、目的の電車まで道が光る。"],
["工場の目","機械の動きを追いかけ、材料が製品に変わる順番を見ぬく。"],
["宝のバトンタッチ","使わなくなった物のよさを伝え、次の持ち主の宝物に変える。"],
["出動チーム","消防署で見た連係プレーを思い出し、仲間と一瞬で準備を整える。"],
["町の見守り隊","おまわりさんになって町を歩き、困っている人の声を聞きとる。"],
["こつこつ貯金","ためたお金が目標に届くと、ずっとほしかった物の封印がとける。"],
["地図よみの風","地図と景色を見比べると、目的地の方から風がふく。"],
["ひらめき脱出","最後のなぞがとけると、部屋中のかぎがいっせいに開く。"],
["迷路の糸","通った道に光の糸を残し、同じ行き止まりを二度通らない。"],
["十本の雷","ボールがレーンを走り、十本のピンが一度に星になる。"],
["忍び足の術","修行で覚えた足どりで、落ち葉の上を音もなく歩く。"],
["お宝コンパス","地図のバツ印に近づくほど、宝箱の中の金貨が高く歌う。"],
["絶叫ブースト","コースターが急降下！ みんなの歓声で次の坂をかけ上がる。"],
["家族ラリー","家族で打ち返すたび、ピンポン玉に虹のしっぽがのびる。"],
["仮想ワープ","ゴーグルをつけた瞬間、見わたす限りの別世界が広がる。"],
["スタンドの声援","観客席で声を合わせると、応援する選手に元気が届く。"],
["水しぶきライド","水のトンネルをすべりぬけ、プールに大きな虹をかける。"],
["はじまりの光","水平線から顔を出した朝日で、眠る仲間に一日分の力を注ぐ。"],
["王さまの休息","ふかふかのベッドで眠り、旅のつかれを一晩でいやす。"],
["夜のけもの目","暗やみに目がなれると、夜にだけ動く動物の姿が見えてくる。"],
["水そうの裏道","飼育員さんについて行き、水そうの裏側で魚たちの食事をのぞく。"],
["汽笛のタイム旅","蒸気機関車の白いけむりをくぐり、昔の駅にたどり着く。"],
["こずえの宿","木の上の家で一晩眠ると、朝には小鳥の言葉がわかる。"],
["海の巨人","沖で潮ふきを見つけると、クジラの大ジャンプで海がゆれる。"],
["大輪の夜空","花火が開く瞬間に願いをこめ、夜空に自分だけの花をさかせる。"],
["ペンギン行進曲","魚を一匹わたすと、ペンギンたちが列になっておじぎする。"],
["夢の終着駅","列車のゆれに身をまかせて眠る。目を開けると新しい町の朝だ。"]
]
const elements=["夜","水","山","星","川","雪","岩","海","森","海","雪","氷","空","風","岩","集中","音","森","草原","雷","森","木","色","魔法","電子","機械","物語","風","水","映画","料理","火","大地","パン","粉","火","果実","お菓子","稲","海","旅","ことば","光","海","空","島","空","水","砂","料理","月","化石","科学","星","変身","雷","宝石","太古","火","空","音","舞台","音","色","祭","城","お茶","土","音","色","旅","知恵","仕事","鉄道","機械","仕事","救助","まち","金","風","知恵","迷路","雷","忍者","宝","風","球","電子","応援","水","太陽","夢","夜","海","蒸気","木","海","火","氷","夢"]
const hp=[110,90,130,160,80,120,140,80,100,120,130,110,90,100,140,120,130,150,110,120,130,110,80,150,120,140,100,90,100,130,140,80,100,90,120,110,80,120,130,100,160,100,130,150,140,160,100,150,120,110,140,130,90,120,80,110,130,160,170,120,110,140,130,90,100,150,80,100,120,110,140,90,100,110,130,100,150,130,110,120,140,130,120,150,160,150,100,110,130,120,140,130,160,120,150,120,170,160,90,150]
const palette=['#096854','#a83224','#704392','#b64a12','#155da0','#116a85','#9c3272','#445379','#6941ae','#433f98']
function frame(c){
 const id=c.id,ok=done(id),[title,effect]=moves[id-1]
 const tone=({夜:'#393481',川:'#046681',水:'#075a9d',海:'#03589b',火:'#aa3318',星:'#5e3690',山:'#81532a',岩:'#754c33',雪:'#186788',氷:'#196587',雷:'#925409',空:'#19618c',森:'#096854'})[elements[id-1]]||palette[c.k],power=hp[id-1]
 return `<span class="battle ${ok?'foil':''}" style="--tone:${tone}">
 <span class="crest"><i></i>${elements[id-1]}<b>HP <em>${power}</em></b></span>
 <span class="scene"><img loading="${id<=5?'eager':'lazy'}" decoding="async" src="${art(id)}" alt=""><span class="serial">№ ${num(id)}</span>${ok?`<span class="portrait">${pet(id)}</span>`:''}</span>
 <span class="questName">${c.n}</span>
 <span class="skill"><span class="move"><i></i>${title}</span><span class="effect">${effect}</span></span>
 <span class="mark">${ok?(both(id)?'★ ふたりでクリア':'★ QUEST CLEAR'):common(id)?'♥ ふたりともやりたい':wish(id)?'♥ やりたい':'◆ ADVENTURE　'+num(id)+' / 100'}</span>
 </span>`
}
function detail(id){
 const c=all[id-1],ok=done(id),name=names[id-1]
 show(`<div class="split"><div class="showcard">${frame(c)}</div><div class="info">
 <small>No.${num(id)}　${groups[c.k][0]}</small><h3>${c.n}</h3>
 ${pet(id,!ok)}<b>${ok?name:'？？？'}</b>　<span class="tag">${elements[id-1]}タイプ</span>
 <p>${ok?(both(id)?'ふたりでクリア！':'★ QUEST CLEAR!'):'体験すると仲間になるよ'}</p>
 <div class="actions">${ok?btn('思い出を見る・書く','edit('+id+')')+button('相棒にする','setBuddy('+id+')'):btn('体験した！ クリア','clearQuest('+id+')')}
 ${button(wish(id)?'♥ やりたいから外す':'♡ やってみたい！','toggle('+id+')')}</div>
 ${ok?button('クリアを取り消す','undo('+id+')',''):''}</div></div>`)
}
function card(c){
 const id=c.id,ok=done(id),w=wish(id)
 if(page===1)return `<button class="tile" onclick="detail(${id})"><small>No.${num(id)}</small>${pet(id,!ok)}${ok?names[id-1]:'？？？'}</button>`
 return `<article class="card ${ok?'done':''}"><button class="face" onclick="detail(${id})">${frame(c)}</button>
 <button class="heart" aria-label="${c.n}をやりたい" aria-pressed="${w}" onclick="toggle(${id})">${w?'♥':'♡'}</button></article>`
}
function choose(i){filter=i;render()}
function pick(){
 let pool=all.filter(c=>!done(c.id)&&(category<0||category===c.k))
 if(!pool.length)return show('<div class="info"><h3>このエリアは全クリア！</h3></div>')
 const draw=()=>{let i=Math.floor(Math.random()*pool.length);return pool.splice(i,1)[0]}
 const cs=Array.from({length:Math.min(3,pool.length)},draw)
 show(`<div class="info"><h3>次はどれにする？</h3>${cs.map(c=>`<button class="row" onclick="detail(${c.id})"><img src="${art(c.id)}" alt="">${c.n}　›</button>`).join('')}<div class="actions">${btn('もう一度えらぶ','pick()')}</div></div>`)
}
function quests(){
 const labels=page?['すべて','仲間','未発見']:['すべて','やりたい','ふたり共通','クリア']
 tools.innerHTML=`<div class="chips">${labels.map((v,i)=>button(v,'choose('+i+')',filter===i?'on':'')).join('')}
 ${page?'':button('おまかせ３つ','pick()','')}<select aria-label="エリア" onchange="category=Number(this.value);render()"><option value="-1">全エリア</option>
 ${groups.map((g,k)=>`<option value="${k}" ${category===k?'selected':''}>${g[0]}</option>`).join('')}</select></div>`
 const match=(page?[()=>true,done,id=>!done(id)]:[()=>true,wish,common,done])[filter]
 list.innerHTML=groups.map((g,k)=>{
  const cs=all.filter(c=>c.k===k&&match(c.id)&&(category===-1||category===k))
  return cs.length?`<h2><small>AREA ${String(k+1).padStart(2,'0')}</small>${g[0]} <small>${cs.filter(c=>done(c.id)).length} / ${cs.length}</small></h2><div class="grid ${page?'dex':''}">${cs.map(card).join('')}</div>`:''
 }).join('')||`<div class="panel">${!page&&filter===1?'カードのハートを押して、やりたい冒険を集めよう。':!page&&filter===2?'ふたりが同じカードのハートを押すと、ここに並ぶよ。':'ここに並ぶ冒険はまだないよ。'}<div class="actions">${btn('冒険をえらぶ','go(0)')}</div></div>`
 if(!page)list.innerHTML+=`<div class="actions">${button('ふたりのリストをコピー','copyList()')}</div>`
}
async function copyList(){
 const text=[...s.map((x,i)=>(i?'下の子':'上の子')+'：'+all.filter(c=>x.wish.includes(c.id)).map(c=>c.id+' '+c.n).join('、')),'共通：'+all.filter(c=>common(c.id)).map(c=>c.n).join('、')].join('\n')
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
function render(){
 const g=growth()
 $('players').innerHTML=['上の子','下の子'].map((v,i)=>button(v,'player('+i+')',p===i?'on':'')).join('')
 hero.innerHTML=`<div><small>${p?'下の子':'上の子'}の相棒　◆　${names[g.buddy-1]}　›</small><b>なかま図鑑　${g.n} / 100</b><span class="track"><i style="width:${g.n}%"></i></span>${g.next?'あと '+(g.next-g.n)+' つで'+(g.n?'進化！':'タマゴがかえる！'):'伝説の仲間 '+g.extras.length+' / 15'}　♥ ${me().wish.length}</div>${pet(g.buddy)}`
 document.querySelector('nav').innerHTML=['クエスト','なかま図鑑','成長・伝説','思い出'].map((v,i)=>button(pet([121,122,124,123][i])+v,'go('+i+')',page===i?'on':'')).join('')
 tools.innerHTML=''
 if(page<2)quests()
 else if(page===2)growthPage(g)
 else journal()
}


// Only local photo blobs are stored in IndexedDB.
let database
async function photo(key,value){
 if(!database)database=await new Promise((resolve,reject)=>{
  const r=indexedDB.open('quest100-photos',1)
  r.onupgradeneeded=()=>r.result.createObjectStore('photos')
  r.onsuccess=()=>resolve(r.result)
  r.onerror=()=>reject(r.error)
 })
 return new Promise((resolve,reject)=>{
  const tx=database.transaction('photos',value===undefined?'readonly':'readwrite'),store=tx.objectStore('photos')
  const req=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 })
}
async function thumbnail(file){
 const img=new Image(),url=URL.createObjectURL(file)
 try{
  img.src=url;await img.decode()
  const canvas=document.createElement('canvas'),scale=Math.min(1,1440/Math.max(img.naturalWidth,img.naturalHeight))
  canvas.width=Math.round(img.naturalWidth*scale);canvas.height=Math.round(img.naturalHeight*scale)
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.83))
  if(!blob)throw Error()
  return blob
 }finally{URL.revokeObjectURL(url)}
}
function display(img,blob){
 if(!blob||!img.isConnected)return
 const url=URL.createObjectURL(blob)
 img.onload=img.onerror=()=>URL.revokeObjectURL(url)
 img.src=url;img.hidden=false
}
function edit(id){
 const note=me().notes?.[id]||{},key=p+'-'+id
 show(`<form id="memory" class="panel"><h3>${all[id-1].n}</h3>
 <img class="photo" id="preview" alt="" hidden>
 <label>体験した日<input type="date" id="day" max="${today()}" value="${esc(note.date||'')}"></label>
 <label>ひとこと<textarea maxlength="350" id="memo" rows="3" placeholder="なにがいちばん楽しかった？">${esc(note.memo)}</textarea></label>
 <label>写真を1枚えらぶ<input type="file" id="file" accept="image/*"></label>
 <small>写真はこの端末のブラウザだけに保存。元の写真も残してね。</small>
 <p><button type="button" id="remove" hidden>写真を外す</button></p>
 <div class="actions"><button class="primary">保存する</button><button type="button" onclick="detail(${id})" class="secondary">戻る</button></div></form>`)
 const form=$('memory'),img=$('preview'),file=$('file'),remove=$('remove')
 let del=false
 photo(key).then(blob=>{if(blob&&!del&&!file.files.length){display(img,blob);remove.hidden=false}}).catch(()=>{})
 file.onchange=()=>{if(file.files.length){del=false;display(img,file.files[0]);remove.hidden=false}}
 remove.onclick=()=>{del=true;file.value='';img.removeAttribute('src');remove.hidden=true}
 form.onsubmit=async e=>{
  e.preventDefault()
  const owner=p,data={date:$('day').value,memo:$('memo').value},selected=file.files[0]
  form.querySelectorAll('button').forEach(el=>el.disabled=true)
  try{
   if(selected||del)await photo(key,del?null:await thumbnail(selected))
   if(save(()=>{(s[owner].notes??={})[id]=data})){
    if(form.isConnected)box.close()
    render()
   }
  }catch{alert('写真を保存できませんでした。別の写真か、写真なしで試してね。')}
  finally{form.querySelectorAll('button').forEach(el=>el.disabled=false)}
 }
}
function journal(){
 const ids=me().done.slice().reverse().sort((a,b)=>(me().notes?.[b]?.date||'').localeCompare(me().notes?.[a]?.date||''))
 list.innerHTML=`<h2>冒険の思い出　${ids.length}件</h2><div class="panel">${ids.map(id=>{
  const note=me().notes?.[id]||{}
  return `<button class="row" onclick="edit(${id})"><img id="pic${id}" loading="lazy" src="${art(id)}" alt=""><span><small>${esc(note.date)||'日付を入れる'}　◆ ${names[id-1]}</small>${all[id-1].n}<br>${esc(note.memo)||'写真・ひとことを書く'}</span></button>`
 }).join('')||'冒険をクリアしたら、ここに思い出を残せるよ。'}</div>`
 ids.forEach(id=>{const img=$('pic'+id);photo(p+'-'+id).then(b=>display(img,b)).catch(()=>{})})
}
$('icon').innerHTML=pet(121)
render()
