const augustFiles=["01-140831.livp","02-042425.png","02-102825.jpg","07-190800.livp","08-161311.livp","09-162623.livp","10-154751.livp","11-102748.jpg","15-180557.livp","15-184454.livp","19-133507.jpg","28-121456.livp","29-181618.livp","30-124023.livp","30-134227.jpg"]
const augustNames={
 '02A':'凌晨四点二十四分的天气','02B':'开业花篮与蓝色屏幕','07':'楼顶的一截彩虹','09':'围着蛋糕的四个人',
 '11':'商场里的大船','19':'从楼上看中庭','30A':'薄荷绿格子的生日卡','30B':'一桌热气腾腾的砂锅'
}
const augustStories={
 "10": "风吹起衣服，感觉很幸福",
 "11": "史努比大王！",
 "19": "荟聚好大",
 "28": "新品尝试",
 "29": "阳光下的泡沫",
 "01": "看了蜘蛛侠",
 "02A": "早起开店体验有",
 "07": "商场下班路上看到的彩虹",
 "08": "生日快乐，想的更多，担忧的更少",
 "09": "来过生日！",
 "15A": "友谊常在",
 "15B": "阿招鸡煲是神",
 "30A": "jyt送我的生日礼物",
 "30B": "和 jyt 一起吃的生日餐。"
}
const augustQuestions={
 '02A':'那天几点就起来了？','02B':'还记得开门那一刻吗？','07':'你也看到那截彩虹了吗？','09':'还记得蛋糕是什么口味吗？',
 '11':'你先看见的是船长还是锚？','19':'那天你在楼上还是楼下？','30A':'你还留着哪一张手写卡片？','30B':'还记得先吃的哪一锅吗？'
}
function decorateAugust(){
 function slip(d,j,x,y,w,style,text){
  const el=art(x,y,w,'story '+style,'<span></span>')
  el.firstChild.textContent=text
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),j)
 }
 const draw=(x,y,w,cls,paths)=>art(x,y,w,'aug-art '+cls,
  '<svg viewBox="0 0 140 88" fill="none" stroke="#ffefcc" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 slip(8,0,82,38,18,'sand wish',augustStories['08'])
 slip(10,0,18,53,17,'surf breeze',augustStories['10'])
 slip(1,0,61,6,13,'rust film',augustStories['01'])
 draw(53,0,10,'web','<path d="M6 4L134 5M6 4L100 69M6 4L38 83M6 4L4 79M34 4Q30 15 31 21Q23 20 15 26Q10 22 6 25M71 5Q59 24 61 42Q40 40 25 52Q14 44 5 49M112 5Q94 29 96 66Q57 56 36 77Q22 70 5 73"/>')
 draw(20,30,7,'laundry','<path d="M4 8Q76 42 136 9"/><path d="M22 18l-13 6 6 15 9-2-3 27 33 6 3-26 8 2 3-16-14-9Q40 32 38 20Z" fill="#ce826e"/><path d="M77 25L116 19 120 72 105 75 96 42 95 77 79 78Z" fill="#86aaa8"/><path d="M29 12L26 24M53 17l-2 9M85 15l1 14M111 13l3 12"/>')
 draw(61,68,10,'burger','<path d="M18 40Q19 9 67 9Q112 10 119 40ZM18 59L120 59Q119 81 70 79Q20 79 18 59Z" fill="#d49253"/><path d="M26 44L58 57L77 44L94 52L113 43" fill="#f6d473"/><path stroke="#99c29d" stroke-width="6" d="M15 52q9 -10 17 -3t16 0t15 0t15 0t15 0t16 0t15 0"/><path d="M43 24l5-2m24-4 4 2m8 9 7 -2M59 30l3 1"/>')
 slip(11,0,31,27,15,'sand captain',augustStories['11'])
 slip(15,0,56,55,12,'surf friendship',augustStories['15A'])
 slip(15,1,69,55,15,'rust chicken',augustStories['15B'])
 slip(29,0,81,85,16,'sand bubbles',augustStories['29'])
 draw(90,92,6,'sun','<circle cx="65" cy="38" r="24" fill="#ec9969"/><path d="M8 67L124 68M25 77L88 77M11 26L23 30M32 9l7 9M113 22l-12 6M100 3l-8 11"/>')
 slip(7,0,49,26,23,'surf rainbow',augustStories['07'])
 slip(30,0,1,77,23,'sand gift',augustStories['30A'])
 draw(74,1,12,'cinema','<g transform="rotate(-9 65 45)"><path fill="#f1d8ac" d="M6 17H126V34Q111 42 125 51V69H7V53Q20 42 6 35Z"/><path stroke="#86463b" stroke-dasharray="3 5" d="M95 18V67"/><path fill="#bd5c43" stroke="none" d="M22 39L35 38L40 26L46 38L60 38L50 46L53 60L41 52L30 59L33 46Z"/><path stroke="#30475c" d="M65 34L85 34M65 42L86 42M65 50L80 50M105 30L105 57"/></g>')
 draw(32,55,10,'balcony','<path d="M2 53L102 44M20 70L113 60M24 50L24 23L109 13L111 43M36 41V27M55 38V25M70 37V21M88 36V22M41 53L46 63M86 47L90 59"/><path d="M50 18L53 7L58 15M63 12L74 3" stroke="#f4bb74"/>')
 slip(2,0,0,10,15,'sand early',augustStories['02A'])
 draw(14,7,10,'moon','<path d="M39 6Q21 55 78 49Q57 82 27 62Q-6 38 39 6Z" fill="#edb96c"/><path d="M78 9l4 11 12 3-12 4-4 11-3-11-10-3 10-4ZM112 29l1 15m-7-7 14-2M7 67l13 1M48 78l47-2"/>')
 draw(60,19,10,'arc','<g stroke-width="7"><path d="M13 69Q42 -32 125 49" stroke="#d97362"/><path d="M21 73Q47 -15 119 55" stroke="#f2c978"/><path d="M29 76Q54 1 112 61" stroke="#8cbcb3"/></g><path d="M90 72Q87 56 100 56Q112 38 121 55Q138 51 135 68Z" fill="#f6eacf"/>')
 slip(9,0,0,53,17,'rust birthday',augustStories['09'])
 draw(4,59,7,'cake','<path d="M21 40L107 32L110 68L26 76Z" fill="#b75d51"/><path d="M21 40L58 22L107 32L106 46Q99 58 92 48T78 50T62 50T48 53T34 53L22 56Z" fill="#f5cfb7"/><path d="M57 36L55 16L62 15L65 35ZM57 12Q47 9 59 1Q66 10 57 12ZM12 80L130 70M86 20l10-11m3 15 13-5M31 22l-8 -9"/>')
 draw(39,38,9,'anchor','<path d="M8 10Q48 6 59 24T95 24T71 21Q56 30 68 39M74 26a9 9 0 1 0 1 0M75 45L84 78M58 59L100 49M46 61Q74 97 116 51L117 64M116 51L104 54M46 61L59 64M46 61L47 75" stroke-width="4"/><path stroke="#8bc8cd" d="M8 82q9 -11 17 -4t19 -3M106 80q6 -9 13 -3t15 -4"/>')
 draw(32,87,11,'pot','<path d="M17 44Q17 79 61 77Q109 77 111 40L17 44Z" fill="#ac5745"/><path d="M19 53Q-5 43 8 64L29 62M110 48Q139 40 127 57L106 59M10 43Q48 12 115 39ZM51 27Q40 9 70 13L67 25M84 19Q70 12 90 4M34 24Q22 22 32 7"/>')
}
Object.assign(augustNames,{'01':'片尾字幕前的两张票','15B':'冒着热气的砂锅','28':'印着圆章的汉堡'})
Object.assign(augustQuestions,{'01':'电影院散场后，你们聊了什么？','15B':'你还记得锅里先捞出来的是什么吗？','28':'还记得这个汉堡的味道吗？'})

Object.assign(augustNames,{'08':'粉绿蛋糕前的表情','10':'屋顶上的晾衣绳','15A':'夜空下的红色招牌','29':'斜阳下的草地'})
Object.assign(augustQuestions,{'08':'当时你在看什么？','10':'从这里还能望见什么？','15A':'是谁挑的这家店？','29':'你还记得那天草地上的光吗？'})




