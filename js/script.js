(function () {
  'use strict';

  /* ---------- Scale the Animate banner (800x300) to fit its container ---------- */
  var frame = document.getElementById('bannerFrame');
  var banner = document.getElementById('plantoBanner');
  function scaleBanner() {
    if (!frame || !banner) return;
    var s = frame.clientWidth / 800;
    banner.style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', scaleBanner);
  window.addEventListener('load', scaleBanner);
  scaleBanner();

  /* ---------- Banner button -> page (called from Animate via window.parent) ---------- */
  // In Animate the CTA does: window.parent.plantoGoToOrder();
  window.plantoGoToOrder = function () {
    var order = document.getElementById('order');
    if (order) order.scrollIntoView({ behavior: 'smooth' });
    var name = document.getElementById('name');
    if (name) setTimeout(function () { name.focus({ preventScroll: true }); }, 700);
  };

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Plant filters ---------- */
  var chips = document.querySelectorAll('.chip');
  var plants = document.querySelectorAll('.plant');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      var f = chip.dataset.filter;
      plants.forEach(function (p) {
        p.classList.toggle('is-hidden', f !== 'all' && p.dataset.type !== f);
      });
    });
  });

  /* ---------- Order form validation ---------- */
  var form = document.getElementById('orderForm');
  var ok = document.getElementById('formOk');
  function setErr(id, msg) {
    var el = document.getElementById(id);
    document.querySelector('.err[data-for="' + id + '"]').textContent = msg;
    el.classList.toggle('is-invalid', !!msg);
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var valid = true;
    valid = setErr('name', name.length < 2 ? 'Please enter your name.' : '') && valid;
    valid = setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email.') && valid;
    valid = setErr('model', form.model.value ? '' : 'Please choose a plant.') && valid;
    if (!valid) { ok.hidden = true; return; }
    ok.hidden = false;
    ok.textContent = '🌱 Thank you, ' + name.split(' ')[0] + '! Your ' + form.model.value.split(' –')[0] + ' is reserved. Check ' + email + ' for details.';
    form.reset();
  });

  /* ---------- Back-to-top ---------- */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function () { toTop.hidden = window.scrollY < 600; });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Scroll reveal ---------- */
  var targets = document.querySelectorAll('.card, .plant, .quote, .steps li, .faq, .section__head');
  targets.forEach(function (t) { t.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-in'); });
  }
})();
