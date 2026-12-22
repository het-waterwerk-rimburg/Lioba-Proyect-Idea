/* Lioba Collections: the catalogue of paintings.
   Used here (gallery, work page) and by the shop (../winkel/), which loads this file too.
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
