/* Navigazione unificata: menu mobile e stato della barra. */
(function () {
  'use strict';
  var head = document.getElementById('site-head');
  var burger = document.getElementById('site-burger');
  var nav = document.getElementById('site-nav');
  if (!head || !burger || !nav) return;

  function setOpen(open) {
    head.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  }

  burger.addEventListener('click', function () {
    setOpen(!head.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) setOpen(false);
  });

  if (!document.body.classList.contains('home')) {
    head.classList.add('is-solid');
  }
})();
