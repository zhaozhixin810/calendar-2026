const aprilFiles=[
 "01-181819.livp",
 "04-200029.heic",
 "06-215313.livp",
 "11-135914.livp",
 "12-193653.livp",
 "12-195829.livp",
 "18-081442.livp",
 "18-232020.heic",
 "18-232312.livp",
 "19-000900.livp",
 "19-114342.livp",
 "19-134541.livp",
 "19-134752.livp",
 "19-172856.livp",
 "20-103753.jpg",
 "20-104725.jpg",
 "20-104812.livp",
 "20-105000.heic",
 "20-111420.jpg",
 "20-111609.jpg",
 "20-112020.livp",
 "20-113320.livp",
 "20-122426.livp",
 "20-130643.livp",
 "20-133009.heic",
 "20-152606.jpg",
 "20-172211.livp",
 "20-195514.jpg",
 "20-195635.jpg",
 "20-224522.jpg",
 "21-112240.livp",
 "21-121111.jpg",
 "21-121531.jpg",
 "21-121959.jpg",
 "21-123639.jpg",
 "21-134456.livp",
 "21-135802.jpg",
 "21-144042.livp",
 "21-171441.livp",
 "21-181221.livp",
 "22-112103.livp",
 "22-112511.livp",
 "22-113941.livp",
 "22-124427.livp",
 "22-125928.livp",
 "22-192551.livp",
 "22-195058.livp",
 "22-233257.jpg",
 "25-183530.livp",
 "25-184149.livp",
 "25-203222.livp",
 "26-124206.livp",
 "26-141328.livp",
 "26-163411.livp",
 "27-124204.heic",
 "27-204829.livp",
 "28-160410.livp",
 "28-160708.livp",
 "29-204049.livp",
 "30-124832.livp",
 "30-155750.livp"
] 
const aprilStories={'04':'庆祝朋友在北京的第一个家，小猫是啾啾。'}
const aprilNames={
 '11':'蓝天下的中国传媒大学','12A':'彩色留言墙','12B':'淡黄色吊带',
 '18A':'双桥医院','18B':'河岸的韩文投影','18C':'夜里的文字墙',
 '19A':'凌晨的炸鸡','19B':'热汤和烤肉','19C':'树下的自拍','19D':'梨花女子大学的树影','19E':'铁网上的炸鸡',
 '25A':'水边的红日','25B':'波光','25C':'热气腾腾的砂锅',
 '26A':'街头吃小吃','26B':'转角镜里的合照','26C':'建筑前的三人自拍',
 '27A':'三副黄色眼镜','27B':'蘸料和肠粉','28A':'海湾和小岛','28B':'海边的白色双贝壳',
 '29':'入夜后亮起的贝壳','30A':'围桌吃饭','30B':'三个人的状元喜报',
 '20A':'画里的咖啡馆','20B':'屋檐下的水果纸箱','20C':'门牌下的画','20D':'墙上的帆船','20E':'手里的星星',
 '20F':'墙边的自行车','20G':'蓝色台阶上的两只小狗','20H':'旧电视机','20I':'紫菜包饭和乌冬面','20J':'粉墙上的小窗',
 '20K':'墙上的文字','20L':'写满留言的墙','20M':'海上缆车','20N':'夜里的王中王招牌','20O':'市场的灯光','20P':'红毯上的合照',
 '21A':'海鲜炸酱面','21B':'石头上的小石堆','21C':'彩色灯笼','21D':'写满字的瓦片','21E':'围墙上下一对松树','21F':'花墙圆镜','21G':'海边的四个背影','21H':'车厢里的海景','21I':'自动煮面机','21J':'黄灯下的水池',
 '22A':'红边转角镜','22B':'花丛中的镜子','22C':'壁画前的自拍','22D':'门口的小狗','22E':'墙上小镜子里的倒影','22F':'炸鸡和薯条','22G':'粉色霓虹招牌','22H':'和小狗的合照',
 '01':'青柠和面','06':'蝴蝶封面和手写笔记','04':'朋友的新家和啾啾'}
const aprilQuestions={
 '04':'你还记得啾啾那天在做什么吗？',
 '06':'那晚你记下了哪条线索？',
 '12A':'如果是你，会留下哪句话？',
 '20G':'你也看见台阶上的两只小狗了吗？',
 '21F':'还记得是谁先发现这面镜子的吗？',
 '22H':'你还记得这只小狗吗？',
 '25A':'你上一次和谁一起看了落日？'
}
function aprilCaption(shot){
 const [day,time]=shot.jpg.split('/').pop().split('.')[0].split('-')
 return aprilNames[shot.id]||('4 月 '+Number(day)+' 日 · '+time.slice(0,2)+':'+time.slice(2,4))
}
const aprilPicks={20:6,21:5,22:7}
function onAprilSheet(day,index){
 return !(day in aprilPicks)||index===aprilPicks[day]
}
function decorateApril(){
 function slip(day,index,x,y,w,style,text){
  const el=art(x,y,w,'story '+style,'')
  const ink=document.createElement('span')
  ink.textContent=text
  el.append(ink)
  tear(el)
  el.onclick=()=>openDay(days.indexOf(day),index)
 }
 slip(4,0,59,12,25,'cream','朋友在北京的第一个家')
 sketch(35,3,12,'<path fill="#f5d98d" d="M15 49Q55 40 99 50Q88 79 56 79Q24 78 15 49Z"/><path d="M15 49Q50 65 99 50M36 51Q50 46 56 23Q58 16 70 18M47 52Q58 36 62 25M67 51L69 20L112 5M65 14L113 1M33 38L27 30M24 40L16 36"/><path fill="#93ab62" d="M71 48L91 31Q101 50 71 48Z"/>')
 art(19,9,18,'hand','lime, please')
 sketch(27,26,11,'<path fill="#aa635c" d="M53 50Q6 40 12 8Q31 2 57 43Q67 11 96 16Q102 37 65 52Q94 56 78 74Q65 81 56 59Q37 85 24 61Q25 45 53 50Z"/><path d="M56 60L60 36M58 40Q54 24 43 26M61 41Q67 25 77 31M21 67Q14 73 1 70"/>')
 sketch(79,19,10,'<path fill="#fff7e8" d="M23 56Q10 47 20 32L21 9Q24 4 40 22Q55 17 68 23Q85 6 87 13L85 37Q96 60 73 66Q44 76 23 56Z"/><path d="M27 25L27 18L34 26M75 27L82 21L81 32M38 41l2 1M67 42l2 1M48 48l6 2l4-3Z M54 51q-3 8-10 3M54 51q3 8 9 4M32 49L7 44M31 53L6 58M76 50L101 49M75 54L98 62M22 66q-7-6-11 5q0 8 14 6q11-6 1-12M78 69q13-7 13 5q-4 8-17 3q-4-7 4-8M101 24l6-8M104 31l11 -2"/>')
 art(73,25,8,'hand kitten','啾啾')
 sketch(81,32,8,'<path d="M11 81Q69 57 99 7M44 67Q22 60 19 32Q50 34 44 67ZM63 49Q86 26 111 49Q75 67 63 49ZM78 33Q58 29 61 4Q81 9 78 33Z" fill="#839672"/>')
 slip(12,0,3,36,21,'pine','留言墙上的小纸条')
 slip(18,1,57,37,22,'clay','河岸的夜色')
 if(location.hash==='#april-stories')return
 const pages=Object.keys(aprilPicks).flatMap(key=>{
  const day=Number(key)
  const entries=shots(day).map((shot,index)=>({day,index,shot}))
  if(day===20)return entries.filter(({shot})=>shot.id!=='20P')
  if(day===22){
   const order=['22A','22B','22D','22H','22E','22F','22G']
   return order.map(id=>entries.find(({shot})=>shot.id===id))
  }
  return entries
 })
 const entry=document.createElement('button')
 entry.className='outtakes'
 entry.textContent='更多隐藏花絮'
 entry.setAttribute('aria-haspopup','dialog')
 $('footer').lastElementChild.replaceWith(entry)
 const book=document.createElement('dialog')
 book.className='flipbook'
 book.setAttribute('aria-label','更多隐藏花絮')
 book.innerHTML=`<header><span>更多隐藏花絮</span><button aria-label="回到月历" autofocus>×</button></header>
 <div class="rack"><div class="rings" aria-hidden="true"></div></div>
 <nav><button aria-label="上一张花絮">↑ 上一张</button><span aria-live="polite"></span><button aria-label="下一张花絮">下一张 ↓</button></nav>`
 document.body.append(book)
 const rack=book.querySelector('.rack')
 const [close,prev,next]=book.querySelectorAll('button')
 let currentPage=0,start
 function turn(delta){
  const old=rack.querySelector('.leaf')
  old?.querySelector('video')?.pause()
  rack.querySelectorAll('.past').forEach(el=>el.remove())
  currentPage=(currentPage+delta+pages.length)%pages.length
  const {shot,day,index}=pages[currentPage]
  const page=document.createElement('div')
  page.className='leaf'
  page.innerHTML=`<div class="print-area"></div><div class="leaf-info"><strong>Apr. ${day}</strong><button></button></div>`
  const media=document.createElement(shot.video?'video':'img')
  if(shot.video){
   media.controls=media.loop=media.autoplay=media.muted=media.playsInline=true
   media.src=shot.video
  }else{
   media.alt=aprilCaption(shot)
   media.src=shot.jpg
  }
  page.firstChild.append(media)
  const caption=page.querySelector('button')
  caption.textContent=(aprilStories[shot.id]||aprilCaption(shot))+' ↗'
  caption.onclick=()=>{
   if(shot.video)media.pause()
   openDay(days.indexOf(day),index)
   if(shot.video)dialog.addEventListener('close',()=>{
    if(book.open&&media.isConnected)media.play().catch(()=>{})
   },{once:true})
  }
  rack.append(page)
  book.querySelector('nav span').textContent=pad(currentPage+1)+' / '+pages.length
  if(!old)return
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){old.remove();return}
  old.className='past'
  old.inert=true
  const moving=delta>0?old:page
  moving.style.zIndex='2'
  const anim=moving.animate([{transform:'rotateX(0deg)'},{transform:'rotateX(100deg)',filter:'brightness(.77)'}],{duration:410,easing:'ease-in-out',direction:delta>0?'normal':'reverse'})
  anim.onfinish=()=>{old.remove();moving.style.zIndex=''}
 }
 prev.onclick=()=>turn(-1)
 next.onclick=()=>turn(1)
 entry.onclick=()=>{book.showModal();turn(0)}
 close.onclick=()=>book.close()
 book.onclose=()=>{rack.querySelectorAll('.leaf,.past').forEach(el=>el.remove());start=null}
 book.onkeydown=e=>{
  if(e.target.tagName==='VIDEO')return
  if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){
   e.preventDefault()
   turn(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)
  }
 }
 rack.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 rack.ontouchcancel=()=>{start=null}
 rack.ontouchend=e=>{
  if(!start)return
  const dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY
  start=null
  const distance=Math.abs(dx)>Math.abs(dy)?dx:dy
  if(Math.abs(distance)>45){e.preventDefault();turn(Math.sign(distance))}
 }
}
