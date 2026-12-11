/* Akshara College — shared site JS: lead popup, enquiry form, language toggle.
   Leads are stored in this browser only, localStorage key akshara_leads_v1. */
var LEAD_KEY = 'akshara_leads_v1';

function saveLead(l) {
  var a = [];
  try { a = JSON.parse(localStorage.getItem(LEAD_KEY)) || []; } catch (e) {}
  a.push(l);
  try { localStorage.setItem(LEAD_KEY, JSON.stringify(a)); } catch (e) {}
}
function openLead() {
  var m = document.getElementById('lead-modal');
  if (!m) return;
  m.hidden = false; m.classList.add('open');
  var f = document.getElementById('l-name'); if (f) f.focus();
}
function closeLead() {
  var m = document.getElementById('lead-modal');
  if (!m) return;
  m.hidden = true; m.classList.remove('open');
}
window.addEventListener('load', function () { setTimeout(openLead, 600); });
(function () {
  var m = document.getElementById('lead-modal');
  if (m) m.addEventListener('click', function (e) { if (e.target === this) closeLead(); });
})();
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLead(); });
document.querySelectorAll('[data-open-lead]').forEach(function (el) {
  el.addEventListener('click', openLead);
});
function validPhone(p) { return /^[0-9+][0-9+ -]{9,14}$/.test(p.trim()); }
function goThankYou() { setTimeout(function () { window.location.href = 'thank-you.html'; }, 1400); }

var leadForm = document.getElementById('lead-form');
if (leadForm) {
  leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('l-name').value.trim(),
        p = document.getElementById('l-phone').value.trim(),
        pl = document.getElementById('l-place').value.trim(),
        s = document.getElementById('lead-status');
    if (!n || !validPhone(p) || !pl) { s.textContent = 'Please fill your name, a valid mobile number and your place.'; return; }
    saveLead({ name: n, phone: p, place: pl, source: 'popup', at: new Date().toISOString() });
    s.textContent = 'Thank you, ' + n + '. The admissions team will call you back.';
    this.reset();
    goThankYou();
  });
}
var enqForm = document.getElementById('enquiry-form');
if (enqForm) {
  enqForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('f-name').value.trim(),
        p = document.getElementById('f-phone').value.trim(),
        pl = document.getElementById('f-place').value.trim(),
        s = document.getElementById('form-status');
    if (!n || !validPhone(p) || !pl) { s.textContent = 'Please fill your name, a valid mobile number and your place.'; return; }
    saveLead({ name: n, phone: p, place: pl, course: document.getElementById('f-course').value, message: document.getElementById('f-msg').value.trim(), source: 'enquiry-form', at: new Date().toISOString() });
    s.textContent = 'Thank you, ' + n + '. Your enquiry is saved — the admissions team will call you back.';
    this.reset();
    goThankYou();
  });
}
/* Language toggle: English / Kannada (main UI strings) */
var I18N = {
en:{'nav.about':'About','nav.courses':'Courses','nav.campus':'Campus','nav.admissions':'Admissions','nav.contact':'Contact','nav.apply':'Apply Now',
'hero.kicker':'AKSHARA 2026–27','hero.sub':'PUC Science, Commerce and Arts, and degree courses BCA, BCom and BBA — on one campus in Ballari, with hostels for girls and boys and buses across the city.',
'hero.cta1':'Explore PUC Courses','hero.cta2':'Explore Degree Courses',
'programs.title':'Programs','courses.title':'Courses Offered','degree.title':'Degree Courses','why.title':'Why Akshara','people.title':'Our People','about.title':'About the College','campus.title':'Campus Life','faculty.title':'Faculty','steps.title':'How Admission Works','faq.title':'Questions Parents Ask Us','banner.title':'Live your story at Akshara','enquire.title':'Enquire Now'},
kn:{'nav.about':'ನಮ್ಮ ಬಗ್ಗೆ','nav.courses':'ಕೋರ್ಸ್‌ಗಳು','nav.campus':'ಕ್ಯಾಂಪಸ್','nav.admissions':'ಪ್ರವೇಶ','nav.contact':'ಸಂಪರ್ಕ','nav.apply':'ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
'hero.kicker':'ಅಕ್ಷರ 2026–27','hero.sub':'ಪಿಯುಸಿ ವಿಜ್ಞಾನ, ವಾಣಿಜ್ಯ ಮತ್ತು ಕಲೆಗಳು, ಮತ್ತು ಬಿಸಿಎ, ಬಿಕಾಂ, ಬಿಬಿಎ ಪದವಿ ಕೋರ್ಸ್‌ಗಳು — ಬಳ್ಳಾರಿಯಲ್ಲಿ ಒಂದೇ ಕ್ಯಾಂಪಸ್‌ನಲ್ಲಿ, ಬಾಲಕಿಯರು ಮತ್ತು ಬಾಲಕರಿಗೆ ಹಾಸ್ಟೆಲ್ ಮತ್ತು ನಗರದಾದ್ಯಂತ ಬಸ್ ಸೌಲಭ್ಯ.',
'hero.cta1':'ಪಿಯುಸಿ ಕೋರ್ಸ್‌ಗಳನ್ನು ನೋಡಿ','hero.cta2':'ಪದವಿ ಕೋರ್ಸ್‌ಗಳನ್ನು ನೋಡಿ',
'programs.title':'ಕೋರ್ಸ್‌ಗಳು','courses.title':'ಲಭ್ಯವಿರುವ ಕೋರ್ಸ್‌ಗಳು','degree.title':'ಪದವಿ ಕೋರ್ಸ್‌ಗಳು','why.title':'ಅಕ್ಷರ ಏಕೆ','people.title':'ನಮ್ಮ ಜನರು','about.title':'ಕಾಲೇಜಿನ ಬಗ್ಗೆ','campus.title':'ಕ್ಯಾಂಪಸ್ ಜೀವನ','faculty.title':'ಬೋಧಕ ವರ್ಗ','steps.title':'ಪ್ರವೇಶ ಹೇಗೆ','faq.title':'ಪೋಷಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು','banner.title':'ಅಕ್ಷರದಲ್ಲಿ ನಿಮ್ಮ ಕಥೆ ಬರೆಯಿರಿ','enquire.title':'ಈಗ ವಿಚಾರಿಸಿ'}};
function setLang(lang) {
  var d = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  var enBtn = document.getElementById('lang-en'), knBtn = document.getElementById('lang-kn');
  if (enBtn) enBtn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
  if (knBtn) knBtn.setAttribute('aria-pressed', lang === 'kn' ? 'true' : 'false');
  var nav = document.querySelectorAll('.main-nav a');
  var keys = ['nav.about', 'nav.courses', 'nav.campus', 'nav.admissions', 'nav.contact'];
  nav.forEach(function (a, i) { if (d[keys[i]]) a.textContent = d[keys[i]]; });
  var applyBtn = document.querySelector('.site-header .btn-red'); if (applyBtn) applyBtn.textContent = d['nav.apply'];
  var k = document.querySelector('.hero-kicker'); if (k) k.textContent = d['hero.kicker'];
  var s = document.querySelector('.hero-sub'); if (s) s.textContent = d['hero.sub'];
  var ctas = document.querySelectorAll('.hero-ctas .btn');
  if (ctas[0]) ctas[0].textContent = d['hero.cta1'];
  if (ctas[1]) ctas[1].textContent = d['hero.cta2'];
  var map = {'programs-title':'programs.title','courses-title':'courses.title','degree-title':'degree.title','why-title':'why.title','people-title':'people.title','about-title':'about.title','campus-title':'campus.title','faculty-title':'faculty.title','steps-title':'steps.title','faq-title':'faq.title','enquire-title':'enquire.title'};
  Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el && d[map[id]]) el.textContent = d[map[id]]; });
  var b = document.querySelector('.apply-banner h2'); if (b) b.textContent = d['banner.title'];
}
(function () {
  var enBtn = document.getElementById('lang-en'), knBtn = document.getElementById('lang-kn');
  if (enBtn) enBtn.addEventListener('click', function () { setLang('en'); });
  if (knBtn) knBtn.addEventListener('click', function () { setLang('kn'); });
})();

/* Demo watermark: "DEMO • Content Will Be Updated" — fixed diagonal tiled
   overlay injected on every page. Non-interactive (pointer-events:none in
   CSS) and below the lead modal (z-index 300), so it never blocks a click. */
(function () {
  function addWatermark() {
    if (document.querySelector('.demo-watermark')) return;
    var wm = document.createElement('div');
    wm.className = 'demo-watermark';
    wm.setAttribute('aria-hidden', 'true');
    var inner = document.createElement('div');
    inner.className = 'demo-watermark-inner';
    var i, s;
    for (i = 0; i < 200; i++) {
      s = document.createElement('span');
      s.textContent = 'DEMO \u2022 Content Will Be Updated';
      inner.appendChild(s);
    }
    wm.appendChild(inner);
    document.body.appendChild(wm);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addWatermark);
  } else {
    addWatermark();
  }
})();
