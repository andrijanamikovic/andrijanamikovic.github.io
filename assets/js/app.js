// Header: solid once scrolled or when the mobile menu is open.
(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (!header || !btn || !nav) return;

  function paint() {
    header.classList.toggle('scrolled', window.scrollY > 10 || nav.classList.contains('open'));
  }
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
    paint();
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  window.addEventListener('scroll', paint, { passive: true });
  paint();
})();

// Hero prompt: typed examples, and a button that takes you to the matching page.
(function () {
  var form = document.querySelector('.ask');
  if (!form) return;
  var input = form.querySelector('input');
  var out = form.querySelector('.typed span');
  var prompts = [
    'What have you built for enterprise clients?',
    'Show me your recent projects',
    'How do you work with AI?',
    'Who is Andrijana?',
    'Can I see your CV?'
  ];
  var routes = [
    [/\b(ai|llm|llama|claude|langchain|agent|automat)/i, 'ai.html'],
    [/(project|github|built|build|app)\b|projects/i, 'projects.html'],
    [/(experience|enterprise|client|gis|work|job)/i, 'experience.html'],
    [/(cv|resume|r[ée]sum[ée])/i, 'cv.html'],
    [/(study|studied|education|degree)/i, 'education.html'],
    [/(who|about|you)/i, 'about.html']
  ];
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim() || out.textContent || prompts[0];
    var hit = routes.filter(function (r) { return r[0].test(q); })[0];
    window.location.href = hit ? hit[1] : 'about.html';
  });
  input.addEventListener('input', function () { form.classList.toggle('filled', input.value !== ''); });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = prompts[0]; return; }
  var i = 0, n = 0, back = false;
  (function tick() {
    var s = prompts[i], wait;
    n += back ? -1 : 1;
    out.textContent = s.slice(0, n);
    wait = back ? 40 : 65;
    if (!back && n >= s.length) { back = true; wait = 1400; }
    else if (back && n <= 0) { back = false; i = (i + 1) % prompts.length; wait = 500; }
    setTimeout(tick, wait);
  })();
})();
