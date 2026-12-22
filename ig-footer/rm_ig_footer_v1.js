(function(){
  'use strict';
  /* Roaming homepage IG 6-grid footer — live JS v1 (GTM v55, 2026-12-22)
     · homepage only (pathname '/' or '')
     · inserts <section id="rm-instagram"> right before #Footer, i.e. right after Seoul Diary
     · 6 real @roaming.tw posts (2026-12-18 ~ 12-22), images hosted on jsDelivr (no IG CDN signed urls)
  */
  if (window.__rmIgFooterBooted) return;

  var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
  if (path !== '/') return;

  window.__rmIgFooterBooted = true;

  var SECTION_HTML = "<section class=\"rm-ig\" id=\"rm-instagram\" aria-labelledby=\"rm-ig-title\">\n  <div class=\"rm-ig-inner\">\n\n    <header class=\"rm-ig-head\">\n      <p class=\"rm-ig-eyebrow\">INSTAGRAM</p>\n      <h2 class=\"rm-ig-title\" id=\"rm-ig-title\">@ROAMING.TW</h2>\n      <p class=\"rm-ig-sub\">在 Instagram 一起遇見 Roaming 的日常與新品 <span class=\"rm-ig-sub-tail\">— 最新穿搭與消息搶先看</span></p>\n      <a class=\"rm-ig-textlink\" href=\"https://www.instagram.com/roaming.tw/\" target=\"_blank\" rel=\"noopener\">\n        追蹤 Instagram <span class=\"rm-arrow\" aria-hidden=\"true\">&rarr;</span>\n      </a>\n    </header>\n\n    <div class=\"rm-ig-rule\" aria-hidden=\"true\"></div>\n\n    <ul class=\"rm-ig-grid\">\n      <!-- 01 · 2026-12-22 · Reel（시리즈） -->\n      <li class=\"rm-ig-tile\" data-type=\"reel\">\n        <a href=\"https://www.instagram.com/roaming.tw/reel/DhPC56rz_Op/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"Reel：奶呼呼的冬日連帽針織外套穿搭（2026.12.22）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_01_DhPC56rz_Op.jpg\" alt=\"奶呼呼的冬日連帽針織外套穿搭 Reel 封面\" style=\"object-position:50% 0%\">\n          <span class=\"rm-ig-pill\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 8 10\" aria-hidden=\"true\"><path d=\"M0 0l8 5-8 5z\"/></svg>REELS\n          </span>\n          <span class=\"rm-ig-badge\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.2\" y=\"3.2\" width=\"17.6\" height=\"17.6\" rx=\"5\"/><path d=\"M3.6 8.6h16.8M8.4 3.8l2.4 4.8M14 3.8l2.4 4.8\"/><path d=\"M10.4 12.1v5.1l4.4-2.55z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n          </span>\n        </a>\n      </li>\n\n      <!-- 02 · 2026-12-21 · Reel -->\n      <li class=\"rm-ig-tile\" data-type=\"reel\">\n        <a href=\"https://www.instagram.com/roaming.tw/reel/DhMf5NTBiAd/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"Reel：#抽新年禮物 冬日奶油色穿搭（2026.12.21）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_02_DhMf5NTBiAd.jpg\" alt=\"冬日奶油色穿搭 Reel 封面\" style=\"object-position:50% 45%\">\n          <span class=\"rm-ig-pill\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 8 10\" aria-hidden=\"true\"><path d=\"M0 0l8 5-8 5z\"/></svg>REELS\n          </span>\n          <span class=\"rm-ig-badge\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.2\" y=\"3.2\" width=\"17.6\" height=\"17.6\" rx=\"5\"/><path d=\"M3.6 8.6h16.8M8.4 3.8l2.4 4.8M14 3.8l2.4 4.8\"/><path d=\"M10.4 12.1v5.1l4.4-2.55z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n          </span>\n        </a>\n      </li>\n\n      <!-- 03 · 2026-12-20 · Reel -->\n      <li class=\"rm-ig-tile\" data-type=\"reel\">\n        <a href=\"https://www.instagram.com/roaming.tw/reel/DhJ2o87HXe0/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"Reel：法式白雪公主洋裝開箱（2026.12.20）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_03_DhJ2o87HXe0.jpg\" alt=\"法式白雪公主洋裝開箱 Reel 封面\" style=\"object-position:50% 0%\">\n          <span class=\"rm-ig-pill\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 8 10\" aria-hidden=\"true\"><path d=\"M0 0l8 5-8 5z\"/></svg>REELS\n          </span>\n          <span class=\"rm-ig-badge\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.2\" y=\"3.2\" width=\"17.6\" height=\"17.6\" rx=\"5\"/><path d=\"M3.6 8.6h16.8M8.4 3.8l2.4 4.8M14 3.8l2.4 4.8\"/><path d=\"M10.4 12.1v5.1l4.4-2.55z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n          </span>\n        </a>\n      </li>\n\n      <!-- 04 · 2026-12-19 · 輪播貼文 -->\n      <li class=\"rm-ig-tile\" data-type=\"post\">\n        <a href=\"https://www.instagram.com/roaming.tw/p/DhIGH95E1FO/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"貼文：冬日溫柔針織斗篷穿搭（2026.12.19）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_04_DhIGH95E1FO.png\" alt=\"冬日溫柔針織斗篷穿搭 貼文封面\" style=\"object-position:50% 50%\">\n          <span class=\"rm-ig-badge rm-ig-badge--arrow\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M9.5 7H17v7.5\"/></svg>\n          </span>\n        </a>\n      </li>\n\n      <!-- 05 · 2026-12-19 · Reel -->\n      <li class=\"rm-ig-tile\" data-type=\"reel\">\n        <a href=\"https://www.instagram.com/roaming.tw/reel/DhHfqQ0TT7c/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"Reel：軟糯針織外套開箱（2026.12.19）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_05_DhHfqQ0TT7c.jpg\" alt=\"軟糯針織外套開箱 Reel 封面\" style=\"object-position:50% 0%\">\n          <span class=\"rm-ig-pill\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 8 10\" aria-hidden=\"true\"><path d=\"M0 0l8 5-8 5z\"/></svg>REELS\n          </span>\n          <span class=\"rm-ig-badge\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.2\" y=\"3.2\" width=\"17.6\" height=\"17.6\" rx=\"5\"/><path d=\"M3.6 8.6h16.8M8.4 3.8l2.4 4.8M14 3.8l2.4 4.8\"/><path d=\"M10.4 12.1v5.1l4.4-2.55z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n          </span>\n        </a>\n      </li>\n\n      <!-- 06 · 2026-12-18 · 輪播貼文 -->\n      <li class=\"rm-ig-tile\" data-type=\"post\">\n        <a href=\"https://www.instagram.com/roaming.tw/p/DhFrTc8E5cK/\" target=\"_blank\" rel=\"noopener\"\n           aria-label=\"貼文：敏感肌毛衣怎麼挑？溫柔針織實穿推薦（2026.12.18）\">\n          <img src=\"https://cdn.jsdelivr.net/gh/roaming-tw/roaming-media@main/ig-footer/ig_06_DhFrTc8E5cK.png\" alt=\"敏感肌毛衣怎麼挑？溫柔針織實穿推薦 貼文封面\" style=\"object-position:50% 60%\">\n          <span class=\"rm-ig-badge rm-ig-badge--arrow\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M9.5 7H17v7.5\"/></svg>\n          </span>\n        </a>\n      </li>\n    </ul>\n\n    <div class=\"rm-ig-foot\">\n      <span class=\"rm-ig-handle\">@roaming.tw</span>\n      <a class=\"rm-ig-btn\" href=\"https://www.instagram.com/roaming.tw/\" target=\"_blank\" rel=\"noopener\">\n        追蹤 Instagram <span class=\"rm-arrow\" aria-hidden=\"true\">&rarr;</span>\n      </a>\n    </div>\n\n    <p class=\"rm-ig-tags\">#roamingtw&nbsp;&nbsp;#首爾穿搭&nbsp;&nbsp;#法式溫柔</p>\n\n  </div>\n</section>";

  function alreadyThere(){
    return !!document.getElementById('rm-instagram');
  }

  function place(){
    if (alreadyThere()) return true;
    var footer = document.getElementById('Footer');
    if (!footer || !footer.parentNode) return false;
    var sd = document.getElementById('seoul-diary');
    if (sd) {
      /* right after Seoul Diary (= right before #Footer) */
      footer.insertAdjacentHTML('beforebegin', SECTION_HTML);
      return alreadyThere();
    }
    return false;
  }

  function placeBeforeFooter(){
    if (alreadyThere()) return true;
    var footer = document.getElementById('Footer');
    if (!footer || !footer.parentNode) return false;
    footer.insertAdjacentHTML('beforebegin', SECTION_HTML);
    return alreadyThere();
  }

  function ensureOrder(){
    /* if Seoul Diary arrived after our fallback insert, move our section to sit right after it */
    var ig = document.getElementById('rm-instagram');
    var footer = document.getElementById('Footer');
    var sd = document.getElementById('seoul-diary');
    if (!ig || !footer || !footer.parentNode) return;
    if (sd && ig.previousElementSibling !== sd) footer.parentNode.insertBefore(ig, footer);
  }

  var tries = 0;
  var tm = setInterval(function(){
    tries++;
    var ok = false;
    try { ok = place(); } catch (e) {}
    if (!ok && tries >= 75) { try { ok = placeBeforeFooter(); } catch (e) {} }
    if (ok) {
      clearInterval(tm);
      setTimeout(ensureOrder, 2500);
      setTimeout(ensureOrder, 6000);
      return;
    }
    if (tries >= 150) clearInterval(tm);
  }, 200);
})();
