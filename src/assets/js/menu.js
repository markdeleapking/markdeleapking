// Closes the open header menu on Escape or a press outside it. The menu itself is a plain <details> and works without this.
(function () {
  'use strict';
  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();

// Rows that slide sideways on phones and hold no link or button: reachable and movable with the keyboard while they slide.
(function () {
  function reach() {
    [].forEach.call(document.querySelectorAll('.is-home .range, .is-home .cards, .is-home .gallery, .is-home .verg'), function (row) {
      if (row.scrollWidth > row.clientWidth + 1 && !row.querySelector('a[href], button, summary')) row.tabIndex = 0;
      else row.removeAttribute('tabindex');
    });
  }
  reach();
  window.addEventListener('resize', reach);
})();
