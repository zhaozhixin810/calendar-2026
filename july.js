const julyFiles=["04-130324.jpg","05-180540.jpg","05-181321.jpg","05-181342.jpg","05-184709.livp","05-201323.livp","12-153534.livp","13-000426.livp","18-124045.livp","18-191949.livp","18-204928.livp","19-124734.livp","19-163342.livp","20-115824.livp","25-114621.jpg","30-092247.livp"]
const julyStories={'04':'喜欢 zzn 的朋友来北京，去吃胖妹面庄，她还带了娃来拍照。'}
const julyNames={'04':'胖妹面庄的两只娃','25':'蓝色书架里的小住客'}
const julyQuestions={'04':'还记得那天给娃拍了哪张照片吗？','25':'你最先看到了架子上的哪一只？'}
Object.assign(julyNames,{'20':'盘子里堆起的小山','30':'公交车上的一小束黄花'})
Object.assign(julyStories,{'25':'买到了心心念念的书柜，赶紧把玩偶都塞进去，下面慢慢塞满了。','30':'上班的公交上，看到阿姨很小心地捏着一小束花。'})
Object.assign(julyQuestions,{'20':'还记得这一盘最后吃完了吗？','30':'你在上班路上见过什么可爱的小事？'})
Object.assign(julyNames,{'18B':'煲珠公的奶茶盒','18C':'提拉米苏和小玩偶','19A':'一圈花瓣似的牛肉'})
const julyDinner='四人组又出发吃饭，先去煲珠公给佩艺买奶茶，又去吃了饭。'
Object.assign(julyStories,{'18B':julyDinner,'18C':julyDinner})
Object.assign(julyQuestions,{'18B':'还记得给佩艺点了什么口味吗？','18C':'四人组的下一顿约在哪儿？','19A':'你还记得这道菜的味道吗？'})
Object.assign(julyNames,{'05D':'晚霞里的电线塔','12':'蓝色柜子的吊牌','19B':'黄桌子上的键盘'})
Object.assign(julyStories,{'12':'看中了这只蓝色书柜。'})
Object.assign(julyQuestions,{'05D':'你也喜欢傍晚电线之间的云吗？','12':'那时想好第一层要摆什么了吗？','19B':'记得屏幕里在玩什么吗？'})
Object.assign(julyNames,{'05A':'蓝色学位服和剪刀手','13':'零点亮着的灯泡','18A':'红辣椒和剪刀手'})
Object.assign(julyQuestions,{'05A':'还记得拍照前一秒在说什么吗？','13':'你喜欢房间里哪一盏灯？','18A':'这一桌谁最能吃辣？'})
Object.assign(julyNames,{'05B':'毕业典礼上的合照','05C':'伸向绿荫的手','05E':'蓝调时刻的街道'})
Object.assign(julyQuestions,{'05B':'这张是谁拍的？','05C':'是谁先伸出手的？','05E':'还记得这条路通向哪里吗？'})
Object.assign(julyStories,{
 '05A':'收到头哥寄回的明信片',
 '05B':'我说这是很美丽的群像',
 '05C':'会抓住些什么呢？',
 '13':'因为灯芯特别像爱因斯坦灵机一动的感觉，特意寻找了这个灯泡',
 '18A':'终于吃上饭了',
 '19B':'回到QQ飞车年代',
 '20':'好吃的肘子'
})
Object.assign(julyQuestions,{'05A':'上次收到明信片是什么时候？','13':'你觉得这根灯芯像什么？','19B':'以前最爱跑哪张地图？'})
function decorateJuly(){
 function slip(d,j,x,y,w,style,text){
  const el=art(x,y,w,'story '+style,'')
  const ink=document.createElement('span')
  ink.textContent=text
  el.append(ink)
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),j)
 }
 const draw=(x,y,w,paths,cls='')=>art(x,y,w,'july-art '+cls,
  '<svg viewBox="0 0 140 80" fill="none" stroke="#362f25" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 draw(75,1.5,9,'<path d="M17 55Q6 43 17 34Q21 23 36 28Q51 15 61 31Q75 36 69 55L59 64L26 63Z" fill="#a6cfc6"/><path d="M28 32Q43 21 54 36Q60 52 46 52Q26 57 28 32" fill="#ffefde"/><path d="M33 35Q44 44 53 34L49 26L40 25Z" fill="#59443d"/><path d="M35 43v1m11-1v1m-8 4q3 3 5 0M15 55l-9 7m55-7l8 11"/><path fill="#e49ea1" d="M73 47Q64 27 78 25Q81 7 99 14Q124 5 122 26Q139 47 115 54L87 56Z"/><path d="M83 29Q99 7 113 27Q123 47 97 46Q81 47 83 29" fill="#fff0dd"/><path d="M83 29Q93 36 102 26L113 29Q108 13 94 18Z" fill="#60443b"/><path d="M90 34v1m14-1v1m-11 4q4 4 6 0M82 56l-6 7m37-8l10 6M51 12L44 4M58 11l3 -8"/>')
 art(59,5,14,'hand','two more!')
 draw(78,64,10,'<path d="M17 60L131 57M25 57L20 24L37 21L41 58M45 58L44 13L55 11L60 57M61 55L65 23L78 24L74 56" fill="#f2e1b8"/><path d="M23 32l14 -3M26 47l13 -2M45 19l11-1M65 33l11 1M64 46l10 1"/><path fill="#eea9a9" d="M79 55L87 38Q75 22 85 18Q90 15 98 31L109 30Q116 10 121 17Q127 23 116 35L128 54Z"/><path d="M96 42l0 2m14-3l0 2m-11 5q4 3 7-1M9 55l-6 -7m7 -2l-1 -10"/>')
 slip(4,0,59,11,26,'cream','去胖妹面庄，她还带了娃来拍照')

 const daisy=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="#f7cf58" d="M-4 -7Q-2 -23 4 -9Q16 -19 10 -4Q24 -1 10 4Q17 18 4 10Q0 24 -4 9Q-18 18 -10 3Q-25 -1 -9 -5Q-17 -19 -4 -7Z"/><circle r="4" fill="#915031"/></g>'
 draw(72,85,11,'<path d="M15 74Q66 64 100 19M21 74Q84 62 113 51M25 73Q58 55 55 24M36 66Q6 65 8 49Q21 46 36 66M68 59Q87 79 103 65Q93 57 68 59" fill="#87a68a"/>'+daisy(54,21,1)+daisy(100,18,1.05)+daisy(115,49,.85)+daisy(79,34,.78))
 slip(25,0,74,74,16,'shelf','搬回家了')
 slip(30,0,36,89,24,'sage','阿姨很小心地捏着一小束花')
 slip(18,1,65,33,19,'sage tea','给佩艺买奶茶')
 slip(18,2,84,33,16,'cream cake','四人组又出发吃饭')
 draw(38,64,9,'<path d="M11 40Q44 35 88 41Q83 69 57 69Q16 72 11 40" fill="#fff1d0"/><path d="M11 41Q49 58 88 41M27 51l7 6m3 -5l6 9m4 -7l6 8M41 37Q33 20 58 23T86 30" stroke="#a94f3f"/><path d="M57 26L122 7M60 31L126 20M55 29q9 5 16 0m-10 5q-4 13 10 10M40 18Q28 17 35 7M22 30Q5 22 17 13"/>')


 slip(12,0,12,50,12,'shelf','看中了')
 const ribbon='<path fill="#edabb9" d="M65 34Q4 -13 16 31Q5 72 64 44L45 70L57 66L67 77L72 45L95 74L100 61L114 61L80 40Q137 64 125 29Q132 -7 76 32Z"/><path d="M41 29L62 37M83 37L100 30M63 30Q76 24 80 32L78 45L65 46Z" fill="#f6c4c2"/>'
 draw(21,47,5,ribbon)
 draw(70,72,6,ribbon)
 draw(36,43,8,'<path d="M3 26C31 43 26 6 48 10L73 13M70 6L90 9L87 27L66 24Z" fill="#433444"/><path fill="#f2bf77" d="M67 24Q22 36 48 65Q75 91 97 65Q119 40 86 27Z"/><path stroke="#9d502f" d="M68 26L62 56Q71 43 74 57L82 27M56 30L83 35M96 23l10 -13m-2 23l18 -4m-14 16l20 8"/>')
 draw(53,45,10,'<path fill="#af4639" d="M10 70Q49 60 67 23Q78 8 92 24Q86 63 10 70Z"/><path d="M66 23Q79 29 88 36L97 26Q98 15 120 10Q92 8 88 18Z" fill="#628560"/><path stroke="#fff2cc" d="M65 37L58 45M50 51l-8 4"/><path d="M40 32Q26 18 45 11M27 42Q9 31 20 21"/>')
 draw(4,1,10,'<path fill="#42669a" d="M5 30L65 6L133 27L69 49Z"/><path fill="#30496a" d="M32 41L35 61Q67 78 102 58L102 39L68 51Z"/><path d="M64 25L17 31L15 62M9 75L15 58L20 75Z" stroke="#aa4937" stroke-width="4"/>')
 slip(5,0,0,13,16,'cream postcard','头哥寄回的明信片')
 slip(5,1,17,12,15,'sage group','很美丽的群像')
 slip(5,2,33,13,17,'plum reach',julyStories['05C'])
 slip(13,0,36,53,18,'cream spark','爱因斯坦灵机一动')
 slip(19,1,12,78,18,'plum race',julyStories['19B'])
 slip(20,0,37,74,14,'sage pork',julyStories['20'])
  draw(65,24,9,'<path d="M2 45Q-1 24 31 26Q42 -4 68 19Q95 7 101 30Q138 25 128 51L6 53Z" fill="#f5e8d6"/><path d="M30 65l77 -3M57 73l33 -1M95 13q6 -9 12 -2q4 -10 12 -9"/>','cloud')
}






