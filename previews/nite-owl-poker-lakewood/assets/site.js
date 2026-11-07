(function () {
  var body = document.body;
  var burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = body.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { body.classList.remove('open'); });
  });

  // Reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Denver clock
  function denverNow() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = +x.value; });
      return new Date(o.year, o.month - 1, o.day, o.hour % 24, o.minute);
    } catch (e) { return new Date(); }
  }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var POKER = [2, 4, 5];
  var now = denverNow();
  var mins = now.getHours() * 60 + now.getMinutes();
  var d = now.getDay();

  var status = { live: false, text: '' };
  var prev = (d + 6) % 7;
  if (POKER.indexOf(d) > -1 && mins >= 17 * 60 + 30) status = { live: true, text: 'Cards are in the air right now — come on down' };
  else if (POKER.indexOf(prev) > -1 && mins < 105) status = { live: true, text: 'Games running until 1:45 AM tonight' };
  else if (POKER.indexOf(d) > -1) status = { live: false, text: 'Tonight: first cards at 5:30 PM' };
  else {
    for (var i = 1; i <= 7; i++) {
      var nd = (d + i) % 7;
      if (POKER.indexOf(nd) > -1) { status = { live: false, text: 'Next game: ' + (i === 1 ? 'tomorrow' : DAYS[nd]) + ' at 5:30 PM' }; break; }
    }
  }
  document.querySelectorAll('[data-live]').forEach(function (el) {
    el.querySelector('span').textContent = status.text;
    if (status.live) el.classList.add('on');
  });

  // Highlight today in hours table
  document.querySelectorAll('[data-day="' + d + '"]').forEach(function (tr) { tr.classList.add('today'); });

  // Next Bomb Pot Nites (1st and 3rd Mondays)
  var bp = document.querySelector('[data-bombpot]');
  if (bp) {
    var out = [], y = now.getFullYear(), m = now.getMonth();
    var today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (var k = 0; k < 4 && out.length < 3; k++) {
      var first = new Date(y, m + k, 1);
      var off = (8 - first.getDay()) % 7;
      [1 + off, 15 + off].forEach(function (day) {
        var dt = new Date(first.getFullYear(), first.getMonth(), day);
        if (dt >= today0 && out.length < 3) out.push(dt);
      });
    }
    bp.innerHTML = out.map(function (dt) {
      return '<span class="chip g">' + dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + '</span>';
    }).join('');
  }

  // Lightbox
  var lb = document.querySelector('.lb');
  if (lb) {
    var lbImg = lb.querySelector('img');
    document.querySelectorAll('[data-full]').forEach(function (b) {
      b.addEventListener('click', function () { lbImg.src = b.getAttribute('data-full'); lbImg.alt = b.querySelector('img').alt; lb.classList.add('show'); lb.querySelector('button').focus(); });
    });
    function close() { lb.classList.remove('show'); lbImg.src = ''; }
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // Demo form
  var f = document.querySelector('form[data-demo]');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.querySelector('.note').classList.add('show');
  });

  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = now.getFullYear();
})();
