// Mobile nav toggle for Hand Consult SA. Injects a hamburger button into the
// existing .nav-inner and toggles the .nav-links dropdown on small screens.
// No markup changes needed per page — added 25 Jul 2026.
(function () {
  function init() {
    var navInner = document.querySelector('.nav-inner');
    var links = document.querySelector('.nav-links');
    if (!navInner || !links || navInner.querySelector('.nav-toggle')) return;

    var btn = document.createElement('button');
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-label', 'Toggle menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    navInner.appendChild(btn);

    function setOpen(open) {
      links.classList.toggle('open', open);
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      setOpen(!links.classList.contains('open'));
    });
    // Close after choosing a page
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
