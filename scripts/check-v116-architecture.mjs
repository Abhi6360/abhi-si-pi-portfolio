import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const fail = [];
const pass = (name, ok) => { if (ok) console.log(`PASS  ${name}`); else fail.push(name); };
const studies = read("src/data/case-studies.ts");
const experience = read("src/components/portfolio/sections/ExperienceSection.tsx");
const selected = read("src/components/portfolio/sections/SelectedWorkSection.tsx");
const detail = read("src/app/case-studies/[slug]/page.tsx");
const profile = read("src/data/profile.ts");
const lab = read("src/components/portfolio/labs/EngineeringCalculatorLab.tsx");
const signalLab = read("src/components/portfolio/sections/SignalLabSection.tsx");
const sitemap = read("src/app/sitemap.ts");

const slugs = [...studies.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
const uniqueSlugs = new Set(slugs);
pass("Four case-study routes have stable, unique slugs", slugs.length === 4 && uniqueSlugs.size === 4);
pass("Every professional case-study dataset has a sanitized evidence class", (studies.match(/evidenceClass:\s*"SANITIZED PROFESSIONAL ANALYSIS"/g) || []).length === 4);
pass("All case-study entries provide a contribution, disclosure and relevant tools", (studies.match(/contribution:/g) || []).length === 4 && (studies.match(/disclosure:/g) || []).length === 4 && (studies.match(/relevantTools:/g) || []).length === 4);
pass("Detailed routes are generated for static export", /generateStaticParams/.test(detail) && /caseStudies\.map/.test(detail) && /dynamicParams = false/.test(detail) && /notFound\(\)/.test(detail));
pass("Detailed page distinguishes personal contribution, methods and evidence", /PERSONAL TECHNICAL CONTRIBUTION/.test(detail) && /ANALYSIS SEQUENCE/.test(detail) && /ENGINEERING EVIDENCE/.test(detail));
pass("Professional experience keeps employer timeline and org references distinct", /experience\.map/.test(experience) && /organizationReferences\.map/.test(experience));
pass("Organization disclosure avoids asserting commercial relationships", /does not assign a specific customer, employer, supplier, contractual or program relationship/.test(experience));
pass("Organization names are maintained in a separate data structure", /export const organizationReferences/.test(profile));
pass("Case-study list uses the sanitized analysis classification", /SANITIZED ANALYSIS/.test(selected) && /[Oo]rganization names are intentionally not mapped/.test(selected));
pass("Independent calculator lab states its synthetic input provenance", /INDEPENDENT ENGINEERING LAB/.test(lab) && /No confidential project inputs/.test(lab));
pass("Independent visual lab states its synthetic provenance", /INDEPENDENT TECHNICAL DEMONSTRATION/.test(signalLab) && /not customer simulation results/.test(signalLab));
pass("Sitemap includes all published case-study routes", /caseStudies/.test(sitemap) && /caseStudies\.map/.test(sitemap));

if (fail.length) {
  console.error(`\n${fail.length} v1.16 architecture check(s) failed:`);
  for (const item of fail) console.error(`- ${item}`);
  process.exit(1);
}
console.log("\nAll v1.16 architecture checks passed.");
