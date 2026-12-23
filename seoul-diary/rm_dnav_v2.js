(function () {
  'use strict';
  /* Roaming 電腦版頂部導覽列 — 單排 7 大主項＋滑過展開下拉（GTM v52, 2026-12-22）
     · 只在桌機寬度（>=1024px）才會動 DOM；手機版 #MenuPanel 側欄 15 項完全不動
     · 不改 Shopline 後台、不刪原選單 DOM（只在 .header--desktop 的 .navigation-menu 內
       插入一個新的 <ul id="rm-dnav">，原 .navigation-menu-top-layer 由 CSS 隱藏）
     · 7 大主項：BEST 30 / 48hr 快速出貨 / ROAMING / OUTER 外套・大衣 /
                 TOP & KNIT / DRESS & BOTTOM / ACC & GUIDE
  */
  if (window.__rmDnavBooted) return;
  window.__rmDnavBooted = true;

  var BASE = 'https://www.roaming.tw';
  var NAV = [
    { label: 'BEST 30', href: BASE + '/categories/best' },
    { label: '48hr 快速出貨', href: BASE + '/categories/48h快速出貨⚡' },
    {
      label: 'ROAMING',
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

  var MQ = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  function isDesktop() { return !MQ || MQ.matches; }

  function closeAll(except) {
    var root = document.getElementById('rm-dnav');
    if (!root) return;
    var items = root.querySelectorAll('.rm-dnav__item.is-open');
    for (var i = 0; i < items.length; i++) {
      if (items[i] === except) continue;
      items[i].classList.remove('is-open');
      var b = items[i].querySelector('button.rm-dnav__link');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
  }

  function build(topLayer) {
    var ul = document.createElement('ul');
    ul.id = 'rm-dnav';
    ul.className = 'rm-dnav';
    ul.setAttribute('aria-label', 'Roaming 主選單');

    for (var i = 0; i < NAV.length; i++) {
      var it = NAV[i];
      var li = document.createElement('li');
      li.className = 'rm-dnav__item';
      if (it.children && it.children.length) {
        li.className += ' rm-dnav__item--has-sub';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rm-dnav__link rm-dnav__link--btn';
        btn.setAttribute('aria-haspopup', 'true');
        btn.setAttribute('aria-expanded', 'false');
        btn.appendChild(document.createTextNode(it.label));
        var chev = document.createElement('span');
        chev.className = 'rm-dnav__chev';
        chev.setAttribute('aria-hidden', 'true');
        btn.appendChild(chev);
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          var host = this.parentNode;
          var open = host.classList.contains('is-open');
          closeAll(host);
          if (open) {
            host.classList.remove('is-open');
            this.setAttribute('aria-expanded', 'false');
          } else {
            host.classList.add('is-open');
            this.setAttribute('aria-expanded', 'true');
          }
        });
        li.appendChild(btn);

        var panel = document.createElement('div');
        panel.className = 'rm-dnav__panel';
        panel.setAttribute('role', 'group');
        panel.setAttribute('aria-label', it.label);
        for (var j = 0; j < it.children.length; j++) {
          var ch = it.children[j];
          var a = document.createElement('a');
          a.className = 'rm-dnav__sub';
          a.href = ch.href;
          a.appendChild(document.createTextNode(ch.label));
          panel.appendChild(a);
        }
        li.appendChild(panel);

        li.addEventListener('mouseenter', function () { closeAll(this); });
        li.addEventListener('focusout', function (e) {
          if (!this.contains(e.relatedTarget)) {
            this.classList.remove('is-open');
            var b2 = this.querySelector('button.rm-dnav__link');
            if (b2) b2.setAttribute('aria-expanded', 'false');
          }
        });
      } else {
        var link = document.createElement('a');
        link.className = 'rm-dnav__link';
        link.href = it.href;
        link.appendChild(document.createTextNode(it.label));
        li.appendChild(link);
      }
      ul.appendChild(li);
    }

    topLayer.parentNode.insertBefore(ul, topLayer.nextSibling);
    document.documentElement.classList.add('rm-dnav-on');
    return true;
  }

  function ensure() {
    if (!isDesktop()) return;
    if (document.getElementById('rm-dnav')) return;
    var topLayer = document.querySelector('.header--desktop .navigation-menu-top-layer');
    if (!topLayer || !topLayer.parentNode) return;
    try { build(topLayer); } catch (e) {}
  }

  document.addEventListener('click', function (e) {
    var root = document.getElementById('rm-dnav');
    if (!root) return;
    if (!root.contains(e.target)) closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') closeAll(null);
  });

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
  if (!document.getElementById('rm-dnav')) {
    try {
      new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    var n = 0;
    var ts = setInterval(function () {
      n++; ensure();
      if (document.getElementById('rm-dnav') || n >= 150) clearInterval(ts);
    }, 300);
  }
})();
