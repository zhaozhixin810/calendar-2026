if (location.hash === '#december') {
 const seal = document.createElement('button')
 seal.id='wax'
 seal.setAttribute('aria-label','拆开想想写给你的信')
 seal.setAttribute('aria-haspopup','dialog')
 seal.innerHTML=`<span class="envelope" aria-hidden="true"><span class="resin"><span>
 <svg viewBox="0 0 64 64" fill="none" stroke="#ffdda3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16 30C4 31 5 43 17 38M47 30c12 -2 13 11 1 8M16 29Q9 23 16 18Q15 11 24 12Q29 4 36 11Q45 7 47 17Q56 19 49 29Q45 34 39 29Q32 35 25 29Q19 34 16 29Z"/>
  <path d="M17 31Q17 53 31 54Q46 54 47 31M29 44l3 2 3 -2m-3 2v3M22 21q5 -7 9 -2"/>
  <path d="M25 37v2m14 -2v2" stroke-width="4"/>
 </svg>
 </span></span></span><span class="finalwords"><strong>写给你的一封信</strong></span><span class="unseal">拆开信件 <b>↗</b></span>`
 document.querySelector('footer').after(seal)
 const letter=document.createElement('dialog')
 letter.id='yearletter'
 letter.setAttribute('aria-label','想想写给亲友的信')
 letter.innerHTML=`
 <div class="letterbar"><button autofocus aria-label="收起信件，回到十二月">收起信件 ×</button></div>
 <article class="stationery">
 <svg class="postprint" viewBox="0 0 212 110" aria-hidden="true">
 <g fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(8 151 52)">
 <path d="M3 40q22 -9 46 -2t45 -2l13 -4M2 49q22 -9 46 -2t45 -2l14 -4M2 58q22 -9 46 -2t45 -2l14 -4M3 67q22 -9 46 -2t45 -2l14 -4"/>
 <circle cx="151" cy="52" r="46"/><circle cx="151" cy="52" r="42" stroke-dasharray="72 4 43 2"/>
 <path d="M107 41h88M107 62h89M122 33q24 -19 58 0M126 73q24 19 50 0"/>
 <g fill="currentColor" stroke="none" font-family="type,monospace" text-anchor="middle"><text x="151" y="57" font-size="13">01 JAN 2027</text><text x="151" y="37" font-size="13">✧</text><text x="151" y="77" font-size="10">• ✧ •</text></g>
 </g></svg>
 <p class="dear">亲爱的：</p>
 <p>谢谢你们耐心翻阅到这里。也要再次感谢你们参与了我的一部分人生，在一个个时间节点里，留下许多我们共同享有的回忆。</p>
 <p>我想，对我而言，2026年的关键字是<em>「踏」</em>。</p>
 <p>是「又踏杨花过谢桥」，是「踏破铁鞋无觅处」，是「驾长车，踏破贺兰山缺」。</p>
 <p class="verse">踏出，踏上，踏碎，踏破。</p>
 <p class="verse">踏青，踏雪，踏月，踏歌。</p>
 <p>很喜欢这个字的轻重皆宜。</p>
 <p class="chapter">写完论文，参加笔试、面试，反复介绍自己，试图在有限的十几分钟里证明过去二十几年的人生颇有可取之处。答辩，毕业，和一些人告别，投入工作，开始拥有一些学生时代闻所未闻的烦恼。</p>
 <p>从学校到社会，这两个人生阶段，竟然如此拥挤地出现在了同一年里。</p>
 <p>年初的时候，我还在为许多没有发生的事忧心忡忡。如今其中一些如愿发生，一些不幸发生，还有一些永远失去了发生的机会。</p>
 <p>我已经生活在了十八岁时翘首以盼，但二十五岁时惶恐不安的未来里。</p>
 <p class="chapter">在Astra模型出来的时候，我开始思考，未来的历史书上会如何称呼我们正在经历的这个时代？</p>
 <p>我们学习工业革命、科技革命，几页纸里，蒸汽机发明了，电灯亮了，互联网普及了。</p>
 <p>「第二次工业革命促进了生产力的发展，极大地改善了人们的生活。」</p>
 <p>不知道当时身处其中的人们，有没有意识到自己正在参与一场如此浩大的变迁。还是和我一样，一边见证人类文明的飞速发展，一边对自己的未来感到担忧和迷茫。</p>
 <p class="chapter">今年尝试用AI制作了这份年度日历，最困难的部分是怎么让AI知道照片背后的故事。</p>
 <p>它需要我告诉它，照片里的人是谁，我们为什么会出现在这里，拍下这张照片时发生了什么。</p>
 <p>AI或许会改变这个世界上很多事情，也已经在改变我生活的方式。但关于这一年，有许多事情，仍然需要由我来告诉它。</p>
 <p>我对此竟然有些侥幸。至少在编纂我的个人史这件事情上，我暂且还有不可推卸的责任。</p>
 <p class="chapter">还有一件在整理照片时意识到的事情：我的人生也有相当大的一部分，分散保存在不同的人那里。你们记得一些我已经忘记的事情，见过我自己从未见过的我。</p>
 <p>所以再次感谢各位，让我在回顾这一年时，有那么多机会使用<em>「我们」</em>这个词。</p>
 <p>我们吃饭，我们散步，我们赶路，我们无所事事。我们为一些如今看来微不足道的事情发愁，也为一些实在没有什么了不起的事情高兴得不得了。</p>
 <p>我相信我们没有浪费任何时间。</p>
 <p class="line">那绝对称不上浪费。</p>
 <p class="chapter">至于2027年，希望我依然对这个世界保有一些旺盛的好奇心，有足够的勇气参与它正在发生的变化，也有足够的闲情，去关心一些与人类发展进程毫无关系的小事。</p>
 <p>希望还能和你们拥有许多照片以外的故事。</p>
 <p>写到这里，还有一句：</p>
 <p class="poem">「李白乘舟将欲行，忽闻岸上踏歌声。」</p>
 <p class="wish">新年快乐。</p>
 <p class="sign">想想<br>2027年1月1日</p>
 <svg class="littleboat" viewBox="0 0 275 114" aria-hidden="true">
 <circle cx="181" cy="34" r="20" fill="#b54937" opacity=".84"/>
 <g stroke="#304e64" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
 <path d="M2 66q21 -8 34 -21l13 7q27 -31 32 -28l32 23 17 -8 23 10 17 -5 15 6 13 -4 17 5 17 -5 40 16M11 67l50 -1m91 -5 42 1m-10 4 62 1m-47 5 51 1" opacity=".69"/>
 <path d="M59 79q48 7 103 -3l-15 12 -63 1z" fill="#304e64"/>
 <path d="M92 80q6 -23 13 -22l22 -1q8 2 10 21M111 79q2 -19 17 -22M80 79l3 -12 7 9m-6 -6L46 95M77 65l6 -5 7 6z" fill="#304e64"/>
 <path d="M20 88l45 1m-20 6 98 -1m-65 5 45 1m-31 5 18 1m41 -16 38 -1m-18 -10 61 -1M38 17q8 -2 12 5 5 -8 12 -7m64 8 7 3 8 -6"/>
 </g></svg>
 <button class="foldback">关闭</button>
 </article>`
 document.body.append(letter)
 seal.onclick=()=>{
   letter.showModal()
   letter.scrollTop=0
 }
 letter.onclick=e=>{if(e.target===letter||e.target.closest('button'))letter.close()}
}
