import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const failures = [];
const pass = (label, condition, detail = '') => {
  if (condition) console.log(`PASS  ${label}`);
  else failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
};

const component = read('src/components/portfolio/PortfolioExperience.tsx');
const calculators = read('src/components/portfolio/labs/EngineeringCalculatorLab.tsx');
const math = read('src/lib/engineering-calculations.ts');
const studies = read('src/data/case-studies.ts');
const profile = read('src/data/profile.ts');
const selectedWork = read('src/components/portfolio/sections/SelectedWorkSection.tsx');
const nextConfig = read('next.config.ts');
const layout = read('src/app/layout.tsx');
const packageJson = JSON.parse(read('package.json'));

pass('One canonical portrait source remains active', (component.match(/const PORTRAIT_SRC\s*=/g) ?? []).length === 1);
pass('Intro and Hero use shared portrait renderer', (component.match(/<PortfolioPortrait\b/g) ?? []).length === 2);
pass('Engineering Lab is separately modularized', fs.existsSync(path.join(root, 'src/components/portfolio/labs/EngineeringCalculatorLab.tsx')));
pass('Four calculation engines are pure functions', ['calculateReflection', 'calculateTargetImpedance', 'calculateCopperTrace', 'calculateThermalRise'].every((name) => math.includes(`export function ${name}`)));
pass('Calculator UI exposes units and assumptions', /unit:/.test(calculators) && /note:/.test(calculators) && /Engineering boundary/.test(calculators));
pass('Missing calculator inputs are not silently defaulted', /EMPTY FIELDS ARE NOT ASSUMED/.test(calculators) && /return null/.test(calculators));
pass('Professional case studies declare a sanitized evidence class', /SANITIZED PROFESSIONAL ANALYSIS/.test(studies) && /No single customer engagement/.test(studies));
pass('Case studies include personal analysis contribution and tool provenance', /contribution:/.test(studies) && /relevantTools:/.test(studies) && /disclosure:/.test(studies));
pass('Case study filters cover four engineering domains', /SIGNAL INTEGRITY/.test(selectedWork) && /POWER INTEGRITY/.test(selectedWork) && /THERMAL ANALYSIS/.test(selectedWork) && /SI \+ PI/.test(selectedWork));
pass('Case studies link to dedicated detailed pages', /case-studies\/\$\{study\.slug\}/.test(selectedWork) && fs.existsSync(path.join(root, 'src/app/case-studies/[slug]/page.tsx')));
pass('Organization references are separated from employment history', /organizationReferences/.test(profile) && fs.existsSync(path.join(root, 'src/components/portfolio/sections/ExperienceSection.tsx')));
pass('Confidential organization relationship boundary is explicit', /deliberately does not assign individual project,[\s\S]*?relationships to these names/.test(profile));
pass('Engineering Lab is labelled as independent', /INDEPENDENT ENGINEERING LAB/.test(calculators) && /No confidential project inputs/.test(calculators));
pass('Signal Lab visualizations declare synthetic provenance', /INDEPENDENT TECHNICAL DEMONSTRATION/.test(read('src/components/portfolio/sections/SignalLabSection.tsx')) && /not customer simulation results/.test(read('src/components/portfolio/sections/SignalLabSection.tsx')));
pass('Existing career and credential content is preserved', /SEPIC Technologies/.test(profile) && /Yenepoya Institute of Technology/.test(profile) && /Google UX Design/.test(profile));
pass('Static export remains enabled for deployment', /output:\s*["']export["']/.test(nextConfig));
pass('Metadata and structured Person data remain present', /openGraph:/.test(layout) && /@type.*Person/.test(layout));
pass('Engineering calculation test command is registered', packageJson.scripts?.['test:engineering'] === 'node scripts/test-engineering-calculations.mjs');
pass('Production build and typecheck scripts remain registered', Boolean(packageJson.scripts?.build && packageJson.scripts?.typecheck));
pass('Custom runtime error boundary exists', fs.existsSync(path.join(root, 'src/app/error.tsx')));
pass('Custom not-found route exists', fs.existsSync(path.join(root, 'src/app/not-found.tsx')));

if (failures.length) {
  console.error(`\n${failures.length} portfolio integrity check(s) failed:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('\nAll portfolio integrity checks passed.');
