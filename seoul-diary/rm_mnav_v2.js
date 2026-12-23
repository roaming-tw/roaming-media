(function () {
  'use strict';
  /* Roaming 手機版側欄 — 7 大主項＋點擊展開摺疊子選單（Accordion）（GTM v53, 2026-12-22）
     · 只在手機寬度（<=1023.98px）才會動 DOM；桌機版 header 與 #rm-dnav 完全不動
     · 非破壞式：不刪 Shopline 後台選單、不改原 15 項 DOM；只在 #MenuPanel 內
       .MenuPanel-mainMenu 前插入 <ul id="rm-mnav">，並以 html.rm-mnav-on 由 CSS 隱藏原主選單
     · 會員登入／註冊／訊息（MenuPanel-accountMenu、MenuPanel-othersMenu）完全不動
     · 7 大主項與電腦版 GTM v52 完全一致：
         BEST 30 / 48hr 快速出貨 / ROAMING（5 項，預設展開）/ OUTER 外套・大衣 /
         TOP & KNIT（2 項）/ DRESS & BOTTOM（2 項）/ ACC & GUIDE（3 項）
  */
  if (window.__rmMnavBooted) return;
  window.__rmMnavBooted = true;

  var BASE = 'https://www.roaming.tw';
  var NAV = [
    { label: 'BEST 30', href: BASE + '/categories/best' },
    { label: '48hr 快速出貨', href: BASE + '/categories/48h快速出貨⚡' },
    {
      label: 'ROAMING',
      open: true,
      children: [
        { label: 'Roaming Letters 來自首爾的信', href: '/pages/seoul-diary' },
        { label: 'MADE BY ROAMING', href: BASE + '/categories/rmade-自訂款系列' },
        { label: '1+1 BASIC ITEM', href: BASE + '/categories/𝟣𝟣-𝖡𝖠𝖲𝖨𝖢-𝖨𝖳𝖤𝖬' },
        { label: 'SEOUL NEW', href: BASE + '/categories/new-arrivals' },
        { label: 'ALL 全部商品', href: BASE + '/categories/𝖠𝖫𝖫⊹-࣪-˖-໒꒱' }
      ]
    },
    { label: 'OUTER 外套・大衣', href: BASE + '/categories/outer' },
    {
      label: 'TOP & KNIT',
      children: [
        { label: 'TOP 上衣・襯衫', href: BASE + '/categories/top' },
        { label: 'KNIT 針織・毛衣', href: BASE + '/categories/knit' }
      ]
    },
    {
      label: 'DRESS & BOTTOM',
      children: [
        { label: 'DRESS & SET 洋裝・套裝', href: BASE + '/categories/dress-set' },
        { label: 'BOTTOM 下身・褲裙', href: BASE + '/categories/bottom' }
      ]
    },
    {
      label: 'ACC & GUIDE',
      children: [
        { label: 'ACC & SHOES 配件・鞋襪', href: BASE + '/categories/acc-shoes' },
        { label: '選尺寸測驗', href: BASE + '/pages/find-your-size' },
        { label: '冬日風格選物', href: BASE + '/pages/find-your-look' }
      ]
    }
  ];

  var MQ = window.matchMedia ? window.matchMedia('(max-width: 1023.98px)') : null;
  function isMobile() { return !MQ || MQ.matches; }

  function setOpen(li, open, animate) {
    var btn = li.querySelector('button.rm-mnav__link');
    var panel = li.querySelector('.rm-mnav__panel');
    if (!panel) return;
    var was = li.classList.contains('is-open');
    if (open === was) return;
    if (open) {
      li.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (animate) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        panel.style.maxHeight = 'none';
      }
    } else {
      li.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (animate) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        void panel.offsetHeight;
        panel.style.maxHeight = '0px';
      } else {
        panel.style.maxHeight = '0px';
      }
    }
  }

  function closeOthers(except) {
    var root = document.getElementById('rm-mnav');
    if (!root) return;
    var items = root.querySelectorAll('.rm-mnav__item.is-open');
    for (var i = 0; i < items.length; i++) {
      if (items[i] === except) continue;
      setOpen(items[i], false, true);
    }
  }

  function build() {
    var mp = document.getElementById('MenuPanel');
    if (!mp) return false;
    var section = mp.querySelector('.MenuPanel-section');
    var mainMenu = mp.querySelector('.MenuPanel-mainMenu');
    if (!section || !mainMenu || !mainMenu.parentNode) return false;

    var ul = document.createElement('ul');
    ul.id = 'rm-mnav';
    ul.className = 'rm-mnav';
    ul.setAttribute('aria-label', 'Roaming 主選單');

    for (var i = 0; i < NAV.length; i++) {
      var it = NAV[i];
      var li = document.createElement('li');
      li.className = 'rm-mnav__item';
      if (it.children && it.children.length) {
        li.className += ' rm-mnav__item--has-sub';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rm-mnav__link rm-mnav__link--btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'rm-mnav-sub-' + i);
        var lbl = document.createElement('span');
        lbl.className = 'rm-mnav__label';
        lbl.appendChild(document.createTextNode(it.label));
        btn.appendChild(lbl);
        var ico = document.createElement('span');
        ico.className = 'rm-mnav__ico';
        ico.setAttribute('aria-hidden', 'true');
        btn.appendChild(ico);
        (function (host) {
          btn.addEventListener('click', function (e) {
            e.preventDefault();
            var open = host.classList.contains('is-open');
            closeOthers(host);
            setOpen(host, !open, true);
          });
        })(li);
        li.appendChild(btn);

        var panel = document.createElement('div');
        panel.className = 'rm-mnav__panel';
        panel.id = 'rm-mnav-sub-' + i;
        panel.setAttribute('role', 'group');
        panel.setAttribute('aria-label', it.label);
        panel.style.maxHeight = '0px';
        panel.addEventListener('transitionend', function (e) {
          if (e.propertyName !== 'max-height') return;
          if (this.parentNode && this.parentNode.classList.contains('is-open')) {
            this.style.maxHeight = 'none';
          }
        });
        for (var j = 0; j < it.children.length; j++) {
          var ch = it.children[j];
          var a = document.createElement('a');
          a.className = 'rm-mnav__sub';
          a.href = ch.href;
          a.appendChild(document.createTextNode(ch.label));
          panel.appendChild(a);
        }
        li.appendChild(panel);
        if (it.open) {
          li.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = 'none';
        }
      } else {
        var link = document.createElement('a');
        link.className = 'rm-mnav__link';
        link.href = it.href;
        var lbl2 = document.createElement('span');
        lbl2.className = 'rm-mnav__label';
        lbl2.appendChild(document.createTextNode(it.label));
        link.appendChild(lbl2);
        li.appendChild(link);
      }
      ul.appendChild(li);
    }

    mainMenu.parentNode.insertBefore(ul, mainMenu);
    document.documentElement.classList.add('rm-mnav-on');
    return true;
  }

  function ensure() {
    if (!isMobile()) return;
    if (document.getElementById('rm-mnav')) return;
    try { build(); } catch (e) {}
  }

  if (MQ && MQ.addEventListener) MQ.addEventListener('change', ensure);
  else if (MQ && MQ.addListener) MQ.addListener(ensure);

  var raf = 0;
  function schedule() {
    if (raf) return;
    raf = window.requestAnimationFrame ? window.requestAnimationFrame(function () {
      raf = 0; ensure();
    }) : setTimeout(function () { raf = 0; ensure(); }, 60);
  }

  ensure();
  if (!document.getElementById('rm-mnav')) {
    try {
      new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    var n = 0;
    var ts = setInterval(function () {
      n++; ensure();
      if (document.getElementById('rm-mnav') || n >= 200) clearInterval(ts);
    }, 250);
  }
})();
