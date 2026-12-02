(function () {
  'use strict';
  var body = document.body;

  // Menu on small screens.
  var menu = document.querySelector('[data-menu]');
  var nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Light and dark.
  var themeButton = document.querySelector('[data-theme-toggle]');
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var root = document.documentElement;
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sf-docs-theme', next); } catch (e) {}
    });
  }

  // Copy buttons.
  var announcer = document.getElementById('announce');
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var code = button.parentElement.querySelector('code');
      var text = code ? code.textContent : '';
      var done = function () {
        button.textContent = 'Copied';
        button.setAttribute('data-state', 'done');
        if (announcer) announcer.textContent = 'Copied to the clipboard';
        setTimeout(function () { button.textContent = 'Copy'; button.removeAttribute('data-state'); if (announcer) announcer.textContent = ''; }, 1800);
      };
      var fallback = function () {
        var area = document.createElement('textarea');
        area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
        document.body.appendChild(area); area.select();
        try { document.execCommand('copy'); done(); } catch (e) { button.textContent = 'Press Ctrl+C'; }
        document.body.removeChild(area);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  });

  // Search.
  var dialog = document.querySelector('[data-finder]');
  var input = document.querySelector('[data-finder-input]');
  var list = document.querySelector('[data-finder-list]');
  var status = document.querySelector('[data-finder-status]');
  if (!dialog || !input || !list || typeof dialog.showModal !== 'function') return;
  var index = null;
  var loading = false;
  var selected = -1;

  // Both addresses come from the build, but they are checked anyway: only a relative path (no scheme,
  // no leading slash) is ever put into a link or a script tag.
  function relativePath(value) {
    var v = String(value == null ? '' : value);
    return /^(?![a-zA-Z][a-zA-Z0-9+.-]*:)(?![\/\\])[^\u0000-\u001f]*$/.test(v) ? v : null;
  }

  function load(then) {
    if (index) return then();
    if (window.__SF_SEARCH) { index = window.__SF_SEARCH; return then(); }
    if (loading) return;
    loading = true;
    status.textContent = 'Loading the search...';
    var script = document.createElement('script');
    var searchPath = relativePath(body.getAttribute('data-search'));
    if (!searchPath) { loading = false; status.textContent = 'Search could not be loaded.'; return; }
    script.src = searchPath;
    script.onload = function () { index = window.__SF_SEARCH || []; loading = false; status.textContent = ''; then(); };
    script.onerror = function () { loading = false; status.textContent = 'Search could not be loaded.'; };
    document.head.appendChild(script);
  }

  function words(text) { return text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean); }

  function search(query) {
    var terms = words(query);
    if (!terms.length) return [];
    var results = [];
    index.forEach(function (entry) {
      var head = (entry.p + ' ' + entry.h).toLowerCase();
      var text = entry.x.toLowerCase();
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i];
        var inHead = head.indexOf(t) !== -1;
        var inText = text.indexOf(t) !== -1;
        if (!inHead && !inText) return;
        score += (inHead ? 5 : 0) + (inText ? 1 : 0);
        if (entry.h && entry.h.toLowerCase().indexOf(t) === 0) score += 3;
      }
      results.push({ entry: entry, score: score });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, 8).map(function (r) { return r.entry; });
  }

  function mark(target, text, terms) {
    var lower = text.toLowerCase();
    var at = 0;
    while (at < text.length) {
      var best = -1, len = 0;
      for (var i = 0; i < terms.length; i++) {
        var p = lower.indexOf(terms[i], at);
        if (p !== -1 && (best === -1 || p < best)) { best = p; len = terms[i].length; }
      }
      if (best === -1) break;
      target.appendChild(document.createTextNode(text.slice(at, best)));
      var m = document.createElement('mark');
      m.textContent = text.slice(best, best + len);
      target.appendChild(m);
      at = best + len;
    }
    target.appendChild(document.createTextNode(text.slice(at)));
  }

  function snippet(entry, terms) {
    var lower = entry.x.toLowerCase();
    var at = -1;
    for (var i = 0; i < terms.length && at === -1; i++) at = lower.indexOf(terms[i]);
    var start = Math.max(0, at - 40);
    var piece = entry.x.slice(start, start + 120);
    return (start > 0 ? '... ' : '') + piece + (start + 120 < entry.x.length ? ' ...' : '');
  }

  function select(n) {
    var links = list.querySelectorAll('a');
    if (!links.length) return;
    selected = (n + links.length) % links.length;
    links.forEach(function (a, i) { a.setAttribute('aria-selected', i === selected ? 'true' : 'false'); });
    links[selected].scrollIntoView({ block: 'nearest' });
  }

  function show() {
    var query = input.value;
    var terms = words(query);
    list.textContent = '';
    selected = -1;
    if (!terms.length) { status.textContent = ''; return; }
    var found = search(query);
    var root = body.getAttribute('data-root');
    found.forEach(function (entry) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      var target = relativePath(root + entry.u);
      if (!target) return;
      a.href = target;
      var title = document.createElement('span');
      mark(title, entry.h ? entry.p + ': ' + entry.h : entry.p, terms);
      var small = document.createElement('small');
      mark(small, snippet(entry, terms), terms);
      a.appendChild(title); a.appendChild(small);
      li.appendChild(a); list.appendChild(li);
    });
    status.textContent = found.length ? found.length + (found.length === 1 ? ' result' : ' results') : 'Nothing found. Try fewer or simpler words.';
    if (found.length) select(0);
  }

  function open() {
    if (!dialog.open) dialog.showModal();
    input.focus(); input.select();
    load(show);
  }

  document.querySelectorAll('[data-search-open]').forEach(function (b) { b.addEventListener('click', open); });
  input.addEventListener('input', function () { load(show); });
  input.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); select(selected + 1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); select(selected - 1); }
    else if (event.key === 'Enter') {
      var links = list.querySelectorAll('a');
      if (links[selected]) { event.preventDefault(); window.location.href = links[selected].href; }
    }
  });
  var close = document.querySelector('[data-finder-close]');
  if (close) close.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', function (event) {
    var tag = (event.target && event.target.tagName) || '';
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !event.metaKey && !event.ctrlKey) { event.preventDefault(); open(); }
  });
})();
