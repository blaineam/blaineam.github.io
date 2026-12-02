(function () {
  var PAGES = { home: ['/', '../twin/'], es: ['/apps/enter-space/', '../twin/enter-space/'] };
  var $ = function (id) { return document.getElementById(id); };
  var frames = [$('a'), $('b')];
  var stage = document.querySelector('.stage');
  // A phone gets the phone-sized pages by default; they would be tiny otherwise.
  var state = { page: 'home', size: window.innerWidth < 860 ? '390' : '1280', show: 'a' };

  // A link someone shares remembers which page and screen they were looking at.
  var params = new URLSearchParams(location.search);
  if (PAGES[params.get('page')]) state.page = params.get('page');
  if (params.get('size') === '390' || params.get('size') === '1280') state.size = params.get('size');

  function pressed(selector, attribute, value) {
    [].slice.call(document.querySelectorAll(selector)).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute(attribute) === value));
    });
  }

  function fit() {
    var width = Number(state.size);
    stage.setAttribute('data-size', state.size);
    frames.forEach(function (frame) {
      var box = frame.parentElement;
      var scale = Math.min(1, box.clientWidth / width);
      frame.style.width = width + 'px';
      frame.style.height = (box.clientHeight / scale) + 'px';
      frame.style.transform = 'translateX(-50%) scale(' + scale + ')';
    });
  }

  function load() {
    PAGES[state.page].forEach(function (url, i) {
      var box = frames[i].parentElement;
      box.classList.remove('is-loaded');
      frames[i].src = url;
      $(i ? 'open-b' : 'open-a').href = url;
    });
  }

  function remember() {
    var next = new URLSearchParams();
    if (state.page !== 'home') next.set('page', state.page);
    next.set('size', state.size);
    history.replaceState(null, '', location.pathname + (next.toString() ? '?' + next : ''));
  }

  document.querySelectorAll('[data-page]').forEach(function (b) {
    b.addEventListener('click', function () { state.page = b.getAttribute('data-page'); pressed('[data-page]', 'data-page', state.page); load(); remember(); });
  });
  document.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () { state.size = b.getAttribute('data-size'); pressed('[data-size]', 'data-size', state.size); fit(); remember(); });
  });
  document.querySelectorAll('[data-show]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.show = b.getAttribute('data-show');
      document.querySelector('.panels').setAttribute('data-showing', state.show);
      pressed('[data-show]', 'data-show', state.show);
      fit();
    });
  });

  // The pages are different lengths, so they are kept at the same fraction of the way down.
  var leader = null;
  function follow(from, to) {
    if (!$('together').checked || leader === to) return;
    leader = from;
    clearTimeout(follow.done);
    follow.done = setTimeout(function () { leader = null; }, 150);
    try {
      var a = from.contentWindow;
      var b = to.contentWindow;
      var reach = function (w) { return Math.max(1, w.document.documentElement.scrollHeight - w.innerHeight); };
      b.scrollTo({ top: (a.scrollY / reach(a)) * reach(b), behavior: 'instant' });
    } catch (e) { /* a page that cannot be reached scrolls on its own */ }
  }
  frames.forEach(function (frame, i) {
    frame.addEventListener('load', function () {
      frame.parentElement.classList.add('is-loaded');
      try { frame.contentWindow.addEventListener('scroll', function () { follow(frame, frames[1 - i]); }, { passive: true }); } catch (e) { /* same */ }
    });
  });

  $('share').addEventListener('click', function () {
    var data = { title: 'One website, made two ways', text: 'My site, coded by hand, next to the same site made with Lightpost.', url: location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    var button = $('share');
    var done = function () { button.textContent = 'Link copied'; setTimeout(function () { button.textContent = 'Share this'; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, function () {});
  });

  pressed('[data-page]', 'data-page', state.page);
  pressed('[data-size]', 'data-size', state.size);
  addEventListener('resize', fit);
  fit();
  load();
})();
