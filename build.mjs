/* Joins the four sites into website-general/. Run from this folder:  node build.mjs
   1. copies shared/ into every site, so each folder also works on its own
   2. copies the sites: Studio Lioba becomes the home page, the branches become subfolders
   Never edit website-general by hand: it is replaced on every run (only its branding.md is kept). */
import { cpSync, readFileSync, writeFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url)), out = join(root, 'website-general');
const branches = ['pootjes-kunst', 'babba-art', 'lioba-art'];

cpSync(join(root, 'shared', 'family.js'), join(root, 'pootjes-kunst', 'assets', 'js', 'family.js'));
for (const s of ['studio-lioba', 'babba-art', 'lioba-art']) cpSync(join(root, 'shared'), join(root, s), { recursive: true });

for (const f of readdirSync(out)) if (f !== 'branding.md') rmSync(join(out, f), { recursive: true });
const skip = ['branding.md', 'README.md', 'tailwind.config.js', 'tailwind.input.css'];
const filter = src => !skip.includes(basename(src));
cpSync(join(root, 'studio-lioba'), out, { recursive: true, filter });
for (const b of branches) cpSync(join(root, b), join(out, b), { recursive: true, filter });

/* links between sites change, because the home page is now one level up */
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk(out).filter(f => ['.html', '.js'].includes(extname(f)))) {
  const inBranch = branches.some(b => f.startsWith(join(out, b)));
  let t = readFileSync(f, 'utf8');
  t = inBranch ? t.replaceAll('../studio-lioba/', '../') : t.replaceAll('../studio-lioba/', '').replace(/\.\.\/(pootjes-kunst|babba-art|lioba-art)\//g, '$1/');
  writeFileSync(f, t);
}
console.log('website-general is ready:', walk(out).length, 'files');
