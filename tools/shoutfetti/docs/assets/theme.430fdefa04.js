(function () {
  try {
    var saved = localStorage.getItem('sf-docs-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
  document.documentElement.classList.add('js');
})();
