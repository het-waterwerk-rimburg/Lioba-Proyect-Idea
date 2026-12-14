/* Lioba Art: catalogue, header, footer and simulated cart.
   All works, sizes and prices are EXAMPLES: the images are generated placeholders, not paintings by Lioba. */
const WORKS = [
  { id: 'eerste-licht', w: 140, h: 70, price: 1450, nl: 'Eerste licht', en: 'First light', tone: 'blue' },
  { id: 'stille-vorm', w: 60, h: 80, price: 620, nl: 'Stille vorm', en: 'Quiet shape', tone: 'light' },
  { id: 'violet-veld', w: 100, h: 100, price: 1200, nl: 'Violet veld', en: 'Violet field', tone: 'violet' },
  { id: 'maan', w: 80, h: 100, price: 980, nl: 'Maan boven de Maas', en: 'Moon over the Meuse', tone: 'blue', sold: true },
  { id: 'nachtwater', w: 120, h: 80, price: 1150, nl: 'Nachtwater', en: 'Night water', tone: 'blue' },
  { id: 'blauwe-tuin', w: 70, h: 90, price: 790, nl: 'Blauwe tuin', en: 'Blue garden', tone: 'light' },
  { id: 'onderstroom', w: 100, h: 120, price: 1350, nl: 'Onderstroom', en: 'Undercurrent', tone: 'violet' },
  { id: 'tussen-twee', w: 50, h: 70, price: 520, nl: 'Tussen twee', en: 'Between two', tone: 'light' },
];
const size = w => `${w.w} × ${w.h} cm`;
const workCard = w => `<a class="work" href="werk.html?werk=${w.id}"><img src="img/${w.id}.jpg" alt="" style="aspect-ratio:${w.w}/${w.h};object-fit:cover"><h3>${w[Lang.now]}</h3><p><span class="muted">${size(w)}</span><span>${w.sold ? Lang.t('Verkocht', 'Sold') : euro(w.price)}</span></p></a>`;

(() => {
  const page = document.body.dataset.page, link = (id, href, nl, en) => `<a href="${href}" ${id === page ? 'aria-current="page"' : ''} data-en="${en}">${nl}</a>`;
  const links = link('shop', 'shop.html', 'Schilderijen', 'Paintings') + link('opdracht', 'opdracht.html', 'Op maat', 'Commissions') + link('over', 'index.html#over', 'Over het werk', 'About the work');
  const mark = `<svg viewBox="0 0 34 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M22 37C12 26 5 18 6 10c1-7 9-6 12 4 2-9 8-13 12-9 4 5-4 17-21 32"/></svg><span>Lioba Art</span>`;
  document.querySelector('.top').innerHTML = `<div class="wrap"><a class="mark" href="index.html">${mark}</a><nav aria-label="Menu">${links}</nav>
    <div class="tools"><div class="langs" role="group" aria-label="Taal / Language"><button type="button" data-lang="nl">NL</button><button type="button" data-lang="en">EN</button></div>
    <button type="button" class="bag-btn" data-cart data-en-label="Open cart" aria-label="Open winkelmand"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" style="vertical-align:-5px" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V7a3 3 0 016 0v1"/></svg> <span class="word" data-en="Cart">Winkelmand</span> (<span data-count>0</span>)</button></div></div>`;
  document.querySelector('.foot').innerHTML = `<div class="wrap"><div class="stack"><span class="mark">${mark}</span><small data-en="Lioba Art is part of Studio Lioba. Demo: the works, sizes and prices are examples, and payment is simulated.">Lioba Art is een onderdeel van Studio Lioba. Demo: de werken, maten en prijzen zijn voorbeelden en het betalen is gesimuleerd.</small></div>
    <ul>${links.match(/<a.*?<\/a>/g).map(a => `<li>${a.replace('aria-current="page"', '')}</li>`).join('')}<li><a href="../studio-lioba/index.html">Studio Lioba</a></li><li><a href="../studio-lioba/index.html#lioba" data-en="About Lioba">Over Lioba</a></li></ul></div>`;
  document.querySelector('.foot').insertAdjacentHTML('afterend', `<dialog class="drawer" id="cart" aria-labelledby="cart-t">
    <div class="dialog-head"><h2 id="cart-t" style="font-size:1.7rem" data-en="Your cart">Je winkelmand</h2><button type="button" class="plain" data-close data-en="Close">Sluiten</button></div>
    <div class="dialog-body" id="cart-list" style="align-content:start;overflow:auto"></div>
    <div class="dialog-body" id="cart-foot" style="border-top:1px solid var(--line)"><p class="sum"><span data-en="Total">Totaal</span><span id="cart-sum"></span></p><p class="muted" data-en="We’ll arrange delivery or pickup with you personally.">Bezorgen of ophalen spreken we persoonlijk met je af.</p><button type="button" class="btn" id="cart-pay" data-en="Go to payment">Naar betalen</button></div></dialog>`);
})();

const Cart = {
  ids: (() => { try { return JSON.parse(sessionStorage.getItem('lioba-cart')) || []; } catch (e) { return []; } })(),
  paid: false,
  save() { try { sessionStorage.setItem('lioba-cart', JSON.stringify(this.ids)); } catch (e) {} this.draw(); },
  add(id) { this.paid = false; if (!this.ids.includes(id)) this.ids.push(id); this.save(); this.open(); },
  open() { const d = document.getElementById('cart'); if (!d.open) d.showModal(); },
  draw() {
    const items = this.ids.map(id => WORKS.find(w => w.id === id)).filter(Boolean), $ = id => document.getElementById(id);
    document.querySelectorAll('[data-count]').forEach(e => { e.textContent = items.length; });
    $('cart-foot').hidden = !items.length;
    $('cart-sum').textContent = euro(items.reduce((s, w) => s + w.price, 0));
    $('cart-list').innerHTML = items.length
      ? items.map(w => `<div class="cart-item"><img src="img/${w.id}.jpg" alt=""><div><b>${w[Lang.now]}</b><br><span class="muted">${size(w)}</span><br>${euro(w.price)} · <button type="button" class="plain" data-remove="${w.id}" aria-label="${Lang.t('Verwijder', 'Remove')} ${w[Lang.now]}">${Lang.t('Verwijder', 'Remove')}</button></div></div>`).join('')
      : this.paid
        ? `<h3>${Lang.t('Dank je wel', 'Thank you')}</h3><p>${Lang.t('Lioba mailt je om de bezorging af te spreken. (Dit is een demo: er is niets betaald.)', 'Lioba will email you to arrange delivery. (This is a demo: nothing was paid.)')}</p>`
        : `<p>${Lang.t('Je winkelmand is nog leeg.', 'Your cart is still empty.')}</p><a class="btn line" href="shop.html">${Lang.t('Bekijk de schilderijen', 'See the paintings')}</a>`;
  },
};
document.addEventListener('click', e => {
  if (e.target.closest('[data-cart]')) { Cart.draw(); Cart.open(); }
  const r = e.target.closest('[data-remove]'); if (r) { Cart.ids = Cart.ids.filter(i => i !== r.dataset.remove); Cart.save(); document.querySelector('#cart [data-close]').focus(); }
  if (e.target.id === 'cart-pay') { Cart.ids = []; Cart.paid = true; Cart.save(); document.querySelector('#cart [data-close]').focus(); }
});
Lang.live(() => Cart.draw());
