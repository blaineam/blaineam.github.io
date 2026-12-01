(function () {
  try {
    var saved = localStorage.getItem('pl-docs-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.setAttribute('data-theme', saved);
  } catch (e) { /* storage may be blocked */ }
})();
