/* Lioba Collections: header, footer and the painting card. Load after site.js and works.js.
   Paintings are bought in the shop of Studio Lioba (../winkel/), not on these pages. */
const SHOP = '../winkel/index.html';
const workCard = w => `<a class="work" href="werk.html?werk=${w.id}"><img src="img/${w.id}.jpg" alt="" style="aspect-ratio:${w.w}/${w.h};object-fit:cover"><h3>${w[Lang.now]}</h3><p><span class="muted">${size(w)}</span><span>${w.sold ? Lang.t('Verkocht', 'Sold') : euro(w.price)}</span></p></a>`;

(() => {
  const page = document.body.dataset.page, link = (id, href, nl, en) => `<a href="${href}" ${id === page ? 'aria-current="page"' : ''} data-en="${en}">${nl}</a>`;
  const links = link('werken', 'werken.html', 'Schilderijen', 'Paintings') + link('opdracht', 'opdracht.html', 'Op maat', 'Commissions') + link('over', 'index.html#over', 'Over het werk', 'About the work');
  const mark = `<svg viewBox="0 0 34 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M22 37C12 26 5 18 6 10c1-7 9-6 12 4 2-9 8-13 12-9 4 5-4 17-21 32"/></svg><span>Lioba Collections</span>`;
  document.querySelector('.top').innerHTML = `<div class="wrap"><a class="mark" href="index.html">${mark}</a><nav aria-label="Menu">${links}</nav>
    <div class="tools"><div class="langs" role="group" aria-label="Taal / Language"><button type="button" data-lang="nl">NL</button><button type="button" data-lang="en">EN</button></div>
    <a class="bag-btn" href="${SHOP}#schilderijen"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" style="vertical-align:-5px" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V7a3 3 0 016 0v1"/></svg> <span data-en="Shop">Winkel</span></a></div></div>`;
  document.querySelector('.foot').innerHTML = `<div class="wrap"><div class="stack"><span class="mark">${mark}</span><small data-en="Lioba Collections is part of Studio Lioba. Paintings are sold in the Studio Lioba shop. Demo: the works, sizes and prices are examples.">Lioba Collections is een onderdeel van Studio Lioba. De schilderijen koop je in de winkel van Studio Lioba. Demo: de werken, maten en prijzen zijn voorbeelden.</small></div>
    <ul>${links.match(/<a.*?<\/a>/g).map(a => `<li>${a.replace('aria-current="page"', '')}</li>`).join('')}<li><a href="${SHOP}" data-en="Shop">Winkel</a></li><li><a href="../studio-lioba/index.html">Studio Lioba</a></li><li><a href="../studio-lioba/index.html#lioba" data-en="About Lioba">Over Lioba</a></li></ul></div>`;
})();
