/* The bar at the very top of every page. It links Studio Lioba, its three branches and the shop.
   Edit it here and run `node build.mjs`: the script copies it into every site. */
(() => {
  const brand = document.body.dataset.brand;
  const sites = [
    ['studio', 'Studio Lioba', 'Studio', '../studio-lioba/index.html'],
    ['pootjes', 'Pootjes & Kunst', 'Pootjes', '../pootjes-kunst/index.html'],
    ['babba', 'Babba Art', 'Babba', '../babba-art/index.html'],
    ['lioba', 'Lioba Collections', 'Collections', '../lioba-collections/index.html'],
    ['winkel', 'Winkel', 'Winkel', '../winkel/index.html'],
  ];
  const style = document.createElement('style');
  style.textContent = `
    .family{background:#fff;color:#4b2b2d;border-bottom:1px solid #e5d9d9;font:600 15px/1.2 Figtree,system-ui,sans-serif}
    .family ul{display:flex;justify-content:center;gap:clamp(2px,2vw,28px);max-width:1200px;margin:0 auto;padding:0 8px;list-style:none}
    .family a{display:flex;align-items:center;min-height:44px;padding:0 9px;color:inherit;text-decoration:none;white-space:nowrap;border-bottom:3px solid transparent}
    .family a:hover{text-decoration:underline;text-underline-offset:5px}
    .family a[aria-current]{border-color:#e80875}
    .family .short{display:none}
    @media(max-width:560px){.family .long{display:none}.family .short{display:inline}.family ul{justify-content:space-between;gap:0;padding:0 4px;overflow-x:auto;scrollbar-width:none}.family a{padding:0 6px;font-size:14px}}`;
  document.head.append(style);
  const nav = document.createElement('nav');
  nav.className = 'family';
  nav.setAttribute('aria-label', 'Studio Lioba');
  nav.innerHTML = `<ul>${sites.map(([id, long, short, href]) => `<li><a href="${href}" ${id === brand ? 'aria-current="true"' : ''}><span class="long">${long.replace('&', '&amp;')}</span><span class="short" aria-hidden="true">${short}</span></a></li>`).join('')}</ul>`;
  nav.querySelectorAll('a').forEach((a, i) => a.setAttribute('aria-label', sites[i][1]));
  // the shop is called "Shop" in English
  const shop = nav.querySelector('a[href$="winkel/index.html"]'), en = () => document.documentElement.lang === 'en';
  const name = () => { shop.querySelectorAll('span').forEach(s => { s.textContent = en() ? 'Shop' : 'Winkel'; }); shop.setAttribute('aria-label', en() ? 'Shop' : 'Winkel'); };
  new MutationObserver(name).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); name();
  document.body.prepend(nav);
})();
