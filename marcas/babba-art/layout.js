/* Header and footer of Babba Art, plus the workshop agenda (example dates and prices) */
const WORKSHOPS = [
  { id: 'huisdier', date: '2027-01-16', time: '13:30–16:30', group: 'adults', price: 55, left: 4, nl: ['Schilder je huisdier', 'Lioba zet de schets klaar, jij schildert. Je gaat naar huis met een klein doek van je eigen dier.'], en: ['Paint your pet', 'Lioba prepares the sketch, you do the painting. You go home with a small canvas of your own animal.'] },
  { id: 'samen', date: '2027-01-30', time: '10:00–12:00', group: 'together', price: 45, left: 3, nl: ['Samen één schilderij', 'Een volwassene en een kind werken aan hetzelfde doek. Prijs per duo.'], en: ['One painting together', 'An adult and a child work on the same canvas. Price per pair.'] },
  { id: 'acryl', date: '2027-02-06', time: '13:30–16:30', group: 'adults', price: 55, left: 6, nl: ['Beginnen met acryl', 'Kleuren mengen, lagen opbouwen en durven. Ervaring is niet nodig.'], en: ['Starting with acrylics', 'Mixing colours, building up layers and daring to try. No experience needed.'] },
  { id: 'harten', date: '2027-02-13', time: '10:00–11:30', group: 'kids', price: 25, left: 5, nl: ['Harten schilderen', 'Grote kwasten, veel kleur en een eigen hart op doek. Voor kinderen van 6 tot 12 jaar.'], en: ['Painting hearts', 'Big brushes, lots of colour and your own heart on canvas. For children aged 6 to 12.'] },
  { id: 'huisdier2', date: '2027-03-06', time: '13:30–16:30', group: 'adults', price: 55, left: 0, nl: ['Schilder je huisdier', 'Lioba zet de schets klaar, jij schildert. Je gaat naar huis met een klein doek van je eigen dier.'], en: ['Paint your pet', 'Lioba prepares the sketch, you do the painting. You go home with a small canvas of your own animal.'] },
];

const agendaItem = w => {
  const [title, text] = w[Lang.now], d = new Date(w.date + 'T12:00'), loc = Lang.now === 'en' ? 'en-GB' : 'nl-NL';
  return `<li><div class="date"><b>${d.getDate()}</b><span>${d.toLocaleDateString(loc, { month: 'short' }).replace('.', '')}</span></div>
    <div class="stack" style="gap:.35rem"><h3>${title}</h3><p>${text}</p><p class="facts">${d.toLocaleDateString(loc, { weekday: 'long' })} ${w.time}</p></div>
    <div class="side"><span class="price">${euro(w.price)}</span><span>${w.left ? Lang.t(`nog ${w.left} plekken`, `${w.left} places left`) : Lang.t('volgeboekt', 'fully booked')}</span>
      ${w.left ? `<a class="btn" href="workshops.html?boek=${w.id}" data-book="${w.id}" aria-label="${Lang.t('Reserveer', 'Book')}: ${title}">${Lang.t('Reserveer', 'Book')}</a>` : ''}</div></li>`;
};

(() => {
  const page = document.body.dataset.page, link = (id, href, nl, en) => `<a href="${href}" ${id === page ? 'aria-current="page"' : ''} data-en="${en}">${nl}</a>`;
  const links = link('workshops', 'workshops.html', 'Workshops', 'Workshops') + link('scholen', 'scholen.html', 'Voor scholen', 'For schools') + link('vraag', 'index.html#vragen', 'Vragen', 'Questions');
  document.querySelector('.top').innerHTML = `<div class="wrap"><a href="index.html" aria-label="Babba Art"><img class="logo-small" src="img/logo.png" alt="Babba Art" width="700" height="700"></a>
    <nav aria-label="Menu">${links}</nav>
    <div class="langs" role="group" aria-label="Taal / Language"><button type="button" data-lang="nl">NL</button><button type="button" data-lang="en">EN</button></div></div>`;
  document.querySelector('.foot').innerHTML = `<div class="wrap"><div class="stack"><img src="img/logo.png" alt="" width="700" height="700" style="width:6.5rem"><small data-en="Babba Art is part of Studio Lioba. Demo: dates and prices are examples and bookings are simulated.">Babba Art is een onderdeel van Studio Lioba. Demo: data en prijzen zijn voorbeelden en reserveringen zijn gesimuleerd.</small></div>
    <ul>${links.match(/<a.*?<\/a>/g).map(a => `<li>${a.replace('aria-current="page"', '')}</li>`).join('')}<li><a href="../studio-lioba/index.html">Studio Lioba</a></li><li><a href="../studio-lioba/index.html#lioba" data-en="About Lioba">Over Lioba</a></li></ul></div>`;
})();
