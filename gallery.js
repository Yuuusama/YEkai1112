/* YEKAI product photo gallery: thumbnails, arrows, swipe; active thumb scrolls into the middle of its row. */
(function () {
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var main = g.querySelector('[data-gallery-main]');
    var thumbs = Array.prototype.slice.call(g.querySelectorAll('.gallery-thumb'));
    var count = g.querySelector('.gallery-count');
    if (!main || !thumbs.length) return;
    var idx = 0;
    function center(b) {
      var row = b.parentNode;
      var left = b.offsetLeft - row.offsetLeft - (row.clientWidth - b.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
    function show(i) {
      idx = (i + thumbs.length) % thumbs.length;
      var b = thumbs[idx];
      main.src = b.getAttribute('data-src');
      main.alt = b.getAttribute('data-alt') || '';
      thumbs.forEach(function (t) { t.removeAttribute('aria-current'); });
      b.setAttribute('aria-current', 'true');
      center(b);
      if (count) count.textContent = (idx + 1) + ' / ' + thumbs.length;
      var nm = b.getAttribute('data-name'), h = document.querySelector('[data-gallery-name]');
      if (nm && h) {
        var pre = h.getAttribute('data-wa-prefix') || '', prev = h.textContent;
        h.textContent = nm;
        if (pre) document.querySelectorAll('a[href*="wa.me"][href*="text="]').forEach(function (a) {
          a.href = a.href.split(encodeURIComponent(pre + prev)).join(encodeURIComponent(pre + nm));
        });
      }
    }
    thumbs.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    g.querySelectorAll('.gallery-arrow').forEach(function (a) {
      a.addEventListener('click', function () { show(idx + Number(a.getAttribute('data-step'))); });
    });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(idx + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { show(idx - 1); e.preventDefault(); }
    });
    // #show=<nombre de imagen> abre la galería en esa foto (tarjetas de color de la categoría)
    var m = /show=([\w-]+)/.exec(location.hash);
    if (m) for (var k = 0; k < thumbs.length; k++) {
      if (thumbs[k].getAttribute('data-src').indexOf('/' + m[1] + '.') > -1) { show(k); break; }
    }
    var x0 = null;
    main.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    main.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    });
  });
})();
