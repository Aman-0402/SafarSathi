// Decides before first paint whether the welcome animation plays: once per visit, never with reduced motion.
// Plain script (the page policy allows only same-origin scripts). The animation and its exit are pure CSS.
(function () {
  var root = document.documentElement;
  var skip = false;
  try {
    skip = matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('ss-intro') === '1';
    sessionStorage.setItem('ss-intro', '1');
  } catch (e) {}
  if (skip) { root.classList.add('no-intro'); return; }
  function end() { root.classList.add('no-intro'); }
  // The hero entrance starts as the welcome screen begins to fade, so it is seen rather than played behind it.
  setTimeout(function () { root.classList.add('intro-leaving'); }, 3800);
  setTimeout(end, 4900);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.intro-skip')) end(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') end(); });
})();
