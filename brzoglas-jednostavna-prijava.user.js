// ==UserScript==
// @name         Brzoglas – jednostavna prijava rada
// @namespace    brzoglas-jednostavna-prijava
// @version      1.3.3
// @description  Pojednostavljeni zaslon za prijavu i odjavu rada na PAUK radnoj stanici, samo za odabrane radnike.
// @match        https://brzoglas.vanado.hr/*
// @grant        none
// @run-at       document-idle
// @downloadURL  https://raw.githubusercontent.com/rorogulj/brzoglas-jednostavna-prijava/main/brzoglas-jednostavna-prijava.user.js
// @updateURL    https://raw.githubusercontent.com/rorogulj/brzoglas-jednostavna-prijava/main/brzoglas-jednostavna-prijava.user.js
// ==/UserScript==
// Postavke (dodatni radnici, full screen, vrijeme odjave): dodaj #pj-postavke na kraj adrese stranice.
// Spremaju se na tabletu i ažuriranje ih ne briše.
// Ova se datoteka slaže skriptom build.py; uređuju se content.js i content.css.

(function () {
  const s = document.createElement('style');
  s.id = 'pj-css';
  s.textContent = "/* Brzoglas – jednostavna prijava rada */\nhtml.pj-active body { overflow: hidden !important; }\n\n#pj-root .pj-screen {\n  position: fixed; inset: 0; z-index: 2147483000;\n  background: #ffffff; color: #1d1d1f;\n  font-family: Roboto, Helvetica, Arial, sans-serif;\n  display: flex; flex-direction: column; align-items: stretch;\n  padding: 20px 28px 28px; box-sizing: border-box; overflow-y: auto;\n}\n#pj-root button { font-family: inherit; cursor: pointer; border: 0; }\n\n#pj-root .pj-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }\n#pj-root .pj-hello { font-size: 30px; }\n#pj-root .pj-top-right { display: flex; align-items: center; gap: 12px; }\n#pj-root .pj-logout { background: #fff; color: #d93025; border: 3px solid #d93025 !important; font-size: 22px; font-weight: 700; padding: 14px 26px; border-radius: 14px; }\n#pj-root .pj-logout:active { background: #fde8e6; }\n#pj-root .pj-link { background: none; color: #4a4a68; font-size: 18px; text-decoration: underline; padding: 10px; }\n#pj-root .pj-mt { margin-top: 24px; align-self: center; font-size: 22px; }\n#pj-root .pj-h { font-size: 28px; font-weight: 500; margin: 10px 0 18px; }\n\n#pj-root .pj-orders { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }\n#pj-root .pj-order {\n  background: #2b62d9; color: #fff; text-align: left; border-radius: 18px;\n  padding: 28px 26px; min-height: 150px; box-shadow: 0 4px 12px rgba(0,0,0,.15);\n  display: flex; flex-direction: column; align-items: flex-start; justify-content: center;\n}\n#pj-root .pj-order:active { transform: scale(.98); background: #1f4fb8; }\n#pj-root .pj-order-title { font-size: 32px; font-weight: 700; line-height: 1.15; text-transform: uppercase; }\n#pj-root .pj-order-meta { font-size: 18px; opacity: .85; margin-top: 12px; }\n#pj-root .pj-job { background: #f4f5f7; border-radius: 18px; padding: 24px 26px; margin-bottom: 22px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }\n#pj-root .pj-job .pj-order-meta { color: #555; opacity: 1; }\n\n#pj-root .pj-status { font-size: 34px; text-align: center; margin: 20px 0 28px; color: #555; }\n#pj-root .pj-status.pj-green { color: #1b7f3a; }\n#pj-root .pj-btn { font-size: 34px; font-weight: 700; border-radius: 18px; padding: 34px 20px; color: #fff; flex: 1; }\n#pj-root .pj-wide { width: 100%; flex: none; }\n#pj-root .pj-red { background: #d93025; }\n#pj-root .pj-green-btn { background: #1b9e4b; }\n#pj-root .pj-grey { background: #8a8a99; flex: 0 0 30%; }\n#pj-root .pj-btn:active { filter: brightness(.9); }\n#pj-root .pj-row { display: flex; gap: 18px; margin-top: 26px; }\n\n#pj-root .pj-qty { display: flex; align-items: center; justify-content: center; gap: 30px; }\n#pj-root .pj-qbtn { width: 130px; height: 130px; border-radius: 50%; background: #2b2b3a; color: #fff; font-size: 70px; line-height: 1; }\n#pj-root .pj-qval { font-size: 90px; font-weight: 700; min-width: 180px; text-align: center; }\n\n#pj-root .pj-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; }\n#pj-root .pj-big { font-size: 32px; }\n#pj-root .pj-spinner { width: 80px; height: 80px; border: 10px solid #ccd; border-top-color: #2b62d9; border-radius: 50%; animation: pj-spin 1s linear infinite; }\n@keyframes pj-spin { to { transform: rotate(360deg); } }\n\n#pj-root .pj-flash {\n  position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%);\n  background: #333; color: #fff; font-size: 30px; font-weight: 700;\n  padding: 22px 36px; border-radius: 16px; max-width: 90vw; text-align: center;\n}\n#pj-root .pj-flash-ok { background: #1b9e4b; }\n#pj-root .pj-flash-err { background: #d93025; font-size: 24px; }\n\n#pj-root .pj-back {\n  position: fixed; right: 16px; bottom: 16px; z-index: 2147483000;\n  background: #2b62d9; color: #fff; font-size: 18px; font-weight: 700;\n  padding: 14px 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.25);\n}\n\n/* v1.0 */\n#pj-root .pj-blue { background: #2b62d9; }\n#pj-root .pj-row-wide { width: 100%; max-width: 900px; }\n#pj-root .pj-pageno { align-self: center; font-size: 22px; color: #555; flex: 0 0 auto; }\n#pj-root .pj-done { background: #1b9e4b; color: #fff; margin: -20px -28px 0; padding: 28px; }\n#pj-root .pj-done + .pj-foot { background: #1b9e4b; margin: 0 -28px -28px; padding: 0 28px 28px; }\n#pj-root .pj-check { font-size: 160px; line-height: 1; font-weight: 700; }\n#pj-root .pj-done-text { font-size: 56px; font-weight: 800; text-align: center; }\n#pj-root .pj-err-title { font-size: 48px; font-weight: 800; color: #d93025; }\n#pj-root .pj-center .pj-big { text-align: center; }\n#pj-root .pj-foot { margin-top: auto; padding-top: 18px; display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }\n#pj-root .pj-count { font-size: 24px; font-weight: 700; color: #d93025; }\n#pj-root .pj-ver { margin-left: auto; font-size: 13px; color: #999; }\n#pj-root .pj-note { font-size: 24px; font-weight: 600; color: #b3261e; margin: -6px 0 18px; }\n#pj-root .pj-gap { margin-top: 18px; }\n\n/* postavke */\n#pj-settings { position: fixed; inset: 0; z-index: 2147483600; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; font-family: Roboto, Helvetica, Arial, sans-serif; }\n#pj-settings .pj-set-box { background: #fff; color: #1d1d1f; border-radius: 16px; padding: 24px; width: 100%; max-width: 640px; max-height: 100%; overflow-y: auto; }\n#pj-settings h2 { font-size: 22px; margin: 0 0 10px; }\n#pj-settings p { font-size: 16px; margin: 0 0 10px; }\n#pj-settings .pj-set-hint { color: #555; }\n#pj-settings .pj-set-ta { width: 100%; min-height: 180px; font-size: 18px; padding: 10px; box-sizing: border-box; }\n#pj-settings label { display: block; font-size: 18px; margin: 14px 0; }\n#pj-settings input[type=checkbox] { width: 22px; height: 22px; vertical-align: middle; }\n#pj-settings .pj-set-num { width: 5em; font-size: 18px; padding: 4px; }\n#pj-settings .pj-set-row { display: flex; gap: 12px; justify-content: flex-end; margin-top: 18px; }\n#pj-settings button { font-size: 20px; font-weight: 700; padding: 14px 26px; border-radius: 12px; border: 0; cursor: pointer; }\n#pj-settings .pj-set-save { background: #2b62d9; color: #fff; }\n#pj-settings .pj-set-cancel { background: #e3e3e8; color: #1d1d1f; }\n\n#pj-root .pj-setup { position: fixed; left: 16px; right: 16px; bottom: 16px; z-index: 2147483000; background: #2b62d9; color: #fff; font-size: 20px; font-weight: 700; padding: 18px 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.3); }\n\n/* prijava karticom */\nhtml.pj-login-active body { overflow: hidden !important; }\n#pj-root .pj-login .pj-card { width: 260px; height: 165px; border-radius: 20px; background: #2b62d9; position: relative; box-shadow: 0 10px 30px rgba(43,98,217,.35); margin-bottom: 20px; }\n#pj-root .pj-login .pj-card-chip { position: absolute; left: 28px; top: 58px; width: 56px; height: 44px; border-radius: 8px; background: #ffd666; }\n#pj-root .pj-login .pj-card-waves { position: absolute; right: 26px; top: 44px; color: #fff; font-size: 56px; font-weight: 700; letter-spacing: -6px; }\n#pj-root .pj-login-title { font-size: 64px; font-weight: 800; text-align: center; line-height: 1.05; }\n#pj-root .pj-login-msg { margin-top: 18px; font-size: 26px; font-weight: 700; color: #d93025; text-align: center; }\n#pj-root .pj-login-manual { background: #e3e3e8; color: #1d1d1f; font-size: 20px; font-weight: 600; padding: 16px 24px; border-radius: 12px; }\n#pj-root .pj-notice { background: #1b9e4b; color: #fff; font-size: 34px; font-weight: 800; text-align: center; padding: 22px; border-radius: 18px; margin-bottom: 18px; }\n#pj-root .pj-stay { margin-top: 28px; background: #fff; color: #14713a; font-size: 30px; font-weight: 800; padding: 26px 40px; border-radius: 18px; }\n\n/* prebacivanje prikaza: gore po sredini */\n#pj-root .pj-top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }\n#pj-root .pj-top-right { justify-content: flex-end; }\n#pj-root .pj-back { top: 10px; bottom: auto; left: 50%; right: auto; transform: translateX(-50%); white-space: nowrap; }\n";
  document.head.appendChild(s);
})();

/*
 * Brzoglas – jednostavna prijava rada (v1.3)
 * Prikazuje pojednostavljeni zaslon preko PAUK radne stanice (brzoglas.vanado.hr)
 * samo za radnike s popisa. Ostali korisnici vide originalnu stranicu.
 *
 * Dodatak ne mijenja stranicu Vanada; samo "klika umjesto radnika" isti tok:
 *   nalog -> pločica operacije -> "Stvori dnevnik" -> Dodaj      (početak rada)
 *   pločica operacije -> "Zatvori dnevnik rada" -> Odjava        (kraj rada)
 * Nakon početka rada i nakon 20 s bez dodira radnik se automatski odjavljuje.
 * Nakon kraja rada ostaje prijavljen na popisu poslova.
 */
(function () {
  'use strict';
  if (window.__pjLoaded) return;
  window.__pjLoaded = true;

  const VERSION = '1.3.3';

  // ---------------- Postavke ----------------
  // Postavke se NE uređuju ovdje, nego na tabletu: dodavanjem #pj-postavke
  // na kraj adrese stranice.
  // Spremaju se na tabletu, pa ih ažuriranje skripte ne briše.
  const DEFAULT_CONFIG = {
    workers: [],                  // puno ime ili korisničko ime (npr. 'iprezime')
    allWorkers: false,            // true = jednostavni prikaz za sve
    fullscreen: true,             // na prvi dodir prebaci stranicu preko cijelog zaslona
    simpleLogin: true,            // jednostavna stranica za prijavu ("Prisloni karticu")
    idleSeconds: 20,              // odjava nakon toliko sekundi bez dodira
    doneSeconds: 6,               // odjava toliko sekundi nakon početka/kraja rada
  };

  // Središnji popis radnika s jednostavnim prikazom, isti za sve tablete.
  // Datoteka je javna, pa ovdje nisu imena nego SHA-256 otisci imena
  // (mala slova, bez kvačica). Dodatni radnici mogu se upisati u postavkama tableta.
  const CENTRAL_WORKERS = [
    'cc72b231d0a6fba180739fe68a7c711fd0ad3967f60f2b5854f7784daca49088', // testni račun
  ];

  const SEL = {
    userName: 'header.mud-appbar p.mud-typography-body1',
    orderCard: '.mud-main-content .mud-card',
    orderNumber: '.mud-card-header h6',
    orderOpen: '.mud-card-header-actions button',
    orderDesc: '.mud-card-content button .mud-button-label',
    tile: '.pauk-workstatiom-log-button-label', // (sic) tako se zove na stranici
    tileInfo: '.workstation-button-individual-info',
    dialog: '.mud-dialog',
    orderTitle: '.mud-main-content p.mud-typography-body1',
    nextPage: '.mud-pagination button[aria-label="Next page"]',
    prevPage: '.mud-pagination button[aria-label="Previous page"]',
    currentPage: '.mud-pagination button[aria-current="page"]',
  };

  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const ownText = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();

  // Pohrana postavki: Violentmonkey (GM_*), dodatak (browser.storage) ili,
  // ako ničeg nema, localStorage stranice.
  const hasGM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const hasExt = typeof browser !== 'undefined' && browser.storage && browser.storage.local;
  async function readStore() {
    try {
      if (hasGM) return JSON.parse(GM_getValue('config', '{}') || '{}') || {};
      if (hasExt) return await browser.storage.local.get(Object.keys(DEFAULT_CONFIG));
      return JSON.parse(localStorage.getItem('pj-config') || '{}') || {};
    } catch (e) { return {}; }
  }
  async function writeStore(c) {
    if (hasGM) GM_setValue('config', JSON.stringify(c));
    else if (hasExt) await browser.storage.local.set(c);
    else localStorage.setItem('pj-config', JSON.stringify(c));
  }
  let configured = false; // jesu li postavke ikad spremljene na ovom uređaju
  async function loadConfig() {
    const c = await readStore();
    configured = Array.isArray(c.workers) || typeof c.allWorkers === 'boolean';
    const out = { ...DEFAULT_CONFIG };
    if (Array.isArray(c.workers)) out.workers = c.workers;
    for (const k of ['allWorkers', 'fullscreen', 'simpleLogin']) if (typeof c[k] === 'boolean') out[k] = c[k];
    for (const k of ['idleSeconds', 'doneSeconds']) if (Number(c[k]) > 0) out[k] = Number(c[k]);
    return out;
  }

  let config = DEFAULT_CONFIG;
  let busy = false;        // dok dodatak klika po stranici
  let fullView = false;    // zatražen originalni prikaz
  let mode = null;         // {k:'confirmStart',order} | {k:'confirmEnd'} | {k:'done',text} | {k:'error',msg}
  let lastTouch = Date.now();
  let logoutAt = 0;        // vrijeme automatske odjave nakon uspješne radnje
  let lastUser = '';
  let lastKey = '';
  let settingsOpen = false;
  let notice = null;       // kratka zelena poruka na popisu poslova {text, until}
  let loginManual = false; // na stranici za prijavu zatražena obična prijava lozinkom
  let loginManualAt = 0;

  // ---------------- Čitanje stanja stranice ----------------
  // Ime prijavljenog korisnika. Na uskom ekranu (tablet) stranica ime ne prikazuje,
  // pa se čita iz podataka o prijavi koje stranica sama sprema (samo ime i
  // korisničko ime, ništa drugo).
  function currentUserInfo() {
    let fullName = '', username = '';
    try {
      const u = JSON.parse(localStorage.getItem('user') || 'null');
      if (u) { fullName = u.FullName || ''; username = u.Username || ''; }
    } catch (e) { /* nema podataka */ }
    if (!fullName) fullName = $(SEL.userName)?.textContent.trim() || '';
    return { fullName, username };
  }
  function currentUser() {
    if (!$('header.mud-appbar')) return ''; // nitko nije prijavljen
    const u = currentUserInfo();
    return u.fullName || u.username;
  }
  const hashCache = {};
  function hashOf(text) { // vraća otisak ako je već izračunat, inače ga računa u pozadini
    const key = norm(text);
    if (!key) return '';
    if (key in hashCache) return hashCache[key];
    hashCache[key] = '';
    try {
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)).then((buf) => {
        hashCache[key] = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
        lastKey = ''; // ponovno iscrtaj
      }).catch(() => {});
    } catch (e) { /* bez otisaka: vrijedi samo popis s tableta */ }
    return '';
  }
  function isSimpleUser(name) {
    if (!name) return false;
    if (config.allWorkers) return true;
    const { fullName, username } = currentUserInfo();
    if (config.workers.some((w) => norm(w) === norm(fullName) || (username && norm(w) === norm(username)))) return true;
    const h1 = hashOf(fullName), h2 = hashOf(username);
    return CENTRAL_WORKERS.some((h) => h === h1 || h === h2);
  }

  function page() {
    const p = location.pathname.replace(/\/+$/, '');
    if (p.endsWith('/work-station/logging')) return 'logging';
    if (p.endsWith('/work-station')) return 'list';
    return 'other';
  }

  function readOrders() {
    return $$(SEL.orderCard).map((card) => {
      const desc = $(SEL.orderDesc, card)?.textContent.trim() || '';
      return {
        number: $(SEL.orderNumber, card)?.textContent.trim() || '',
        // "GOP00002, kalup centralne klupe pelagosa" -> "kalup centralne klupe pelagosa"
        title: desc.replace(/^[A-Z0-9]+,\s*/, '') || desc,
        due: ($$('p', card).find((p) => /Rok isporuke/i.test(p.textContent))?.textContent || '').replace(/Rok isporuke:\s*/i, '').trim(),
      };
    });
  }
  function orderCard(number) {
    return $$(SEL.orderCard).find((c) => ($(SEL.orderNumber, c)?.textContent.trim() || '') === number);
  }

  function readTiles() {
    return $$(SEL.tile).map((label) => {
      const rows = $$(SEL.tileInfo, label);
      // Pločica prikazuje vrijeme početka, a nakon odjave i vrijeme završetka.
      // Rad je u tijeku samo ako postoji početak, a nema završetka.
      const times = rows.map((d) => d.textContent).filter((t) => /\d{1,2}:\d{2}/.test(t));
      return {
        button: label.closest('button'),
        name: [rows[0], rows[1]].map((r) => (r ? ownText(r) : '')).filter(Boolean).join(' · '),
        started: times.length === 1,
        startedAt: ((times[0] || '').match(/\d{1,2}:\d{2}/) || [''])[0],
      };
    });
  }

  function orderTitle() {
    const p = $$(SEL.orderTitle).find((e) => /^\S+-\d+\s/.test(e.textContent.trim()));
    const t = (p?.textContent || '').trim();
    const m = t.match(/^(\S+)\s+([\s\S]*)$/) || [t, t, ''];
    return { number: m[1].trim(), title: m[2].replace(/,\s*[\d.,]+\s*kom\s*$/i, '').trim() };
  }

  function findDialog(titleRe) { return $$(SEL.dialog).find((d) => titleRe.test(d.innerText)); }
  function buttonByText(root, re) { return $$('button', root).find((b) => re.test(b.innerText.trim())); }

  async function waitFor(fn, timeout = 8000, step = 150) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
      const v = fn();
      if (v) return v;
      await sleep(step);
    }
    return null;
  }

  // Zatvori sve prozore stranice koji su ostali otvoreni (nakon greške).
  async function closeDialogs() {
    for (let i = 0; i < 3; i++) {
      const d = $(SEL.dialog);
      if (!d) return;
      (buttonByText(d, /^odustani$/i) || $('.mud-button-close', d))?.click();
      await sleep(400);
    }
  }

  // Gumb za odjavu korisnika u zaglavlju stranice (ikona "izlaz", zadnji gumb desno).
  function logoutButton() {
    const btns = $$('header.mud-appbar button');
    return btns.find((b) => $$('path', b).some((p) => (p.getAttribute('d') || '').startsWith('M17 7l-1.41 1.41L18.17 11H8v2h')))
      || btns[btns.length - 1] || null;
  }
  async function logout() {
    if (busy) return;
    busy = true; logoutAt = 0; render();
    try {
      await closeDialogs();
      // vrati se na popis, da idući radnik nakon prijave ne završi u tuđem nalogu
      if (page() === 'logging') { goBack(); await waitFor(() => page() === 'list', 3000); }
      const b = logoutButton();
      if (!b) throw new Error('Nema gumba za odjavu.');
      b.click();
      // stranica pita "Jeste li sigurni da se želite odjaviti?"
      const dlg = await waitFor(() => findDialog(/želite odjaviti/i) || !currentUser(), 4000);
      if (dlg && dlg !== true) {
        const ok = buttonByText(dlg, /^ok$/i);
        if (!ok) throw new Error('Nema potvrde odjave.');
        ok.click();
      }
      if (!(await waitFor(() => !currentUser(), 6000))) throw new Error('Odjava nije uspjela.');
      mode = null;
    } catch (e) {
      await closeDialogs();
      mode = { k: 'error', msg: e.message };
      lastTouch = Date.now();
    } finally {
      busy = false; render();
    }
  }

  // "Povratak": na širokom ekranu gumb s tekstom, na tabletu samo strelica.
  function goBack() {
    const b = buttonByText(document, /^povratak$/i)
      || $$('.mud-main-content button.mud-icon-button').find((x) => !x.closest('.mud-scroll-to-top, .mud-tabs, .mud-dialog'));
    if (b) b.click(); else history.back();
  }

  // Na ovom tabletu pamti se na kojem nalogu radnik radi, da ga pri idućoj
  // prijavi odmah dočeka zaslon "ZAVRŠI RAD".
  const MEM_KEY = 'pj-active-order';
  function memory() { try { return JSON.parse(localStorage.getItem(MEM_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function remember(number) {
    try {
      const m = memory(); const u = currentUserInfo().username || currentUser();
      if (number) m[u] = number; else delete m[u];
      localStorage.setItem(MEM_KEY, JSON.stringify(m));
    } catch (e) { /* bez pamćenja */ }
  }
  function remembered() { return memory()[currentUserInfo().username || currentUser()] || ''; }

  // ---------------- Radnje ----------------
  function done(text) {
    mode = { k: 'done', text };
    logoutAt = Date.now() + config.doneSeconds * 1000;
  }

  async function fail(e) {
    await closeDialogs();
    mode = { k: 'error', msg: e.message };
  }

  async function openOrder(number) {
    // Na sporijem tabletu stranica se zna još iscrtavati, pa prvi klik propadne:
    // pričekaj popis, klikni, i ako se nalog ne otvori, pokušaj ponovno.
    if (!(await waitFor(() => orderCard(number), 8000))) throw new Error('Nalog ' + number + ' više nije na popisu.');
    let opened = false;
    for (let i = 0; i < 4 && !opened; i++) {
      await sleep(i ? 600 : 250);
      const card = orderCard(number);
      if (card) $(SEL.orderOpen, card)?.click();
      opened = !!(await waitFor(() => page() === 'logging', 4000));
    }
    if (!opened) throw new Error('Nalog se nije otvorio.');
    if (!(await waitFor(() => readTiles().length, 15000))) throw new Error('Operacije naloga se nisu učitale.');
    await sleep(500);
  }

  async function startTile(index) {
    const tile = readTiles()[index];
    if (!tile) throw new Error('Nema operacije za prijavu.');
    let dlg = null;
    for (let i = 0; i < 3 && !dlg; i++) {
      const t = readTiles()[index];
      if (t && !$(SEL.dialog)) t.button.click();
      dlg = await waitFor(() => findDialog(/Stvori dnevnik/i), 5000);
    }
    if (!dlg) throw new Error('Nije se pojavio prozor za prijavu.');
    const add = buttonByText(dlg, /^dodaj$/i);
    if (!add) throw new Error('Nema gumba "Dodaj".');
    add.click();
    const ok = await waitFor(() => !findDialog(/Stvori dnevnik/i) && readTiles().some((t) => t.started), 10000);
    if (!ok) throw new Error('Prijava rada nije potvrđena.');
    remember(orderTitle().number);
    done('RAD ZAPOČET ' + (readTiles().find((t) => t.started)?.startedAt || ''));
  }

  // Radnik je potvrdio posao s popisa.
  async function startWork(order) {
    busy = true; mode = null; render();
    try {
      // Radnik radi na jednom poslu odjednom: ako ovaj tablet pamti da radi na
      // drugom nalogu, prvo se taj rad završi.
      const prev = remembered();
      if (prev && prev !== order.number && orderCard(prev)) {
        await openOrder(prev);
        if (readTiles().some((t) => t.started)) await endTile(); else remember('');
        goBack();
        if (!(await waitFor(() => page() === 'list' && orderCard(order.number), 6000))) throw new Error('Popis poslova se nije otvorio.');
        await sleep(300);
      }
      await openOrder(order.number);
      const tiles = readTiles();
      if (tiles.some((t) => t.started)) { remember(order.number); return; } // već radi: zaslon "ZAVRŠI RAD"
      if (tiles.length === 1) await startTile(0);
      // više operacija: ostaje zaslon s izborom
    } catch (e) {
      await fail(e);
    } finally {
      busy = false; render();
    }
  }

  async function startChosen(index) {
    busy = true; mode = null; render();
    try { await startTile(index); } catch (e) { await fail(e); } finally { busy = false; render(); }
  }

  async function endWork() {
    busy = true; mode = null; render();
    try {
      await endTile();
      // nakon kraja rada radnik ostaje prijavljen i vraća se na popis poslova
      goBack();
      await waitFor(() => page() === 'list', 4000);
      notice = { text: 'RAD ZAVRŠEN', until: Date.now() + 5000 };
      lastTouch = Date.now();
    } catch (e) {
      await fail(e);
    } finally {
      busy = false; render();
    }
  }

  // Zatvori dnevnik rada na otvorenom nalogu (bez poruke i odjave korisnika).
  async function endTile() {
    {
      const tile = readTiles().find((t) => t.started);
      if (!tile) throw new Error('Nisi prijavljen na rad.');
      let dlg = null;
      for (let i = 0; i < 3 && !dlg; i++) {
        const t = readTiles().find((x) => x.started);
        if (t && !$(SEL.dialog)) t.button.click();
        dlg = await waitFor(() => findDialog(/Zatvori dnevnik rada/i), 5000);
      }
      if (!dlg) throw new Error('Nije se pojavio prozor za odjavu rada.');
      await sleep(300);
      const btn = buttonByText(dlg, /odjava dnevnika rada/i);
      if (!btn) throw new Error('Nema gumba za odjavu rada.');
      btn.click(); // količine ostaju kako ih stranica ponudi; unosi ih voditelj
      const ok = await waitFor(() => !findDialog(/Zatvori dnevnik rada/i) && !readTiles().some((t) => t.started), 10000);
      if (!ok) throw new Error('Kraj rada nije potvrđen.');
      remember('');
    }
  }

  // Pri prijavi: ako ovaj tablet pamti da radnik radi na nalogu, otvori ga odmah.
  async function resumeRemembered() {
    const number = remembered();
    if (!number || page() !== 'list') return;
    if (!(await waitFor(() => readOrders().length, 4000))) return;
    if (!orderCard(number)) return; // nije na ovoj stranici popisa
    busy = true; render();
    try {
      await openOrder(number);
      if (!readTiles().some((t) => t.started)) { remember(''); goBack(); await sleep(800); }
    } catch (e) {
      remember('');
    } finally {
      busy = false; render();
    }
  }

  // ---------------- Prikaz ----------------
  let root;
  function ensureRoot() {
    if (root && document.body.contains(root)) return root;
    root = document.createElement('div');
    root.id = 'pj-root';
    document.body.appendChild(root);
    root.addEventListener('click', onClick);
    return root;
  }

  function el(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v; else if (k.startsWith('data-')) e.setAttribute(k, v); else e[k] = v;
    }
    for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
    return e;
  }

  let actions = new Map();
  let actionSeq = 0;
  function act(fn) { const id = 'a' + (++actionSeq); actions.set(id, fn); return id; }
  function onClick(ev) {
    const b = ev.target.closest('[data-act]');
    if (!b || busy) return;
    const fn = actions.get(b.getAttribute('data-act'));
    if (fn) fn();
  }
  const btn = (cls, text, fn) => el('button', { class: cls, 'data-act': act(fn) }, text);
  const setMode = (m) => () => { mode = m; render(); };

  function idleLeft() {
    return Math.ceil((lastTouch + config.idleSeconds * 1000 - Date.now()) / 1000);
  }

  function view(user) {
    const first = user.split(' ')[0];
    const top = el('div', { class: 'pj-top' },
      el('div', { class: 'pj-hello' }, 'Bok, ', el('b', {}, first)),
      btn('pj-link', 'Puni prikaz', () => { fullView = true; mode = null; render(); }),
      el('div', { class: 'pj-top-right' },
        btn('pj-logout', 'ODJAVA', setMode({ k: 'confirmLogout' }))));

    if (busy) return [top, el('div', { class: 'pj-center' }, el('div', { class: 'pj-spinner' }), el('div', { class: 'pj-big' }, 'Pričekaj…'))];

    if (mode?.k === 'done') {
      const left = Math.max(0, Math.ceil((logoutAt - Date.now()) / 1000));
      return [el('div', { class: 'pj-center pj-done' },
        el('div', { class: 'pj-check' }, '✓'),
        el('div', { class: 'pj-done-text' }, mode.text),
        el('div', { class: 'pj-big' }, 'Odjava za ' + left + ' s'),
        btn('pj-stay', 'OSTANI PRIJAVLJEN', () => { mode = null; logoutAt = 0; lastTouch = Date.now(); render(); }))];
    }

    if (mode?.k === 'confirmLogout') {
      return [top, el('div', { class: 'pj-center' },
        el('div', { class: 'pj-login-title' }, 'Želiš se odjaviti?'),
        el('div', { class: 'pj-row pj-row-wide' },
          btn('pj-btn pj-grey', 'NE', setMode(null)),
          btn('pj-btn pj-red', 'DA, ODJAVI ME', logout)))];
    }

    if (mode?.k === 'error') {
      return [top, el('div', { class: 'pj-center' },
        el('div', { class: 'pj-err-title' }, 'Nije uspjelo'),
        el('div', { class: 'pj-big' }, mode.msg),
        el('div', { class: 'pj-big' }, 'Pokušaj ponovno ili pozovi voditelja.'),
        el('div', { class: 'pj-row pj-row-wide' },
          btn('pj-btn pj-grey', 'Puni prikaz', () => { fullView = true; mode = null; render(); }),
          btn('pj-btn pj-blue', 'POKUŠAJ PONOVNO', setMode(null))))];
    }

    const p = page();

    if (p === 'list') {
      if (mode?.k === 'confirmStart') {
        const o = mode.order;
        const prev = remembered();
        const prevOrder = prev && prev !== o.number ? readOrders().find((x) => x.number === prev) : null;
        return [top,
          el('div', { class: 'pj-h' }, 'Počinješ ovaj posao?'),
          el('div', { class: 'pj-job' }, el('div', { class: 'pj-order-title' }, o.title), el('div', { class: 'pj-order-meta' }, 'Nalog ' + o.number)),
          prevOrder ? el('div', { class: 'pj-note' }, 'Rad na poslu „' + prevOrder.title + '“ bit će završen.') : null,
          el('div', { class: 'pj-row' },
            btn('pj-btn pj-grey', 'NE', setMode(null)),
            btn('pj-btn pj-green-btn', 'DA, POČNI', () => startWork(o)))];
      }
      const orders = readOrders();
      const next = $(SEL.nextPage), prev = $(SEL.prevPage);
      const pager = (next && !next.disabled) || (prev && !prev.disabled)
        ? el('div', { class: 'pj-row' },
            prev && !prev.disabled ? btn('pj-btn pj-grey', '‹ PRETHODNI', () => prev.click()) : null,
            el('div', { class: 'pj-pageno' }, 'Stranica ' + ($(SEL.currentPage)?.textContent.trim() || '')),
            next && !next.disabled ? btn('pj-btn pj-grey', 'JOŠ POSLOVA ›', () => next.click()) : null)
        : null;
      const note = notice && notice.until > Date.now() ? el('div', { class: 'pj-notice' }, '✓ ' + notice.text) : null;
      if (!orders.length) return [top, note, el('div', { class: 'pj-center pj-big' }, 'Nema naloga za tebe.'), pager];
      return [top, note,
        el('div', { class: 'pj-h' }, 'Dodirni posao koji počinješ:'),
        el('div', { class: 'pj-orders' }, orders.map((o) =>
          el('button', { class: 'pj-order', 'data-act': act(setMode({ k: 'confirmStart', order: o })) },
            el('div', { class: 'pj-order-title' }, o.title),
            el('div', { class: 'pj-order-meta' }, 'Nalog ' + o.number + (o.due ? ' · rok ' + o.due : ''))))),
        pager];
    }

    if (p === 'logging') {
      const tiles = readTiles();
      const ot = orderTitle();
      const active = tiles.find((t) => t.started);
      const head = el('div', { class: 'pj-job' }, el('div', { class: 'pj-order-title' }, ot.title || 'Nalog'), el('div', { class: 'pj-order-meta' }, 'Nalog ' + ot.number));
      const back = btn('pj-link pj-mt', '← Natrag na popis poslova', goBack);

      if (active && mode?.k === 'confirmEnd') {
        return [top, el('div', { class: 'pj-h' }, 'Završavaš rad na ovom poslu?'), head,
          el('div', { class: 'pj-row' },
            btn('pj-btn pj-grey', 'NE', setMode(null)),
            btn('pj-btn pj-red', 'DA, ZAVRŠI', endWork))];
      }
      if (active) {
        return [top, head,
          el('div', { class: 'pj-status pj-green' }, 'RADIŠ OD ', el('b', {}, active.startedAt)),
          btn('pj-btn pj-red pj-wide', 'ZAVRŠI RAD', setMode({ k: 'confirmEnd' })),
          btn('pj-btn pj-blue pj-wide pj-gap', 'POČNI DRUGI POSAO', goBack)];
      }
      if (!tiles.length) {
        return [top, el('div', { class: 'pj-center' }, el('div', { class: 'pj-big' }, 'Posao nije otvoren.'),
          btn('pj-btn pj-blue pj-wide', 'NA POPIS POSLOVA', goBack))];
      }
      if (tiles.length > 1) {
        return [top, head,
          el('div', { class: 'pj-h' }, 'Što radiš?'),
          el('div', { class: 'pj-orders' }, tiles.map((t, i) =>
            el('button', { class: 'pj-order', 'data-act': act(() => startChosen(i)) },
              el('div', { class: 'pj-order-title' }, t.name || 'Operacija ' + (i + 1))))),
          back];
      }
      return [top, head,
        el('div', { class: 'pj-status' }, 'Još nisi počeo'),
        btn('pj-btn pj-green-btn pj-wide', 'POČNI RAD', () => startChosen(0)),
        back];
    }
    return null; // ostale stranice: ne diraj
  }

  // ---------------- Postavke na tabletu ----------------
  function openSettings() {
    if (settingsOpen) return;
    settingsOpen = true;
    const me = currentUserInfo();
    // prvo postavljanje: ponudi trenutno prijavljenog korisnika
    const initial = config.workers.length || configured || CENTRAL_WORKERS.length ? config.workers : [me.fullName || me.username].filter(Boolean);
    const ta = el('textarea', { class: 'pj-set-ta', value: initial.join('\n'), placeholder: 'Ime Prezime ili korisničko ime, jedno po retku' });
    const all = el('input', { type: 'checkbox', checked: config.allWorkers });
    const fs = el('input', { type: 'checkbox', checked: config.fullscreen });
    const sl = el('input', { type: 'checkbox', checked: config.simpleLogin });
    const idle = el('input', { type: 'number', min: '5', max: '600', value: String(config.idleSeconds), class: 'pj-set-num' });
    const who = currentUserInfo();
    const close = () => { settingsOpen = false; panel.remove(); lastTouch = Date.now(); lastKey = ''; if (location.hash === '#pj-postavke') history.replaceState(null, '', location.pathname + location.search); };
    const save = el('button', { class: 'pj-set-save', type: 'button' }, 'Spremi');
    const cancel = el('button', { class: 'pj-set-cancel', type: 'button' }, 'Zatvori');
    save.addEventListener('click', async () => {
      const c = {
        workers: ta.value.split('\n').map((x) => x.trim()).filter(Boolean),
        allWorkers: all.checked, fullscreen: fs.checked, simpleLogin: sl.checked,
        idleSeconds: Math.max(5, Number(idle.value) || DEFAULT_CONFIG.idleSeconds),
        doneSeconds: config.doneSeconds,
      };
      try { await writeStore(c); config = await loadConfig(); close(); }
      catch (e) { save.textContent = 'Spremanje nije uspjelo'; }
    });
    cancel.addEventListener('click', close);
    const panel = el('div', { id: 'pj-settings' }, el('div', { class: 'pj-set-box' },
      el('h2', {}, 'Brzoglas, jednostavna prijava: postavke (v' + VERSION + ')'),
      el('p', {}, 'Dodatni radnici s jednostavnim prikazom na ovom tabletu, jedan po retku (puno ime ili korisničko ime). Središnji popis radnika stiže s ažuriranjem skripte.'),
      who.fullName ? el('p', { class: 'pj-set-hint' }, 'Trenutno prijavljen: ' + who.fullName + (who.username ? ' (' + who.username + ')' : '')) : null,
      ta,
      el('label', {}, all, ' Jednostavni prikaz za sve korisnike'),
      el('label', {}, fs, ' Preko cijelog zaslona'),
      el('label', {}, sl, ' Jednostavna stranica za prijavu („Prisloni karticu“)'),
      el('label', {}, 'Odjava nakon ', idle, ' sekundi bez dodira'),
      el('div', { class: 'pj-set-row' }, cancel, save)));
    document.body.appendChild(panel);
  }

  // ---------------- Stranica za prijavu ----------------
  // Čitač kartice radi kao tipkovnica i stranica ga sama prepoznaje gdje god bio
  // fokus, pa je dovoljno prikazati "Prisloni karticu" i maknuti fokus s polja
  // (tada ne iskače zaslonska tipkovnica).
  function loginForm() {
    return /\/login\/?$/.test(location.pathname) ? $('.login-form') : null;
  }
  function loginMessage() { // poruka stranice, npr. kod pogrešne kartice
    return $$('.mud-snackbar').map((x) => x.innerText.trim()).filter(Boolean).join(' ');
  }
  function simpleLoginOn() {
    return config.simpleLogin && !currentUser() && !!loginForm() && !loginManual && !settingsOpen;
  }
  function keepKeyboardAway() {
    const form = loginForm();
    if (!form) return;
    for (const i of $$('input', form)) if (i.getAttribute('inputmode') !== 'none') i.setAttribute('inputmode', 'none');
    const a = document.activeElement;
    if (a && a.tagName === 'INPUT' && form.contains(a)) a.blur();
  }
  function showManualLogin(on) {
    loginManual = on; loginManualAt = Date.now(); lastTouch = Date.now();
    const form = loginForm();
    if (form && on) {
      for (const i of $$('input', form)) i.setAttribute('inputmode', 'text');
      $('#username', form)?.focus();
    }
    render();
  }
  function loginView() {
    const msg = loginMessage();
    return el('div', { class: 'pj-screen pj-login' },
      el('div', { class: 'pj-center' },
        el('div', { class: 'pj-card' }, el('div', { class: 'pj-card-chip' }), el('div', { class: 'pj-card-waves' }, ')))')),
        el('div', { class: 'pj-login-title' }, 'PRISLONI KARTICU'),
        el('div', { class: 'pj-big' }, 'za prijavu'),
        msg ? el('div', { class: 'pj-login-msg' }, msg) : null),
      el('div', { class: 'pj-foot' },
        btn('pj-login-manual', 'Prijava lozinkom', () => showManualLogin(true)),
        el('span', { class: 'pj-ver' }, 'v' + VERSION)));
  }

  function render() {
    const user = currentUser();
    if (user !== lastUser) { // novi radnik ili odjava: uvijek od početka
      const loggedIn = !!user && !lastUser;
      lastUser = user; fullView = false; mode = null; logoutAt = 0; lastTouch = Date.now(); loginManual = false;
      if (loggedIn && isSimpleUser(user)) setTimeout(resumeRemembered, 0);
    }
    const on = !fullView && isSimpleUser(user) && page() !== 'other';
    document.documentElement.classList.toggle('pj-active', on);
    const r = ensureRoot();
    actions = new Map();
    const login = simpleLoginOn();
    document.documentElement.classList.toggle('pj-login-active', login);
    if (login) { keepKeyboardAway(); r.replaceChildren(loginView()); return; }
    if (!user && loginForm() && loginManual && config.simpleLogin) {
      r.replaceChildren(btn('pj-back', '← Prijava karticom', () => showManualLogin(false)));
      return;
    }
    if (!on) {
      if (fullView && isSimpleUser(user)) r.replaceChildren(btn('pj-back', 'Jednostavni prikaz', () => { fullView = false; lastTouch = Date.now(); render(); }));
      else if (user && !configured && !CENTRAL_WORKERS.length && page() !== 'other') r.replaceChildren(btn('pj-setup', 'Jednostavni prikaz još nije postavljen. Dodirni za postavke.', openSettings)); // prvo pokretanje
      else r.replaceChildren('');
      return;
    }
    const nodes = view(user);
    if (!nodes) { r.replaceChildren(); document.documentElement.classList.remove('pj-active'); return; }
    const left = idleLeft();
    const foot = el('div', { class: 'pj-foot' },
      !busy && mode?.k !== 'done' && left <= 10 ? el('span', { class: 'pj-count' }, 'Odjava za ' + Math.max(0, left) + ' s. Dodirni zaslon za nastavak.') : null,
      el('span', { class: 'pj-ver' }, 'v' + VERSION));
    r.replaceChildren(el('div', { class: 'pj-screen' }, nodes, foot));
  }

  // Osvježavaj kad se stranica promijeni (Blazor mijenja sadržaj bez učitavanja).
  function stateKey() {
    const tiles = readTiles().map((t) => t.started + t.startedAt + t.name).join(',');
    return [location.pathname, currentUser(), readOrders().map((o) => o.number).join(','), $(SEL.currentPage)?.textContent,
      tiles, busy, fullView, configured, !!(notice && notice.until > Date.now()), simpleLoginOn(), loginManual, loginForm() ? loginMessage() : '', isSimpleUser(currentUser()), JSON.stringify(mode), Math.min(11, idleLeft()), Math.ceil((logoutAt - Date.now()) / 1000)].join('|');
  }

  function tick() {
    if (location.hash === '#pj-postavke') openSettings();
    if (busy || settingsOpen) return;
    if (simpleLoginOn()) keepKeyboardAway();
    // obična prijava se nakon minute bez dodira vraća na "Prisloni karticu"
    if (loginManual && Date.now() - Math.max(lastTouch, loginManualAt) > 60000) { loginManual = false; lastKey = ''; }
    const user = currentUser();
    const simple = !fullView && isSimpleUser(user) && page() !== 'other';
    if (simple) {
      if (logoutAt && Date.now() >= logoutAt) return void logout();
      if (!logoutAt && idleLeft() <= 0) return void logout();
    }
    const k = stateKey();
    if (k !== lastKey) { lastKey = k; render(); }
  }

  // Preko cijelog zaslona: preglednik to dopušta samo nakon dodira korisnika,
  // pa se uključuje na prvi dodir (i ponovno nakon izlaska).
  function enterFullscreen() {
    if (!config.fullscreen || document.fullscreenElement) return;
    if (!/pj-(login-)?active/.test(document.documentElement.className)) return; // samo u jednostavnom prikazu
    const de = document.documentElement;
    const req = de.requestFullscreen || de.webkitRequestFullscreen;
    if (req) {
      try {
        const r = req.call(de, { navigationUI: 'hide' });
        if (r && r.catch) r.catch(() => {});
      } catch (e) { /* preglednik odbio, pokušat će se na idući dodir */ }
    }
  }

  async function main() {
    config = await loadConfig();
    if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Brzoglas postavke', openSettings);
    if (!hasGM && hasExt && browser.storage.onChanged) {
      browser.storage.onChanged.addListener(async () => { config = await loadConfig(); lastKey = ''; });
    }
    ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => document.addEventListener(ev, () => { lastTouch = Date.now(); }, true));
    ['pointerup', 'touchend', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, enterFullscreen, true));
    window.__pjInterval = setInterval(tick, 400);
  }

  main();
})();
