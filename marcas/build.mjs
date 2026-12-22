/* Joins the sites (Studio Lioba, its three branches and the shop) into the main folder of the project, ready to publish. Run:  node marcas/build.mjs
   1. copies shared/ into every site, so each folder also works on its own
   2. copies the sites: Studio Lioba becomes the home page, the branches become subfolders
   Edit only inside marcas/. The published copies in the main folder are replaced on every run. */
import { cpSync, existsSync, readFileSync, writeFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url)), out = dirname(root);
const branches = ['pootjes-kunst', 'babba-art', 'lioba-collections', 'winkel'];

cpSync(join(root, 'shared', 'family.js'), join(root, 'pootjes-kunst', 'assets', 'js', 'family.js'));
for (const s of ['studio-lioba', 'babba-art', 'lioba-collections', 'winkel']) cpSync(join(root, 'shared'), join(root, s), { recursive: true });

// remove only what this script publishes, never anything else in the main folder
const published = [...readdirSync(join(root, 'studio-lioba')), ...branches];
for (const f of published) rmSync(join(out, f), { recursive: true, force: true });
const skip = ['branding.md', 'README.md', 'tailwind.config.js', 'tailwind.input.css'];
const filter = src => !skip.includes(basename(src));
cpSync(join(root, 'studio-lioba'), out, { recursive: true, filter });
for (const b of branches) cpSync(join(root, b), join(out, b), { recursive: true, filter });

/* links between sites change, because the home page is now one level up */
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = published.map(f => join(out, f)).filter(f => existsSync(f)).flatMap(f => statSync(f).isDirectory() ? walk(f) : [f]);
for (const f of files.filter(f => ['.html', '.js'].includes(extname(f)))) {
  const inBranch = branches.some(b => f.startsWith(join(out, b)));
  let t = readFileSync(f, 'utf8');
  t = inBranch ? t.replaceAll('../studio-lioba/', '../') : t.replaceAll('../studio-lioba/', '').replace(/\.\.\/(pootjes-kunst|babba-art|lioba-collections|winkel)\//g, '$1/');
  writeFileSync(f, t);
}
console.log('The website is ready:', files.length, 'files');
