# v1.7.1 — Technical Expertise and Toolkit

## Scope
This is an incremental upgrade to the existing portfolio. The current black/crimson editorial design, intro, portrait, homepage hero, navigation architecture, Signal Lab, experience timeline, selected work and credentials remain in place.

## Expertise modules
- Retained the four existing domains: Signal Integrity, Power Integrity, Thermal Analysis and High-Speed PCB Analysis.
- Added an expandable analysis-scope panel to each expertise card.
- Organized each scope into inputs, analysis, evaluation criteria and typical outputs.
- Added a qualification note that limits depend on the component, interface specification, operating conditions and validated inputs.
- Kept tool and workflow descriptions within the portfolio's existing evidence; no proficiency ratings or unsupported results were added.

## Engineering toolkit
- Reorganized the existing entries into Software & Platforms, Models & Data, Analysis Methods, Interfaces & Protocols, and Standards & Specifications.
- Added concise descriptions and entry-type labels to make the distinction between software, model formats, methods and standards explicit.
- Improved search so it matches item name, type, description and category.
- Added result counts, category pressed states and a more informative empty state.

## Preserved
- Existing visual identity, intro composition, portrait and wordmark.
- Existing page sections and all five Signal Lab modes.
- Existing case-study wording and illustrative-visual disclaimer.
- No new package dependencies.

## Validation
- Source and CSS static checks performed during packaging.
- Run `npm install`, `npm run typecheck` and `npm run build` in the supplied project folder.
- Then run the 15-viewport responsive QA kit and manually verify selecting each expertise card, using search/category filters, and keyboard operation of the toolkit drawer.
