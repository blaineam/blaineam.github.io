(function () {
  'use strict';
  var box = document.querySelector('[data-voices]'); if (!box) return;
  var audio = null, on = null;
  function stop() { if (audio) audio.pause(); if (on) on.setAttribute('aria-pressed', 'false'); on = null; box.classList.remove('is-on'); }
  box.querySelectorAll('[data-voice]').forEach(function (b) { b.addEventListener('click', function () {
    var same = on === b; stop(); if (same) return;
    on = b; b.setAttribute('aria-pressed', 'true'); box.classList.add('is-on');
    audio = new Audio(b.dataset.voice); audio.addEventListener('ended', function () { if (on === b) stop(); });
    audio.play().catch(function () { if (on === b) stop(); });
  }); });
})();
