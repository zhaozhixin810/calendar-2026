const novemberFiles=["13-084828.livp","14-162534.livp","21-143122.livp","22-111522.jpg","27-190311.png","29-181526.livp","30-191731.png"]
const novemberNames={
 '13':'窗外的金黄树叶','14':'小皇冠和绿色蛋糕','21':'婷姐家的果果','22':'玻璃柜里的面点',
 '27':'《抓落叶》里爱的方式','29':'史努比小屋蛋糕','30':'《抓落叶》里的下一张白纸'
}
const novemberThought='我在想生命被设计出来的过程'
const novemberStories={
 '14':'xd老师生日','22':'山东人看了被香晕了',
 '21':'是婷姐家的果果','27':novemberThought,'29':'是给jyt过生日，正好好利来出了和史努比的联名','30':novemberThought
}
const novemberQuestions={
 '13':'你记得这棵树什么时候变黄的吗？','14':'还记得那天点了什么歌吗？','21':'果果第一次见你的时候是什么反应？','22':'你会从柜子里挑哪一种？',
 '27':'有什么小事让你觉得自己被爱着？','29':'还记得那天许的愿吗？','30':'如果下一页是空白的，你想先写下什么？'
}
function decorateNovember(){
 function slip(d,x,y,w,cls,label){
  const el=art(x,y,w,'story '+cls,'<span></span>')
  el.firstChild.textContent=label
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),0)
 }
 const draw=(x,y,w,cls,paths,box='0 0 140 94')=>art(x,y,w,'sketch '+cls,
  '<svg aria-hidden="true" viewBox="'+box+'" fill="none" stroke="#ffebcd" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 const leaf=(x,y,angle,scale,color)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')"><path d="M0 0Q-17 -28 13 -48Q22 -30 10 -12Z" fill="'+color+'" stroke="none"/><path d="M-4 8Q4 -6 12 -39M4 -12l-6 -12M6 -18l8 -7" stroke="#633335" stroke-width="1.7"/></g>'
 draw(5,5,20,'book','<path fill="#375652" d="M7 46L99 36L181 35L221 102L115 125L14 117Z"/><path fill="#eed5ae" stroke="#643638" d="M13 39Q60 29 104 51Q131 22 186 18L210 92Q149 90 114 116Q70 99 19 108Z"/><path fill="#f9ebcc" stroke="#62383d" d="M21 31Q79 27 103 51Q129 22 179 12L203 85Q147 87 114 113Q71 92 27 101Z"/><path stroke="#995746" d="M103 51L114 112M37 48Q68 44 91 58M39 58Q75 56 94 69M41 68Q71 65 93 78M42 80L69 81M125 61L162 43M130 70L179 51M132 79L159 67"/><path fill="#bc5947" stroke="#6a3c37" d="M78 93L90 96L87 125L81 118L72 124Z"/>'+leaf(145,68,29,1.23,'#cb793b'),'0 0 230 136')
 art(26,12,24,'hand','catch a leaf')
 draw(39,1,24,'wind','<path d="M3 55Q64 79 91 44C122 4 60 13 87 40Q121 75 183 29" stroke-dasharray="3 6" stroke-width="1.8"/>'+leaf(44,54,-46,.65,'#ecb557')+leaf(151,44,40,.84,'#ea9462')+leaf(196,37,74,.78,'#dfba68'),'0 0 240 84')
 draw(54,26,11,'branch','<path d="M138 16Q80 30 15 76M75 43Q39 50 13 40M103 30L86 67"/>'+leaf(53,45,-67,.9,'#f3b141')+leaf(83,37,-37,.73,'#d88340')+leaf(89,62,130,.69,'#eed29b')+leaf(31,66,-120,.72,'#f4b962'))
 draw(80,1,8,'crown','<path fill="#deb361" d="M23 72L10 24L50 49L69 9L88 49L129 21L111 72Z"/><path d="M26 81L110 80M66 60l4 -6 5 6-5 6Z" stroke="#f8ecc9"/><path d="M32 22L24 6M104 24l8 -17" stroke-width="4"/>')
 draw(73,44,9,'paws','<path d="M130 52Q108 75 83 58Q68 46 74 17L89 27Q98 21 112 27L131 14L130 52Z" fill="#caac89"/><path d="M88 39v4M116 38v4M99 45l4 3 4-3M103 48q-1 8-8 4M103 48q1 7 8 3" stroke="#3b2930"/><path d="M78 46L59 42M78 51L57 55M124 44l14-4M124 50l13 4M94 67Q74 85 60 71T25 73Q12 89 5 68"/><circle cx="23" cy="62" r="16" fill="#af5241"/><path d="M10 54L35 69M16 48L39 63M8 67L30 51M12 73L37 57"/>')
 slip(14,86,7,14,'milk xd-birthday',novemberStories['14'])
 slip(22,1,52,21,'mist bakery',novemberStories['22'])
 slip(21,68,55,17,'mist kitten','婷姐家的果果')
 draw(15,65,12,'buns','<path d="M7 47Q68 33 127 46L120 72Q60 92 13 72Z" fill="#c48048"/><path d="M17 48Q11 26 37 21Q39 7 54 21Q79 27 73 50ZM65 50Q58 32 88 23Q96 10 103 25Q127 30 120 48Z" fill="#f6dca9"/><path stroke="#9b5836" d="M25 35L45 22L52 37M75 36L94 23L106 35M9 55Q65 69 123 54"/><path d="M21 21Q11 14 23 5M76 19Q64 11 75 3"/>')
 slip(29,15,89,16,'pine cake-note','给jyt过生日')
 slip(30,48,92,29,'milk thought',novemberThought)
 draw(71,75,11,'last-leaf',leaf(35,63,44,1.2,'#df9946')+'<path d="M32 70Q1 68 11 86" stroke-dasharray="2 6"/>')
}


