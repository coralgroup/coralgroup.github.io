/* Motor EN/ES — Global Reach Health Clinic.
   Diccionario en js/lang-es.js (window.GRC_ES / GRC_ES_PH), generado del corpus real del sitio.
   - Botón EN|ES en la cabecera (.lang-toggle), elección persistente en localStorage 'grc-lang'.
   - Primera visita: idioma del navegador. Los nombres propios no están en el diccionario y no se tocan.
   - Los <option> conservan su value en inglés: solo cambia el texto visible. */
(() => {
  'use strict';
  const DICT = window.GRC_ES || {}, PH = window.GRC_ES_PH || {};
  const $ = id => document.getElementById(id);
  let lang = 'en';
  try { lang = localStorage.getItem('grc-lang') || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'); } catch (e) {}
  if (lang !== 'es') lang = 'en';
  window.GRC_LANG = () => lang;
  window.GRC_T = s => (lang === 'es' && DICT[s]) ? DICT[s] : s;

  // Congelar los values de los <option> en su texto original (inglés)
  document.querySelectorAll('option').forEach(o => { if (!o.hasAttribute('value')) o.setAttribute('value', o.textContent.replace(/\s+/g, ' ').trim()); });

  const TITLE_EN = document.title, TITLE_ES = 'Global Reach Health Clinic · Experiencia móvil';
  const LEGAL_NOTE = 'Versión en español con fines informativos. En caso de discrepancia, prevalece la versión en inglés.';
  let applying = false;
  const norm = s => s.replace(/\s+/g, ' ').trim();

  function eachTextNode(fn) {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while (n = walk.nextNode()) nodes.push(n);
    nodes.forEach(fn);
  }
  function apply() {
    if (lang !== 'es' || applying) return;
    applying = true;
    eachTextNode(node => {
      const raw = node.nodeValue, key = norm(raw);
      if (!key) return;
      if (node.__o === undefined) node.__o = raw;
      const tr = DICT[key];
      if (tr) {
        const m = raw.match(/^(\s*)[\s\S]*?(\s*)$/);
        const nv = (m ? m[1] : '') + tr + (m ? m[2] : '');
        if (nv !== raw) node.nodeValue = nv;
      }
    });
    document.querySelectorAll('[placeholder]').forEach(e => {
      if (e.dataset.oph === undefined) e.dataset.oph = e.placeholder;
      const tr = PH[e.dataset.oph];
      if (tr && e.placeholder !== tr) e.placeholder = tr;
    });
    const lb = $('legalDocBody');
    if (lb && lb.children.length && !lb.querySelector('.i18n-note')) {
      const p = document.createElement('p');
      p.className = 'i18n-note';
      p.innerHTML = '<em>' + LEGAL_NOTE + '</em>';
      lb.prepend(p);
    }
    applying = false;
  }
  function restore() {
    applying = true;
    eachTextNode(node => { if (node.__o !== undefined && node.nodeValue !== node.__o) node.nodeValue = node.__o; });
    document.querySelectorAll('[placeholder]').forEach(e => { if (e.dataset.oph !== undefined) e.placeholder = e.dataset.oph; });
    document.querySelectorAll('.i18n-note').forEach(x => x.remove());
    applying = false;
  }
  function paintToggle() {
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.documentElement.lang = lang === 'es' ? 'es' : 'en';
    document.title = lang === 'es' ? TITLE_ES : TITLE_EN;
  }
  function setLang(next) {
    if (next === lang) return;
    lang = next === 'es' ? 'es' : 'en';
    try { localStorage.setItem('grc-lang', lang); } catch (e) {}
    if (lang === 'es') apply(); else restore();
    paintToggle();
  }
  document.querySelectorAll('.lang-toggle button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  new MutationObserver(() => { if (!applying && lang === 'es') apply(); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  paintToggle();
  if (lang === 'es') apply();
})();
