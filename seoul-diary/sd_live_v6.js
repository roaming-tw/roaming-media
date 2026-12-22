(function(){
  'use strict';
  /* Seoul Diary live JS v6 draft (2026-12-22) — adds DIARY 03 /pages/diary-03; NOT uploaded yet */
  if (window.__sdLiveBooted) return;
  window.__sdLiveBooted = true;

  var CDN = 'https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/';
  var path = (location.pathname || '/').replace(/\/+$/, '') || '/';

  var HOME_HTML = "<section class=\"sd-section\" id=\"seoul-diary\" aria-label=\"Seoul Diary・首爾日和\">\n  <div class=\"sd-journal\">\n\n    <header class=\"sd-masthead\">\n      <p class=\"sd-eyebrow\">Roaming Lifestyle Journal</p>\n      <h2 class=\"sd-title\">Seoul Diary</h2>\n      <p class=\"sd-sub\">首爾日和・<span class=\"sd-nari\">Nari</span> 的生活手帖</p>\n      <p class=\"sd-tagline\">關於衣服 閱讀 以及那些讓我喜歡上生活的小事</p>\n      <p class=\"sd-tagline-en\">A little more about life</p>\n    </header>\n\n    <div class=\"sd-grid\">\n\n      <a class=\"sd-card\" href=\"/pages/diary-01\" id=\"diary-01\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.21  DIARY 01</p>\n        <h3 class=\"sd-cardtitle\">我成為自己喜歡的大人了嗎</h3>\n        <p class=\"sd-excerpt\">原來有些遠方 不需要買機票就能抵達</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-02\" id=\"diary-02\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n        </figure>\n        <p class=\"sd-meta\">2026 12 12  SEOUL  DIARY 02</p>\n        <h3 class=\"sd-cardtitle\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h3>\n        <p class=\"sd-excerpt\">我們都有著不同程度的孤獨</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-03\" id=\"diary-03\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.22  DIARY 03</p>\n        <h3 class=\"sd-cardtitle\">喜歡自己，是一生的溫柔練習</h3>\n        <p class=\"sd-excerpt\">此刻的我們，就很好</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n    </div>\n\n    <div class=\"sd-foot\">\n      <a class=\"sd-more\" href=\"/pages/seoul-diary\">View all diaries <span class=\"sd-arrow\" aria-hidden=\"true\">→</span></a>\n      <p class=\"sd-sign\">With love from Seoul, Nari</p>\n    </div>\n\n  </div>\n</section>";
  var COL_HTML = "<section class=\"sd-section\" style=\"padding-top:26px;\" aria-label=\"Seoul Diary・首爾日和\">\n  <div class=\"sd-journal\">\n\n    <header class=\"sd-masthead\">\n      <p class=\"sd-eyebrow\">Roaming Lifestyle Journal</p>\n      <h1 class=\"sd-title\">Seoul Diary</h1>\n      <p class=\"sd-sub\">首爾日和・<span class=\"sd-nari\">Nari</span> 的生活手帖</p>\n      <p class=\"sd-tagline\">關於衣服 閱讀 以及那些讓我喜歡上生活的小事</p>\n      <p class=\"sd-tagline-en\">A little more about life</p>\n    </header>\n\n    <p class=\"sd-intro\">這裡放著我在首爾的日常 一杯咖啡 一本讀到很喜歡的書 今天穿上的衣服 還有一些想和妳慢慢說的話</p>\n\n    <nav class=\"sd-filters\" aria-label=\"日記分類\">\n      <button type=\"button\" class=\"sd-chip is-active\" data-filter=\"all\">All</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"styling\">穿搭 Styling</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"cafe\">咖啡店 Café</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"reading\">閱讀筆記 Reading</button>\n      <button type=\"button\" class=\"sd-chip\" data-filter=\"daily\">首爾日常 Daily</button>\n    </nav>\n\n    <div class=\"sd-grid sd-grid--column\" id=\"sd-diary-list\">\n\n      <a class=\"sd-card\" href=\"/pages/diary-01\" data-cat=\"daily\" id=\"diary-01\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.21  DIARY 01<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">我成為自己喜歡的大人了嗎</h2>\n        <p class=\"sd-excerpt\">原來有些遠方 不需要買機票就能抵達</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-02\" data-cat=\"daily\" id=\"diary-02\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n        </figure>\n        <p class=\"sd-meta\">2026 12 12  SEOUL  DIARY 02<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h2>\n        <p class=\"sd-excerpt\">我們都有著不同程度的孤獨</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n      <a class=\"sd-card\" href=\"/pages/diary-03\" data-cat=\"daily\" id=\"diary-03\">\n        <figure class=\"sd-photo\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n        </figure>\n        <p class=\"sd-meta\">2026.12.22  DIARY 03<span class=\"sd-cat\">首爾日常 Daily</span></p>\n        <h2 class=\"sd-cardtitle\">喜歡自己，是一生的溫柔練習</h2>\n        <p class=\"sd-excerpt\">此刻的我們，就很好</p>\n        <p class=\"sd-read\">Read <span class=\"sd-read-arrow\" aria-hidden=\"true\">→</span></p>\n      </a>\n\n    </div>\n\n    <p class=\"sd-empty\" id=\"sd-empty\" hidden>這個分類的日記 還在慢慢寫的路上</p>\n\n    <div class=\"sd-foot\">\n      <p class=\"sd-sign\" style=\"margin-top:0;\">With love from Seoul, Nari</p>\n    </div>\n\n  </div>\n</section>";
  var COL_BAR_HTML = "<div class=\"sd-colbar\">\n  <a href=\"/\">\u2190 \u56de\u5230 Roaming</a>\n  <span class=\"sd-colbrand\">Roaming</span>\n  <span>\u9996\u723e\u65e5\u548c</span>\n</div>";
  var D1_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Seoul Diary</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026.12.21  DIARY 01<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">我成為自己喜歡的大人了嗎</h1>\n      <p class=\"sd-art-lead\">原來有些遠方 不需要買機票就能抵達</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary01_flowers_cake.jpg\" alt=\"白色花叢佈置的房間裡 兩個人捧著一個白色的蛋糕\">\n      <figcaption class=\"sd-art-cap\">白色的花叢裡 捧著蛋糕的午後</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>仁川的盛夏 我們搬到了位於富平區的新家</p>\n      <p>向來喜歡探索陌生街道的我 決定搭著公車到附近的圖書館看看 那是一間兒童專用圖書館 收藏了許多可愛的繪本</p>\n      <p>在書海裡隨手挑了一本畫風很喜歡的書 仔細一看 才發現竟然是台灣作者的作品</p>\n      <p>明明是第一次見面 卻有種在茫茫人海裡與誰重逢的感覺</p>\n      <p>我捨不得太快將它讀完 一頁一頁慢慢翻閱著 那些被畫進繪本裡的尋常風景 竟然都是我這些年最想念的東西</p>\n      <p>印象最深刻的是作者搭乘高鐵回到家鄉的那一頁</p>\n      <p>望著那幅插畫 忽然想起了很久以前的自己</p>\n      <p>原來 我已經離開那個曾經與外婆一起生活的海口鄉下十幾年了</p>\n      <p>有時候覺得時間過得很慢 有時候卻又覺得 這十幾年彷彿只是在一個不經意的瞬間就過去了</p>\n      <p>如今的我在韓國生活 經營著自己的服飾品牌</p>\n      <p>這是童年時的我從未想像過的遠方</p>\n      <p>如果那時候有人告訴我 長大以後會在一個說著不同語言的國家生活 擁有自己的家庭與事業 我大概很難想像那究竟是什麼樣的日子吧</p>\n      <p>回頭看看這些年的人生 像是一場捨不得結束的電影 雖然也有過不太愉快的情節 卻經歷了許多令自己動容的美好時刻</p>\n      <p>坐在仁川的兒童圖書館裡 心中淡淡浮現出一個問題</p>\n      <p>我成為自己喜歡的大人了嗎</p>\n      <p>想了一會兒 我想答案應該是肯定的</p>\n      <p>曾經聽朋友說 人到了三十歲以後 個性大概也就定型了 往後很難再有太大的改變</p>\n      <p>聽完這句話 其實有些害怕</p>\n      <p>我很怕自己有一天會變成那種滿口大道理 卻不願意好好聽別人說話的大人 也害怕隨著年紀增長 愈來愈相信自己的經驗 最後只願意接受與自己相同的想法</p>\n      <p>大概也是因為這樣 我開始讀了很多書</p>\n      <p>繪本 散文 小說 心理學 偶爾也讀一些韓文書 並沒有特別規定自己應該讀些什麼 只要是感興趣的 就想拿起來看看</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">我喜歡閱讀時那種<br class=\"sd-br-m\">暫時離開自己人生的感覺</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>有時候跟著作者回到他小時候生活的村莊 有時候走進一個與自己的生活毫無交集的人的內心</p>\n      <p>也會讀到一些與自己截然不同的想法</p>\n      <p>起初或許不太能理解 讀著讀著 卻又開始好奇 究竟是什麼樣的人生經歷 讓他成為了這樣的一個人呢</p>\n      <p>每次讀完一本書 都會再次感受到世界是如此浩大 而自己所認識的世界 其實還很小</p>\n      <p>我很喜歡這樣的感覺</p>\n      <p>即使生活在同一座城市 每天過著差不多的日子 也依然可以透過文字 到很遠很遠的地方旅行</p>\n      <p>至於三十歲以後的自己究竟會成為什麼樣的人 我還不太清楚</p>\n      <p>只是希望到了四十歲 五十歲 甚至更老的時候 我依然會對陌生的事物感到好奇 依然願意聽一個與自己想法不同的人把話說完</p>\n      <p>也希望自己永遠不會因為已經知道了一些事情 就失去繼續認識世界的興趣</p>\n      <p>那個夏天 我不過是搭了一趟公車 到附近的兒童圖書館看看書 卻透過一本繪本 回到了離開十幾年的故鄉</p>\n      <p>原來有些遠方 不需要買機票就能抵達</p>\n      <p>往後也想繼續讓文字帶著自己去旅行</p>\n      <p>期許每一次回到現實世界的時候 都能比出發以前再溫柔一點</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/seoul-diary\">← 回到 Seoul Diary</a>\n        <a href=\"/pages/diary-02\">下一篇 每個人都是好不容易才走到今天的啊 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D2_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Seoul Diary</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026 12 12  SEOUL  DIARY 02<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">每個人都是好不容易<br class=\"sd-br-m\">才走到今天的啊</h1>\n      <p class=\"sd-art-lead\">我們都有著不同程度的孤獨</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary02_airplane_sunset.jpg\" alt=\"飛機窗外的雲海 天邊透著微亮的光\">\n      <figcaption class=\"sd-art-cap\">飛機窗外 雲海與天邊微亮的光</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>今天先生開著車 在仁川回家的路上 我望著車窗外閃爍的霓虹燈 忽然想起了小時候的自己</p>\n      <p>大概是從小學六年級開始吧 我經常坐在媽媽和繼父的車子後座 望著夜晚的街道出神 不知道為什麼 那些在黑暗中不斷向後退去的燈光 總會使我感到特別孤單 也特別想念些什麼</p>\n      <p>至於想念的是什麼 直到現在 我好像也說不清楚</p>\n      <p>那時候的我還很小 卻已經有了許多不知道該如何向大人解釋的心情 青春期的我習慣將自己關在一個孤獨的世界裡 固執地認為 這個世界上大概沒有人能夠真正理解我</p>\n      <p>現在想想 那時候的自己其實也不太了解自己 卻那麼渴望被另一個人理解</p>\n      <p>後來長大了 來到韓國生活 離開台灣的時間愈長 愈是留戀故鄉的語言 以前隨處都能聽見 甚至不曾特別珍惜的中文 到了異鄉 竟然成了一種令人懷念的東西</p>\n      <p>也是在這樣的日子裡 我漸漸愛上了閱讀</p>\n      <p>我很喜歡讀一個人寫下的文字 無論是他親身經歷的故事 對人生的看法 或是某個只存在於他腦海中的世界 我都願意花上很長的時間 慢慢地聽他說</p>\n      <p>有時候讀著讀著 會忘記自己其實與作者素不相識</p>\n      <p>我們可能出生在不同的年代 生活在不同的國家 說著不同的語言 甚至不曾有機會活在同一個時空裡 然而 當我讀到某些句子的時候 卻會有一種奇妙的熟悉感 原來在那麼遙遠的地方 也曾經有人和我有過相似的心情</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">閱讀對我而言 像是與世界各地的人<br class=\"sd-br-m\">進行一場又一場漫長的談話</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>我喜歡聽他們說起自己的童年 說起愛過的人 說起那些曾經令他們困惑 難過 甚至到了很老的年紀也依然無法想明白的事情</p>\n      <p>慢慢地 我發現自己好像沒有想像中那麼孤單</p>\n      <p>原來在這個如此廣大的星球上 存在著許多與我相似的靈魂 我們各自生活在不同的角落 曾經在某個夜晚感到寂寞 也曾經以為自己的心情是無法被任何人理解的</p>\n      <p>到了某個年紀才逐漸明白 原來每個人都有著不同程度的孤獨 只是有些人擅長說出來 有些人不太擅長 而有些人或許連自己也沒有察覺</p>\n      <p>不知道從什麼時候開始 我看待他人的眼光也因此變得溫柔了一些</p>\n      <p>在街上看見陌生人的時候 偶爾會忍不住想像 他曾經過著什麼樣的生活呢 小時候的他是什麼模樣 有沒有一段很想念的時光 又曾經歷過多少不為人知的挫折與失落 才成為今天站在我眼前的這個人</p>\n      <p>當然 我永遠不會知道那些問題的答案</p>\n      <p>但光是想到每個人都有一段我所不知道的人生 就覺得很難再輕易地評斷一個人</p>\n      <p>我的世界也因此不再只有我自己</p>\n      <p>今晚 坐在先生開著的車裡 望著仁川夜晚的街道 我又想起了那個坐在媽媽和繼父車子後座的小女孩</p>\n      <p>相隔了將近二十年 我依然喜歡望著夜晚的燈光出神 只是如今的我 除了想起自己的往事 也會好奇那些亮著燈的窗戶裡 住著什麼樣的人</p>\n      <p>他們今天過得好嗎 有沒有遇到什麼值得高興的事情 此刻是不是也正想念著某個人</p>\n      <p>想到這裡 忽然覺得這座城市也沒有那麼陌生了</p>\n      <p>每個人都是好不容易才走到今天的啊</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/diary-01\">← 上一篇 我成為自己喜歡的大人了嗎</a>\n        <a href=\"/pages/diary-03\">下一篇 喜歡自己，是一生的溫柔練習 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var D3_HTML = "<main class=\"sd-article-page\">\n  <article class=\"sd-sheet\">\n\n    <nav class=\"sd-art-nav\" aria-label=\"日誌導覽\">\n      <a href=\"/pages/seoul-diary\">← Seoul Diary</a>\n      <a class=\"sd-art-brand\" href=\"/pages/seoul-diary\">Roaming</a>\n      <a href=\"/\">Roaming.tw</a>\n    </nav>\n\n    <header class=\"sd-art-head\">\n      <p class=\"sd-art-meta\">2026.12.22  DIARY 03<span class=\"sd-cat\">首爾日常 Daily</span></p>\n      <h1 class=\"sd-art-title\">喜歡自己，<br class=\"sd-br-m\">是一生的溫柔練習</h1>\n      <p class=\"sd-art-lead\">此刻的我們，就很好</p>\n    </header>\n\n    <figure class=\"sd-art-hero\">\n      <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/seoul-diary/img/diary03_laptop_sofa.jpg\" alt=\"暖黃壁燈下 沙發旁的圓桌上放著一台筆電 螢幕裡是滿滿的穿搭照片\">\n      <figcaption class=\"sd-art-cap\">暖黃燈光下 沙發旁的小圓桌與筆電</figcaption>\n    </figure>\n\n    <div class=\"sd-prose\">\n      <p>昨天深夜 我忽然想起一件事</p>\n      <p>在設計衣服的過程中 我越來越深刻地感受到 每個女孩都有著各自不同的美麗</p>\n      <p>二十幾歲的我 曾經很執著於成為理想中的自己</p>\n      <p>我有著偏圓潤的身形 肉肉的小腿 不太明顯的腰線 以及一個圓圓的小肚子</p>\n      <p>那時候的我總覺得 等自己再瘦一點 再漂亮一點 就能更喜歡自己了</p>\n      <p>好像幸福總是在某個遙遠的地方 而我必須不停地往前走 才能抵達那裡</p>\n      <p>可是 如果人生一直在追求尚未擁有的東西 我們又該在什麼時候 好好享受此刻擁有的一切呢？</p>\n      <p>到了三十歲 我開始慢慢學習接受自己</p>\n      <p>偶爾照著鏡子 也會覺得肉肉的小腿其實很可愛 圓圓的小肚子也沒有什麼不好 那些曾經想要改變的地方 原來也構成了我身上溫柔而柔和的氣質</p>\n      <p>我不再急著把自己變成另一個人</p>\n      <p>人真的很神奇</p>\n      <p>當妳開始接納自己 妳會越來越喜歡現在的模樣 而那份從心底生長出來的喜歡 也會慢慢變成一種溫柔的力量 流向身邊的人</p>\n      <p>這也是現在的我 在設計衣服時想傳遞的心意</p>\n      <p>不是讓每個女孩穿上衣服後 都成為同一種美麗的樣子 而是希望不同身形 不同氣質的女孩 都能找到屬於自己的美麗</p>\n    </div>\n\n    <blockquote class=\"sd-quote\">衣服應該去擁抱我們的身體<br class=\"sd-br-m\">而不是讓我們努力成為適合那件衣服的人</blockquote>\n\n    <div class=\"sd-prose\">\n      <p>其實 生活中有好多被我們習以為常的小小奇蹟</p>\n      <p>能夠在清晨醒來 吃著自己喜歡的食物 用眼睛欣賞這個美麗的世界 感受陽光落在身上的溫度</p>\n      <p>光是能夠這樣平凡地生活 就已經是一件多麼珍貴的事</p>\n      <p>所以 親愛的女孩</p>\n      <p>不必等到成為更好的自己 才允許自己感到幸福</p>\n      <p>願妳慢慢喜歡上現在的自己 也慢慢喜歡上這個世界原本的樣子</p>\n      <p>我們不必抵達某個遙遠的地方 才值得被愛</p>\n      <p>此刻的我們 就很好</p>\n    </div>\n\n    <footer class=\"sd-art-foot\">\n      <p class=\"sd-art-sign\">With love from Seoul,<br>Nari</p>\n      <p class=\"sd-art-byline\">Nari</p>\n      <div class=\"sd-art-endrule\" aria-hidden=\"true\"></div>\n      <nav class=\"sd-art-navbottom\" aria-label=\"日誌翻頁\">\n        <a href=\"/pages/diary-02\">← 上一篇 每個人都是好不容易才走到今天的啊</a>\n        <a href=\"#\" id=\"sd-next\">下一篇 最近陪伴我的幾本書 →</a>\n      </nav>\n    </footer>\n\n  </article>\n</main>";
  var SIDEBAR_HTML = "<li class=\"List-item MenuPanel-nestedList sl-dropdown depth-0 sd-menu-li\" id=\"main-menu-list-seoul-diary\"><a class=\"Label sd-menu-link\" href=\"/pages/seoul-diary\" target=\"_self\"><span class=\"sd-menu-en\">Seoul Diary</span><span class=\"sd-menu-sep\">｜</span><span class=\"sd-menu-zh\">首爾日和</span></a></li>";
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

  var isDiaryPage = (path === '/pages/seoul-diary' || path === '/pages/diary-01' || path === '/pages/diary-02' || path === '/pages/diary-03');
  var isHome = (path === '/' || path === '');

  if (isDiaryPage) {
    document.body.classList.add('sd-diary-live');
    var which = path === '/pages/seoul-diary' ? 'col' : (path === '/pages/diary-01' ? 'd1' : (path === '/pages/diary-02' ? 'd2' : 'd3'));
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      var ok = false;
      try {
        if (which === 'col') { ok = renderDiary(COL_BAR_HTML + COL_HTML + COL_TOAST_HTML); if (ok) initColumn(); }
        else if (which === 'd1') { ok = renderDiary(D1_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else if (which === 'd2') { ok = renderDiary(D2_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
        else { ok = renderDiary(D3_HTML + ART_TOAST_HTML); if (ok) initArticle(); }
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
