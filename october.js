const octoberFiles=["01-173853.livp","04-174551.livp","05-223540.jpg","05-224223.jpg","08-093711.jpg","08-094248.livp","18-100318.livp","28-193807.livp"]
const octoberNames={
 '01':'狗尾草旁的小黑猫','04':'石头上伸向天空的手','05A':'树下的逆光','05B':'玫瑰花瓣旁的挥手',
 '08A':'喜羊羊快板','08B':'天津麻花味牛奶','18':'阳台前的小红凳','28':'路灯下的双人自拍'
}
const octoberStories={
 "18": "很幸福的家",
 "28": "在看两个人的头发为什么被电起来了",
 "01": "饿的喵喵叫",
 "04": "上天入地",
 "05A": "yqq是伟大的摄影师",
 "05B": "摄影天才",
 "08A": "是yqq去天津带回给我的礼物",
 "08B": "也是yqq带回来的，喝起来没有太明显的麻花味道"
}
const octoberQuestions={
 '01':'还记得小黑猫朝谁走过来吗？','04':'站在下面拍照的人是谁？','05A':'你还记得这条路吗？','05B':'还记得摄影师当时说了什么吗？',
 '08A':'有人试着打了一段吗？','08B':'你喝出麻花味了吗？','18':'你最喜欢家里的哪个角落？','28':'你也遇到过头发突然竖起来的时候吗？'
}
function decorateOctober(){
 function slip(d,j,x,y,w,cls,label){
  const el=art(x,y,w,'story '+cls,'<span></span>')
  el.firstChild.textContent=label
  tear(el)
  el.onclick=()=>openDay(days.indexOf(d),j)
 }
 const draw=(x,y,w,cls,paths)=>art(x,y,w,'sketch '+cls,
  '<svg viewBox="0 0 140 94" fill="none" stroke="#302e26" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>')
 draw(45,3,13,'cat','<path stroke-width="9" d="M56 53Q18 56 25 25Q29 6 12 12"/><path fill="#30332b" d="M47 64Q38 36 80 42L83 21L96 32L111 31L127 19L126 48Q125 62 108 63L118 76Q121 85 108 81L94 66L83 66L80 87L69 87L66 66L57 68L44 81L32 78Z"/><path stroke="#f6d989" d="M92 43l5 1m15-1-5 1m-5 6 2 1"/><path d="M85 50L73 47M87 55l-16 2m48-8 17-4m-17 9 17 2M6 88l45-2"/>')
 slip(1,0,70,11,15,'milk meow',octoberStories['01'])
 slip(4,0,2,39,12,'pine sky',octoberStories['04'])
 slip(5,0,13,13,18,'brick photographer',octoberStories['05A'])
 slip(5,1,32,13,12,'milk genius',octoberStories['05B'])
 slip(28,0,57,91,33,'milk hair',octoberStories['28'])
 draw(43,68,11,'static','<path stroke="#8f3726" stroke-width="4" d="M20 75L5 50L26 54L13 23M63 63L51 35L67 36L61 7M99 59L117 37L101 34L123 11"/><path d="M36 78l-4-9M82 58l4-16M113 65l16-7"/>')
 draw(78,4,9,'grass','<path d="M1 81Q27 54 58 42M15 81Q66 70 93 38M21 78Q33 40 28 26"/><path stroke="#68724b" stroke-width="10" d="M60 42Q69 37 79 24M93 38l24-26M28 26l-6-17"/>')
 draw(5,10,9,'jump','<path d="M10 65Q30 57 43 26L51 49L106 16L88 49L132 42M42 72l32-13m-2 18 44-15" stroke="#97402c" stroke-width="5"/>')
 draw(36,40,9,'leaf','<path fill="#65774e" d="M7 76Q23 25 69 26Q72 62 7 76ZM68 34Q93 4 126 15Q105 46 68 34ZM41 54Q73 35 95 74Q64 82 41 54Z"/><path d="M3 83Q42 37 105 23M38 54L83 68" stroke="#f0deb3"/>')
 draw(47,26,9,'clap','<path fill="#f5d599" d="M29 15L45 9L71 77L53 83ZM70 78L88 12L108 18L87 83Z"/><path stroke="#a43929" stroke-width="4" d="M36 30L52 23M41 38L54 31M85 25L104 30M83 32L102 38M61 15L63 4M115 25l16-10"/>')
 slip(8,0,48,40,18,'brick present','yqq从天津带回的礼物')
 slip(8,1,81,26,18,'milk twist','没有太明显的麻花味道')
 draw(78,39,11,'twist-art','<path stroke-width="13" stroke="#7c4525" d="M18 73C16 53 65 74 65 47S116 46 116 15M11 60C37 78 32 31 64 45S87 6 118 29"/><path stroke-width="8" stroke="#dfa056" d="M18 73C16 53 65 74 65 47S116 46 116 15M11 60C37 78 32 31 64 45S87 6 118 29"/>')
 slip(18,0,19,68,17,'pine home',octoberStories['18'])
 draw(21,52,11,'light','<path d="M28 69Q44 25 76 29Q103 32 108 68Z" fill="#da783e"/><path d="M6 69L130 67M25 81L94 81M18 47L5 39M36 28L26 16M69 17V4M100 26L110 10M116 43L131 34"/><path d="M50 48l1 3m35-3-1 3M59 54q9 12 17-1"/>')
 draw(56,78,13,'street','<path d="M41 89L44 33Q42 6 75 12L104 18M33 89h21M48 88l3-55"/><path fill="#fff0b9" d="M76 17Q120 1 127 33L73 24Z"/><path stroke="#a85936" d="M78 36L65 52M99 41L94 65M116 44L126 61"/>')
}



