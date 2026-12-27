/* ===== RM Dec Reels Motion Loader v1 (2026-12-27) =====
   GTM-KVG9GBWL 版本 71｜GTM 自訂 HTML 標籤「RM - Dec Reels Motion Loader (v1)」載入
   觸發條件：Roaming 商品頁 (/products/)
   12 個已上架 12 月 SKU（PID）→ 13 支 12 月 IG Reels（720p 靜音循環 MP4 + poster，jsDelivr）
   插在 .ProductDetail-additional-content 最上方（<ul> 實穿照清單之前）＝商品說明頂部
   命名空間 rm-dr（避免與 D261251 既有的 rm-fitting-clip／rm-fit 相撞）
   D261251（Hepburn）不在 MAP 內 → 此 loader 在該頁完全不動作 */
(function () {
  'use strict';
  if (window.__rmDrBooted) return;
  window.__rmDrBooted = true;

  var B = 'https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/pdp-videos/dec-reels-202612/';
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
    '@media (min-width:768px){.rm-dr{padding:32px 0 28px}#rm-dr-motion .rm-dr__cap{font-size:12px!important}}';

  function pid() {
    if (location.pathname.indexOf('/products/') !== 0) return false;
    var rel = document.querySelector('lazyload-related-products[data-page-type="product_detail"]');
    if (!rel) return null;
    return rel.getAttribute('data-product-id');
  }

  function addStyle() {
    if (document.getElementById('rm-dr-css')) return;
    var st = document.createElement('style');
    st.id = 'rm-dr-css';
    st.type = 'text/css';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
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

  function build() {
    var id;
    try { id = pid(); } catch (e) { return false; }
    if (id === false) return true;
    if (id === null) return false;
    var list = Object.prototype.hasOwnProperty.call(M, id) ? M[id] : null;
    if (!list) return true;
    if (document.getElementById(SID)) return true;
    var box = document.querySelector('.ProductDetail-additional-content');
    if (!box) return false;
    addStyle();
    var sec = document.createElement('section');
    sec.className = 'rm-dr';
    sec.id = SID;
    sec.setAttribute('aria-label', 'LOOKBOOK MOTION');
    sec.innerHTML = html(list);
    box.insertBefore(sec, box.firstChild);
    playAll();
    return true;
  }

  var n = 0;
  var timer = setInterval(function () {
    n++;
    var ok = false;
    try { ok = build(); } catch (e) {}
    if (ok || n >= 120) clearInterval(timer);
  }, 250);
  try { if (build()) clearInterval(timer); } catch (e) {}

  /* SHOPLINE Angular 若重繪描述內容 → 每 1000ms 輕量補回 */
  setInterval(function () {
    try {
      var id = pid();
      if (id && id !== false && Object.prototype.hasOwnProperty.call(M, id) && !document.getElementById(SID)) build();
    } catch (e) {}
  }, 1000);
})();
