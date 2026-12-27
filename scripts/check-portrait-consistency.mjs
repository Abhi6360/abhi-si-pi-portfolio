import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const componentPath = path.join(root, 'src/components/portfolio/PortfolioExperience.tsx');
const cssPath = path.join(root, 'src/app/globals.css');
const runtimeAsset = path.join(root, 'public/portrait/abhijith-portrait-master-v1-9-1.png');
const sourceAsset = path.join(root, 'design-assets/portrait/abhijith-portrait-master-v1-9-1-source.png');
const component = fs.readFileSync(componentPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
const failures = [];
const pass = (name, condition, detail = '') => {
  if (condition) console.log(`PASS  ${name}`);
  else failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
};

const sourceConstant = 'const PORTRAIT_SRC = "/portrait/abhijith-portrait-master-v1-9-1.png";';
const renderer = component.match(/function PortfolioPortrait\([\s\S]*?\n}\n/);
const finalIndex = css.lastIndexOf('Portfolio v1.9.1 — user portrait master + theme-aware shadows');
const finalCss = finalIndex >= 0 ? css.slice(finalIndex) : '';
const imageRule = finalCss.match(/\.portrait-image,\s*\.intro-portrait img\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
const darkTokens = /:root\[data-theme="dark"\][\s\S]*?--portrait-shadow-primary/.test(finalCss);
const lightTokens = /:root\[data-theme="light"\][\s\S]*?--portrait-shadow-primary/.test(finalCss);
const systemResolver = component.includes('matchMedia("(prefers-color-scheme: dark)")') && component.includes('root.dataset.theme = resolvedTheme');
const runtimeBytes = fs.existsSync(runtimeAsset) ? fs.readFileSync(runtimeAsset) : Buffer.alloc(0);
const isRuntimePng = runtimeBytes.length > 24 && runtimeBytes.toString('hex', 0, 8) === '89504e470d0a1a0a';
const hasAlphaChannel = isRuntimePng && runtimeBytes[25] === 6;
const pngBytes = fs.existsSync(sourceAsset) ? fs.readFileSync(sourceAsset) : Buffer.alloc(0);
const isPng = pngBytes.length > 24 && pngBytes.toString('hex', 0, 8) === '89504e470d0a1a0a';

pass('Single master path is explicit', component.includes(sourceConstant));
pass('No theme-to-image source map exists', !component.includes('PORTRAIT_SOURCES'));
pass('Shared renderer uses the single master constant', Boolean(renderer && renderer[0].includes('src={PORTRAIT_SRC}')));
pass('Intro and Hero both use the shared renderer', (component.match(/<PortfolioPortrait\b/g) ?? []).length === 2);
pass('No old theme-specific/cinematic file is used at runtime', !/abhijith-portrait-(cinematic|hero-refined|hero\.webp)/.test(component));
pass('System theme still resolves from OS preference', systemResolver);
pass('Dark and Light change only neutral shadow tokens', darkTokens && lightTokens && !/(saturate|contrast|brightness|hue-rotate|sepia|grayscale)/i.test(imageRule));
pass('Same image uses contain positioning and shared shadow', /object-fit:\s*contain/.test(imageRule) && /drop-shadow\(var\(--portrait-shadow-primary\)\)/.test(imageRule));
pass('No boxed portrait arch remains', /\.hero-visual::before,\s*\.intro-stage::before[\s\S]*?border:\s*0\s*!important/.test(finalCss) && /box-shadow:\s*none\s*!important/.test(finalCss));
pass('Legacy portrait halo and grid elements are disabled', /\.hero-portrait-halo,[\s\S]*?\.hero-portrait-grid,[\s\S]*?display:\s*none\s*!important/.test(finalCss));
pass('Lower torso has a soft CSS fade, not a hard visual cut', /mask-image:\s*linear-gradient/.test(imageRule) && /transparent 100%/.test(imageRule));
pass('Intro reveal no longer clips the hairline/shoulders', /@keyframes portrait-entrance-safe/.test(finalCss) && !/clip-path/.test(finalCss));
pass('Mobile floating chips stay off the portrait', /@media \(max-width: 620px\)[\s\S]*?\.hero-float-tag\s*\{\s*display:\s*none/.test(finalCss));
pass('Reduced-motion support remains', /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.intro-portrait/.test(finalCss));
pass('Production PNG asset exists and is valid', isRuntimePng, `bytes=${runtimeBytes.length}`);
pass('Production portrait PNG carries alpha channel', hasAlphaChannel);
pass('Archival transparent PNG source exists', isPng, `bytes=${pngBytes.length}`);

if (failures.length) {
  console.error(`\n${failures.length} portrait consistency check(s) failed:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('\nAll portrait consistency checks passed.');
