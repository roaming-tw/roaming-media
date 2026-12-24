(function(){
  'use strict';
  /* Roaming Letters live JS v11 (2026-12-24) — v10 + LETTER 05 首圖改 16:10 統一橫幅（letter05_kobo_candle_banner.jpg，列表卡／首頁卡／內頁首圖 3 處）；其餘同 v10 */
  if (window.__sdLiveBooted) return;
  window.__sdLiveBooted = true;

  var CDN = 'https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/';
  var path = (location.pathname || '/').replace(/\/+$/, '') || '/';

  var HOME_HTML = "<section class=\"sd-section\" id=\"seoul-diary\" aria-label=\"Roaming Letters・來自首爾的信\">\n  <div class=\"sd-journal\">\n\n    <header class=\"sd-masthead\">\n      <p class=\"sd-eyebrow\">Roaming Lifestyle Journal</p>\n      <h2 class=\"sd-title\">Roaming Letters</h2>\n      <p class=\"sd-sub\">來自首爾的信・<span class=\"sd-nari\">Nari</span> 的生活手帖</p>\n      <p class=\"sd-tagline\">關於衣服 閱讀 以及那些讓我喜歡上生活的小事</p>\n      <p class=\"sd-tagline-en\">A little more about life</p>\n    </header>\n\n    <div class=\"sd-grid\">\n\n      <a class=\"sd-card\" href=\"/pages/letter-05\" id=\"letter-05\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter05_kobo_candle_banner.jpg\" alt=\"Kobo 電子書閱讀器上顯示《花錢的藝術》 前方點著一棵白色聖誕樹造型的蠟燭\">\n        </figure>\n        <p class=\"sd-meta\"><span class=\"sd-newpost\">NEW POST</span>2026.12.24  LETTER 05</p>\n        <h3 class=\"sd-cardtitle\">我曾如此嚮往著今天</h3>\n        <p class=\"sd-excerpt\">今年的平安夜，我忽然想起，自己似乎已經很久沒有認真地許過願了</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/letter-04\" id=\"letter-04\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter04_bukchon_hanok.jpg\" alt=\"晴空下的安國 韓屋屋頂與宮牆 街上有行人走過\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.23  LETTER 04</p>\n        <h3 class=\"sd-cardtitle\">一切從北村的一陣香氣開始</h3>\n        <p class=\"sd-excerpt\">而 Roaming 的故事，其實也是從這裡開始的</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-03\" id=\"diary-03\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.22  LETTER 03</p>\n        <h3 class=\"sd-cardtitle\">喜歡自己，是一生的溫柔練習</h3>\n        <p class=\"sd-excerpt\">今天的妳，也值得被溫柔對待</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-02\" id=\"diary-02\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n        </figure>\n        <p class=\"sd-meta\">2026 12 12  SEOUL  LETTER 02</p>\n        <h3 class=\"sd-cardtitle\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h3>\n        <p class=\"sd-excerpt\">我們都有著不同程度的孤獨</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-01\" id=\"diary-01\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.21  LETTER 01</p>\n        <h3 class=\"sd-cardtitle\">我成為自己喜歡的大人了嗎</h3>\n        <p class=\"sd-excerpt\">原來有些遠方 不需要買機票就能抵達</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n    </div>\n\n    <div class=\"sd-foot\">\n      <a class=\"sd-more\" href=\"/pages/seoul-diary\">View all diaries <span class=\"sd-arrow\" aria-hidden=\"true\">→</span></a>\n      <p class=\"sd-sign\">With love from Seoul, Nari</p>\n    </div>\n\n  </div>\n</section>";
  var COL_HTML = "<section class=\"sd-section\" style=\"padding-top:26px;\" aria-label=\"Roaming Letters・來自首爾的信\">\n  <div class=\"sd-journal\">\n\n    <header class=\"sd-masthead\">\n      <p class=\"sd-eyebrow\">Roaming Lifestyle Journal</p>\n      <h1 class=\"sd-title\">Roaming Letters</h1>\n      <p class=\"sd-sub\">來自首爾的信・<span class=\"sd-nari\">Nari</span> 的生活手帖</p>\n      <p class=\"sd-tagline\">關於衣服 閱讀 以及那些讓我喜歡上生活的小事</p>\n      <p class=\"sd-tagline-en\">A little more about life</p>\n    </header>\n\n    <p class=\"sd-intro\">這裡放著我在首爾的日常 一杯咖啡 一本讀到很喜歡的書 今天穿上的衣服 還有一些想和妳慢慢說的話</p>\n\n    <nav class=\"sd-filters\" aria-label=\"日記分類\">\n      <button type=\"button\" class=\"sd-chip is-active\" data-filter=\"all\">All</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"styling\">穿搭 Styling</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"cafe\">咖啡店 Café</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"reading\">閱讀筆記 Reading</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"daily\">首爾日常 Daily</button>\n    </nav>\n\n    <div class=\"sd-grid sd-grid--column\" id=\"sd-diary-list\">\n\n      <a class=\"sd-card\" href=\"/pages/letter-05\" data-cat=\"daily\" id=\"letter-05\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter05_kobo_candle_banner.jpg\" alt=\"Kobo 電子書閱讀器上顯示《花錢的藝術》 前方點著一棵白色聖誕樹造型的蠟燭\">\n        </figure>\n        <p class=\"sd-meta\"><span class=\"sd-newpost\">NEW POST</span>2026.12.24  LETTER 05<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">我曾如此嚮往著今天</h2>\n        <p class=\"sd-excerpt\">今年的平安夜，我忽然想起，自己似乎已經很久沒有認真地許過願了</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/letter-04\" data-cat=\"daily\" id=\"letter-04\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter04_bukchon_hanok.jpg\" alt=\"晴空下的安國 韓屋屋頂與宮牆 街上有行人走過\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.23  LETTER 04<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">一切從北村的一陣香氣開始</h2>\n        <p class=\"sd-excerpt\">而 Roaming 的故事，其實也是從這裡開始的</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-03\" data-cat=\"daily\" id=\"diary-03\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.22  LETTER 03<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">喜歡自己，是一生的溫柔練習</h2>\n        <p class=\"sd-excerpt\">今天的妳，也值得被溫柔對待</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-02\" data-cat=\"daily\" id=\"diary-02\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n        </figure>\n        <p class=\"sd-meta\">2026 12 12  SEOUL  LETTER 02<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h2>\n        <p class=\"sd-excerpt\">我們都有著不同程度的孤獨</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-01\" data-cat=\"daily\" id=\"diary-01\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.21  LETTER 01<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">我成為自己喜歡的大人了嗎</h2>\n        <p class=\"sd-excerpt\">原來有些遠方 不需要買機票就能抵達</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n    </div>\n\n    <p class=\"sd-empty\" id=\"sd-empty\" hidden>這個分類的日記 還在慢慢寫的路上</p>\n\n    <div class=\"sd-foot\">\n      <p class=\"sd-sign\" style=\"margin-top:0;\">With love from Seoul, Nari</p>\n    </div>\n\n  </div>\n</section>";
  var COL_BAR_HTML = "<div class=\"sd-colbar\">\n  <a href=\"/\">← 回到 Roaming</a>\n  <span class=\"sd-colbrand\">Roaming</span>\n  <span>來自首爾的信</span>\n</div>";
  var D1_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Roaming Letters</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026.12.21  LETTER 01<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">我成為自己喜歡的大人了嗎</h1>\n      <p class=\"sd-art-lead\">原來有些遠方 不需要買機票就能抵達</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n      <figcaption class=\"sd-art-cap\">白色的花叢裡 捧著蛋糕的午後</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>仁川的盛夏，我們搬到了位於富平區的新家。向來喜歡探索陌生街道的我，決定搭著公車到附近的圖書館看看。那是一間兒童專用圖書館，收藏了許多可愛的繪本。</p>\n      <p>在書海裡隨手挑了一本畫風很喜歡的書，仔細一看，才發現竟然是台灣作者的作品。明明是第一次見面，卻有種在茫茫人海裡與誰重逢的感覺。</p>\n      <p>我捨不得太快將它讀完，一頁一頁慢慢翻閱著。那些被畫進繪本裡的尋常風景，竟然都是我這些年最想念的東西。印象最深刻的是，作者搭乘高鐵回到家鄉的那一頁。</p>\n      <p>望著那幅插畫，忽然想起了很久以前的自己。原來，我已經離開，那個曾經與外婆一起生活的海口鄉下，十幾年了。</p>\n      <p>有時候覺得時間過得很慢，有時候卻又覺得，這十幾年，彷彿只是在一個不經意的瞬間，就過去了。如今的我在韓國生活，經營著自己的服飾品牌。這是童年時的我從未想像過的遠方。</p>\n      <p>如果那時候有人告訴我，長大以後，會在一個說著不同語言的國家生活，擁有自己的家庭與事業，我大概很難想像，那究竟是什麼樣的日子吧。回頭看看這些年的人生，像是一場捨不得結束的電影。雖然也有過不太愉快的情節，卻經歷了許多令自己動容的美好時刻。</p>\n      <p>坐在仁川的兒童圖書館裡，心中淡淡浮現出一個問題。我成為自己喜歡的大人了嗎？想了一會兒，我想答案應該是肯定的。</p>\n      <p>曾經聽朋友說，人到了三十歲以後，個性大概也就定型了，往後很難再有太大的改變。聽完這句話，其實有些害怕。我很怕，自己有一天會變成那種滿口大道理，卻不願意好好聽別人說話的大人。也害怕隨著年紀增長，愈來愈相信自己的經驗，最後只願意接受與自己相同的想法。</p>\n      <p>大概也是因為這樣，我開始讀了很多書。繪本，散文，小說，心理學，偶爾也讀一些韓文書。並沒有特別規定自己應該讀些什麼，只要是感興趣的，就想拿起來看看。</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">我喜歡閱讀時那種，暫時離開自己人生的感覺。</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>有時候，跟著作者回到他小時候生活的村莊，有時候走進一個，與自己的生活毫無交集的人的內心。也會讀到一些與自己截然不同的想法。起初或許不太能理解，讀著讀著，卻又開始好奇究竟是什麼樣的人生經歷，讓他成為了這樣的一個人呢？</p>\n      <p>每次讀完一本書，都會再次感受到世界是如此浩大，而自己所認識的世界，其實還很小。我很喜歡這樣的感覺。即使生活在同一座城市，每天過著差不多的日子，也依然可以透過文字，到很遠很遠的地方旅行。</p>\n      <p>至於三十歲以後的自己，究竟會成為什麼樣的人，我還不太清楚。只是希望到了四十歲，五十歲，甚至更老的時候，我依然會對陌生的事物感到好奇，依然願意聽一個與自己想法不同的人，把話說完。也希望自己，永遠不會因為已經知道了一些事情，就失去繼續認識世界的興趣。</p>\n      <p>那個夏天，我不過是搭了一趟公車，到附近的兒童圖書館看看書，卻透過一本繪本，回到了離開十幾年的故鄉。原來有些遠方，不需要買機票就能抵達。</p>\n      <p>往後也想繼續讓文字帶著自己去旅行。期許每一次回到現實世界的時候，都能比出發以前再溫柔一點。</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/seoul-diary\">← 回到 Roaming Letters</a>\n        <a href=\"/pages/diary-02\">下一篇 每個人都是好不容易才走到今天的啊 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D2_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Roaming Letters</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026 12 12  SEOUL  LETTER 02<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h1>\n      <p class=\"sd-art-lead\">我們都有著不同程度的孤獨</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n      <figcaption class=\"sd-art-cap\">飛機窗外 雲海與天邊微亮的光</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>今天先生開著車，在仁川回家的路上，我望著車窗外閃爍的霓虹燈，忽然想起了小時候的自己。大概是從小學六年級開始吧，我經常坐在媽媽和繼父的車子後座，望著夜晚的街道出神。不知道為什麼，那些在黑暗中不斷向後退去的燈光，總會使我感到特別孤單，也特別想念些什麼。</p>\n      <p>至於想念的是什麼，直到現在，我好像也說不清楚。那時候的我還很小，卻已經有了許多，不知道該如何向大人解釋的心情。青春期的我，習慣將自己關在一個孤獨的世界裡，固執地認為，這個世界上大概沒有人能夠真正理解我。</p>\n      <p>現在想想，那時候的自己其實也不太了解自己，卻那麼渴望被另一個人理解。後來長大了，來到韓國生活。離開台灣的時間愈長，愈是留戀故鄉的語言。以前隨處都能聽見，甚至不曾特別珍惜的中文，到了異鄉，竟然成了一種令人懷念的東西。</p>\n      <p>也是在這樣的日子裡，我漸漸愛上了閱讀。我很喜歡讀一個人寫下的文字，無論是他親身經歷的故事，對人生的看法，或是某個只存在於他腦海中的世界，我都願意花上很長的時間，慢慢地聽他說。有時候讀著讀著，會忘記自己其實與作者素不相識。</p>\n      <p>我們可能出生在不同的年代，生活在不同的國家，說著不同的語言，甚至不曾有機會活在同一個時空裡。然而，當我讀到某些句子的時候，卻會有一種奇妙的熟悉感。原來在那麼遙遠的地方，也曾經有人和我有過相似的心情。</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">閱讀對我而言，像是與世界各地的人，進行一場又一場漫長的談話。</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>我喜歡聽他們說起自己的童年，說起愛過的人，說起那些曾經令他們困惑，難過，甚至到了很老的年紀，也依然無法想明白的事情。慢慢地，我發現自己好像沒有想像中那麼孤單。</p>\n      <p>原來在這個如此廣大的星球上，存在著許多與我相似的靈魂。我們各自生活在不同的角落，曾經在某個夜晚感到寂寞，也曾經以為，自己的心情是無法被任何人理解的。到了某個年紀才逐漸明白，原來每個人都有著不同程度的孤獨，只是有些人擅長說出來，有些人不太擅長，而有些人或許連自己也沒有察覺。不知道從什麼時候開始，我看待他人的眼光，也因此變得溫柔了一些。</p>\n      <p>在街上看見陌生人的時候，偶爾會忍不住想像，他曾經過著什麼樣的生活呢？小時候的他是什麼模樣？有沒有一段很想念的時光？又曾經歷過多少不為人知的挫折與失落，才成為今天站在我眼前的這個人。</p>\n      <p>當然，我永遠不會知道那些問題的答案。但光是想到，每個人都有一段我所不知道的人生，就覺得很難再輕易地評斷一個人。我的世界也因此不再只有我自己。</p>\n      <p>今晚，坐在先生開著的車裡，望著仁川夜晚的街道，我又想起了那個，坐在媽媽和繼父車子後座的小女孩。相隔了將近二十年，我依然喜歡望著夜晚的燈光出神。只是如今的我，除了想起自己的往事，也會好奇那些亮著燈的窗戶裡，住著什麼樣的人。</p>\n      <p>他們今天過得好嗎？有沒有遇到什麼值得高興的事情？此刻是不是也正想念著某個人？想到這裡，忽然覺得這座城市也沒有那麼陌生了。</p>\n      <p>每個人都是好不容易才走到今天的啊。</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/diary-01\">← 上一篇 我成為自己喜歡的大人了嗎</a>\n        <a href=\"/pages/diary-03\">下一篇 喜歡自己，是一生的溫柔練習 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D3_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Roaming Letters</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026.12.22  LETTER 03<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">喜歡自己，<br class=\"sd-br-m\">是一生的溫柔練習</h1>\n      <p class=\"sd-art-lead\">今天的妳，也值得被溫柔對待</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n      <figcaption class=\"sd-art-cap\">暖黃燈光下 沙發旁的小圓桌與筆電</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>昨天深夜，我忽然想起一件事。在設計衣服的過程中，我越來越深刻地感受到，每個女孩都有著各自不同的美麗。</p>\n      <p>二十幾歲的我，曾經很執著於成為理想中的自己。我有著偏圓潤的身形，肉肉的小腿，不太明顯的腰線，以及一個圓圓的小肚子。</p>\n      <p>那時候的我總覺得，等自己再瘦一點，再漂亮一點，就能更喜歡自己了。好像幸福總是在某個遙遠的地方，而我必須不停地往前走，才能抵達那裡。</p>\n      <p>可是，如果人生一直在追求尚未擁有的東西，我們又該在什麼時候，好好享受此刻擁有的一切呢？到了三十歲，我開始慢慢學習接受自己。</p>\n      <p>偶爾照著鏡子，也會覺得肉肉的小腿其實很可愛，圓圓的小肚子也沒有什麼不好，那些曾經想要改變的地方，原來也構成了我身上溫柔而柔和的氣質。我不再急著把自己變成另一個人。</p>\n      <p>人真的很神奇。當妳開始接納自己，妳會越來越喜歡現在的模樣，而那份從心底生長出來的喜歡，也會慢慢變成一種溫柔的力量，流向身邊的人。</p>\n      <p>這也是現在的我，在設計衣服時想傳遞的心意。不是讓每個女孩穿上衣服後，都成為同一種美麗的樣子，而是希望不同身形，不同氣質的女孩，都能找到屬於自己的美麗。</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">衣服應該去擁抱我們的身體，而不是讓我們努力成為適合那件衣服的人。</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>其實，生活中有好多，被我們習以為常的小小奇蹟。能夠在清晨醒來，吃著自己喜歡的食物，用眼睛欣賞這個美麗的世界，感受陽光落在身上的溫度。光是能夠這樣平凡地生活，就已經是一件多麼珍貴的事。</p>\n      <p>所以，親愛的女孩。不必等到成為更好的自己，才允許自己感到幸福。願妳慢慢喜歡上現在的自己，也慢慢喜歡上這個世界原本的樣子。</p>\n      <p>我們不必抵達某個遙遠的地方，才值得被愛。此刻的我們，就很好。</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/diary-02\">← 上一篇 每個人都是好不容易才走到今天的啊</a>\n        <a href=\"/pages/letter-04\">下一篇 一切從北村的一陣香氣開始 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D4_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Roaming Letters</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026.12.23  LETTER 04<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">一切從北村的<br class=\"sd-br-m\">一陣香氣開始</h1>\n      <p class=\"sd-art-lead\">而 Roaming 的故事，<br class=\"sd-br-m\">其實也是從這裡開始的。</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter04_bukchon_hanok.jpg\" alt=\"晴空下的安國 韓屋屋頂與宮牆 街上有行人走過\">\n      <figcaption class=\"sd-art-cap\">晴空下的安國 韓屋屋頂與宮牆</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>如果你問我，在韓國生活了這麼多年，最喜歡首爾的哪個地方？我想，我會毫不猶豫地回答安國。</p>\n      <p>很喜歡從景福宮一路慢慢散步到北村，沒有特別安排的行程，也沒有非去不可的店家。那裡似乎有一種與我特別契合的氣息。帶著歲月痕跡的韓屋、美術館、藏在巷弄裡的咖啡廳，以及偶爾在韓劇裡看見的街道。我一直很喜歡有歷史感的地方，每次來到這裡，都有一種心被慢慢填滿的幸福感。</p>\n      <p>而 Roaming 的故事，其實也是從這裡開始的。2020 年，剛創立 Roaming 的時候，訂單並不多，業績也一直平平淡淡的。有一天，我和最好的朋友到北村散步，偶然走進了一間香水店，在那裡遇見了非常喜歡的香氣。</p>\n      <p>我的個性一直都是這樣，遇見喜歡的事物，就會忍不住想分享給那些素未謀面，卻可能與我有著相似喜好的女孩。於是，我開始在 Roaming 分享自己喜歡的香水，認真地介紹每一款香氣、不同的香調，以及那些氣味帶給我的感受。</p>\n      <p>當時正值疫情，許多人沒有辦法出國旅行。也是在那段日子裡，我透過一瓶又一瓶香水，認識了好多原本不會有交集的人。</p>\n      <p>後來，偶爾會聽見身邊的朋友告訴我，他的同事曾經向我買過香水，或是他的朋友也穿著 Roaming 的衣服。每次聽見這些話，都覺得緣分是一件很神奇的事情。</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">原來，只是真誠地分享自己喜歡的事物，也能在這個世界上，建立起那麼多溫柔的連結。</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>所以每次回到北村，我總會想起那個剛開始經營品牌、對未來充滿期待的自己。現在的我，覺得人生中最奢侈的事情，大概就是「無聊」了吧。能夠漫無目的地散步，找一間喜歡的咖啡廳坐下，什麼也不做，就這樣靜靜地度過一個下午。</p>\n      <p>對我來說，放空從來不只是放空。它讓我有機會重新感受自己的存在，也重新思考，我想以什麼樣的方式生活，又希望為這個世界留下些什麼。</p>\n      <p>經營 Roaming 即將邁入第七年。我慢慢意識到，透過這個品牌，自己挑選的衣服、寫下的文字，以及記錄生活的影片，都有機會抵達另一個人的日常。而我希望自己除了分享美麗的衣服，也能帶給你們一些力量。</p>\n      <p>因此，我想在這裡留下一個小小的文字角落。把那些深藏在心裡很久，想說卻一直不知道該寫在哪裡的話，慢慢地寫給你聽。</p>\n    </div>\n\n    <figure class=\"sd-art-mid\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter04_snow_street.jpg\" alt=\"首爾巷弄裡漫天飛雪 行人撐傘走過\">\n      <figcaption class=\"sd-art-cap\">首爾巷弄裡漫天飛雪的午後</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>當然，也會分享我在韓國喜歡的地方、值得造訪的小店、好吃的食物，以及那些讓我覺得生活依然美好的平凡時刻。也很歡迎你寫信給我。或許你不知道，每一次收到你們真誠的文字，其實也都給了我很大的力量。</p>\n      <p>在這個習慣快速滑過一切的時代，願意安安靜靜地讀完一篇文章，已經是一件很難得的事。我想，願意讀到這裡的你，或許也是一個喜歡感受生活、珍惜細微美好的人吧。</p>\n      <p>希望有一天，你也能來到北村，沿著那些古老的街道慢慢散步，度過一個不必趕時間的下午。願你的日子一切安好。謝謝你願意停留。</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/diary-03\">← 上一篇 喜歡自己，是一生的溫柔練習</a>\n        <a href=\"/pages/letter-05\">下一篇 我曾如此嚮往著今天 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D5_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Roaming Letters</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\"><span class=\"sd-newpost\">NEW POST</span>2026.12.24  LETTER 05<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">我曾如此嚮往著今天</h1>\n      <p class=\"sd-art-lead\">今年的平安夜，我忽然想起，<br class=\"sd-br-m\">自己似乎已經很久沒有認真地許過願了。</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter05_kobo_candle_banner.jpg\" alt=\"Kobo 電子書閱讀器上顯示《花錢的藝術》 前方點著一棵白色聖誕樹造型的蠟燭\">\n      <figcaption class=\"sd-art-cap\">平安夜的白色聖誕樹蠟燭 與讀到一半的書</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>我曾經以為，理想的人生在很遙遠的地方。直到有一天，有人問我，倘若不再需要為金錢與生活奔波，我會如何度過平凡的一天？</p>\n      <p>我想了很久。大概會讀很多很多的書，沿著陌生的街道散步，觀察那些與我擦肩而過的人。回到台灣時，陪家人吃一頓尋常的晚飯；在韓國和我愛的人、和孩子們一起，為一些微不足道的小事笑得很開心。</p>\n      <p>想著想著，我忽然發現，那不就是我現在的生活嗎？</p>\n      <p>這些年我總是一邊追尋著遠方，一邊在不知不覺中，建造了自己曾經嚮往的人生。</p>\n    </div>\n\n    <figure class=\"sd-art-mid\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter05_kitchen_lamp.jpg\" alt=\"夜裡的廚房角落 流理台上亮著一盞蘑菇燈\">\n      <figcaption class=\"sd-art-cap\">夜裡亮著蘑菇燈的廚房角落</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>而幸福並沒有在某個盛大的日子裡降臨。它只是安靜地散落在每一個平凡的今天，等待我發現。</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">人生不是一場等待幸福降臨的旅程，而是一場學習辨認幸福的旅程。</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>今年的平安夜，我忽然想起，自己似乎已經很久沒有認真地許過願了。</p>\n    </div>\n\n    <figure class=\"sd-art-mid\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/letter05_snowman_cake.jpg\" alt=\"麵包店櫥窗裡的雪人草莓奶油蛋糕 蛋糕上有雪人與草莓裝飾\">\n      <figcaption class=\"sd-art-cap\">平安夜的雪人草莓奶油蛋糕</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>或許是因為，多年前那個女孩曾經閉上眼睛，虔誠許下的願望，如今已經成了我睜開眼睛便能看見的日常。</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/letter-04\">← 上一篇 一切從北村的一陣香氣開始</a>\n        <a href=\"#\" id=\"sd-next\">下一篇 下一封信 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var SIDEBAR_HTML = "<li class=\"List-item MenuPanel-nestedList sl-dropdown depth-0 sd-menu-li\" id=\"main-menu-list-seoul-diary\"><a class=\"Label sd-menu-link\" href=\"/pages/seoul-diary\" target=\"_self\"><span class=\"sd-menu-en\">Roaming Letters</span><span class=\"sd-menu-sep\">｜</span><span class=\"sd-menu-zh\">來自首爾的信</span></a></li>";
  var COL_TOAST_HTML = "<div class=\"sd-toast\" id=\"sd-toast\" role=\"status\" aria-live=\"polite\">這篇的內頁還在慢慢寫 之後會在這裡打開</div>";
  var ART_TOAST_HTML = "<div class=\"sd-toast\" id=\"sd-toast\" role=\"status\" aria-live=\"polite\">下一篇的內頁還在慢慢寫 之後會在這裡打開</div>";

  function addSidebar(){
    if (document.querySelector('#MenuPanel .sd-menu-li')) return true;
    var ul = document.querySelector('#MenuPanel .MenuPanel-mainMenu');
    if (!ul) return false;
    ul.insertAdjacentHTML('beforeend', SIDEBAR_HTML);
    return true;
  }

  function addHome(){
    if (document.getElementById('seoul-diary')) return true;
    var footer = document.getElementById('Footer');
    if (!footer || !footer.parentNode) return false;
    footer.insertAdjacentHTML('beforebegin', HOME_HTML);
    return true;
  }

  function renderDiary(htmlStr){
    var content = document.querySelector('.CustomPage-content');
    if (!content) return false;
    if (document.getElementById('sd-live-root')) return true;
    document.body.classList.add('sd-diary-live');
    var root = document.createElement('div');
    root.id = 'sd-live-root';
    root.innerHTML = htmlStr;
    content.innerHTML = '';
    content.appendChild(root);
    return true;
  }

  function initColumn(){
    var root = document.getElementById('sd-live-root');
    if (!root) return;
    var chips = root.querySelectorAll('.sd-chip');
    var cards = root.querySelectorAll('#sd-diary-list .sd-card');
    var empty = root.querySelector('#sd-empty');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var f = chip.getAttribute('data-filter');
        var shown = 0;
        cards.forEach(function (card) {
          var ok = (f === 'all' || card.getAttribute('data-cat') === f);
          card.hidden = !ok;
          if (ok) shown++;
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
    var toast = root.querySelector('#sd-toast');
    var timer = null;
    root.querySelectorAll('.sd-card[data-demo]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        e.preventDefault();
        if (!toast) return;
        toast.classList.add('is-on');
        clearTimeout(timer);
        timer = setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
      });
    });
  }

  function initArticle(){
    var root = document.getElementById('sd-live-root');
    if (!root) return;
    var next = root.querySelector('#sd-next');
    if (next) {
      next.addEventListener('click', function (e) {
        e.preventDefault();
        var t = root.querySelector('#sd-toast');
        if (!t) return;
        t.classList.add('is-on');
        setTimeout(function () { t.classList.remove('is-on'); }, 2400);
      });
    }
  }

  var isDiaryPage = (path === '/pages/seoul-diary' || path === '/pages/diary-01' || path === '/pages/diary-02' || path === '/pages/diary-03' || path === '/pages/letter-04' || path === '/pages/letter-05');
  var isHome = (path === '/' || path === '');

  if (isDiaryPage) {
    document.body.classList.add('sd-diary-live');
    var which = path === '/pages/seoul-diary' ? 'col' : (path === '/pages/diary-01' ? 'd1' : (path === '/pages/diary-02' ? 'd2' : (path === '/pages/diary-03' ? 'd3' : (path === '/pages/letter-04' ? 'd4' : 'd5'))));
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      var ok = false;
      try {
        if (which === 'col') { ok = renderDiary(COL_BAR_HTML + COL_HTML + COL_TOAST_HTML); if (ok) initColumn(); }
        else if (which === 'd1') { ok = renderDiary(D1_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else if (which === 'd2') { ok = renderDiary(D2_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else if (which === 'd3') { ok = renderDiary(D3_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else if (which === 'd4') { ok = renderDiary(D4_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else { ok = renderDiary(D5_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
      } catch (e) {}
      if (ok || tries >= 80) clearInterval(t);
    }, 200);
  }

  if (isHome) {
    var triesH = 0;
    var th = setInterval(function () {
      triesH++;
      var ok = false;
      try { ok = addHome(); } catch (e) {}
      if (ok || triesH >= 80) clearInterval(th);
    }, 250);
  }

  function startSidebar(){
    try { if (addSidebar()) return; } catch (e) {}
    var mo = null;
    try {
      mo = new MutationObserver(function () {
        try { if (addSidebar()) { if (mo) mo.disconnect(); } } catch (e) {}
      });
      mo.observe(document.documentElement || document, { childList: true, subtree: true });
    } catch (e) {}
    var n = 0;
    var ts = setInterval(function () {
      n++;
      var ok = false;
      try { ok = addSidebar(); } catch (e) {}
      if (ok || n >= 900) { clearInterval(ts); if (ok && mo) mo.disconnect(); }
    }, 400);
  }
  startSidebar();
})();
