import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const dataPath = path.join(root, "src", "data", "case-studies.ts");
const data = fs.readFileSync(dataPath, "utf8");
const slugs = [...data.matchAll(/slug:\s*["']([^"']+)["']/g)].map((match) => match[1]);

if (slugs.length !== 4) {
  console.error(`FAIL  Expected 4 approved case-study slugs; found ${slugs.length}.`);
  process.exit(1);
}

const requiredFiles = [path.join(outDir, "index.html"), path.join(outDir, "404.html")];
for (const slug of slugs) {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error(`FAIL  Unsafe case-study slug: ${slug}`);
    process.exit(1);
  }
  requiredFiles.push(path.join(outDir, "case-studies", slug, "index.html"));
}

const missing = requiredFiles.filter((file) => !fs.existsSync(file) || !fs.statSync(file).isFile() || fs.statSync(file).size === 0);
if (missing.length) {
  console.error("FAIL  Static export is missing required HTML output:");
  for (const file of missing) console.error(`  - ${path.relative(root, file)}`);
  console.error("Re-run `npm run build`; do not deploy this incomplete `out` directory.");
  process.exit(1);
}

console.log(`PASS  Homepage and 404 export exist.`);
for (const slug of slugs) console.log(`PASS  /case-studies/${slug}/ -> out/case-studies/${slug}/index.html`);
console.log("All required static routes were exported.");
