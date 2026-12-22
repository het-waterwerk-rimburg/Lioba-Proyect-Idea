/* Pootjes & Kunst — shared demo script
   - EN / NL translations (data-i18n, data-i18n-placeholder, data-i18n-html)
   - Header and footer (the bar above them is family.js)
   - Small helpers: money formatting, session storage for the demo order
   - sendOrder: sends the order forms. There are no payments on this site. */

/* Address that receives the orders (a form service or a script on the server).
   Empty = demo: the forms work, but nothing is sent to anyone. */
const ORDER_URL = '';

const I18N = {
  dict: { en: {}, nl: {} },
  lang: 'en',
  add(d) { for (const l of ['en', 'nl']) Object.assign(this.dict[l], d[l] || {}); },
  t(key, vars) {
    let s = this.dict[this.lang][key] ?? this.dict.en[key] ?? key;
    if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
    return s;
  },
  apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = this.t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = this.t(el.dataset.i18nPlaceholder); });
    root.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', this.t(el.dataset.i18nLabel)); });
    root.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = this.t(el.dataset.i18nAlt); });
    document.documentElement.lang = this.lang;
    document.querySelectorAll('[data-lang-btn]').forEach(b => {
      const on = b.dataset.langBtn === this.lang;
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('bg-choco-dark', on); b.classList.toggle('text-cream-light', on);
      b.classList.toggle('text-choco', !on);
    });
    document.dispatchEvent(new CustomEvent('langchange'));
  },
  set(l) { this.lang = l; try { localStorage.setItem('pk-lang', l); } catch (e) {} this.apply(); },
  init() {
    let l = null;
    try { l = localStorage.getItem('pk-lang'); } catch (e) {}
    if (l !== 'en') l = 'nl';
    this.lang = l;
  },
};

/* ---------- shared copy ---------- */
I18N.add({
  en: {
    'nav.paintings': 'Paintings', 'nav.gifts': 'Gifts', 'nav.memory': 'In memory', 'nav.how': 'How it works', 'nav.about': 'The artist',
    'nav.collection': 'I have a code', 'nav.cta': 'Order a painting', 'nav.menu': 'Main menu', 'nav.cart': 'Open cart',
    'foot.tag': 'Hand-painted pet portraits from Limburg.',
    'foot.note': 'Prototype: orders are not sent yet.',
    'foot.links': 'Pages',
    'vat': 'incl. VAT',
  },
  nl: {
    'nav.paintings': 'Schilderijen', 'nav.gifts': 'Cadeaus', 'nav.memory': 'Ter herinnering', 'nav.how': 'Hoe het werkt', 'nav.about': 'De kunstenaar',
    'nav.collection': 'Ik heb een code', 'nav.cta': 'Bestel een schilderij', 'nav.menu': 'Hoofdmenu', 'nav.cart': 'Open winkelmand',
    'foot.tag': 'Handgeschilderde huisdierportretten uit Limburg.',
    'foot.note': 'Prototype: bestellingen worden nog niet verstuurd.',
    'foot.links': 'Pagina\'s',
    'vat': 'incl. btw',
  },
});

/* ---------- prices (incl. VAT, EUR) ---------- */
const PRICES = {
  tiers: { mini: 54.50, signature: 272.50 },          // €50 / €250 excl. 9% VAT
};

function money(n) {
  return new Intl.NumberFormat(I18N.lang === 'nl' ? 'nl-NL' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(n);
}

/* ---------- demo order in sessionStorage ---------- */
const Store = {
  get(k, fallback) { try { const v = sessionStorage.getItem('pk-' + k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { sessionStorage.setItem('pk-' + k, JSON.stringify(v)); } catch (e) {} },
};

/* ---------- orders ---------- */
/* e.g. PK-261216-K7QD: date plus four characters without look-alikes (no 0/O, 1/I) */
function orderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const tail = [...crypto.getRandomValues(new Uint8Array(4))].map(n => chars[n % chars.length]).join('');
  return 'PK-' + new Date().toISOString().slice(2, 10).replaceAll('-', '') + '-' + tail;
}

/* Rejects when the order did not arrive, so the page can keep the form and say so. */
async function sendOrder(fields) {
  if (!ORDER_URL) return;
  const res = await fetch(ORDER_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(fields) });
  if (!res.ok) throw new Error('Order not delivered: ' + res.status);
}

/* ---------- layout pieces ---------- */
/* Gifts and prints of your own painting are sold in the Studio Lioba shop, not on these pages. */
const SHOP = '../winkel/index.html';
const hasBag = () => typeof Bag !== 'undefined';

function renderHeader() {
  const el = document.getElementById('site-header'); if (!el) return;
  const minimal = !!el.dataset.minimal, page = document.body.dataset.page;
  const link = (key, href, extra = '') => `<a href="${href}" ${page === key ? 'aria-current="page"' : ''} class="inline-flex min-h-11 items-center whitespace-nowrap font-semibold underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-pink aria-[current]:decoration-[3px] ${extra}" data-i18n="nav.${key}"></a>`;
  const main = link('paintings', 'index.html#paintings') + link('gifts', SHOP + '#cadeaus') + link('memory', 'index.html#memory');
  el.innerHTML = `
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6">
      <a href="index.html" class="flex shrink-0 items-center gap-2" aria-label="Pootjes & Kunst home">
        <img src="assets/img/logo.png" alt="" class="h-12 w-12">
        <span class="hidden font-display text-lg font-extrabold text-choco-dark sm:inline">Pootjes <span class="font-hand text-2xl text-pink">&amp;</span> Kunst</span>
      </a>
      ${minimal ? '' : `<nav class="hidden items-center gap-6 lg:flex" data-i18n-label="nav.menu">${main}${link('how', 'index.html#how')}</nav>`}
      <div class="flex items-center gap-1 sm:gap-3">
        <div class="flex rounded-full border border-choco/40 p-0.5 text-sm font-semibold" role="group" aria-label="Language / Taal">
          <button type="button" data-lang-btn="en" class="min-h-10 rounded-full px-3">EN</button>
          <button type="button" data-lang-btn="nl" class="min-h-10 rounded-full px-3">NL</button>
        </div>
        ${minimal ? '' : `<a href="${SHOP}#code" class="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-semibold underline-offset-8 hover:underline aria-[current]:underline" data-i18n-label="nav.collection">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="M11.5 11.5L20 3m-4 4l3 3"/></svg><span class="hidden whitespace-nowrap xl:inline" data-i18n="nav.collection"></span></a>`}
        ${!minimal && hasBag() ? `<button type="button" data-bag-open class="inline-flex min-h-11 items-center gap-2 rounded-full bg-choco-dark pl-4 pr-2 font-semibold text-cream-light hover:bg-pink-ink">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V7a3 3 0 016 0v1"/></svg>
          <span class="hidden sm:inline" data-i18n="b.open"></span><span class="sr-only sm:hidden" data-i18n="nav.cart"></span>
          <span data-bag-count class="grid h-7 min-w-7 place-items-center rounded-full bg-cream px-1.5 text-sm font-bold tabular-nums text-choco-dark">0</span></button>` : ''}
      </div>
    </div>
    ${minimal ? '' : `<nav class="flex justify-between gap-3 border-t border-sand/60 px-4 sm:justify-center sm:gap-10 lg:hidden" data-i18n-label="nav.menu">${main}</nav>`}`;
  el.className = 'site-header sticky top-0 z-40 border-b border-sand/60 bg-cream-light';
  el.querySelectorAll('[data-lang-btn]').forEach(b => b.addEventListener('click', () => I18N.set(b.dataset.langBtn)));
}

function renderFooter() {
  const el = document.getElementById('site-footer'); if (!el) return;
  el.innerHTML = `
  <footer class="border-t border-sand/70 bg-cream-light">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-[1fr_auto] items-start">
      <div class="flex items-start gap-3">
        <img src="assets/img/logo.png" alt="" class="h-14 w-14">
        <div>
          <p class="font-display font-bold text-choco-dark">Pootjes &amp; Kunst</p>
          <p class="text-sm text-choco" data-i18n="foot.tag"></p>
          ${ORDER_URL ? '' : '<p class="text-sm text-choco mt-2 max-w-md" data-i18n="foot.note"></p>'}
        </div>
      </div>
      <nav class="grid gap-x-10 sm:grid-cols-2" data-i18n-label="foot.links">
        ${[['paintings', 'index.html#paintings'], ['gifts', SHOP + '#cadeaus'], ['memory', 'index.html#memory'], ['collection', SHOP + '#code'], ['how', 'index.html#how'], ['about', 'index.html#about']]
          .map(([k, h]) => `<a class="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="${h}" data-i18n="nav.${k}"></a>`).join('')}
      </nav>
    </div>
  </footer>`;
}

function boot(pageInit) {
  I18N.init();
  renderHeader();
  renderFooter();
  if (hasBag()) Bag.init();
  if (pageInit) pageInit();
  I18N.apply();
}
