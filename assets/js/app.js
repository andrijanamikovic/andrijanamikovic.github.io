// Mobile menu toggle.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Hero: a crosshair that follows the cursor and reads out map coordinates.
(function () {
  var hero = document.querySelector('.name');
  if (!hero) return;
  var x = hero.querySelector('.cursor-line.x');
  var y = hero.querySelector('.cursor-line.y');
  var out = hero.querySelector('.readout');
  // Belgrade at the centre of the box; one grid cell (48px) is 0.01 degrees.
  var LAT = 44.8176, LON = 20.4633;

  hero.addEventListener('mousemove', function (e) {
    var r = hero.getBoundingClientRect();
    var px = e.clientX - r.left, py = e.clientY - r.top;
    var lon = LON + (px - r.width / 2) / 48 * 0.01;
    var lat = LAT - (py - r.height / 2) / 48 * 0.01;
    x.style.top = py + 'px';
    y.style.left = px + 'px';
    out.textContent = lat.toFixed(4) + '° N  ' + lon.toFixed(4) + '° E';
    var flip = px > r.width - 190;
    out.style.left = (flip ? px - out.offsetWidth - 10 : px + 10) + 'px';
    out.style.top = (py + 10) + 'px';
    hero.classList.add('live');
  });
  hero.addEventListener('mouseleave', function () { hero.classList.remove('live'); });
})();
