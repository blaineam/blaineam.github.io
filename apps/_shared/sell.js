/* Behaviour for pages that use sell.css. No dependencies, and the page works without it.

   Try it:  <div data-try> holds one <img data-try-img> and buttons with data-set="velvet50".
            A tap swaps {pic} and {set} in data-src and shows that button's data-name / data-note.
   Pick:    <… data-pick> holds panes [data-pane] and buttons [data-show="0"]. A tap shows that pane and,
            when the button has data-a / data-b, recolors the element that holds them.
   Dock:    .s-dock shows once [data-first-cta] has scrolled away, and hides again at the last one. */
(function () {
  'use strict';

  document.querySelectorAll('[data-try]').forEach(function (box) {
    var img = box.querySelector('[data-try-img]');
    var name = box.querySelector('[data-try-name]');
    var note = box.querySelector('[data-try-note]');
    var next = box.querySelector('[data-try-next]');
    var row = box.querySelector('.s-choices');
    var buttons = Array.prototype.slice.call(box.querySelectorAll('[data-set]'));
    if (!img || !buttons.length) return;
    var pics = (box.dataset.pics || '').split(',').filter(Boolean);
    var pic = 0, set = (buttons.find(function (b) { return b.getAttribute('aria-pressed') === 'true'; }) || buttons[0]).dataset.set;
    var wanted = 0;

    function url(p, s) { return box.dataset.src.replace('{pic}', p).replace('{set}', s); }

    function show() {
      var ticket = ++wanted, pre = new Image(), src = url(pics[pic] || '', set);
      pre.onload = function () {
        if (ticket !== wanted) return;          // a newer tap has overtaken this one
        img.src = src;
        img.classList.remove('is-new'); void img.offsetWidth; img.classList.add('is-new');
      };
      pre.src = src;
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        set = b.dataset.set;
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        var say = b.querySelector('[data-say-note]');
        if (name) name.textContent = b.dataset.name;
        if (note && say) note.textContent = say.textContent;
        if (row) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
        show();
      });
    });
    if (next) next.addEventListener('click', function () { pic = (pic + 1) % pics.length; show(); });
  });

  document.querySelectorAll('[data-pick]').forEach(function (box) {
    var panes = box.querySelectorAll('[data-pane]'), row = box.querySelector('.s-chips');
    var buttons = box.querySelectorAll('[data-show]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        panes.forEach(function (p, i) {
          var on = String(i) === b.dataset.show;
          p.hidden = !on;
          p.classList.toggle('is-new', on);
        });
        if (b.dataset.a) box.style.setProperty('--a', b.dataset.a);
        if (b.dataset.b) box.style.setProperty('--b', b.dataset.b);
        if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      });
    });
  });

  var dock = document.querySelector('.s-dock');
  var first = document.querySelector('[data-first-cta]');
  var last = document.querySelector('[data-last-cta]');
  if (dock && first && 'IntersectionObserver' in window) {
    var seen = { first: true, last: false };
    var watch = new IntersectionObserver(function (list) {
      list.forEach(function (e) { seen[e.target === first ? 'first' : 'last'] = e.isIntersecting; });
      dock.classList.toggle('is-on', !seen.first && !seen.last);
    });
    watch.observe(first);
    if (last) watch.observe(last);
  }
})();
