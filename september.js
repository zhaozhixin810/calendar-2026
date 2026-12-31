const septemberFiles=["01-224409.livp","05-131659.livp","08-125108.livp","09-171826.livp","13-093517.livp","13-120015.livp","13-210702.jpg","14-124048.livp","15-174326.livp","16-174134.livp","17-182641.heic","22-131328.heic","25-134507.livp","25-201900.livp","25-202007.livp","26-152014.livp","29-134628.jpg","30-123540.livp","30-185008.livp"]
const septemberStories={
 "22": "是billyboo，和我的mbti一样的快乐小狗",
 "26": "记录一下炒蛋",
 "29": "离开头哥的房间",
 "01": "记忆管理局，画风超喜欢",
 "05": "yqq的生日",
 "08": "yqq大王生日快乐",
 "09": "永远是史努比的兵",
 "13A": "忙里偷闲",
 "13B": "去做了拓印，是我亲手拓的",
 "13C": "再次祝福yqq的生日",
 "25A": "老香了",
 "25B": "不知道怎么敢点这么多的，但很好吃",
 "25C": "这饼绝了，第二天在车上分而食之",
 "30A": "let's 显化",
 "30B": "恭迎ccy回国"
}
const septemberNames={
 '13C':'玫瑰花瓣旁的四人合照','17':'今天吃什么？吃瓜','22':'白花丛里的 billyboo',
 '25A':'锅边贴着一圈饼','29':'镜头前的剪刀手','30A':'铺满青绿的虾'
}
const septemberQuestions={
 '13C':'你还记得举杯时说了什么吗？','17':'今天想吃什么？','22':'你的 MBTI 和 billyboo 一样吗？',
 '25A':'你会先夹菜还是先拿一块饼？','29':'镜头外还有谁？','30A':'还记得第一口的味道吗？'
}
function decorateSeptember(){
 function slip(d,j,x,y,w,cls,label){
  const el=art(x,y,w,'story '+cls,'<span></span>')
  el.firstChild.textContent=label
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),j)
 }
 const draw=(x,y,w,cls,paths)=>art(x,y,w,'sketch '+cls,
  '<svg viewBox="0 0 140 88" fill="none" stroke="#fff0cf" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 draw(43,7,10,'candles','<path d="M8 74L131 68M24 70L20 32L35 30L40 70M63 67L61 25L76 23L80 68M99 65L97 33L111 33L115 66" fill="#f2bea8"/><path d="M23 39L36 34M25 51L37 44M26 61L38 55M63 33L76 28M64 47L77 42M65 57L78 53M99 46L112 40M101 57L114 50" stroke="#905340"/><path fill="#ffd36e" d="M25 27Q9 24 24 8Q39 20 25 27M66 20Q53 15 65 2Q81 12 66 20M103 29Q91 24 103 10Q118 22 103 29"/>')
 draw(72,28,8,'spoon','<path fill="#e5dabc" d="M129 72Q122 81 114 72L53 34C42 47 6 38 8 20C11 2 57 12 57 28Z"/><path d="M15 25Q12 15 30 17M67 38L108 63" stroke="#985140"/>')
 draw(58,22,10,'ticket','<g transform="rotate(-8 70 44)"><path fill="#f6dcaa" d="M4 15H134V34Q122 44 135 53V74H4V54Q17 46 4 36Z"/><path d="M102 17V75" stroke="#a15836" stroke-dasharray="5 5"/><text x="19" y="54" fill="#42554a" stroke="none" font-family="type,monospace" font-size="22">TICKETS</text><path d="M115 26L117 65" stroke="#b46750" stroke-width="6"/></g>')
 draw(71,83,9,'chopsticks','<path d="M8 71L122 8M12 78L131 24" stroke-width="5"/><path d="M42 40Q37 24 56 25M66 19L73 10"/>')
 for(const [selector,date] of [['#d5 .p0','05'],['#d8 .p0','08'],['#d13 .p2','13']]){
  const shot=document.querySelector(selector)
  shot.classList.add('celebrate')
  const stamp=document.createElement('span')
  stamp.className='party-date'
  stamp.textContent='9.'+date
  shot.append(stamp)
 }
 slip(8,0,74,19,23,'milk birthday',septemberStories['08'])
 slip(1,0,8,13,23,'mist memory',septemberStories['01'])
 slip(13,0,1,35,10,'pine trip',septemberStories['13A'])
 slip(25,0,43,77,10,'pine stew',septemberStories['25A'])
 slip(25,2,71,58,14,'milk bread','这饼绝了')
 slip(29,0,3,92,23,'milk room',septemberStories['29'])
 slip(30,1,70,92,17,'mist return',septemberStories['30B'])
 slip(9,0,57,33,19,'pine tickets',septemberStories['09'])
 draw(18,1,10,'screen','<path d="M11 18L113 14L119 69L16 73Z" fill="#38463b"/><path d="M21 28L88 24L92 60L25 62Z" fill="#e5bd78"/><path d="M43 17L31 3M45 17L63 4M25 79L34 72M94 71L107 78M100 33h5M101 40h4M100 52l6 -1"/><path fill="#fff1ce" d="M49 35L53 54L68 43Z"/>')
 draw(2,24,10,'train','<path d="M8 63L35 22L117 17L123 53Z" fill="#dfdbb5"/><path d="M32 44L45 30L66 28L58 42ZM73 27L85 26L84 40L71 41ZM93 25L111 24L112 37L94 39Z" fill="#425451"/><path d="M13 70L132 61M39 78L112 73M24 55L112 46" stroke="#f7d48e"/>')

 slip(13,1,12,34,16,'milk print-note','是我亲手拓的')

 slip(22,0,7,68,24,'milk puppy','和我的mbti一样的快乐小狗')
 const bloom=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+Array.from({length:8},(_,i)=>'<path transform="rotate('+(i*45)+')" d="M0 -3Q-11 -20 0 -33Q10 -19 0 -3Z" fill="#fff4d9" stroke="none"/>').join('')+'<circle r="6" fill="#f9bb51" stroke="#75422f"/></g>'
 draw(20,73,9,'bloom','<path d="M5 77Q70 76 96 37M17 77Q34 72 39 45M59 69Q60 37 80 27Q86 50 59 69M63 63Q108 47 120 64Q96 82 63 63" fill="#607051" stroke="#e2daaa"/>'+bloom(36,32,.93)+bloom(102,25,.72))
 draw(88,30,8,'melon','<path d="M12 22Q57 129 128 22Z" fill="#698458"/><path d="M22 23Q57 108 119 22Z" fill="#de7762"/><path stroke="#412d26" d="M46 34l2 4M64 43l1 4M85 38l2-4M72 30l1 3M99 29l-2 2"/>')
 draw(40,66,7,'steam','<path d="M48 75Q10 61 39 40Q62 24 39 11M76 64Q51 49 75 31Q94 20 72 5M109 72Q81 55 105 42Q126 24 109 16"/>')
 draw(17,83,8,'peace','<path d="M44 78Q21 69 33 44L16 13Q17 -4 28 10L56 40L71 8Q80 -4 84 10L75 43Q102 40 86 69Q76 87 44 78Z" fill="#c08b63"/><path d="M35 48Q63 30 63 51L50 59L64 53Q84 48 74 67M57 63L46 61M100 34l19 -16m-10 29 22 -2M8 39L3 31"/>')
}
Object.assign(septemberNames,{'05':'写着 Happy Birthday 的盘子','08':'铺满粉色果肉的甜品','09':'和史努比比耶','14':'满满一盘的聚餐','15':'窗外的金色楼群','30B':'围着一锅热气的餐桌'})
Object.assign(septemberQuestions,{'05':'还记得许了什么愿吗？','08':'第一勺挖到了什么？','09':'你最喜欢展览里的哪个角落？','14':'你第一筷子夹了什么？','15':'那天的光照到了哪里？','30B':'这顿饭聊得最久的话题是什么？'})

Object.assign(septemberNames,{'01':'夜里亮着的小屏幕','13A':'巩义南站','13B':'红色飞天拓印','25B':'围着圆桌吃晚饭','25C':'满满一盘金黄的饼'})
Object.assign(septemberQuestions,{'01':'还记得那晚在看什么吗？','13A':'下车后第一站去了哪儿？','13B':'你最喜欢哪一道花纹？','25B':'这桌菜里哪道最先吃完？','25C':'还记得这盘端上来时的香味吗？'})

Object.assign(septemberNames,{'16':'一碗热汤和几串烤肉','26':'窗边的一勺汤'})
Object.assign(septemberQuestions,{'16':'你会先喝汤还是先吃串？','26':'还记得坐在窗边聊了什么吗？'})




