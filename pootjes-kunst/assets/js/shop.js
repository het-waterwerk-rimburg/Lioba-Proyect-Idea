/* Pootjes & Kunst: gift shop (print on demand)
   - CATALOG: the only place where gift prices and options live
   - Product pictures: photos of mockups, or SVG drawings that follow the chosen colour
   - Bag: cart drawer and order form, shared by every shop page. No payments: the order goes
     out through sendOrder (app.js)
   Load after app.js and dogs.js. */

I18N.add({
  en: {
    'p.mug.n': 'Mug', 'p.mug.d': 'White ceramic mug with the painting on it. Dishwasher-safe.',
    'p.poster.n': 'Art print', 'p.poster.d': 'The painting on matte paper, ready for a frame of your own.',
    'p.framed.n': 'Framed print', 'p.framed.d': 'Printed, framed and ready to hang. A lovely gift for family.',
    'p.canvas.n': 'Canvas print', 'p.canvas.d': 'The painting enlarged on stretched canvas, for above the sofa or the bed.',
    'p.cushion.n': 'Cushion', 'p.cushion.d': 'Soft cushion, 45 × 45 cm, with {dog} on the front. Filling included.',
    'p.cards.n': 'Greeting cards', 'p.cards.d': 'Folded cards with envelopes. Blank inside, for your own words.',
    'p.tee.n': 'T-shirt', 'p.tee.d': 'Cotton, unisex fit, with {dog} on the chest.',
    'p.tote.n': 'Tote bag', 'p.tote.d': 'Sturdy cotton, for groceries and walks.',
    'p.sticker.n': 'Stickers', 'p.sticker.d': 'Weatherproof vinyl, cut around {dog}.',
    'opt.size': 'Size', 'opt.colour': 'Colour', 'opt.pack': 'Set', 'opt.frame': 'Frame',
    'o.330': '330 ml', 'o.450': '450 ml', 'o.p5': '5 stickers', 'o.p10': '10 stickers', 'o.c5': '5 cards', 'o.c10': '10 cards',
    'o.black': 'Black', 'o.oak': 'Oak', 'o.white': 'White', 'o.cream': 'Cream', 'o.pink': 'Pink', 'o.natural': 'Natural',
    's.from': 'from', 's.with': 'with {dog}', 's.pet': 'Choose a painting by Lioba',
    'r.b.t': 'Mug + 5 stickers + A4 print',
    'b.open': 'Cart', 'b.title': 'Your cart', 'b.close': 'Close', 'b.empty': 'Your cart is empty.', 'b.browse': 'Look at the gifts',
    'b.added': 'Added to your cart', 'b.remove': 'Remove', 'b.less': 'One less', 'b.more': 'One more',
    'b.code': 'Discount code', 'b.apply': 'Apply', 'b.code.ok': 'Free shipping applied.', 'b.code.bad': 'That code doesn’t work. Check the spelling in your email.',
    'b.sub': 'Subtotal', 'b.ship': 'Shipping', 'b.total': 'Total', 'b.free': 'Free',
    'b.until': 'Spend {amount} more for free shipping.', 'b.pay': 'Place order',
    'b.form': 'Your details', 'b.send': 'Send order', 'b.sending': 'Sending…',
    'b.nopay': 'You don’t pay anything now. Lioba contacts you to confirm your order.',
    'b.err': 'Your order couldn’t be sent. Check your internet connection and try again.',
    'f.name': 'Your name *', 'f.email': 'Email *', 'f.phone': 'Phone', 'f.street': 'Street and number *', 'f.zip': 'Postcode *', 'f.city': 'City *',
    'f.country': 'Country', 'f.nl': 'Netherlands', 'f.be': 'Belgium', 'f.de': 'Germany', 'f.notes': 'Anything we should know?',
    'b.done': 'Thank you for your order', 'b.done.d': 'Order {id}. This is what happens next:',
    'b.d1': 'Lioba contacts you to confirm your order', 'b.d2': 'Your gifts are printed: 2–5 working days', 'b.d3': 'Shipped to your door',
    'b.back': 'Continue shopping',
  },
  nl: {
    'p.mug.n': 'Mok', 'p.mug.d': 'Witte keramische mok met het schilderij erop. Vaatwasserbestendig.',
    'p.poster.n': 'Kunstprint', 'p.poster.d': 'Het schilderij op mat papier, klaar voor je eigen lijst.',
    'p.framed.n': 'Ingelijste print', 'p.framed.d': 'Gedrukt, ingelijst en klaar om op te hangen. Een mooi cadeau voor familie.',
    'p.canvas.n': 'Canvasprint', 'p.canvas.d': 'Het schilderij vergroot op opgespannen canvas, voor boven de bank of het bed.',
    'p.cushion.n': 'Kussen', 'p.cushion.d': 'Zacht kussen, 45 × 45 cm, met {dog} op de voorkant. Inclusief vulling.',
    'p.cards.n': 'Wenskaarten', 'p.cards.d': 'Dubbele kaarten met enveloppen. Blanco vanbinnen, voor je eigen woorden.',
    'p.tee.n': 'T-shirt', 'p.tee.d': 'Katoen, unisex pasvorm, met {dog} op de borst.',
    'p.tote.n': 'Draagtas', 'p.tote.d': 'Stevig katoen, voor boodschappen en wandelingen.',
    'p.sticker.n': 'Stickers', 'p.sticker.d': 'Weerbestendig vinyl, uitgesneden rond {dog}.',
    'opt.size': 'Formaat', 'opt.colour': 'Kleur', 'opt.pack': 'Set', 'opt.frame': 'Lijst',
    'o.330': '330 ml', 'o.450': '450 ml', 'o.p5': '5 stickers', 'o.p10': '10 stickers', 'o.c5': '5 kaarten', 'o.c10': '10 kaarten',
    'o.black': 'Zwart', 'o.oak': 'Eiken', 'o.white': 'Wit', 'o.cream': 'Crème', 'o.pink': 'Roze', 'o.natural': 'Naturel',
    's.from': 'vanaf', 's.with': 'met {dog}', 's.pet': 'Kies een schilderij van Lioba',
    'r.b.t': 'Mok + 5 stickers + A4-print',
    'b.open': 'Winkelmand', 'b.title': 'Je winkelmand', 'b.close': 'Sluiten', 'b.empty': 'Je winkelmand is leeg.', 'b.browse': 'Bekijk de cadeaus',
    'b.added': 'Toegevoegd aan je winkelmand', 'b.remove': 'Verwijderen', 'b.less': 'Eén minder', 'b.more': 'Eén meer',
    'b.code': 'Kortingscode', 'b.apply': 'Toepassen', 'b.code.ok': 'Gratis verzending toegepast.', 'b.code.bad': 'Deze code werkt niet. Controleer de spelling in je e-mail.',
    'b.sub': 'Subtotaal', 'b.ship': 'Verzending', 'b.total': 'Totaal', 'b.free': 'Gratis',
    'b.until': 'Nog {amount} tot gratis verzending.', 'b.pay': 'Bestellen',
    'b.form': 'Jouw gegevens', 'b.send': 'Bestelling versturen', 'b.sending': 'Bezig met versturen…',
    'b.nopay': 'Je betaalt nu niets. Lioba neemt contact met je op om je bestelling te bevestigen.',
    'b.err': 'Je bestelling kon niet worden verstuurd. Controleer je internetverbinding en probeer het opnieuw.',
    'f.name': 'Je naam *', 'f.email': 'E-mail *', 'f.phone': 'Telefoon', 'f.street': 'Straat en huisnummer *', 'f.zip': 'Postcode *', 'f.city': 'Plaats *',
    'f.country': 'Land', 'f.nl': 'Nederland', 'f.be': 'België', 'f.de': 'Duitsland', 'f.notes': 'Moeten we nog iets weten?',
    'b.done': 'Bedankt voor je bestelling', 'b.done.d': 'Bestelling {id}. Zo gaat het verder:',
    'b.d1': 'Lioba neemt contact met je op om je bestelling te bevestigen', 'b.d2': 'Je cadeaus worden gedrukt: 2–5 werkdagen', 'b.d3': 'Verzonden naar je huis',
    'b.back': 'Verder winkelen',
  },
});

/* ---------- product drawings ---------- */
let svgId = 0;
const WALL = '#F3E4D3';
const svgWrap = inner => `<svg viewBox="0 0 500 500" class="h-full w-full" aria-hidden="true"><rect width="500" height="500" fill="${WALL}"/>${inner}</svg>`;
const painting = (d, x, y, w, h, extra = '') => `<image href="assets/img/painting_${d}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" ${extra}/>`;
const cutout = (d, x, y, w, h) => `<image href="assets/img/products/print_${d}.png" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const TEE = 'M172 62 Q250 118 328 62 L420 98 L472 205 L402 232 L386 192 L386 452 Q250 468 114 452 L114 192 L98 232 L28 205 L80 98 Z';

const DRAW = {
  framed: (d, c) => svgWrap(`
    <rect x="112" y="60" width="284" height="364" fill="#4A2F1F" opacity=".14"/>
    <rect x="106" y="50" width="284" height="364" fill="${c}"/>
    <rect x="122" y="66" width="252" height="332" fill="#FFFDF9"/>
    ${painting(d, 154, 104, 188, 256)}
    <path d="M106 50 L122 66 M390 50 L374 66 M106 414 L122 398 M390 414 L374 398" stroke="#000" stroke-opacity=".18"/>`),
  canvas: d => svgWrap(`
    <path d="M112 74 H410 V434 H112Z" fill="#4A2F1F" opacity=".14"/>
    <path d="M394 60 L406 70 V424 L394 414Z" fill="#B99B80"/><path d="M100 414 L112 424 H406 L394 414Z" fill="#9C7F66"/>
    ${painting(d, 100, 60, 294, 354)}`),
  cushion: d => {
    const id = 'cu' + (++svgId), shape = 'M78 88 Q250 116 422 88 Q396 250 422 412 Q250 386 78 412 Q104 250 78 88Z';
    return svgWrap(`<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>
    <ellipse cx="250" cy="424" rx="166" ry="13" fill="#4A2F1F" opacity=".13"/>
    <path d="${shape}" fill="#FBF4EA"/><g clip-path="url(#${id})">${cutout(d, 122, 112, 256, 284)}</g>
    <path d="${shape}" fill="none" stroke="#DABCA3" stroke-width="5"/>`);
  },
  cards: d => svgWrap(`
    <g transform="rotate(-9 190 270)"><rect x="84" y="136" width="206" height="272" fill="#4A2F1F" opacity=".12"/><rect x="78" y="128" width="206" height="272" fill="#DABCA3"/><path d="M78 128 L181 230 L284 128" fill="none" stroke="#7F5338" stroke-opacity=".4" stroke-width="2"/></g>
    <g transform="rotate(5 300 250)"><rect x="204" y="106" width="212" height="288" fill="#4A2F1F" opacity=".13"/><rect x="197" y="97" width="212" height="288" fill="#FFFDF9"/>${painting(d, 213, 113, 180, 232)}</g>`),
  tee: (d, c) => svgWrap(`
    <ellipse cx="250" cy="468" rx="170" ry="13" fill="#4A2F1F" opacity=".1"/>
    <path d="${TEE}" fill="${c}" stroke="#4A2F1F" stroke-opacity=".16" stroke-width="2"/>
    <path d="M172 62 Q250 118 328 62" fill="none" stroke="#4A2F1F" stroke-opacity=".2" stroke-width="10"/>
    <path d="M114 192 L130 112 M386 192 L370 112" stroke="#000" stroke-opacity=".08" stroke-width="3"/>${cutout(d, 172, 138, 156, 176)}`),
  tote: (d, c) => svgWrap(`
    <ellipse cx="250" cy="462" rx="150" ry="12" fill="#4A2F1F" opacity=".1"/>
    <path d="M185 160 C185 58 315 58 315 160" fill="none" stroke="${c === '#26211E' ? '#1a1614' : '#D9C7A6'}" stroke-width="16"/>
    <rect x="120" y="150" width="260" height="305" rx="6" fill="${c}" stroke="#4A2F1F" stroke-opacity=".14" stroke-width="2"/>${cutout(d, 160, 200, 180, 200)}`),
};

/* ---------- catalogue (prices incl. VAT, EUR) ----------
   values: [key, price, colour]. Only one option per product carries the price. */
const CATALOG = [
  { id: 'framed', cat: 'wall', opts: [{ key: 'frame', swatch: true, values: [['black', 59, '#2A2320'], ['oak', 59, '#B98A5A'], ['white', 59, '#FFFDF9']] }] },
  { id: 'mug', cat: 'home', opts: [{ key: 'size', values: [['330', 22], ['450', 25]] }] },
  { id: 'cushion', cat: 'home', opts: [{ key: 'size', values: [['45 × 45 cm', 34]] }] },
  { id: 'canvas', cat: 'wall', opts: [{ key: 'size', values: [['30 × 40 cm', 55], ['40 × 60 cm', 79]] }] },
  { id: 'cards', cat: 'small', opts: [{ key: 'pack', values: [['c5', 15], ['c10', 25]] }] },
  { id: 'poster', cat: 'wall', opts: [{ key: 'size', values: [['A4', 24], ['A3', 34], ['50 × 70 cm', 49]] }] },
  { id: 'tote', cat: 'wear', opts: [{ key: 'colour', swatch: true, values: [['natural', 24, '#EFE3CC'], ['black', 24, '#26211E']] }] },
  { id: 'tee', cat: 'wear', opts: [
    { key: 'colour', swatch: true, values: [['white', 32, '#F7F5F0'], ['cream', 32, '#F3E2C7'], ['pink', 32, '#F6A9CF'], ['black', 32, '#2A2320']] },
    { key: 'size', values: [['S'], ['M'], ['L'], ['XL'], ['XXL']] }] },
  { id: 'sticker', cat: 'small', opts: [{ key: 'pack', values: [['p5', 9], ['p10', 15]] }] },
];
const BUNDLE = { price: 49, was: 22 + 9 + 24 };
const SHIPPING = 4.95, FREE_OVER = 50;

const Shop = {
  find: id => CATALOG.find(p => p.id === id),
  defaults: p => Object.fromEntries(p.opts.map(o => [o.key, o.values[0][0]])),
  price: (p, sel) => p.opts.reduce((r, o) => (o.values.find(v => v[0] === sel[o.key]) || [])[1] || r, 0),
  from: p => Math.min(...p.opts.flatMap(o => o.values.map(v => v[1]).filter(Boolean))),
  label: v => { const t = I18N.t('o.' + v); return t === 'o.' + v ? v : t; },
  name: id => I18N.t(id === 'bundle' ? 'r.b.t' : 'p.' + id + '.n'),
  picture(p, dog, sel = this.defaults(p)) {
    if (!DRAW[p.id]) return `<img src="assets/img/products/${p.id}_${dog}.jpg" alt="" class="h-full w-full object-cover">`;
    const o = p.opts.find(x => x.swatch);
    return DRAW[p.id](dog, o && o.values.find(v => v[0] === sel[o.key])[2]);
  },
  card(p, dog, own = false) {
    const more = new Set(p.opts.flatMap(o => o.values.map(v => v[1]).filter(Boolean))).size > 1;
    return `<a href="product.html?item=${p.id}&dog=${dog}${own ? '&own=1' : ''}" class="product group grid content-start gap-3 rounded-2xl">
      <span class="product-pic block aspect-square overflow-hidden rounded-2xl bg-[#F3E4D3]">${this.picture(p, dog)}</span>
      <span class="grid gap-0.5 px-1">
        <span class="font-display text-xl font-bold underline-offset-4 group-hover:underline">${this.name(p.id)}</span>
        <span class="text-choco tabular-nums">${more ? I18N.t('s.from') + ' ' : ''}${money(this.from(p))}</span>
      </span></a>`;
  },
  petPicker(active) {
    return `<fieldset class="grid gap-3"><legend class="mb-3 font-semibold">${I18N.t('s.pet')}</legend>
      <div class="flex flex-wrap gap-2">${Object.entries(DOGS).map(([k, d]) => `
        <button type="button" data-pet="${k}" aria-pressed="${k === active}" class="pet flex min-h-12 items-center gap-2.5 rounded-full border-2 border-sand bg-cream-light py-1 pl-1 pr-4 font-semibold">
          <img src="assets/img/painting_${k}.jpg" alt="" class="h-10 w-10 rounded-full object-cover">${d.breed[I18N.lang]}</button>`).join('')}</div></fieldset>`;
  },
  /* Swap content with a soft cross-fade where the browser supports it. */
  fade(update) {
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(update);
    else update();
  },
};

/* ---------- cart and order form ---------- */
const Bag = {
  items: [], free: false,
  el: id => document.getElementById('bag-' + id),

  init() {
    this.items = Store.get('bag', []); this.free = Store.get('bag-free', false);
    const host = document.createElement('div');
    host.innerHTML = `
    <dialog id="bag-drawer" class="bag-drawer open:grid grid-rows-[auto_1fr_auto] bg-cream-light text-choco-dark" aria-labelledby="bag-title">
      <div class="flex items-center justify-between border-b border-sand px-5 py-4">
        <h2 id="bag-title" class="font-display text-2xl font-bold" data-i18n="b.title"></h2>
        <button type="button" data-bag-close class="min-h-12 rounded-full px-4 font-semibold underline underline-offset-4" data-i18n="b.close"></button>
      </div>
      <div id="bag-items" class="grid content-start gap-5 overflow-y-auto px-5 py-5"></div>
      <div id="bag-foot" class="grid gap-4 border-t border-sand px-5 py-5">
        <form id="bag-code-form" class="grid gap-1.5"><label for="bag-code" class="text-sm font-semibold" data-i18n="b.code"></label>
          <span class="flex gap-2"><input id="bag-code" autocomplete="off" class="min-h-12 min-w-0 flex-1 rounded-lg border border-choco bg-white px-3 uppercase">
          <button class="min-h-12 rounded-full border-2 border-choco-dark px-5 font-semibold" data-i18n="b.apply"></button></span>
          <span id="bag-code-msg" role="status" class="text-sm text-pink-ink"></span></form>
        <dl class="grid gap-1.5 tabular-nums">
          <div class="flex justify-between"><dt data-i18n="b.sub"></dt><dd id="bag-sub"></dd></div>
          <div class="flex justify-between"><dt data-i18n="b.ship"></dt><dd id="bag-ship"></dd></div>
          <div class="flex justify-between border-t border-sand pt-2 text-xl font-bold"><dt data-i18n="b.total"></dt><dd id="bag-total"></dd></div>
        </dl>
        <p id="bag-until" class="text-sm text-choco"></p>
        <button type="button" id="bag-pay" class="btn-main" data-i18n="b.pay"></button>
      </div>
    </dialog>
    <dialog id="bag-checkout" class="bag-checkout w-full max-w-md rounded-2xl bg-cream-light p-0 text-choco-dark" aria-labelledby="bag-form-title">
      <div class="flex items-center justify-between border-b border-sand px-5 py-3"><h2 id="bag-form-title" class="font-display text-2xl font-bold" data-i18n="b.form"></h2>
        <button type="button" data-bag-close class="min-h-12 px-3 font-semibold underline underline-offset-4" data-i18n="b.close"></button></div>
      <form id="bag-form" class="grid gap-4 p-6">
        <p class="flex items-baseline justify-between text-xl font-bold"><span data-i18n="b.total"></span><span id="bag-amount" class="tabular-nums"></span></p>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.name"></span><input name="name" required autocomplete="name" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.email"></span><input name="email" type="email" required autocomplete="email" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.phone"></span><input name="phone" type="tel" autocomplete="tel" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.street"></span><input name="street" required autocomplete="street-address" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.zip"></span><input name="zip" required autocomplete="postal-code" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.city"></span><input name="city" required autocomplete="address-level2" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.country"></span>
          <select name="country" autocomplete="country" class="min-h-12 w-full rounded-lg border border-choco bg-white px-3 font-normal"><option value="NL" data-i18n="f.nl"></option><option value="BE" data-i18n="f.be"></option><option value="DE" data-i18n="f.de"></option></select></label>
        <label class="grid gap-1.5 font-semibold"><span data-i18n="f.notes"></span><textarea name="notes" rows="2" class="w-full rounded-lg border border-choco bg-white px-3 py-3 font-normal"></textarea></label>
        <p id="bag-err" role="alert" class="font-semibold text-pink-ink" data-i18n="b.err" hidden></p>
        <button id="bag-send" class="btn-main" data-i18n="b.send"></button>
        <p class="text-sm text-choco" data-i18n="b.nopay"></p>
      </form>
      <div id="bag-step-done" class="grid gap-5 p-6" hidden>
        <h2 class="font-display text-3xl font-extrabold text-balance" data-i18n="b.done"></h2><p id="bag-done-d"></p>
        <ol class="grid list-decimal gap-2 pl-5"><li data-i18n="b.d1"></li><li data-i18n="b.d2"></li><li data-i18n="b.d3"></li></ol>
        <a href="shop.html" class="btn-main" data-i18n="b.back"></a>
      </div>
    </dialog>`;
    document.body.append(...host.children);

    document.querySelectorAll('[data-bag-open]').forEach(b => b.addEventListener('click', () => this.open()));
    document.querySelectorAll('[data-bag-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
    this.el('items').addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const i = +b.dataset.i, act = b.dataset.act;
      if (act === 'inc') this.items[i].qty++;
      else if (act === 'dec' && this.items[i].qty > 1) this.items[i].qty--;
      else this.items.splice(i, 1);
      this.save();
      // keep keyboard focus in place after the list is redrawn
      (this.el('items').querySelector(`[data-i="${i}"][data-act="${act}"]`) || this.el('drawer').querySelector('[data-bag-close]')).focus();
    });
    this.el('code-form').addEventListener('submit', e => {
      e.preventDefault();
      const code = this.el('code').value.trim().toUpperCase();
      this.free = Object.values(DOGS).some(d => d.name.toUpperCase() + '7' === code);
      Store.set('bag-free', this.free);
      this.el('code-msg').textContent = I18N.t(this.free ? 'b.code.ok' : 'b.code.bad');
      this.render();
    });
    this.el('pay').onclick = () => this.checkout();
    this.el('form').addEventListener('submit', e => { e.preventDefault(); this.send(); });
    document.addEventListener('langchange', () => { this.el('code-msg').textContent = ''; this.render(); });
  },

  totals() {
    const sub = this.items.reduce((s, c) => s + c.price * c.qty, 0);
    const ship = !sub || this.free || sub >= FREE_OVER ? 0 : SHIPPING;
    return { sub, ship, total: sub + ship, n: this.items.reduce((s, c) => s + c.qty, 0) };
  },
  save() { Store.set('bag', this.items); this.render(); },
  add(id, dog, opts, price, qty = 1) {
    const same = this.items.find(c => c.id === id && c.dog === dog && JSON.stringify(c.opts) === JSON.stringify(opts));
    if (same) same.qty += qty; else this.items.push({ id, dog, opts, price, qty });
    this.save(); this.open();
  },
  open() { if (!this.el('drawer').open) this.el('drawer').showModal(); },

  render() {
    const t = this.totals(), full = this.items.length > 0;
    document.querySelectorAll('[data-bag-count]').forEach(el => { el.textContent = t.n; });
    this.el('items').innerHTML = full ? this.items.map((c, i) => `
      <div class="grid grid-cols-[84px_1fr] gap-4">
        <div class="h-[84px] w-[84px] overflow-hidden rounded-xl bg-[#F3E4D3]">${Shop.picture(Shop.find(c.id === 'bundle' ? 'mug' : c.id), c.dog, c.opts)}</div>
        <div class="grid gap-1"><div class="flex justify-between gap-3"><b>${Shop.name(c.id)}</b><span class="tabular-nums">${money(c.price * c.qty)}</span></div>
          <span class="text-sm text-choco">${[DOGS[c.dog].name, ...Object.values(c.opts).map(Shop.label)].join(' · ')}</span>
          <div class="mt-1 flex items-center justify-between gap-2"><div class="flex items-center rounded-full border border-choco/50">
            <button type="button" data-act="dec" data-i="${i}" aria-label="${I18N.t('b.less')}" class="h-11 w-11 text-xl">−</button><span class="w-6 text-center tabular-nums">${c.qty}</span><button type="button" data-act="inc" data-i="${i}" aria-label="${I18N.t('b.more')}" class="h-11 w-11 text-xl">+</button></div>
            <button type="button" data-act="rm" data-i="${i}" class="min-h-11 px-2 text-sm underline underline-offset-4">${I18N.t('b.remove')}</button></div>
        </div>
      </div>`).join('') : `<div class="grid justify-items-start gap-4 py-6"><p class="text-lg">${I18N.t('b.empty')}</p><a href="shop.html" class="btn-line">${I18N.t('b.browse')}</a></div>`;
    this.el('foot').hidden = !full;
    this.el('sub').textContent = money(t.sub);
    this.el('ship').textContent = t.ship ? money(t.ship) : I18N.t('b.free');
    this.el('total').textContent = money(t.total);
    this.el('until').textContent = t.ship ? I18N.t('b.until', { amount: money(FREE_OVER - t.sub) }) : '';
  },
  checkout() {
    this.el('drawer').close();
    this.el('amount').textContent = money(this.totals().total);
    this.el('form').hidden = false; this.el('form-title').style.visibility = ''; this.el('step-done').hidden = true; this.el('err').hidden = true;
    this.el('checkout').showModal();
  },
  /* The cart is only emptied once the order has really been delivered. */
  async send() {
    const btn = this.el('send'); if (btn.disabled) return;
    const t = this.totals(), id = orderId();
    btn.disabled = true; btn.textContent = I18N.t('b.sending'); this.el('err').hidden = true;
    try {
      await sendOrder({
        id, type: 'gifts', lang: I18N.lang, ...Object.fromEntries(new FormData(this.el('form'))),
        items: this.items.map(c => `${c.qty} x ${[Shop.name(c.id), DOGS[c.dog].name, ...Object.values(c.opts).map(Shop.label)].join(', ')}: ${(c.price * c.qty).toFixed(2)}`).join('\n'),
        shipping: t.ship.toFixed(2), total: t.total.toFixed(2),
      });
      this.el('done-d').textContent = I18N.t('b.done.d', { id });
      this.el('form').hidden = true; this.el('form-title').style.visibility = 'hidden'; this.el('step-done').hidden = false; this.el('checkout').scrollTop = 0;
      this.items = []; this.free = false; Store.set('bag-free', false); this.save();
    } catch (err) { this.el('err').hidden = false; }
    btn.disabled = false; btn.textContent = I18N.t('b.send');
  },
};
