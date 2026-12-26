/* Advokátní kancelář DAJBYCH & JÍRA - chování stránky, verze 3 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqMobile = window.matchMedia('(max-width: 900px)');
  var mqHover = window.matchMedia('(hover: hover) and (min-width: 901px)');
  var EMAIL = 'ak@akdj.cz';
  var TEL = '+420225994800';
  var TEL_TXT = '225 994 800';
  var ARROW = '<svg class="ico arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- česká typografie: jednopísmenné předložky nezůstanou na konci řádku ---------- */
  function fixSpaces(node) {
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA' || p === 'CODE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue;
      var r = t.replace(/(^|[\s( ])([ksvzouaiKSVZOUAI]) (?=\S)/g, '$1$2 ');
      if (r !== t) n.nodeValue = r;
    }
  }
  fixSpaces(document.body);

  /* ---------- úvodní animace ---------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { root.classList.add('is-loaded'); });
  });

  /* ---------- rychlá orientace ---------- */
  var SITUATIONS = [
    { chip: 'Rozvádím se', area: 'Rodinné právo', title: 'Rozvod a všechno, co s ním souvisí',
      points: ['Rozvod manželství', 'Vypořádání společného jmění manželů', 'Péče o děti a výživné'], msg: 'Řeším rozvod.' },
    { chip: 'Péče o děti a výživné', area: 'Rodinné právo', title: 'Úprava péče o děti a výživného',
      points: ['Úprava péče o děti', 'Výživné', 'Zastoupení při jednání s druhým rodičem i u soudu'], msg: 'Řeším péči o děti nebo výživné.' },
    { chip: 'Nemovitost', area: 'Občanské právo', title: 'Koupě, prodej, darování nebo nájem',
      points: ['Kupní, darovací a nájemní smlouvy', 'Právo nemovitostí jako dlouhodobé zaměření', 'Prosazení nároků, když druhá strana neplní'], msg: 'Řeším nemovitost (koupě, prodej, darování nebo nájem).' },
    { chip: 'Smlouva', area: 'Občanské právo', title: 'Sepsání a kontrola smlouvy',
      points: ['Smlouvy kupní, darovací, nájemní a o dílo', 'Nepojmenované smlouvy na míru', 'Vymáhání plnění ze smlouvy'], msg: 'Potřebuji sepsat nebo zkontrolovat smlouvu.' },
    { chip: 'Trestní řízení', area: 'Trestní právo', title: 'Obhajoba v trestním řízení',
      points: ['Obecná i hospodářská kriminalita', 'Obhajoba včetně ex offo', 'Soudy všech stupňů včetně Ústavního soudu'], msg: 'Potřebuji obhajobu v trestním řízení.', call: true },
    { chip: 'Újma nebo škoda', area: 'Občanské právo', title: 'Náhrada újmy na zdraví a škody na majetku',
      points: ['Náhrada újmy na zdraví', 'Náhrada škody na majetku', 'Nároky vůči státu a spotřebitelské nároky'], msg: 'Chci uplatnit náhradu újmy nebo škody.' },
    { chip: 'Někdo mi dluží', area: 'Pohledávky', title: 'Správa a vymáhání pohledávek',
      points: ['Vymáhání včetně exekučního řízení', 'Spolupráce se soudními exekutory', 'Hromadná správa pohledávek pro banky a pojišťovny'], msg: 'Potřebuji vymoci pohledávku.', formArea: 'Pohledávky a insolvence' },
    { chip: 'Firma', area: 'Obchodní společnosti', title: 'Založení, správa i úpadek firmy',
      points: ['Zakládání, správa, rušení a likvidace společností', 'Insolvence, reorganizace a konkurs', 'Nekalá soutěž a hospodářská soutěž'], msg: 'Řeším firemní záležitost.', formArea: 'Firmy a obchodní společnosti' }
  ];
  var listEl = $('#picker-chips');
  var resultEl = $('#picker-result');

  function showSituation(i) {
    var s = SITUATIONS[i];
    $$('.sit', listEl).forEach(function (c, j) { c.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    var write = '<a class="btn ' + (s.call ? 'btn--line' : 'btn--solid') + '" href="#kontakt" data-area="' + esc(s.formArea || s.area) + '" data-msg="' + esc(s.msg) + '"><span>Napsat dotaz</span>' + ARROW + '</a>';
    var call = '<a class="btn ' + (s.call ? 'btn--solid' : 'btn--line') + '" href="tel:' + TEL + '"><span>' + (s.call ? 'Zavolat hned' : TEL_TXT) + '</span></a>';
    resultEl.innerHTML =
      '<div class="result">' +
        '<p class="result__area">' + esc(s.area) + '</p>' +
        '<h4 class="result__title">' + esc(s.title) + '</h4>' +
        '<ul class="plain">' + s.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
        '<div class="result__actions">' + (s.call ? call + write : write + call) + '</div>' +
      '</div>';
    fixSpaces(resultEl);
  }
  if (listEl && resultEl) {
    SITUATIONS.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sit';
      b.textContent = s.chip;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        showSituation(i);
        if (mqMobile.matches) {
          var left = b.getBoundingClientRect().left - listEl.getBoundingClientRect().left + listEl.scrollLeft - 20;
          listEl.scrollTo({ left: left, behavior: reduced ? 'auto' : 'smooth' });
        }
      });
      listEl.appendChild(b);
    });
    showSituation(0);
  }

  /* ---------- předvyplnění formuláře z odkazů ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-area]') : null;
    if (!a) return;
    var area = a.getAttribute('data-area');
    var radio = $$('input[name="oblast"]').filter(function (r) { return r.value === area; })[0];
    if (radio) radio.checked = true;
    var msg = a.getAttribute('data-msg');
    var ta = $('#f-zprava');
    if (msg && ta && !ta.value.trim()) ta.value = msg + ' ';
    setTimeout(function () { var n = $('#f-jmeno'); if (n) n.focus({ preventScroll: true }); }, 900);
  });

  /* ---------- tři hlavní oblasti: rozbalovací panely ---------- */
  var panels = $$('.panel');
  function openPanel(panel) {
    panels.forEach(function (p) {
      var on = p === panel;
      p.classList.toggle('is-open', on);
      $('.panel__head', p).setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }
  panels.forEach(function (panel) {
    var head = $('.panel__head', panel);
    head.addEventListener('click', function () {
      if (mqMobile.matches && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        head.setAttribute('aria-expanded', 'false');
        return;
      }
      openPanel(panel);
    });
    panel.addEventListener('mouseenter', function () { if (mqHover.matches) openPanel(panel); });
  });

  /* ---------- menu na mobilu ---------- */
  var header = $('#header');
  var burger = $('#burger');
  var nav = $('#nav');
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
    root.style.overflow = open ? 'hidden' : '';
  }
  if (burger && nav) {
    $$('a', nav).forEach(function (a, i) {
      a.style.setProperty('--i', i);
      a.addEventListener('click', function () { setNav(false); });
    });
    burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
  }

  /* ---------- prohlášení: slova se rozsvěcují podle scrollu ---------- */
  var statement = $('#statement');
  var words = [];
  if (statement) {
    var parts = statement.textContent.trim().split(' ');
    statement.textContent = '';
    parts.forEach(function (p, i) {
      var s = document.createElement('span');
      s.className = 'w';
      s.textContent = p;
      statement.appendChild(s);
      if (i < parts.length - 1) statement.appendChild(document.createTextNode(' '));
      words.push(s);
    });
  }
  function updateWords(vh) {
    if (!words.length) return;
    var r = statement.getBoundingClientRect();
    var start = vh * 0.88, end = vh * 0.42;
    var p = (start - r.top) / (start - end + r.height);
    var n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
  }

  /* ---------- paralaxa fotek ---------- */
  var plx = $$('img[data-parallax]');
  function updateParallax(vh) {
    if (reduced) return;
    plx.forEach(function (img) {
      var box = img.parentElement.getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) return;
      var extra = (img.offsetHeight - box.height) / 2;
      var off = (box.top + box.height / 2) - vh / 2;
      var ty = Math.max(-extra, Math.min(extra, -off * parseFloat(img.getAttribute('data-parallax'))));
      img.style.transform = 'translate3d(0,' + ty.toFixed(1) + 'px,0)';
    });
  }

  /* ---------- hlavička, průběh čtení, spodní lišta ---------- */
  var bar = $('#progress');
  var mbar = $('.mbar');
  var totop = $('#totop');
  var contact = $('#kontakt');
  var lastY = window.scrollY || 0;
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    if (header) {
      header.classList.toggle('is-solid', y > 40);
      if (!nav.classList.contains('is-open')) {
        if (y > 520 && y - lastY > 6) header.classList.add('is-hidden');
        else if (lastY - y > 6 || y <= 520) header.classList.remove('is-hidden');
      }
    }
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (totop) totop.classList.toggle('is-on', y > vh);
    if (mbar) {
      var nearContact = contact && contact.getBoundingClientRect().top < vh * 0.6;
      mbar.classList.toggle('is-on', y > vh * 0.7 && !nearContact);
    }
    updateWords(vh);
    updateParallax(vh);
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

  /* ---------- zvýraznění aktivní položky menu ---------- */
  var navLinks = $$('.nav a');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- počítadla ---------- */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function count(el) {
    var to = parseInt(el.getAttribute('data-count'), 10);
    var from = parseInt(el.getAttribute('data-from') || '0', 10);
    var plain = to < 10000 && to > 999;
    if (reduced) { el.textContent = plain ? to : fmt(to); return; }
    var t0 = null, dur = 1800;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4)));
      el.textContent = plain ? v : fmt(v);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  setTimeout(function () { $$('.hero [data-count]').forEach(count); }, reduced ? 0 : 900);

  /* ---------- přechody při scrollu ---------- */
  var reveals = $$('.reveal, .mask, .reveal-img');
  $$('.reveal').forEach(function (el) {
    var sibs = $$(':scope > .reveal', el.parentElement);
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.09, 0.45) + 's');
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- běžící text: obsah se zdvojí, aby smyčka navazovala ---------- */
  var ticker = $('#ticker');
  if (ticker) ticker.innerHTML += ticker.innerHTML;

  /* ---------- filtry: další oblasti práva a tým ---------- */
  function pop(el) {
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }
  function matches(it, attr, f) {
    return f === 'all' || (' ' + it.getAttribute(attr) + ' ').indexOf(' ' + f + ' ') > -1;
  }
  function setupFilter(segsSel, itemsSel, attr, onChange) {
    var segs = $$(segsSel + ' .seg');
    var items = $$(itemsSel);
    if (!segs.length) return;
    segs.forEach(function (b) {
      var f = b.getAttribute('data-filter');
      var c = document.createElement('small');
      c.textContent = items.filter(function (it) { return matches(it, attr, f); }).length;
      b.appendChild(c);
      b.addEventListener('click', function () {
        segs.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (it) {
          var show = matches(it, attr, f);
          it.hidden = !show;
          if (show) { it.classList.add('is-in'); pop(it); }
        });
        if (onChange) onChange(f);
      });
    });
  }
  setupFilter('#seg-areas', '#tiles .tile', 'data-seg');
  setupFilter('#seg-people', '#lide .person', 'data-g', function () {
    var partners = $('#partners');
    if (partners) partners.hidden = !$$('.person:not([hidden])', partners).length;
    var roster = $('#people');
    if (roster) roster.hidden = !$$('.person:not([hidden])', roster).length;
  });

  /* ---------- záložky standardů odpovědnosti ---------- */
  var tabs = $$('#csr-tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });

  /* ---------- kopírování datové schránky ---------- */
  $$('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var state = $('.copy__state', btn);
      function done() {
        btn.classList.add('is-done');
        state.textContent = 'Zkopírováno';
        setTimeout(function () { btn.classList.remove('is-done'); state.textContent = 'Zkopírovat'; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var t = document.createElement('textarea');
        t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (err) { /* nic */ }
        document.body.removeChild(t); done();
      }
    });
  });

  /* ---------- mapa až na kliknutí, kvůli soukromí ---------- */
  var mapBtn = $('#map-load');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = 'Mapa: Vinohradská 3330/220a, Praha 10';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent('Vinohradská 3330/220a, 100 00 Praha 10') + '&z=16&output=embed';
      var map = $('#map');
      map.innerHTML = '';
      map.appendChild(f);
    });
  }

  /* ---------- dialogy ---------- */
  $$('[data-dialog]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-dialog'));
      if (d && d.showModal) d.showModal();
    });
  });
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || (e.target.hasAttribute && e.target.hasAttribute('data-close'))) d.close();
    });
  });

  /* ---------- formulář ----------
     Návrh nemá server. Dotaz se předá do e-mailového programu návštěvníka.
     Při nasazení nahradit odesláním na server (stejná pole). */
  var form = $('#form');
  if (form) {
    var ok = $('#form-ok');
    $$('input, textarea', form).forEach(function (el) {
      el.addEventListener('input', function () {
        var f = el.closest('.field');
        if (f) f.classList.remove('is-bad');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      $$('[required]', form).forEach(function (el) {
        var valid = el.value.trim() !== '' && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()));
        el.closest('.field').classList.toggle('is-bad', !valid);
        if (!valid && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      var d = new FormData(form);
      var area = d.get('oblast') || 'Neuvedeno';
      var lines = [
        'Jméno: ' + d.get('jmeno'),
        d.get('firma') ? 'Společnost: ' + d.get('firma') : null,
        'E-mail: ' + d.get('email'),
        d.get('telefon') ? 'Telefon: ' + d.get('telefon') : null,
        'Oblast: ' + area,
        '',
        d.get('zprava')
      ].filter(function (l) { return l !== null; });
      var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Dotaz z webu: ' + area) + '&body=' + encodeURIComponent(lines.join('\n'));
      ok.hidden = false;
      ok.innerHTML = 'Dotaz jsme připravili ve vašem e-mailovém programu, stačí ho odeslat. Kdyby se program neotevřel, napište nám prosím na <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.';
      window.location.href = href;
    });
  }

  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
