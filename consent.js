/* Wildstroom: cookiebanner + Google Analytics 4 met Consent Mode v2 (14/12/2026)
   - Zonder akkoord wordt Google Analytics niet geladen (geen cookies, geen meting).
   - Keuze wordt 6 maanden bewaard (localStorage 'ws-consent').
   - Elke link met [data-cookie-settings] opent de banner opnieuw. */
(function () {
  var GA_ID = 'G-HMEWE15YWN'; // meet-ID van Google Analytics 4, bv. 'G-XXXXXXXXXX'
  var KEY = 'ws-consent', MAX = 182 * 864e5;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); if (v && Date.now() - v.t < MAX) return v; } catch (e) {}
    return null;
  }
  function save(ok) { try { localStorage.setItem(KEY, JSON.stringify({ a: ok, t: Date.now() })); } catch (e) {} }

  var loaded = false;
  function startGA() {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (loaded || !GA_ID) return; loaded = true;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
  }
  function stopGA() {
    gtag('consent', 'update', { analytics_storage: 'denied' });
    // GA-cookies opruimen als iemand zijn akkoord intrekt
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var css = '' +
    '.ws-cc{position:fixed;left:16px;bottom:16px;z-index:9999;width:min(420px,calc(100vw - 32px));background:#fff;color:#605c78;border-radius:20px;box-shadow:0 24px 60px rgba(20,20,43,.18),0 0 0 1px #e4e4ef;padding:22px 22px 20px;font:16px/1.5 "Outfit",system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden;transform:translateY(16px);opacity:0;transition:transform .35s ease,opacity .35s ease}' +
    '.ws-cc.in{transform:none;opacity:1}' +
    '.ws-cc::before{content:"";position:absolute;right:-46px;top:-46px;width:92px;height:92px;border-radius:50%;background:#ffd600}' +
    '.ws-cc-h{display:flex;align-items:center;gap:12px;margin:0 0 10px;position:relative}' +
    '.ws-av{width:44px;height:44px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 3px #fff,0 0 0 4px #e4e4ef}' +
    '.ws-t{color:#14142b;font-size:20px;font-weight:600;line-height:1.2}.ws-who{font-size:14px;color:#8184a3}' +
    '.ws-cc p{margin:0 0 16px;position:relative}.ws-cc p a{color:#4a3aff}' +
    '.ws-cc-b{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.ws-cc button{font:inherit;font-weight:500;font-size:16px;border-radius:10px;padding:12px 14px;cursor:pointer;border:1.5px solid #4a3aff;transition:background .2s,color .2s,border-color .2s}' +
    '.ws-cc .ws-ok{background:#4a3aff;color:#fff}.ws-cc .ws-ok:hover{background:#3022cd;border-color:#3022cd}' +
    '.ws-cc .ws-no{background:#fff;color:#4a3aff}.ws-cc .ws-no:hover{background:#e5ebff}' +
    '.ws-cc button:focus-visible{outline:3px solid #ffd600;outline-offset:2px}' +
    '@media (max-width:480px){.ws-cc{left:12px;right:12px;bottom:12px;width:auto;padding:18px}}' +
    '@media (prefers-reduced-motion:reduce){.ws-cc{transition:none}}';

  var box;
  function show() {
    if (!document.getElementById('ws-cc-css')) {
      var st = document.createElement('style'); st.id = 'ws-cc-css'; st.textContent = css; document.head.appendChild(st);
    }
    if (box) box.remove();
    box = document.createElement('div');
    box.className = 'ws-cc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-live', 'polite'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<div class="ws-cc-h"><img class="ws-av" src="img/ruben.jpg?v=lc1" alt="" aria-hidden="true"><div><div class="ws-t">Wij gebruiken cookies</div><div class="ws-who">Ruben, Wildstroom</div></div></div>' +
      '<p>Meten is ons vak: zo weten we wat werkt, ook op deze site. Met jouw akkoord zien we via Google Analytics welke pagina\'s bezoekers bekijken. Geen advertenties, geen doorverkoop. Meer in onze <a href="privacy.html">privacyverklaring</a>.</p>' +
      '<div class="ws-cc-b"><button type="button" class="ws-no">Nee, bedankt</button><button type="button" class="ws-ok">Ja, meet maar</button></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('in'); }); });
    box.querySelector('.ws-ok').addEventListener('click', function () { save(true); startGA(); hide(); });
    box.querySelector('.ws-no').addEventListener('click', function () { save(false); stopGA(); hide(); });
  }
  function hide() { if (!box) return; var b = box; box = null; b.classList.remove('in'); setTimeout(function () { b.remove(); }, 350); }

  var c = read();
  if (c && c.a) startGA();
  function init() {
    if (!c) show();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (a) { e.preventDefault(); show(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
