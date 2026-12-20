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

// Header route: scroll progress drawn as a road, with a tick for each section.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    var car = document.querySelector('.lines .car');
    if (car) car.remove();
  }

  var route = document.createElement('div');
  route.className = 'route';
  route.setAttribute('aria-hidden', 'true');
  route.innerHTML = '<span class="fill"></span><span class="dot"></span>';
  header.appendChild(route);
  var fill = route.firstChild, dot = route.lastChild;

  function ticks() {
    route.querySelectorAll('.wp').forEach(function (n) { n.remove(); });
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    document.querySelectorAll('main .section').forEach(function (s) {
      var pct = Math.min(100, s.offsetTop / max * 100);
      var t = document.createElement('span');
      t.className = 'wp';
      t.style.left = pct + '%';
      route.appendChild(t);
    });
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    fill.style.width = (p * 100) + '%';
    dot.style.left = 'calc(' + (p * 100) + '% + ' + (5 - p * 10) + 'px)';
  }

  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', function () { ticks(); progress(); });
  window.addEventListener('load', function () { ticks(); progress(); });
  ticks(); progress();

  // Section dividers draw in as they come into view.
  var secs = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    secs.forEach(function (s) { io.observe(s); });
  } else {
    secs.forEach(function (s) { s.classList.add('in'); });
  }
})();
