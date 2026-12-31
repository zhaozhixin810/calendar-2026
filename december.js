const decemberFiles=["03-090014.png","04-173616.livp","06-174907.livp","07-213457.png","09-123805.livp","16-092535.png","18-125247.livp","18-172000.livp","18-210050.livp","19-120024.livp","20-120804.livp","20-125341.png","22-220352.livp","23-155506.jpg","24-121059.png","25-134634.livp","25-194413.heic","25-215430.livp"]
const decemberNames={
 '03':'《抓落叶》里的比萨','04':'画着蛋糕的气球花束','06':'去颐和园的四人合照','07':'多邻国全球前 3%','09':'十二月九日的午后',
 '16':'《工作、消费主义和新穷人》里的消费','18A':'窗前挂满小物件的树','18B':'桌上的热饮和餐盘','18C':'十八日的夜晚','19':'绿色的小点心',
 '20A':'圣诞小羊和紫色小猫','20B':'《工作、消费主义和新穷人》里的工作','22':'小蛋糕和彩色圆片','23':'金色星星里的小熊','24':'《大逃脱》里被吓到的嘉宾',
 '25A':'戴着星星的水果串','25B':'树梢上方的月亮','25C':'圣诞夜'
}
const decemberStories={
 "16": "我觉得世界是一个巨大的轮回和验证过程",
 "19": "这个抹茶静雯应该会很爱",
 "22": "送给头哥、婷姐和佩艺的石塑粘土",
 "23": "小针老师带来的圣诞彩蛋",
 "24": "大逃脱，嘉宾被吓到很好笑",
 "03": "披萨拯救人类",
 "04": "和店员一起扎的气球，画上了奥特曼",
 "06": "去颐和园，吃着吃着饭开始下大雪，吃完饭出来等车抓拍",
 "07": "在学粤语、英语，感觉这个飞天很搞笑",
 "09": "分别以后又一起吃饭了",
 "18A": "一些糖人",
 "18B": "也是吃上小红帽了",
 "18C": "大莉塔好萌",
 "20A": "送给头哥、婷姐和佩艺的石塑粘土",
 "20B": "我觉得世界是一个巨大的轮回和验证过程",
 "25A": "亲手做的圣诞水果糖葫芦",
 "25B": "某个晚上",
 "25C": "圣诞当然要吃披萨，call back第一张图里披萨"
}
const decemberQuestions={
 '03':'要是现在点比萨，你想和谁一起吃？','04':'你最喜欢哪一只气球？','06':'你还记得第一朵雪落下的时候吗？','07':'今年学会了哪句粤语？','09':'那天你也在吗？',
 '16':'这段话让你想到了什么？','18A':'你最先看到树上的哪一件东西？','18B':'你当时点了什么？','18C':'那晚你记得什么？','19':'这个小点心是什么味道？',
 '20A':'你喜欢小羊还是小猫？','20B':'什么时候你会觉得工作有意义？','22':'你喜欢哪一个小图案？','23':'你数得清有几颗星星吗？','24':'你还记得他们看到了什么吗？',
 '25A':'最先吃的是哪颗水果？','25B':'你也抬头看月亮了吗？','25C':'这个圣诞节，你想留住哪一刻？'
}
function decorateDecember(){
 function slip(d,j,x,y,w,cls,label){
  const el=art(x,y,w,'story '+cls,'<span></span>')
  el.firstChild.textContent=label
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),j)
 }
 const draw=(x,y,w,cls,paths,box='0 0 140 94')=>art(x,y,w,'sketch '+cls,
  '<svg aria-hidden="true" viewBox="'+box+'" fill="none" stroke="#27394a" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 const snow=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#fffdf2" stroke-width="3">'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+')" d="M0 0L0 -23M-7 -18L0 -12L7 -18"/>').join('')+'</g>'
 const bulb=(x,y,a,c)=>'<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M0 0v9M-4 9h8v6h-8Z" fill="#334f44"/><path d="M-5 16Q-14 27 0 38Q14 27 5 16Z" fill="'+c+'"/><path stroke="#fff6d8" d="M-3 20l-1 6"/></g>'
 draw(1,1,36,'lights','<path d="M2 8Q76 54 170 21T339 14" stroke="#375849"/>'+[[19,17,30],[64,30,12],[111,33,-15],[161,24,-31],[205,10,-12],[255,3,13],[305,7,29]].map(([x,y,a],i)=>bulb(x,y,a,['#b94b36','#ffd17d','#f9eed6','#538476'][i%4])).join(''),'0 0 342 80')
 draw(4,11,13,'snow',snow(16,57,.6)+snow(71,33,1.1)+snow(126,59,.74))
 slip(4,0,79,16,20,'red balloon-note','和店员一起扎的气球')
 slip(20,0,1,79,26,'navy gifts',decemberStories['20A'])
 draw(29,83,10,'ribbon','<path d="M55 41C-19 52 10 -22 57 34C121 -23 136 51 66 40L109 75L89 73L83 88L56 48L34 86L27 70L6 70Z" fill="#a44438"/><path stroke="#efbdb3" d="M24 25Q35 21 48 36M70 34L93 23"/>')
 draw(54,31,7,'heat','<path d="M29 69Q4 38 32 28L119 43M64 83Q38 57 66 41L128 68M40 20Q25 6 47 3M81 27Q58 12 87 5"/>')
 slip(6,0,0,17,19,'navy ride','吃完饭出来等车抓拍')
 draw(28,22,12,'flight','<path stroke-dasharray="5 6" d="M10 78Q102 84 72 44C48 11 7 52 57 57Q100 57 121 11"/><path d="M100 16L132 3L124 35L116 23Z" fill="#faf3d8"/><path d="M116 23L131 5"/>')
 slip(7,0,23,34,18,'red flying','这个飞天很搞笑')
 draw(47,4,12,'pizza','<path fill="#edc774" d="M14 64Q21 32 57 11L128 77Z"/><path d="M13 62Q19 26 55 10" stroke="#a65c34" stroke-width="12"/><circle fill="#b14939" cx="51" cy="50" r="10"/><circle fill="#b14939" cx="84" cy="62" r="6"/><path d="M68 67l-2 14q3 9 8 0l3 -10" fill="#ecc373"/>')
 slip(3,0,34,11,15,'milk rescue',decemberStories['03'])
 slip(9,0,55,26,21,'navy reunion',decemberStories['09'])
 slip(18,2,72,34,12,'milk stage',decemberStories['18C'])
 slip(19,0,85,32,15,'navy matcha',decemberStories['19'])
 slip(25,2,77,79,16,'milk christmas','圣诞当然要吃披萨')
 draw(93,80,7,'pizza-again',document.querySelector('.december .pizza svg').innerHTML)
 draw(86,3,11,'balloon','<path d="M65 85Q7 50 21 18Q42 -4 59 15Q78 35 51 54L43 48M63 85Q70 72 88 40M62 85Q86 63 119 68"/> <path d="M85 44C45 8 123 -13 111 22Q106 41 85 44Z" fill="#b34139"/><path d="M44 52C-2 37 20 -3 44 12Q66 26 44 52Z" fill="#e8c372"/><path stroke="#faf0dc" d="M30 17l-5 9M86 13l-5 7"/>')
 slip(16,0,25,48,19,'milk loop',decemberStories['16'])
 slip(24,0,47,79,22,'red escape','嘉宾被吓到很好笑')
 draw(69,81,12,'skewer','<path d="M17 85L103 19M57 87L124 38"/>'+[[44,62],[64,46],[83,31],[88,63],[108,47]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="12" fill="'+(i%2?'#83546a':'#a6bb65')+'"/>').join('')+'<path fill="#f4c16e" d="M94 22L81 10L99 11L105 1L109 12L121 17L108 23L106 35Z"/>')
 art(72,93,25,'hand','goodnight, 2026')
}
Object.assign(decemberNames,{'09':'满满一桌菜和烤串','18C':'舞台上的白色玩偶','25C':'圣诞夜的两盒比萨'})

