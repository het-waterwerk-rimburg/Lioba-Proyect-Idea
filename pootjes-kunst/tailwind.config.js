/** Tailwind config for Pootjes & Kunst. Rebuild CSS with:
 *  npx tailwindcss@3 -i assets/css/tailwind.input.css -o assets/css/tailwind.css --minify
 */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        pink:   { DEFAULT: '#FA4AB5', deep: '#EF4A91', ink: '#C81F78', soft: '#FDE1F1' },
        choco:  { DEFAULT: '#7F5338', dark: '#4A2F1F', soft: '#A57A5C' },
        sand:   { DEFAULT: '#DABCA3', light: '#EAD7C5' },
        cream:  { DEFAULT: '#F9E6CC', light: '#FBF4EA' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(74,47,31,.06), 0 8px 24px -12px rgba(74,47,31,.25)',
      },
    },
  },
};
