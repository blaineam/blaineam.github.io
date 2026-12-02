// Lightpost marketing page: goal tabs, the rotating hero and the copy button.
// Everything works as plain content without this script.
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Designs by goal: a tab list over panels that are all visible without scripts.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.mk-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.mk-panel'));
  function select(tab, focus) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
    panels.forEach(function (p) { p.hidden = p.id !== tab.getAttribute('aria-controls'); });
    if (focus) tab.focus();
  }
  if (tabs.length) {
    document.querySelector('.mk-tabs').setAttribute('role', 'tablist');
    tabs.forEach(function (tab, i) {
      tab.setAttribute('role', 'tab');
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
        if (to === undefined) return;
        event.preventDefault();
        select(tabs[(to + tabs.length) % tabs.length], true);
      });
    });
    panels.forEach(function (p) { p.setAttribute('role', 'tabpanel'); });
    select(tabs[0], false);
  }

  // The hero shows one finished site after another, and can be paused.
  var shots = Array.prototype.slice.call(document.querySelectorAll('.mk-browser__shots img'));
  var pause = document.getElementById('mk-pause');
  var now = 0;
  var timer = null;
  function show(i) {
    now = (i + shots.length) % shots.length;
    shots.forEach(function (img, n) { img.classList.toggle('is-on', n === now); });
    // Looked up each time: a translated page replaces this element.
    var name = document.getElementById('mk-name');
    if (name) name.textContent = shots[now].getAttribute('data-name');
  }
  function play() { if (timer) return; timer = window.setInterval(function () { show(now + 1); }, 4200); if (pause) { pause.setAttribute('aria-pressed', 'false'); pause.textContent = '❚❚'; } }
  function stop() { window.clearInterval(timer); timer = null; if (pause) { pause.setAttribute('aria-pressed', 'true'); pause.textContent = '▶'; } }
  if (shots.length) {
    show(0);
    if (pause) {
      pause.hidden = false;
      pause.addEventListener('click', function () { if (timer) stop(); else play(); });
    }
    if (reduced) { if (pause) { pause.setAttribute('aria-pressed', 'true'); pause.textContent = '▶'; } } else play();
  }

  // The prompt, ready to paste.
  var copy = document.getElementById('mk-copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      var words = copy.querySelectorAll('span');
      navigator.clipboard.writeText(document.getElementById('mk-prompt').textContent.trim()).then(function () {
        words[0].hidden = true; words[1].hidden = false;
        window.setTimeout(function () { words[0].hidden = false; words[1].hidden = true; }, 2200);
      }, function () {});
    });
  }

  // The Helper: offer the right download first. Mac chips cannot be told apart, so both stay.
  var dl = document.getElementById('mk-dl');
  if (dl) {
    var ua = navigator.userAgent || '';
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    var touch = navigator.maxTouchPoints > 1;
    var os = null;
    if (/Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(plat) && touch)) os = 'phone';
    else if (/Win/i.test(plat) || /Windows/i.test(ua)) os = 'win';
    else if (/Mac/i.test(plat) || /Mac OS X/i.test(ua)) os = 'mac';
    else if (/Linux|X11|CrOS/i.test(plat + ua)) os = 'linux';
    if (os === 'phone') {
      dl.classList.add('is-phone');
      document.getElementById('mk-dl-phone').hidden = false;
    } else if (os) {
      var first = dl.querySelector('li[data-os="' + os + '"]');
      if (first) { first.classList.add('is-first'); dl.classList.add('is-detected'); }
      // Linux on ARM: the ARM file goes first.
      if (os === 'linux' && /aarch64|arm/i.test(plat + ua)) { var l = first.querySelectorAll('a'); if (l[1]) first.insertBefore(l[1], l[0]); }
    }
  }
})();
