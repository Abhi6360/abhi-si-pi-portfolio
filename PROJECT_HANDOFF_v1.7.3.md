# Project Handoff — v1.7.3

## Baseline
v1.7.3 is an incremental upgrade from the user-accepted v1.7.2 baseline. The intro, homepage, navigation, profile, expertise, toolkit drawer, Signal Lab, experience timeline, credentials and global identity are retained.

## Updated area
`src/components/portfolio/PortfolioExperience.tsx` — Selected Work section
`src/data/profile.ts` — expanded `caseStudies` content model
`src/app/globals.css` — case detail layout, responsive rules and focus-visible treatment
`package.json` — version updated to 1.7.3

## Case-file structure
Each representative workflow now communicates:
- Analysis scope
- Required inputs / source evidence
- Analysis sequence
- Evaluation criteria
- Expected engineering outputs
- Evidence boundary and technical caveat

## Four workflows
- SI: High-speed serial link assessment
- PI: Power distribution network review
- Thermal: Board-level thermal assessment
- SI + PI: Coupling and crosstalk screening

## Important disclosure
The case files are methodology examples based on the existing portfolio content. They are not presented as completed customer case studies. No customer-specific measurements, solver results, board images, design outcomes or numerical pass/fail claims have been added. Illustrative plots remain clearly labelled as illustrative.

## Validation required
From the extracted project directory:
```bash
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```
Run the browser QA kit against port 4173 and inspect all four expanded case files at desktop, tablet and narrow mobile widths. Confirm accordion open/close, no horizontal overflow, readability of all four evidence cards and legibility of the evidence-boundary note.

## Rollback
Retain the v1.7.2 archive as the rollback baseline. This release changes only the Selected Work data, rendering and styles plus package metadata and documentation.
