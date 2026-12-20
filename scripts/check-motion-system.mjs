import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const failures = [];
let passes = 0;
const pass = (label, condition) => {
  if (condition) {
    passes += 1;
    console.log(`PASS  ${label}`);
  } else {
    failures.push(label);
  }
};

const packageJson = JSON.parse(read('package.json'));
const runtime = read('src/components/portfolio/MotionSystem.tsx');
const tokens = read('src/lib/motion-tokens.ts');
const css = read('src/app/globals.css');
const portfolio = read('src/components/portfolio/PortfolioExperience.tsx');
const signalLab = read('src/components/portfolio/sections/SignalLabSection.tsx');
const selectedWork = read('src/components/portfolio/sections/SelectedWorkSection.tsx');
const calculator = read('src/components/portfolio/labs/EngineeringCalculatorLab.tsx');
const caseDetail = read('src/app/case-studies/[slug]/page.tsx');
const visualizer = read('src/components/portfolio/VisualizerCanvas.tsx');
const nextConfig = read('next.config.ts');
const staticExportCheck = read('scripts/check-static-export.mjs');

pass('Release version is v1.24.0', packageJson.version === '1.24.0');
pass('Motion runtime uses the existing Motion React package', /from "motion\/react"/.test(runtime) && Boolean(packageJson.dependencies?.motion));
pass('Scroll progress uses Motion scroll values and spring smoothing', /useScroll\(\)/.test(runtime) && /useSpring\(scrollYProgress/.test(runtime));
pass('Progress indicator is hidden for reduced-motion preference', /useReducedMotion/.test(runtime) && /if \(shouldReduceMotion\) return null/.test(runtime) && /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.scroll-progress-track \{ display: none !important; \}/.test(css));
pass('Section reveal is progressive-enhancement only', /IntersectionObserver/.test(runtime) && /motion-reveal-ready/.test(runtime) && /Static markup remains visible/.test(runtime));
pass('Dynamically inserted sections are observed safely', /MutationObserver/.test(runtime) && /prepareTargets\(\)/.test(runtime));
pass('Reveal effects use perceptible transform, opacity and blur transitions without layout animation', /translate3d\(0, 36px, 0\)/.test(css) && /filter: blur\(4px\)/.test(css) && /transition:[\s\S]*?opacity[\s\S]*?transform[\s\S]*?filter/.test(css));
pass('Reduced-motion CSS restores visible, static content', /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.motion-reveal-ready[\s\S]*?opacity: 1 !important[\s\S]*?transform: none !important/.test(css));
pass('Keyboard focus forces pending content into view', /motion-reveal-ready:focus-within/.test(css) && /motion-stagger-ready:focus-within/.test(css));
pass('Central motion tokens include micro, reveal, hero and spring timings', /micro:/.test(tokens) && /reveal:/.test(tokens) && /hero:/.test(tokens) && /interaction:/.test(tokens));
pass('Hero uses named copy and portrait reveal roles', /className="hero-copy" data-motion-reveal="hero-copy"/.test(portfolio) && /className="hero-visual" data-motion-reveal="hero-visual"/.test(portfolio));
pass('Homepage reveals are deferred until the intro overlay is dismissed', /<MotionOrchestrator enabled=\{!introVisible && introExitComplete\} \/>/.test(portfolio) && /onExitComplete=\{\(\) => setIntroExitComplete\(true\)\}/.test(portfolio) && /if \(!enabled\) return;/.test(runtime) && /\}, \[enabled\]\);/.test(runtime));
pass('Hero title, portrait, tags and caption have explicit entrance sequences', /hero-name-arrive/.test(css) && /hero-portrait-arrive/.test(css) && /hero-tag-arrive/.test(css) && /hero-caption-arrive/.test(css));
pass('Named hero reveal roles explicitly resolve to visible state after observer entry', /hero-copy\.motion-reveal-ready\.motion-reveal-visible\[data-motion-reveal=\"hero-copy\"\]/.test(css) && /hero-visual\.motion-reveal-ready\.motion-reveal-visible\[data-motion-reveal=\"hero-visual\"\]/.test(css));
pass('Section headings use an editorial title and rule reveal', /data-motion-heading/.test(read('src/components/portfolio/sections/SectionHeading.tsx')) && /section-title-arrive/.test(css) && /section-rule-draw/.test(css));
pass('Staggered cards use a clear 30px entrance with blur settling', /translate3d\(0, 30px, 0\)/.test(css) && /rotateX\(3deg\)/.test(css));
pass('Signal traces have a visible traveling dash and stronger stroke', /stroke-dasharray: 210 520/.test(css) && /stroke-width: 1.55/.test(css));
pass('Intro auto-dismiss, progress bar and display label share a completed 5.4-second sequence', /}, 5400\);/.test(portfolio) && /INTRO SEQUENCE \/ 05\.4 SEC/.test(portfolio) && /intro-progress 5\.22s/.test(css) && /intro-data-tag--thermal[^\n]*3\.7s/.test(css) && /intro-portrait-label[^\n]*4\.38s/.test(css));
pass('Hero SVG signal traces are decorative and animated', /hero-signal-overlay/.test(portfolio) && /hero-signal-flow/.test(css) && /aria-hidden="true"/.test(portfolio));
pass('Portrait master path remains singular and unchanged', /const PORTRAIT_SRC = "\/portrait\/abhijith-portrait-master-v1-9-1\.png"/.test(portfolio) && (portfolio.match(/<PortfolioPortrait\b/g) ?? []).length === 2);
pass('Navigation has an animated active indicator and mobile presence transition', /layoutId="primary-navigation-indicator"/.test(portfolio) && /<AnimatePresence initial=\{false\}>[\s\S]*?mobile-primary-navigation/.test(portfolio));
pass('Mobile navigation retains its expanded state and semantic label', /aria-expanded=\{menuOpen\}/.test(portfolio) && /aria-label="Mobile navigation"/.test(portfolio));
pass('Signal Lab content transitions respect reduced motion', /useReducedMotion/.test(signalLab) && /AnimatePresence mode="wait"/.test(signalLab));
pass('Case-study expansion animates open and close with reduced-motion fallback', /<AnimatePresence initial=\{false\}>/.test(selectedWork) && /height: "auto"/.test(selectedWork) && /shouldReduceMotion/.test(selectedWork));
pass('Calculator result changes animate without changing calculation formulas', /AnimatePresence mode="wait"/.test(calculator) && /calculateReflection/.test(calculator) && /calculateTargetImpedance/.test(calculator) && /calculateCopperTrace/.test(calculator) && /calculateThermalRise/.test(calculator));
pass('Home and technical detail pages load the shared motion runtime', /<MotionOrchestrator enabled=\{!introVisible && introExitComplete\} \/>/.test(portfolio) && /<MotionOrchestrator \/>/.test(caseDetail));
pass('Technical detail routes reveal content and stagger evidence cards', /data-motion-reveal/.test(caseDetail) && /data-motion-stagger/.test(caseDetail) && /data-motion-item/.test(caseDetail));
pass('Engineering visualizer pauses animation under reduced motion', /prefers-reduced-motion: reduce/.test(visualizer) && /if \(!reducedMotion\)/.test(visualizer));
pass('Static export uses Next.js export mode and directory-style routes', /output: \"export\"/.test(nextConfig) && /trailingSlash:\s*true/.test(nextConfig));
pass('Post-build gate requires homepage, 404 and four case-study index files', /case-studies[\s\S]*index\.html/.test(staticExportCheck) && /Expected 4 approved case-study slugs/.test(staticExportCheck));
pass('No scroll interception or wheel hijacking was added', !/(addEventListener\(\s*["'](?:wheel|touchmove)["'])|preventDefault\(\)/.test(runtime));
pass('Windows-safe TypeScript compiler API is used in engineering smoke tests', /transpileModule/.test(read('scripts/test-engineering-calculations.mjs')) && !/execFileSync/.test(read('scripts/test-engineering-calculations.mjs')));
pass('Motion integrity check is part of the release verification gate', packageJson.scripts?.['check:motion'] === 'node scripts/check-motion-system.mjs' && packageJson.scripts?.verify?.includes('npm run check:motion'));

if (failures.length) {
  console.error(`\n${failures.length} motion architecture check(s) failed:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`\nAll ${passes} v1.17.2 motion architecture checks passed.`);
