/* Shared by Studio Lioba, Babba Art, Lioba Collections and the shop.
   - Language: Dutch is written in the HTML, English sits in data-en (and data-en-placeholder / data-en-label / data-en-alt)
   - Forms are simulated: nothing is sent anywhere */
const Lang = {
  now: 'nl', listeners: [],
  t: (nl, en) => (Lang.now === 'en' ? en : nl),
  apply(root = document) {
    const en = this.now === 'en';
    root.querySelectorAll('[data-en]').forEach(el => {
      el.dataset.nl ??= el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.nl;
    });
    for (const [key, attr] of [['enPlaceholder', 'placeholder'], ['enLabel', 'aria-label'], ['enAlt', 'alt']]) {
      root.querySelectorAll(`[data-${key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}]`).forEach(el => {
        const keep = 'nl' + key.slice(2);
        el.dataset[keep] ??= el.getAttribute(attr) || '';
        el.setAttribute(attr, en ? el.dataset[key] : el.dataset[keep]);
      });
    }
  },
  set(l) {
    this.now = l;
    try { localStorage.setItem('pk-lang', l); } catch (e) {}
    document.documentElement.lang = l;
    this.apply();
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    this.listeners.forEach(f => f());
  },
  /* run now and again each time the language changes */
  live(f) { this.listeners.push(f); },
  start() {
    let l = 'nl';
    try { l = localStorage.getItem('pk-lang') || 'nl'; } catch (e) {}
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => this.set(b.dataset.lang)));
    this.set(l === 'en' ? 'en' : 'nl');
  },
};

const euro = n => new Intl.NumberFormat(Lang.now === 'en' ? 'en-IE' : 'nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);

/* <form data-demo> : checks the fields, then shows the [data-done] block that follows it */
function demoForms(root = document) {
  root.querySelectorAll('form[data-demo]').forEach(form => {
    form.noValidate = true;
    const check = f => {
      const box = f.closest('.field'), bad = !f.checkValidity();
      let msg = box.querySelector('.error');
      if (bad && !msg) { msg = document.createElement('span'); msg.className = 'error'; msg.id = 'err-' + f.id; box.append(msg); }
      if (msg) {
        msg.hidden = !bad;
        msg.textContent = f.type === 'email' && f.value
          ? Lang.t('Controleer je e-mailadres, bijvoorbeeld naam@voorbeeld.nl.', 'Check your email address, for example name@example.com.')
          : Lang.t('Vul dit veld in.', 'Fill in this field.');
        f.setAttribute('aria-describedby', msg.id);
      }
      f.setAttribute('aria-invalid', bad);
      return !bad;
    };
    const fields = [...form.querySelectorAll('input,select,textarea')].filter(f => f.willValidate && f.closest('.field'));
    fields.forEach(f => f.addEventListener('change', () => f.hasAttribute('aria-invalid') && check(f)));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const wrong = fields.filter(f => !check(f));
      if (wrong.length) return wrong[0].focus();
      const done = form.parentElement.querySelector('[data-done]');
      form.hidden = true; done.hidden = false; done.tabIndex = -1; done.focus();
    });
  });
}

document.addEventListener('click', e => {
  const close = e.target.closest('[data-close]');
  if (close) close.closest('dialog').close();
  else if (e.target.matches('dialog')) e.target.close();
});
