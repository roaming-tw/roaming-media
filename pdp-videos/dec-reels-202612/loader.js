/* ===== RM Dec Reels Motion Loader v2 (2026-12-27) =====
   GTM-KVG9GBWL｜GTM 自訂 HTML 標籤「RM - Dec Reels Motion Loader (v1)」（tag 58）載入
   觸發條件：Roaming 商品頁 (/products/)
   v1（GTM v71）→ v2 追加（同一個 loader、0 額外 GTM tag）：
     A) J261272 Aurelian（PID 6b30a5af1c7ea9092acb618a／slug aurelian-fox-fur-down-jacket）
        商品描述內預留的 LOOKBOOK MOTION 佔位區塊 → 隱藏，原位換成 3 支舊狐狸毛影片
        （2025／2022 雪地實測／2022 熱銷百件）直向 Lookbook Motion，Cormorant Garamond Italic 標題＋小標
     B) D261251 Hepburn（PID 696f5b0e1247703d4953242e）→ #13 開箱 Reel，緊接在既有 FITTING CLIP（tag 40）後面
   其餘 12 個已上架 12 月 SKU（PID → 13 支 Reels）行為不變：插在 .ProductDetail-additional-content 最上方
   命名空間 rm-dr（不碰 tag 40 的 rm-fit／#rm-fitting-clip） */
(function () {
  'use strict';
  if (window.__rmDrBooted) return;
  window.__rmDrBooted = true;

  var B = 'https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/pdp-videos/dec-reels-202612/';
  var BA = 'https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/pdp-videos/j261272-aurelian/';
  var AU_PID = '6b30a5af1c7ea9092acb618a';
  var AU_SLUG = 'aurelian-fox-fur-down-jacket';
  var FIT_PID = '696f5b0e1247703d4953242e';
  var M = {
    '6b0d3e574df6923474ba6443': ['01_DgZ9zcHT94O_SE261201-SK261201'],
    '6b0e5c82c14e77001f686811': ['01_DgZ9zcHT94O_SE261201-SK261201'],
    '6b0e59e21fefbe41eb4d62f1': ['02_DgeK-hQzDUX_J261205'],
    '6b0e5aea702bed97cdc7503b': ['03_DgkSXVyTsGz_J261206'],
    '6b1ce530e3c3bbe016402f40': ['05_Dg1JOCZTVsS_T261251', '08_Dg9lGSvziAM_T261251-J261257'],
    '6b210122a33b06719ee60bd5': ['08_Dg9lGSvziAM_T261251-J261257'],
    '6b20f29dc104b6c29ef19cf8': ['06_Dg4vxJ3T7wA_K261253', '11_DhEz2-LBjww_K261253'],
    '6b20f475d2e057e8728c65a4': ['07_Dg61vULzsL4_K261254', '09_Dg_hJ8gzThS_T261254-K261254', '12_DhHfqQ0TT7c_T261254-K261254'],
    '6b20ea84c2c7eec82ddd0177': ['09_Dg_hJ8gzThS_T261254-K261254', '12_DhHfqQ0TT7c_T261254-K261254'],
    '6b20e8626a6da83f80ec40cc': ['10_DhCucBVzkTb_T261253'],
    '6949f70bbdb01c01d4602caf': ['14_DhKpzNghZLn_K261258'],
    '6b20fc6ac434d7dff6869989': ['16_DhMf5NTBiAd_J261253']
  };
  /* D261251 Hepburn：只放 #13 開箱 Reel（#17 抽獎櫥窗不放），排在既有 FITTING CLIP 後面 */
  var FIT_LIST = ['13_DhJ2o87HXe0_D261251'];
  /* J261272 Aurelian：① ③ ④（② Cz-PgPNP_IN 不放） */
  var AU = [
    ['01_DRUIDSckwxx', '2025 Seoul Winter'],
    ['02_CmtPGbkLbKx', 'Snow Test · -3°C'],
    ['03_CmoZ20tuYG-', 'Bestseller Story']
  ];
  var SID = 'rm-dr-motion';

  var CSS =
    '.rm-dr{display:block;width:100%;margin:0;padding:30px 0 26px;background:transparent;text-align:center;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}' +
    '.rm-dr *,.rm-dr *::before,.rm-dr *::after{box-sizing:border-box}' +
    '#rm-dr-motion .rm-dr__cap{margin:0 0 18px!important;padding:0!important;font-family:"Cormorant Garamond",Georgia,"Times New Roman",serif!important;font-weight:300!important;font-size:11px!important;line-height:1!important;letter-spacing:.38em!important;text-indent:.38em!important;color:#8F7D72!important;text-transform:uppercase!important;white-space:nowrap!important}' +
    '.rm-dr__stage{width:100%;max-width:480px;margin:0 auto;padding:0;line-height:0}' +
    '.rm-dr__stage+.rm-dr__stage{margin-top:12px}' +
    '.rm-dr__video{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover;background:#F4F2EE;border:0;outline:0;margin:0 auto;padding:0;border-radius:0;pointer-events:none}' +
    '.rm-dr__video::-webkit-media-controls{display:none!important}' +
    '.rm-dr__video::-webkit-media-controls-start-playback-button{display:none!important;-webkit-appearance:none}' +
    /* J261272 Aurelian：奶油紙底＋法式斜體 Cormorant Garamond Italic */
    '.rm-dr-hide{display:none!important}' +
    '#rm-dr-motion.rm-dr--au{background:#F4F2EE;padding:56px 0 52px}' +
    '#rm-dr-motion.rm-dr--au .rm-dr__title{margin:0 0 16px!important;padding:0!important;font-family:"Cormorant Garamond",Georgia,"Times New Roman",serif!important;font-style:italic!important;font-weight:500!important;font-size:32px!important;line-height:1.15!important;letter-spacing:.01em!important;color:#4E433B!important}' +
    '.rm-dr--au .rm-dr__rule{display:block;width:26px;height:1px;background:#968F70;margin:0 auto 30px}' +
    '.rm-dr--au .rm-dr__stage+.rm-dr__stage{margin-top:44px}' +
    '.rm-dr--au .rm-dr__note{margin:15px 0 0;padding:0;font-family:"Cormorant Garamond",Georgia,"Times New Roman",serif;font-style:italic;font-weight:500;font-size:16px;line-height:1.6;letter-spacing:.14em;text-indent:.14em;color:#8F7D72;white-space:nowrap}' +
    '@media (min-width:768px){.rm-dr{padding:32px 0 28px}#rm-dr-motion .rm-dr__cap{font-size:12px!important}#rm-dr-motion.rm-dr--au .rm-dr__title{font-size:36px!important}.rm-dr--au .rm-dr__note{font-size:17px}}';

  function relPid() {
    var rel = document.querySelector('lazyload-related-products[data-page-type="product_detail"]');
    return rel ? rel.getAttribute('data-product-id') : null;
  }

  function isAuPath() {
    return location.pathname.indexOf(AU_SLUG) !== -1;
  }

  /* 'au' | 'fit' | 'std' | null（DOM 尚未就緒）| false（不是目標頁） */
  function mode() {
    if (location.pathname.indexOf('/products/') !== 0) return false;
    var id = relPid();
    if (id === AU_PID || isAuPath()) return 'au';
    if (id === FIT_PID) return 'fit';
    if (id === null) return null;
    if (Object.prototype.hasOwnProperty.call(M, id)) return 'std';
    return false;
  }

  function addStyle() {
    if (document.getElementById('rm-dr-css')) return;
    var st = document.createElement('style');
    st.id = 'rm-dr-css';
    st.type = 'text/css';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
  }

  function ensureFonts() {
    if (document.getElementById('rm-dr-fonts')) return;
    var l = document.createElement('link');
    l.id = 'rm-dr-fonts';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,500&display=swap';
    (document.head || document.documentElement).appendChild(l);
  }

  function kick(v) {
    try {
      if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    } catch (e) {}
  }

  function bind(v) {
    if (v.__rmDrB) return;
    v.__rmDrB = 1;
    v.muted = true;
    v.addEventListener('loadeddata', function () { kick(v); });
    v.addEventListener('canplay', function () { kick(v); });
    if (window.IntersectionObserver) {
      try {
        var ob = new IntersectionObserver(function (es) {
          for (var i = 0; i < es.length; i++) { if (es[i].isIntersecting) kick(es[i].target); }
        }, { rootMargin: '400px 0px' });
        ob.observe(v);
      } catch (e) {}
    }
  }

  function playAll() {
    var vs = document.querySelectorAll('#rm-dr-motion video');
    for (var i = 0; i < vs.length; i++) { bind(vs[i]); vs[i].muted = true; kick(vs[i]); }
  }

  function html(list) {
    var h = '<div class="rm-dr__cap">Lookbook Motion</div>';
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      h += '<div class="rm-dr__stage"><video class="rm-dr__video" autoplay muted loop playsinline webkit-playsinline preload="auto"' +
        ' poster="' + B + s + '_poster.jpg" width="720" height="1280"' +
        ' style="width:100%;height:auto;display:block;object-fit:cover;border-radius:0;margin:0 auto;background:#F4F2EE"' +
        ' disablepictureinpicture disableremoteplayback tabindex="-1" aria-label="LOOKBOOK MOTION">' +
        '<source src="' + B + s + '_720p.mp4" type="video/mp4"></video></div>';
    }
    return h;
  }

  function htmlAu() {
    var h = '<div class="rm-dr__title">Lookbook Motion</div><span class="rm-dr__rule" aria-hidden="true"></span>';
    for (var i = 0; i < AU.length; i++) {
      var s = AU[i][0], t = AU[i][1];
      h += '<div class="rm-dr__stage"><video class="rm-dr__video" autoplay muted loop playsinline webkit-playsinline preload="auto"' +
        ' poster="' + BA + s + '_poster.jpg" width="720" height="1280"' +
        ' style="width:100%;height:auto;display:block;object-fit:cover;border-radius:0;margin:0 auto;background:#F4F2EE"' +
        ' disablepictureinpicture disableremoteplayback tabindex="-1" aria-label="Lookbook Motion — ' + t + '">' +
        '<source src="' + BA + s + '_720p.mp4" type="video/mp4"></video>' +
        '<div class="rm-dr__note">' + t + '</div></div>';
    }
    return h;
  }

  function makeSec(cls, inner, label) {
    var sec = document.createElement('section');
    sec.className = cls;
    sec.id = SID;
    sec.setAttribute('aria-label', label || 'LOOKBOOK MOTION');
    sec.innerHTML = inner;
    return sec;
  }

  /* 既有 12 個 12 月 SKU：插在 .ProductDetail-additional-content 最上方（與 v1 相同） */
  function buildStd(id) {
    var list = Object.prototype.hasOwnProperty.call(M, id) ? M[id] : null;
    if (!list) return true;
    if (document.getElementById(SID)) return true;
    var box = document.querySelector('.ProductDetail-additional-content');
    if (!box) return false;
    addStyle();
    var sec = makeSec('rm-dr', html(list));
    box.insertBefore(sec, box.firstChild);
    playAll();
    return true;
  }

  /* D261251 Hepburn：緊接在 tag 40 的 #rm-fitting-clip 後面（等它先出現；10 秒後仍無才退回置頂） */
  function buildFit(fallback) {
    var box = document.querySelector('.ProductDetail-additional-content');
    if (!box) return false;
    var fit = document.getElementById('rm-fitting-clip');
    var cur = document.getElementById(SID);
    if (!fit) {
      if (!fallback) return false;
      if (cur) return true;
      addStyle();
      var s0 = makeSec('rm-dr', html(FIT_LIST));
      box.insertBefore(s0, box.firstChild);
      playAll();
      return true;
    }
    if (cur) {
      if (fit.nextElementSibling !== cur) fit.parentNode.insertBefore(cur, fit.nextSibling);
      return true;
    }
    addStyle();
    var sec = makeSec('rm-dr', html(FIT_LIST));
    fit.parentNode.insertBefore(sec, fit.nextSibling);
    playAll();
    return true;
  }

  /* J261272 Aurelian：隱藏描述內預留的 LOOKBOOK MOTION 佔位區塊，原位放 3 支影片 */
  function findPlaceholder(dc) {
    var kids = dc.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.id === SID) continue;
      if (el.tagName === 'DIV' && /LOOKBOOK\s*MOTION/i.test(el.textContent || '')) return el;
    }
    return null;
  }

  function buildAu() {
    var dc = document.querySelector('.ProductDetail-description-content');
    if (!dc) return false;
    var ph = findPlaceholder(dc);
    if (ph && (' ' + ph.className + ' ').indexOf(' rm-dr-hide ') < 0) {
      ph.className = (ph.className ? ph.className + ' ' : '') + 'rm-dr-hide';
    }
    var cur = document.getElementById(SID);
    if (cur) {
      if (!dc.contains(cur)) {
        if (cur.parentNode) cur.parentNode.removeChild(cur);
        cur = null;
      } else {
        if (ph && cur.nextSibling !== ph) dc.insertBefore(cur, ph);
        return true;
      }
    }
    addStyle();
    ensureFonts();
    var sec = makeSec('rm-dr rm-dr--au', htmlAu(), 'Lookbook Motion');
    if (ph) {
      dc.insertBefore(sec, ph);
    } else {
      /* 佔位區塊被拿掉時的備援：放在封面卡（第一個含 img 的 div）後面 */
      var cover = null, k = dc.children;
      for (var i = 0; i < k.length; i++) {
        if (k[i].tagName === 'DIV' && k[i].querySelector('img')) { cover = k[i]; break; }
      }
      if (cover && cover.nextSibling) dc.insertBefore(sec, cover.nextSibling);
      else if (cover) dc.appendChild(sec);
      else dc.insertBefore(sec, dc.firstChild);
    }
    playAll();
    return true;
  }

  function build(fallback) {
    var md;
    try { md = mode(); } catch (e) { return false; }
    if (md === false) return true;
    if (md === null) return false;
    if (md === 'au') return buildAu();
    if (md === 'fit') return buildFit(!!fallback);
    return buildStd(relPid());
  }

  var n = 0;
  var timer = setInterval(function () {
    n++;
    var ok = false;
    try { ok = build(n >= 40); } catch (e) {}
    if (ok || n >= 120) clearInterval(timer);
  }, 250);
  try { if (build(false)) clearInterval(timer); } catch (e) {}

  /* SHOPLINE Angular 若重繪描述內容 → 每 1000ms 輕量補回 */
  setInterval(function () {
    try {
      var md = mode();
      if (md === 'au') buildAu();
      else if (md === 'fit') buildFit(!document.getElementById(SID));
      else if (md === 'std') {
        var id = relPid();
        if (id && Object.prototype.hasOwnProperty.call(M, id) && !document.getElementById(SID)) buildStd(id);
      }
    } catch (e) {}
  }, 1000);
})();
