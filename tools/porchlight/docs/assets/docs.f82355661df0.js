(function () {
  var doc = document;
  var root = doc.body.getAttribute('data-root') || './';

  // Theme switch.
  var themeButton = doc.querySelector('[data-theme]');
  if (themeButton) themeButton.addEventListener('click', function () {
    var current = doc.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = current === 'dark' ? 'light' : 'dark';
    doc.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('pl-docs-theme', next); } catch (e) { /* ignore */ }
  });

  // Phone menu.
  var menu = doc.querySelector('[data-menu]');
  var nav = doc.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', function () {
    var open = nav.toggleAttribute('data-open');
    menu.setAttribute('aria-expanded', String(open));
  });

  // Copy buttons.
  doc.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.parentNode.querySelector('code').textContent;
      var done = function () { button.textContent = 'Copied'; setTimeout(function () { button.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });

  // Where you are on the page.
  var links = [].slice.call(doc.querySelectorAll('.toc a'));
  if (links.length && 'IntersectionObserver' in window) {
    var heads = links.map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    var seen = new Set();
    var pick = function () {
      var first = heads.filter(function (h) { return seen.has(h); })[0];
      if (!first) return;
      links.forEach(function (a) { if (a.getAttribute('href') === '#' + first.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      pick();
    }, { rootMargin: '-70px 0px -65% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }

  // Search.
  var box = doc.querySelector('[data-finder]');
  if (!box) return;
  var input = box.querySelector('[data-finder-input]');
  var list = box.querySelector('[data-finder-list]');
  var status = box.querySelector('[data-finder-status]');
  var index = null;
  var loading = null;
  var load = function () {
    if (!loading) loading = fetch(doc.body.getAttribute('data-search')).then(function (r) { return r.json(); }).then(function (rows) { index = rows; }, function () { index = []; });
    return loading;
  };
  var rank = function (row, terms) {
    var head = ' ' + (row.h || row.p).toLowerCase();
    var page = ' ' + row.p.toLowerCase();
    var text = ' ' + row.x.toLowerCase();
    var total = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      var points = 0;
      if (head === ' ' + t) points += 12;
      else if (head.indexOf(' ' + t) >= 0) points += 8;
      else if (head.indexOf(t) >= 0) points += 4;
      if (page.indexOf(t) >= 0) points += 3;
      if (text.indexOf(' ' + t) >= 0) points += 2;
      else if (text.indexOf(t) >= 0) points += 1;
      if (!points) return 0;
      total += points;
    }
    return total + (row.h ? 0 : 1);
  };
  var mark = function (into, text, terms) {
    var lower = text.toLowerCase();
    var spans = [];
    terms.forEach(function (t) { var at = lower.indexOf(t); if (at >= 0) spans.push([at, t.length]); });
    spans.sort(function (a, b) { return a[0] - b[0]; });
    var from = 0;
    spans.forEach(function (s) {
      if (s[0] < from) return;
      into.appendChild(doc.createTextNode(text.slice(from, s[0])));
      var m = doc.createElement('mark');
      m.textContent = text.slice(s[0], s[0] + s[1]);
      into.appendChild(m);
      from = s[0] + s[1];
    });
    into.appendChild(doc.createTextNode(text.slice(from)));
  };
  var snippet = function (text, terms) {
    var lower = text.toLowerCase();
    var at = -1;
    for (var i = 0; i < terms.length && at < 0; i++) at = lower.indexOf(terms[i]);
    var from = Math.max(0, at - 50);
    var piece = text.slice(from, from + 150);
    return (from > 0 ? '… ' : '') + piece + (from + 150 < text.length ? ' …' : '');
  };
  var show = function () {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.textContent = '';
    if (!terms.length || !index) { status.textContent = ''; return; }
    var found = index.map(function (row) { return { row: row, score: rank(row, terms) }; })
      .filter(function (r) { return r.score; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
    found.forEach(function (r) {
      var li = doc.createElement('li');
      var a = doc.createElement('a');
      a.href = root + r.row.u;
      var title = doc.createElement('b');
      mark(title, r.row.h || r.row.p, terms);
      var where = doc.createElement('small');
      where.textContent = r.row.g + ' › ' + r.row.p;
      var snip = doc.createElement('span');
      snip.className = 'finder__snippet';
      mark(snip, snippet(r.row.x, terms), terms);
      a.appendChild(title); a.appendChild(where); a.appendChild(snip);
      li.appendChild(a); list.appendChild(li);
    });
    status.textContent = found.length === 1 ? '1 result' : found.length + ' results';
  };
  var open = function () {
    if (!box.open) box.showModal();
    input.focus(); input.select();
    load().then(show);
  };
  doc.querySelectorAll('[data-search-open]').forEach(function (b) { b.addEventListener('click', open); });
  doc.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) || e.target.isContentEditable;
    if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); open(); }
  });
  input.addEventListener('input', show);
  box.querySelector('[data-finder-close]').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  box.addEventListener('keydown', function (e) {
    var links = [].slice.call(list.querySelectorAll('a'));
    var at = links.indexOf(doc.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (links[at + 1] || links[0] || input).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (at > 0 ? links[at - 1] : input).focus(); }
  });
  box.querySelector('[data-finder-form]').addEventListener('submit', function (e) {
    e.preventDefault();
    var first = list.querySelector('a');
    if (first) first.click();
  });
})();
