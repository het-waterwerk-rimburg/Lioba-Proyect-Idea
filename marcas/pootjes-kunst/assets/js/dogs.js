// Demo dogs: finished paintings used on the email and add-on pages (?dog=bruno|lola|max|bobbie). The last pet chosen is remembered.
const DOGS = {
  bruno:  { name: 'Bruno',  breed: { en: 'Boxer', nl: 'Boxer' },                  tier: 'Signature Portret', hero: 'assets/img/artist.jpg' },
  lola:   { name: 'Lola',   breed: { en: 'Bull terrier', nl: 'Bullterriër' },      tier: 'Mini Portret',      hero: 'assets/img/work1.jpg' },
  max:    { name: 'Max',    breed: { en: 'Staffy', nl: 'Staffy' },                 tier: 'Signature Portret', hero: 'assets/img/work5.jpg' },
  bobbie: { name: 'Bobbie', breed: { en: 'French bulldog', nl: 'Franse bulldog' }, tier: 'Mini Portret',      hero: 'assets/img/work2.jpg' },
};
function currentDog() {
  const k = new URLSearchParams(location.search).get('dog');
  if (DOGS[k]) return k;
  const saved = Store.get('pet', 'lola');
  return DOGS[saved] ? saved : 'lola';
}
function customerName() {
  const o = Store.get('order', null);
  return o && o.name ? o.name.split(' ')[0] : 'Anna';
}
function dogSwitcher(active, page) {
  return `<div class="flex flex-wrap items-center gap-2 text-sm">
    <span class="font-semibold" data-i18n="dog.switch"></span>
    ${Object.entries(DOGS).map(([k, d]) => `
      <a href="${page}?dog=${k}" class="inline-flex items-center gap-2 rounded-full border pl-1 pr-3 py-1 ${k === active ? 'border-pink bg-pink-soft text-pink-ink font-semibold' : 'border-sand hover:border-choco-soft'}">
        <img src="assets/img/painting_${k}.jpg" alt="" class="h-6 w-6 rounded-full object-cover">${d.name}</a>`).join('')}
  </div>`;
}
I18N.add({
  en: { 'dog.switch': 'Demo · show another pet:' },
  nl: { 'dog.switch': 'Demo · toon een ander dier:' },
});

/* Personal collection codes (demo). In the real shop this needs a check on the server: a static page cannot keep a collection private. */
const CODES = { 'BRUNO-1047': 'bruno', 'LOLA-1032': 'lola', 'MAX-1041': 'max', 'BOBBIE-1038': 'bobbie' };
const codeFor = dog => Object.keys(CODES).find(c => CODES[c] === dog);
