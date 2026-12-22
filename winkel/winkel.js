/* Winkel (shop) of Studio Lioba: everything that can be bought, in one place.
   - Original paintings of Lioba Collections (WORKS, from ../lioba-collections/works.js)
   - Gifts printed on demand with Lioba's animal paintings (Pootjes & Kunst)
   - With a personal code: prints and gifts of a painting Lioba made for you
   No payments: the order is sent as a form and Lioba contacts the customer.
   Load after site.js and works.js. */

/* Address that receives the orders (a form service or a script on the server).
   Empty = demo: everything works, but nothing is sent to anyone. */
const ORDER_URL = '';

const PK = '../pootjes-kunst/assets/img/';
const LC = '../lioba-collections/img/';

/* Animal paintings by Lioba used on the gifts. */
const PETS = {
  lola: { name: 'Lola', nl: 'Bullterriër', en: 'Bull terrier' },
  bruno: { name: 'Bruno', nl: 'Boxer', en: 'Boxer' },
  max: { name: 'Max', nl: 'Staffy', en: 'Staffy' },
  bobbie: { name: 'Bobbie', nl: 'Franse bulldog', en: 'French bulldog' },
};

/* Personal codes, sent by email when a commissioned painting is finished.
   Demo only: on a static page anyone can read these. The live shop needs a check on the server
   (on Wix: a members-only page or a password-protected page per customer). */
const CODES = {
  'LOLA-1032': 'lola', 'BRUNO-1047': 'bruno', 'MAX-1041': 'max', 'BOBBIE-1038': 'bobbie',
  'ONDERSTROOM-2051': 'onderstroom', 'NACHTWATER-2064': 'nachtwater',
};

/* A painting that can be printed: an animal painting or a work of Lioba Collections. */
const art = key => {
  if (PETS[key]) return { key, pet: true, name: PETS[key].name, img: `${PK}painting_${key}.jpg`, cutout: `${PK}products/print_${key}.png` };
  const w = WORKS.find(x => x.id === key);
  return { key, pet: false, name: w[Lang.now], img: `${LC}${key}.jpg` };
};

/* ---------- gifts printed on demand (prices incl. VAT, EUR) ----------
   values: [key, price, colour]. Only one option per product carries the price.
   pets: false = only for animal paintings (they need a cut-out of the animal). */
const GIFTS = [
  { id: 'framed', cat: 'wall', nl: 'Ingelijste print', en: 'Framed print', d: ['Gedrukt, ingelijst en klaar om op te hangen.', 'Printed, framed and ready to hang.'],
    opts: [{ key: 'frame', swatch: true, values: [['black', 59, '#2A2320'], ['oak', 59, '#B98A5A'], ['white', 59, '#FFFDF9']] }] },
  { id: 'poster', cat: 'wall', nl: 'Kunstprint', en: 'Art print', d: ['Het schilderij op mat papier, klaar voor je eigen lijst.', 'The painting on matte paper, ready for a frame of your own.'],
    opts: [{ key: 'size', values: [['A4', 24], ['A3', 34], ['50 × 70 cm', 49]] }] },
  { id: 'canvas', cat: 'wall', nl: 'Canvasprint', en: 'Canvas print', d: ['Het schilderij vergroot op opgespannen canvas.', 'The painting enlarged on stretched canvas.'],
    opts: [{ key: 'size', values: [['30 × 40 cm', 55], ['40 × 60 cm', 79]] }] },
  { id: 'mug', cat: 'home', petOnly: true, nl: 'Mok', en: 'Mug', d: ['Witte keramische mok met het schilderij erop. Vaatwasserbestendig.', 'White ceramic mug with the painting on it. Dishwasher-safe.'],
    opts: [{ key: 'size', values: [['330 ml', 22], ['450 ml', 25]] }] },
  { id: 'cushion', cat: 'home', petOnly: true, nl: 'Kussen', en: 'Cushion', d: ['Zacht kussen, 45 × 45 cm, met {name} op de voorkant. Inclusief vulling.', 'Soft cushion, 45 × 45 cm, with {name} on the front. Filling included.'],
    opts: [{ key: 'size', values: [['45 × 45 cm', 34]] }] },
  { id: 'tee', cat: 'wear', petOnly: true, nl: 'T-shirt', en: 'T-shirt', d: ['Katoen, unisex pasvorm, met {name} op de borst.', 'Cotton, unisex fit, with {name} on the chest.'],
    opts: [{ key: 'colour', swatch: true, values: [['white', 32, '#F7F5F0'], ['cream', 32, '#F3E2C7'], ['pink', 32, '#F6A9CF'], ['black', 32, '#2A2320']] },
      { key: 'size', values: [['S'], ['M'], ['L'], ['XL'], ['XXL']] }] },
  { id: 'tote', cat: 'wear', petOnly: true, nl: 'Draagtas', en: 'Tote bag', d: ['Stevig katoen, voor boodschappen en wandelingen.', 'Sturdy cotton, for groceries and walks.'],
    opts: [{ key: 'colour', swatch: true, values: [['natural', 24, '#EFE3CC'], ['black', 24, '#26211E']] }] },
  { id: 'cards', cat: 'small', nl: 'Wenskaarten', en: 'Greeting cards', d: ['Dubbele kaarten met enveloppen. Blanco vanbinnen.', 'Folded cards with envelopes. Blank inside.'],
    opts: [{ key: 'pack', values: [['5', 15], ['10', 25]] }] },
  { id: 'sticker', cat: 'small', petOnly: true, nl: 'Stickers', en: 'Stickers', d: ['Weerbestendig vinyl, uitgesneden rond {name}.', 'Weatherproof vinyl, cut around {name}.'],
    opts: [{ key: 'pack', values: [['5', 9], ['10', 15]] }] },
];
const OPT = { size: ['Formaat', 'Size'], colour: ['Kleur', 'Colour'], frame: ['Lijst', 'Frame'], pack: ['Aantal', 'How many'] };
const VAL = { black: ['Zwart', 'Black'], oak: ['Eiken', 'Oak'], white: ['Wit', 'White'], cream: ['Crème', 'Cream'], pink: ['Roze', 'Pink'], natural: ['Naturel', 'Natural'] };
const CATS = { all: ['Alles', 'Everything'], wall: ['Voor aan de muur', 'For the wall'], home: ['Voor in huis', 'For the home'], wear: ['Om te dragen', 'To wear'], small: ['Kleine cadeaus', 'Small gifts'] };
const SHIPPING = 4.95, FREE_OVER = 50;

const tr = pair => Lang.t(pair[0], pair[1]);
const label = (key, v) => (VAL[v] ? tr(VAL[v]) : key === 'pack' ? v + (Lang.now === 'en' ? ' pieces' : ' stuks') : v);
const gift = id => GIFTS.find(g => g.id === id);
const giftName = g => g[Lang.now];
const giftsFor = a => GIFTS.filter(g => a.pet || !g.petOnly);
const defaults = g => Object.fromEntries(g.opts.map(o => [o.key, o.key === 'size' && g.id === 'tee' ? 'M' : o.values[0][0]]));
const priceOf = (g, sel) => g.opts.reduce((p, o) => (o.values.find(v => v[0] === sel[o.key]) || [])[1] || p, 0);
const fromPrice = g => Math.min(...g.opts.flatMap(o => o.values.map(v => v[1]).filter(Boolean)));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------- product pictures: a photo where there is one, otherwise a drawing ---------- */
let svgId = 0;
const WALL = '#F3E4D3';
const svg = inner => `<svg viewBox="0 0 500 500" aria-hidden="true"><rect width="500" height="500" fill="${WALL}"/>${inner}</svg>`;
const pic = (a, x, y, w, h) => `<image href="${a.img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
const cut = (a, x, y, w, h) => `<image href="${a.cutout}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const TEE = 'M172 62 Q250 118 328 62 L420 98 L472 205 L402 232 L386 192 L386 452 Q250 468 114 452 L114 192 L98 232 L28 205 L80 98 Z';
const DRAW = {
  framed: (a, c) => svg(`<rect x="112" y="60" width="284" height="364" fill="#4A2F1F" opacity=".14"/><rect x="106" y="50" width="284" height="364" fill="${c}"/>
    <rect x="122" y="66" width="252" height="332" fill="#FFFDF9"/>${pic(a, 154, 104, 188, 256)}
    <path d="M106 50 L122 66 M390 50 L374 66 M106 414 L122 398 M390 414 L374 398" stroke="#000" stroke-opacity=".18"/>`),
  poster: a => svg(`<rect x="128" y="62" width="250" height="354" fill="#4A2F1F" opacity=".12"/><rect x="120" y="54" width="250" height="354" fill="#FFFDF9"/>
    ${pic(a, 140, 74, 210, 280)}<circle cx="245" cy="46" r="5" fill="#7F5338"/>`),
  canvas: a => svg(`<path d="M112 74 H410 V434 H112Z" fill="#4A2F1F" opacity=".14"/>
    <path d="M394 60 L406 70 V424 L394 414Z" fill="#B99B80"/><path d="M100 414 L112 424 H406 L394 414Z" fill="#9C7F66"/>${pic(a, 100, 60, 294, 354)}`),
  cushion: a => {
    const id = 'cu' + (++svgId), shape = 'M78 88 Q250 116 422 88 Q396 250 422 412 Q250 386 78 412 Q104 250 78 88Z';
    return svg(`<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><ellipse cx="250" cy="424" rx="166" ry="13" fill="#4A2F1F" opacity=".13"/>
      <path d="${shape}" fill="#FBF4EA"/><g clip-path="url(#${id})">${cut(a, 122, 112, 256, 284)}</g><path d="${shape}" fill="none" stroke="#DABCA3" stroke-width="5"/>`);
  },
  cards: a => svg(`<g transform="rotate(-9 190 270)"><rect x="84" y="136" width="206" height="272" fill="#4A2F1F" opacity=".12"/><rect x="78" y="128" width="206" height="272" fill="#DABCA3"/>
    <path d="M78 128 L181 230 L284 128" fill="none" stroke="#7F5338" stroke-opacity=".4" stroke-width="2"/></g>
    <g transform="rotate(5 300 250)"><rect x="204" y="106" width="212" height="288" fill="#4A2F1F" opacity=".13"/><rect x="197" y="97" width="212" height="288" fill="#FFFDF9"/>${pic(a, 213, 113, 180, 232)}</g>`),
  tee: (a, c) => svg(`<ellipse cx="250" cy="468" rx="170" ry="13" fill="#4A2F1F" opacity=".1"/><path d="${TEE}" fill="${c}" stroke="#4A2F1F" stroke-opacity=".16" stroke-width="2"/>
    <path d="M172 62 Q250 118 328 62" fill="none" stroke="#4A2F1F" stroke-opacity=".2" stroke-width="10"/>${cut(a, 172, 138, 156, 176)}`),
  tote: (a, c) => svg(`<ellipse cx="250" cy="462" rx="150" ry="12" fill="#4A2F1F" opacity=".1"/>
    <path d="M185 160 C185 58 315 58 315 160" fill="none" stroke="${c === '#26211E' ? '#1a1614' : '#D9C7A6'}" stroke-width="16"/>
    <rect x="120" y="150" width="260" height="305" rx="6" fill="${c}" stroke="#4A2F1F" stroke-opacity=".14" stroke-width="2"/>${cut(a, 160, 200, 180, 200)}`),
};
const PHOTOS = ['mug', 'poster', 'sticker']; // photos exist for the animal paintings
function giftPicture(g, a, sel = defaults(g)) {
  if (a.pet && PHOTOS.includes(g.id)) return `<img src="${PK}products/${g.id}_${a.key}.jpg" alt="">`;
  const o = g.opts.find(x => x.swatch);
  return DRAW[g.id](a, o && o.values.find(v => v[0] === sel[o.key])[2]);
}

/* ---------- cards ---------- */
const workCard = w => `<button type="button" class="card" data-open="werk:${w.id}">
  <span class="pic wall-pic"><img src="${LC}${w.id}.jpg" alt="" style="aspect-ratio:${w.w}/${w.h}"></span>
  <span class="card-text"><b>${w[Lang.now]}</b><span class="muted">${size(w)}</span><span class="price">${w.sold ? Lang.t('Verkocht', 'Sold') : euro(w.price)}</span></span></button>`;
const giftCard = (g, a) => `<button type="button" class="card" data-open="gift:${g.id}:${a.key}">
  <span class="pic">${giftPicture(g, a)}</span>
  <span class="card-text"><b>${giftName(g)}</b><span class="price">${g.opts.some(o => o.values.filter(v => v[1]).length > 1) ? Lang.t('vanaf ', 'from ') : ''}${euro(fromPrice(g))}</span></span></button>`;

/* ---------- cart ---------- */
const Cart = {
  items: (() => { try { return JSON.parse(sessionStorage.getItem('winkel-cart')) || []; } catch (e) { return []; } })(),
  save() { try { sessionStorage.setItem('winkel-cart', JSON.stringify(this.items)); } catch (e) {} this.draw(); },
  add(item) {
    const same = this.items.find(c => c.kind === item.kind && c.id === item.id && c.art === item.art && JSON.stringify(c.opts) === JSON.stringify(item.opts));
    if (same) { if (item.kind === 'gift') same.qty += 1; } else this.items.push({ ...item, qty: 1 });
    this.save();
  },
  name(c) {
    if (c.kind === 'werk') { const w = WORKS.find(x => x.id === c.id); return { title: w[Lang.now], sub: `Lioba Collections · ${size(w)} · ${Lang.t('origineel', 'original')}` }; }
    const g = gift(c.id); return { title: giftName(g), sub: [art(c.art).name, ...Object.entries(c.opts).map(([k, v]) => label(k, v))].join(' · ') };
  },
  totals() {
    const sub = this.items.reduce((s, c) => s + c.price * c.qty, 0);
    const gifts = this.items.filter(c => c.kind === 'gift').reduce((s, c) => s + c.price * c.qty, 0);
    const ship = !gifts || gifts >= FREE_OVER ? 0 : SHIPPING;
    return { sub, gifts, ship, total: sub + ship, n: this.items.reduce((s, c) => s + c.qty, 0), originals: this.items.some(c => c.kind === 'werk') };
  },
  draw() {
    const $ = id => document.getElementById(id), t = this.totals();
    document.querySelectorAll('[data-count]').forEach(e => { e.textContent = t.n; });
    $('cart-foot').hidden = !this.items.length;
    $('cart-list').innerHTML = this.items.length ? this.items.map((c, i) => {
      const n = this.name(c), thumb = c.kind === 'werk' ? `<img src="${LC}${c.id}.jpg" alt="">` : giftPicture(gift(c.id), art(c.art), c.opts);
      return `<div class="line"><span class="thumb">${thumb}</span><div><div class="line-top"><b>${n.title}</b><span class="tnum">${euro(c.price * c.qty)}</span></div>
        <span class="muted small">${n.sub}</span>
        <div class="line-tools">${c.kind === 'gift' ? `<span class="qty"><button type="button" data-act="dec" data-i="${i}" aria-label="${Lang.t('Eén minder', 'One less')}">−</button><span class="tnum">${c.qty}</span><button type="button" data-act="inc" data-i="${i}" aria-label="${Lang.t('Eén meer', 'One more')}">+</button></span>` : `<span class="muted small">${Lang.t('Uniek werk', 'One of a kind')}</span>`}
        <button type="button" class="plain" data-act="rm" data-i="${i}">${Lang.t('Verwijderen', 'Remove')}</button></div></div></div>`;
    }).join('') : `<div class="stack"><p>${Lang.t('Je winkelmand is leeg.', 'Your cart is empty.')}</p></div>`;
    $('cart-sub').textContent = euro(t.sub);
    $('cart-ship').textContent = t.ship ? euro(t.ship) : Lang.t('Gratis', 'Free');
    $('cart-ship-row').hidden = !t.gifts;
    $('cart-total').textContent = euro(t.total);
    $('cart-until').textContent = t.ship ? Lang.t(`Nog ${euro(FREE_OVER - t.gifts)} aan cadeaus tot gratis verzending.`, `Spend ${euro(FREE_OVER - t.gifts)} more on gifts for free shipping.`) : '';
    $('cart-orig').hidden = !t.originals;
  },
};

/* e.g. SL-261222-K7QD: date plus four characters without look-alikes (no 0/O, 1/I) */
function orderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const tail = [...crypto.getRandomValues(new Uint8Array(4))].map(n => chars[n % chars.length]).join('');
  return 'SL-' + new Date().toISOString().slice(2, 10).replaceAll('-', '') + '-' + tail;
}
/* Rejects when the order did not arrive, so the page keeps the form and says so. */
async function sendOrder(fields) {
  if (!ORDER_URL) return;
  const res = await fetch(ORDER_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(fields) });
  if (!res.ok) throw new Error('Order not delivered: ' + res.status);
}

/* ---------- page ---------- */
(() => {
  const $ = id => document.getElementById(id), params = new URLSearchParams(location.search);
  let pet = 'lola', cat = 'all', mine = null, sheet = null;

  const drawWorks = () => { $('works').innerHTML = WORKS.map(workCard).join(''); };
  const drawGifts = () => {
    const a = art(pet);
    $('pets').innerHTML = Object.entries(PETS).map(([k, p]) => `<button type="button" class="pet" data-pet="${k}" aria-pressed="${k === pet}"><img src="${PK}painting_${k}.jpg" alt="">${p.name} <span class="muted">· ${p[Lang.now]}</span></button>`).join('');
    $('cats').innerHTML = Object.entries(CATS).map(([k, n]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${k === cat}">${tr(n)}</button>`).join('');
    $('gifts').innerHTML = GIFTS.filter(g => cat === 'all' || g.cat === cat).map(g => giftCard(g, a)).join('');
  };
  const drawMine = () => {
    $('mine').hidden = !mine;
    $('code-demo').innerHTML = Lang.t('Demo: probeer ', 'Demo: try ') + ['LOLA-1032', 'ONDERSTROOM-2051'].map(c => `<button type="button" class="plain" data-code="${c}">${c}</button>`).join(Lang.t(' of ', ' or '));
    if (!mine) return;
    const a = art(mine);
    $('mine-pic').src = a.img; $('mine-pic').alt = a.name;
    $('mine-title').textContent = Lang.t(`Jouw schilderij: ${a.name}`, `Your painting: ${a.name}`);
    $('mine-text').textContent = a.pet
      ? Lang.t(`Alles hieronder wordt gedrukt van het portret dat Lioba van ${a.name} maakte.`, `Everything below is printed from the portrait Lioba painted of ${a.name}.`)
      : Lang.t('Het origineel is van jou. Hieronder bestel je prints van jouw schilderij, op papier, canvas of als kaart.', 'The original is yours. Below you can order prints of your painting, on paper, canvas or as cards.');
    $('mine-gifts').innerHTML = giftsFor(a).map(g => giftCard(g, a)).join('');
  };

  /* product sheet (one dialog for paintings and gifts) */
  const openSheet = what => {
    const [kind, id, key] = what.split(':');
    if (kind === 'werk' && !WORKS.some(w => w.id === id)) return;
    sheet = kind === 'werk' ? { kind, id } : { kind, id, art: key, sel: defaults(gift(id)) };
    drawSheet();
    $('sheet').showModal();
  };
  const drawSheet = () => {
    if (!sheet) return;
    const s = sheet, d = $('sheet-body');
    if (s.kind === 'werk') {
      const w = WORKS.find(x => x.id === s.id);
      d.innerHTML = `<div class="sheet-pic wall-pic"><img src="${LC}${w.id}.jpg" alt="${Lang.t('Schilderij ', 'Painting ')}${esc(w[Lang.now])}" style="aspect-ratio:${w.w}/${w.h}"></div>
        <div class="stack sheet-info"><span class="brand-tag">Lioba Collections</span><h2 id="sheet-title">${w[Lang.now]}</h2>
          <p class="big-price tnum">${w.sold ? Lang.t('Verkocht', 'Sold') : euro(w.price)}</p>
          <dl class="specs"><div><dt>${Lang.t('Maat', 'Size')}</dt><dd>${size(w)}</dd></div><div><dt>${Lang.t('Techniek', 'Technique')}</dt><dd>${Lang.t('Acryl op doek', 'Acrylic on canvas')}</dd></div>
          <div><dt>${Lang.t('Oplage', 'Edition')}</dt><dd>${Lang.t('Eén origineel, gesigneerd', 'One original, signed')}</dd></div><div><dt>${Lang.t('Levering', 'Delivery')}</dt><dd>${Lang.t('Ophalen in Limburg, of bezorgen in overleg', 'Pickup in Limburg, or delivery by arrangement')}</dd></div></dl>
          ${w.sold ? `<a class="btn line" href="../lioba-collections/opdracht.html?zoals=${w.id}">${Lang.t('Vraag een werk in deze stijl', 'Ask for a work in this style')}</a>`
            : Cart.items.some(c => c.kind === 'werk' && c.id === w.id) ? `<button type="button" class="btn" data-cart>${Lang.t('Al in je winkelmand: bekijk', 'Already in your cart: view')}</button>`
            : `<button type="button" class="btn" data-add>${Lang.t('In winkelmand', 'Add to cart')}</button>`}
          <a href="../lioba-collections/werk.html?werk=${w.id}">${Lang.t('Bekijk het op schaal aan de muur', 'See it to scale on a wall')}</a></div>`;
    } else {
      const g = gift(s.id), a = art(s.art);
      d.innerHTML = `<div class="sheet-pic pic" role="img" aria-label="${esc(giftName(g))} ${Lang.t('met', 'with')} ${esc(a.name)}">${giftPicture(g, a, s.sel)}</div>
        <div class="stack sheet-info"><span class="brand-tag">${a.pet ? 'Pootjes &amp; Kunst' : 'Lioba Collections'}</span><h2 id="sheet-title">${giftName(g)}</h2>
          <p>${tr(g.d).includes('{name}') ? tr(g.d).replace('{name}', `<b>${esc(a.name)}</b>`) : `${tr(g.d)} ${Lang.t('Met', 'With')} <b>${esc(a.name)}</b>.`}</p>
          <p class="big-price tnum" aria-live="polite">${euro(priceOf(g, s.sel))} <span class="muted small">${Lang.t('incl. btw', 'incl. VAT')}</span></p>
          ${g.opts.map(o => `<fieldset class="opts"><legend>${tr(OPT[o.key])}${o.swatch ? `: <span class="muted">${label(o.key, s.sel[o.key])}</span>` : ''}</legend><div class="row">${o.values.map(v => o.swatch
            ? `<button type="button" class="swatch" style="background:${v[2]}" data-k="${o.key}" data-v="${v[0]}" aria-pressed="${s.sel[o.key] === v[0]}" aria-label="${label(o.key, v[0])}"></button>`
            : `<button type="button" class="chip" data-k="${o.key}" data-v="${v[0]}" aria-pressed="${s.sel[o.key] === v[0]}">${label(o.key, v[0])}</button>`).join('')}</div></fieldset>`).join('')}
          <button type="button" class="btn" data-add>${Lang.t('In winkelmand', 'Add to cart')}</button>
          <p class="muted small">${Lang.t(`Op aanvraag gedrukt: 2–5 werkdagen, daarna verzonden. Verzending ${euro(SHIPPING)}, gratis vanaf ${euro(FREE_OVER)}.`, `Printed on demand: 2–5 working days, then shipped. Shipping ${euro(SHIPPING)}, free from ${euro(FREE_OVER)}.`)}</p></div>`;
    }
  };
  $('sheet-body').addEventListener('click', e => {
    const o = e.target.closest('[data-k]');
    if (o) { sheet.sel[o.dataset.k] = o.dataset.v; drawSheet(); $('sheet-body').querySelector(`[data-k="${o.dataset.k}"][data-v="${o.dataset.v}"]`).focus(); return; }
    if (e.target.closest('[data-add]')) {
      if (sheet.kind === 'werk') Cart.add({ kind: 'werk', id: sheet.id, price: WORKS.find(w => w.id === sheet.id).price });
      else Cart.add({ kind: 'gift', id: sheet.id, art: sheet.art, opts: { ...sheet.sel }, price: priceOf(gift(sheet.id), sheet.sel) });
      $('sheet').close(); openCart(Lang.t('Toegevoegd aan je winkelmand.', 'Added to your cart.'));
    }
  });

  /* cart drawer, with the order form inside */
  const openCart = note => {
    $('cart-note').textContent = note || '';
    showStep('list'); Cart.draw();
    if (!$('cart').open) $('cart').showModal();
  };
  const showStep = step => {
    for (const s of ['list', 'form', 'done']) $('step-' + s).hidden = s !== step;
    $('cart-title').textContent = { list: Lang.t('Je winkelmand', 'Your cart'), form: Lang.t('Jouw gegevens', 'Your details'), done: Lang.t('Bedankt!', 'Thank you!') }[step];
  };
  $('cart').addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b) {
      const i = +b.dataset.i, c = Cart.items[i];
      if (b.dataset.act === 'inc') c.qty++; else if (b.dataset.act === 'dec' && c.qty > 1) c.qty--; else if (b.dataset.act !== 'dec') Cart.items.splice(i, 1);
      Cart.save();
      ($('cart-list').querySelector(`[data-i="${i}"][data-act="${b.dataset.act}"]`) || $('cart').querySelector('[data-close]')).focus();
    }
    if (e.target.closest('#to-form')) { showStep('form'); $('order-amount').textContent = euro(Cart.totals().total); $('o-name').focus(); }
    if (e.target.closest('#back-list')) showStep('list');
  });
  $('order').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('order-send'); if (btn.disabled) return;
    const bad = [...$('order').querySelectorAll('[required]')].filter(f => !f.checkValidity());
    $('order').querySelectorAll('[required]').forEach(f => f.setAttribute('aria-invalid', !f.checkValidity()));
    $('order-check').hidden = !bad.length;
    if (bad.length) return bad[0].focus();
    const t = Cart.totals(), id = orderId();
    btn.disabled = true; btn.textContent = Lang.t('Bezig met versturen…', 'Sending…'); $('order-err').hidden = true;
    try {
      await sendOrder({
        id, lang: Lang.now, ...Object.fromEntries(new FormData($('order'))),
        items: Cart.items.map(c => { const n = Cart.name(c); return `${c.qty} x ${n.title} (${n.sub}): ${(c.price * c.qty).toFixed(2)}`; }).join('\n'),
        shipping: t.ship.toFixed(2), total: t.total.toFixed(2),
      });
      $('done-id').textContent = id;
      Cart.items = []; Cart.save(); $('order').reset(); showStep('done'); $('cart').querySelector('[data-close]').focus();
    } catch (err) { $('order-err').hidden = false; }
    btn.disabled = false; btn.textContent = Lang.t('Bestelling versturen', 'Send order');
  });

  /* personal code */
  const tryCode = raw => {
    const key = CODES[raw.trim().toUpperCase()];
    $('code-msg').textContent = key || !raw.trim() ? '' : Lang.t('Deze code kennen we niet. Controleer de letters en cijfers in je e-mail.', 'We don’t know this code. Check the letters and numbers in your email.');
    if (key) { mine = key; drawMine(); $('mine-title').focus(); }
  };
  $('code-form').addEventListener('submit', e => { e.preventDefault(); tryCode($('code-input').value); });
  $('code-demo').addEventListener('click', e => { const b = e.target.closest('[data-code]'); if (b) { $('code-input').value = b.dataset.code; tryCode(b.dataset.code); } });

  document.addEventListener('click', e => {
    const open = e.target.closest('[data-open]'); if (open) openSheet(open.dataset.open);
    if (e.target.closest('[data-cart]')) { if ($('sheet').open) $('sheet').close(); openCart(); }
    const p = e.target.closest('[data-pet]'); if (p) { pet = p.dataset.pet; drawGifts(); $('pets').querySelector(`[data-pet="${pet}"]`).focus(); }
    const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; drawGifts(); $('cats').querySelector(`[data-cat="${cat}"]`).focus(); }
  });

  Lang.live(() => { drawWorks(); drawGifts(); drawMine(); drawSheet(); Cart.draw(); });
  Lang.start();
  demoNote();

  /* links from other pages: ?item=werk-<id> opens a painting, ?code=<code> opens a personal collection */
  const item = params.get('item');
  if (item && item.startsWith('werk-')) openSheet('werk:' + item.slice(5));
  if (params.get('code')) { $('code-input').value = params.get('code'); tryCode(params.get('code')); }

  function demoNote() { $('demo-note').hidden = !!ORDER_URL; }
})();
