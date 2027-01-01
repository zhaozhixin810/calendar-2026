const $=s=>document.querySelector(s), feb=['#february','#stories'].includes(location.hash),
 march=['#march','#march-stories'].includes(location.hash),
 april=['#april','#april-stories'].includes(location.hash),
 may=['#may','#may-stories'].includes(location.hash),
 june=['#june','#june-stories'].includes(location.hash),
 july=['#july','#july-stories'].includes(location.hash),
 august=['#august','#august-stories'].includes(location.hash),
 september=['#september','#september-stories'].includes(location.hash),
 october=['#october','#october-stories'].includes(location.hash),
 november=['#november','#november-stories'].includes(location.hash),
 december=['#december','#december-stories'].includes(location.hash),
 multi=feb||march||april||may||june||july||august||september||october||november||december,
 monthIndex=december?11:november?10:october?9:september?8:august?7:july?6:june?5:may?4:april?3:march?2:feb?1:0,
 monthKeys=['january','february','march','april','may','june','july','august','september','october','november','december'],
 monthTitles=['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'],
 monthKey=monthKeys[monthIndex],monthName=monthTitles[monthIndex],monthNo=String(monthIndex+1).padStart(2,'0'),
 workbookHash=feb?'#stories':'#'+monthKey+'-stories',
 captions=[{},febStories,marchStories,aprilStories,mayStories,juneStories,julyStories,augustStories,septemberStories,octoberStories,novemberStories,decemberStories][monthIndex],
 questions=[{},{},marchQuestions,aprilQuestions,mayQuestions,juneQuestions,julyQuestions,augustQuestions,septemberQuestions,octoberQuestions,novemberQuestions,decemberQuestions][monthIndex],
 captionFor=shot=>december?decemberNames[shot.id]:november?novemberNames[shot.id]:october?octoberNames[shot.id]:september?septemberNames[shot.id]:august?augustNames[shot.id]:july?julyNames[shot.id]:june?juneNames[shot.id]:may?mayNames[shot.id]:april?aprilCaption(shot):march?marchNames[shot.jpg.split('/').pop().slice(0,-4)]:describe(shot),
 titles=['零点后的推理局','手里的合照','蓝天和秋千','一锅两味','镜子里的大拇指'], root='assets/january/'
const pad=n=>String(n).padStart(2,'0'), base=d=>root+'2026-01-'+pad(d), still=d=>base(d)+(d===26?' 180256':'')+'.jpg'
$('.week').innerHTML='Sun Mon Tue Wed Thu Fri Sat'.split(' ').map(w=>'<span>'+w+'</span>').join('')
let seed=32
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function rule(x,y,length,v){
 let path='M'+x+' '+y
 for(let i=4;i<=length;i+=4){let j=Math.sin(i/41+seed%3)*.48+rand()-.5;path+=' L'+(x+(v?j:i))+' '+(y+(v?i:j))}
 return '<path d="'+path+'" fill="none" stroke="#283b4b" stroke-width="1.65" opacity=".84"/>'
}
const photos={}
const files=december?decemberFiles:november?novemberFiles:october?octoberFiles:september?septemberFiles:august?augustFiles:july?julyFiles:june?juneFiles:may?mayFiles:april?aprilFiles:march?marchFiles:[
'06-153858.jpg','06-160436.jpg','07-223744.livp','14-145341.jpg','17-145331.livp','17-153452.livp','17-154037.jpg','17-160708.jpg','17-183622.livp','18-185314.livp','19-180453.livp','19-204714.heic','20-230322.livp','22-122602.jpg','23-132743.jpg','26-062754.livp'
]
for(const f of files){
 const day=Number(f.slice(0,2))
 const path='assets/'+monthKey+'/'+f.split('.')[0]
 ;(photos[day]??=[]).push({jpg:path+'.jpg',video:f.endsWith('.livp')?path+'.mp4':null})
}
if(feb)photos[19].reverse()
const janLive=d=>d!==26
const shots=d=>multi?photos[d]:[{jpg:still(d),video:janLive(d)?base(d)+'.mp4':null}]
const days=multi?Object.keys(photos).map(Number):[1,6,11,17,26]
const storagePrefix=monthKey.slice(0,3)+'26-visitors-'
const displayMonth=monthKey.charAt(0).toUpperCase()+monthKey.slice(1)
const startColumn=new Date(2026,monthIndex,1).getDay()
const monthLength=new Date(2026,monthIndex+1,0).getDate()
const rows=Math.ceil((startColumn+monthLength)/7)
if(multi){
 document.body.classList.add(feb?'feb':monthKey)
 document.title='没发朋友圈的 2026 · '+monthName
 $('h1').textContent=displayMonth
 const count=['五','十','八','十六','八','十三','九','十二','十四','六','七','十三'][monthIndex]
 $('.index').innerHTML=monthName+' <i>／</i> '+monthNo+' <button id="read">翻看这'+count+'天 ↗</button>'
 $('footer').firstChild.textContent='2026 / '+monthNo
 $('#month').setAttribute('aria-label','2026 年'+monthName)
}
$('#lines').setAttribute('viewBox','0 0 1050 '+rows*120)
$('#month').style.gridTemplateRows='repeat('+rows+',1fr)'
for(const step of [1,-1]){
 const n=monthIndex+step
 if(!monthKeys[n])continue
 const link=document.createElement('a')
 link.href='#'+monthKeys[n]
 link.textContent=step<0?'← '+monthTitles[n]:monthTitles[n]+' →'
 $('.index').prepend(link)
}
window.addEventListener('hashchange',()=>location.reload())
function shotId(day,index){
 if(march&&day===25)return "25A" // 保留原有故事本草稿编号
 return pad(day)+(shots(day).length>1?String.fromCharCode(65+index):'')
}
for(let i=0;i<=7;i++)$('#lines').innerHTML+=rule(i*150,0,rows*120,true)
for(let i=0;i<=rows;i++)$('#lines').innerHTML+=rule(0,i*120,1050,false)
for(let d=1-startColumn;d<=monthLength;d++){
 const cell=document.createElement('div');cell.className='day';cell.id='d'+d
 if(d>0)cell.innerHTML='<span class="num">'+pad(d)+'</span>'
 const i=days.indexOf(d)
 if(i>=0){
  const group=shots(d)
 group.forEach((shot,j)=>{
  if(april||may||june||july||august||september||october||november||december){
   shot.id=shotId(d,j)
   shot.thumb=shot.jpg.replace('/'+monthKey+'/','/'+monthKey+'/thumb/')
   if(october && d===28) shot.thumb='assets/october/thumb/28-193807-smile.jpg'
   if(april&&!onAprilSheet(d,j))return
  }
  const button=document.createElement('button')
  button.className='photo p'+j
  button.style.setProperty('--a',[-4,3,-3,4,-5][(i+j)%5]+'deg')
  const desc=multi?captionFor(shot):titles[i]
  button.setAttribute('aria-label',monthName+d+'日 '+desc)
  button.innerHTML='<img src="'+(shot.thumb||shot.jpg)+'" alt="'+desc+'">'+(shot.video?'<span class="live">◎</span>':'')
  button.onclick=()=>openDay(i,j)
  cell.append(button)
 })
 }
 $('#month').append(cell)
}
function art(x,y,w,cls,html){
 const a=document.createElement('div');a.className='art '+cls;Object.assign(a.style,{left:x+'%',top:y+'%',width:w+'%'});a.innerHTML=html;$('#month').append(a);return a
}
const print=multi?null:art(30,2,18,'print','<small>日期 · DATE<br>2026.01.01</small><img src="'+root+'screenprint.png" alt="游戏手册丝印插画"><b>JAN<br> 26</b>')
function tear(el){
 let points=['0 0','100% 0']
 for(let i=400;i>=0;i--)points.push(i/4+'% '+(96+Math.sin(i/32)*1.2+Math.sin(i/8)*.6+rand()*2.5)+'%')
 el.style.clipPath='polygon('+points.join(',')+')'
}
if(print)tear(print)
for(const el of document.querySelectorAll('#d1 img,#d6 img,#d17 img')){
 el.parentElement.style.filter='drop-shadow(0 2px 0 #fff7df) drop-shadow(0 1px 1px #5e411c45)';tear(el)
}
function sketch(x,y,w,paths){
 art(x,y,w,'','<svg viewBox="0 0 120 90" fill="none" stroke="#222729" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
}
const stories=[
 '跨年那天晚上，玩了一场剧本杀。',
 'lln 回来，聚了一小下。今年应该没办法再见到她了。什么时候再见！',
 '和 wbb、yqq 去 THE BOX，在楼上发现了一个很艺术的粉色秋千。',
 '去 wbb、yqq 家吃饭。大家按抽到的钱买食材，竟然大部分都没买重！靠 yqq 吃上了美味的肉。',
 '收到了 fjq 亲手织的帽子，返图 ing！'
]
const prompts=multi&&!feb?days.map(()=>'你还记得那天的什么细节？'):feb?febPrompts:['那晚谁最会藏线索？','那天聊的哪句话，你还记得？','你第一眼看见秋千时，想到了什么？','你抽到了多少钱，买了什么？','这顶帽子，还有什么小故事？']
if(!multi){
const layout=[[70,6.6,26],[41,26,44],[12.8,46,36],[57,46,27],[27,87,37]]
stories.forEach((s,i)=>{
 const el=art(...layout[i],'story s'+i,'')
 const ink=document.createElement('span')
 ink.textContent=s
 el.append(ink)
 // Several scales of edge wear, stable across reloads.
 const edge=[]
 for(const side of [0,1,2,3]){
  const count=side%2?40:140
  for(let j=0;j<count;j++){
   const pos=100*j/count
   const depth=(rand()*1.15+Math.sin(j*.17)*.36+.45+(rand()<.045?rand()*1.6:0)).toFixed(2)+'px'
   edge.push([pos+'% '+depth,'calc(100% - '+depth+') '+pos+'%',(100-pos)+'% calc(100% - '+depth+')',depth+' '+(100-pos)+'%'][side])
  }
 }
 el.style.clipPath='polygon('+edge.join(',')+')'
 el.onclick=()=>openDay(i)
})
art(14,8,16,'hand','whodunit?')
sketch(48,3,12,'<path d="M14 69Q4 54 19 46Q33 41 37 51L47 46Q52 45 48 51L36 61Q39 66 31 68L22 75M37 53L47 66 53 61 42 49M52 57L66 43"/><circle cx="79" cy="31" r="21"/><path d="M62 32Q79 14 96 30Q80 48 62 32M106 29l9 -3M103 16l6 -8"/><circle cx="80" cy="31" r="6" fill="black"/>')
sketch(32,32,9,'<path d="M4 42Q45 39 65 62Q80 49 98 38L87 14Q76 24 52 28Q18 27 4 42ZM4 42Q39 51 52 76L65 62M52 76L50 55 87 14M52 76L59 68M98 23Q115 17 114 9M94 13l7 -9M27 54l-20 10M37 62l-10 12"/><path fill="#212429" d="M50 55L87 14 65 62 52 76Z"/>')
sketch(89,59,10,'<path d="M10 40Q48 33 102 40Q106 57 88 72Q56 83 24 72Q11 65 10 40ZM10 40Q51 57 102 40M11 46Q-7 39 6 55L13 57M103 45Q119 41 107 55L100 56M24 63Q47 74 79 67M32 30C10 20 46 17 31 5M48 30C34 17 60 16 50 2M68 25L112 4M71 29L116 13"/><path fill="#b74732" d="M58 23Q66 10 81 22L73 43Q59 46 58 23Z"/><path stroke="#fff3d3" d="M62 24q3 8 12 9"/>')
art(65,65,22,'hand','thank you, yqq !')
sketch(6,85,13,'<path d="M1 61C20 45 18 88 39 64S60 77 87 69Q108 53 98 39Q94 19 69 21Q47 24 45 54L46 61M45 53Q74 59 99 45L104 57Q70 74 42 65ZM56 48Q57 35 65 27M72 49L73 29M90 45Q88 33 81 26M51 58l-1 6M61 60v5M72 59v5M83 56l2 5M94 53l2 5"/><path fill="#232629" d="M68 21Q57 18 63 10Q60 1 70 5Q78 -2 81 8Q91 14 78 21Z"/><path d="M105 24l9 -7M109 34l9 -1"/>')
}else if(december)decorateDecember()
else if(november)decorateNovember()
else if(october)decorateOctober()
else if(september)decorateSeptember()
else if(august)decorateAugust()
else if(july)decorateJuly()
else if(june)decorateJune()
else if(may)decorateMay()
else if(april)decorateApril()
else if(march)decorateMarch()
else decorateFebruary()
const dialog=$('dialog'),note=$('#note'),drafts={}
let current=0
const visitor=(()=>{
 let key=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('')
 try{key=localStorage.getItem('calendar2026-id')||key;localStorage.setItem('calendar2026-id',key)}catch{}
 return key
})()
const endpoint='https://calendar-notes-810-j6rk.cuddlywave4097.chatgpt.site/notes?day='
const selectedDay=()=> '2026-'+monthNo+'-'+pad(days[current])
let generation=0, busy=false, reading=false, choice='',timer
function render({notes,counts}){
 choice=counts.find(row=>row.own)?.emoji||''
 for(const btn of $('#reactions').children){
  const count=counts.find(r=>r.emoji===btn.dataset.emoji)?.n||0
  btn.setAttribute('aria-pressed',btn.dataset.emoji===choice)
  btn.lastChild.textContent=count||''
 }
 const box=$('#memories')
 const scroll=box.scrollTop
 box.replaceChildren()
 for(const row of notes){
  const msg=document.createElement('blockquote'),author=document.createElement('strong')
  author.textContent=row.name||'匿名'
  msg.append(author)
  if(row.own){
   const remove=document.createElement('button')
   remove.textContent='撤回'
   remove.onclick=()=>{if(confirm('撤回这条公开留言？'))sync({action:'remove',id:row.id})}
   msg.append(remove)
  }
  msg.append(document.createElement('br'),document.createTextNode(row.body))
  box.append(msg)
 }
 box.scrollTop=scroll
}
async function sync(payload={action:'read'}){
 const write=payload.action!=='read'
 if(busy||(!write&&reading))return
 const gen=++generation,day=selectedDay(),index=current
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),10000)
 busy=write;reading=!write
 const status=$('output')
 if(write)status.textContent='正在提交…'
 try{
  const response=await fetch(endpoint+day,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain'},body:JSON.stringify({key:visitor,...payload}),signal:abort.signal})
  if(!response.ok)throw Error(response.status)
  const data=await response.json()
  if(payload.action==='post'&&drafts[index]?.trim()===payload.body){
   drafts[index]=''
   if(current===index)note.value=''
  }
  if(gen!==generation)return
  render(data)
  if(payload.action==='post')$('#memories').scrollTop=0
  status.textContent=payload.action==='post'?'已公开贴上':''
 }catch(e){
  if(gen===generation)status.textContent=e.message==='429'?'请等 5 秒再发一条':write?'未能确认提交结果，请刷新查看。':'留言暂时连不上，照片可以继续看。'
 }finally{
  clearTimeout(timeout)
  if(gen===generation){busy=reading=false}
 }
}
for(const emoji of ['❤️','🥹','😂','🫶','🤩']){
 const btn=document.createElement('button')
 btn.dataset.emoji=emoji
 btn.append(emoji,document.createElement('small'))
 btn.onclick=()=>sync({action:'react',emoji:choice===emoji?'':emoji})
 $('#reactions').append(btn)
}
function loadNotes(){
 clearInterval(timer)
 busy=reading=false
 render({notes:[],counts:[]})
 $('output').textContent='正在读留言…'
 sync()
 timer=setInterval(()=>{if(!document.hidden&&dialog.open)sync()},30000)
}
dialog.addEventListener('close',()=>clearInterval(timer))
$('#refresh').onclick=()=>sync()
note.oninput=()=>drafts[current]=note.value
$('form').onsubmit=e=>{
 e.preventDefault()
 if(!note.value.trim()){note.focus();return}
 sync({action:'post',name:$('#nickname').value.trim(),body:note.value.trim(),id:crypto.randomUUID()})
}

let position=0
function showPhoto(index){
 const d=days[current],group=shots(d)
 position=(index+group.length)%group.length
 $('#media').classList.toggle('landscape',october&&d===5&&position===1||july&&d===4||feb && ((d===6 && position===0)||d===14||(d===17 && position===3)))
 const shot=group[position],live=!!shot.video,media=document.createElement(live?'video':'img')
 const id=shotId(d,position)
 $('#title').textContent=multi?(captions[id]||captionFor(shot)):stories[current]
 $('label').textContent=questions[id]||prompts[current]
 $('#media').replaceChildren(media)
 $('#album').hidden=group.length<2
 $('#counter').textContent=(position+1)+' / '+group.length
 if(live){
  media.controls=media.autoplay=media.muted=media.playsInline=media.loop=true
  media.onerror=()=>{if(media.isConnected){const a=document.createElement('a');a.href=shot.jpg;a.textContent='打开原片';$('#media').replaceChildren(a)}}
  media.src=shot.video
  media.play().catch(()=>{})
 }else{media.alt=multi?captionFor(shot):stories[current];media.src=shot.jpg}
}
$('#backPhoto').onclick=()=>showPhoto(position-1)
$('#morePhoto').onclick=()=>showPhoto(position+1)
function openDay(i,j=0){
 current=(i+days.length)%days.length
 const d=days[current]
 showPhoto(j)

 $('#date').textContent='2026 / '+monthNo+' / '+pad(d)

 note.value=drafts[current]||''
 loadNotes()
 dialog.scrollTop=0
 if(!dialog.open)dialog.showModal()

}
$('#read').onclick=()=>openDay(0)
$('#prev').onclick=()=>openDay(current-1)
$('#next').onclick=()=>openDay(current+1)
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>$('#media').replaceChildren()

for(const button of document.querySelectorAll('#d1 button,#d6 button,#d17 button')){
 const fibers=document.createElementNS('http://www.w3.org/2000/svg','svg')
 fibers.setAttribute('viewBox','0 0 200 16')
 fibers.style.cssText='position:absolute;width:100%;left:0;bottom:-3%;pointer-events:none;overflow:visible'
 let paths=''
 for(let x=0;x<200;x+=.36){
 const y=5+2*Math.sin((400-x*2)/32)+Math.sin((400-x*2)/8)+rand()*3
 paths+='<path d="M'+x+' '+y+'l'+(rand()*4-2)+' '+(1+rand()*5)+'" stroke="#fff6e4" opacity="'+(.3+rand()*.7)+'" stroke-width=".7"/>'
 }
 fibers.innerHTML=paths;button.append(fibers)
}











