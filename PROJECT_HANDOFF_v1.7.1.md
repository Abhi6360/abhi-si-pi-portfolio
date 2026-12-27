# Project handoff — Portfolio v1.7.1

## Current release
- Current package: **v1.7.1 — Technical Expertise and Toolkit Upgrade**.
- Prior accepted UI baseline: **v1.7.0 — Intro, Homepage and Global UI/UX Refinement**.
- Earlier rollback baseline: **v1.6.5 — Responsive Intro Refinement**.
- This is an incremental upgrade; the established visual identity and page architecture are preserved.

## Changes in v1.7.1
- The four existing expertise domains now reveal a structured panel on selection: inputs, analysis, evaluation and typical outputs.
- Workflow details remain qualitative and do not assert customer outcomes, numerical margins or certification.
- The engineering toolkit is reclassified into Software & Platforms, Models & Data, Analysis Methods, Interfaces & Protocols, and Standards & Specifications.
- Toolkit descriptions, category filtering, result count and search across names, types, descriptions and category labels are included.
- No new package dependencies.

## Preserved
- v1.7.0 intro, portrait, wordmark geometry and responsive anchors.
- Homepage layout, nav, drawers and all current page sections.
- All five Signal Lab modes and their illustrative-visual disclaimers.
- Existing experience, selected work, engineering approach, credentials and contact content.

## Local verification
1. Extract to a new folder; keep v1.7.0 unchanged.
2. Run `npm install`.
3. Run `npm run typecheck`.
4. Run `npm run build`.
5. Serve `out` with `py -m http.server 4173 --directory out`.
6. Run the Responsive QA Kit against `http://localhost:4173`.

## Manual checks required
- Open each expertise card; verify all four columns and close/switch interactions.
- Use keyboard navigation to select and close expertise details.
- Open the Tools drawer; test All and each category.
- Search by software, model format, analysis method, interface, standard and category.
- Verify no-results feedback and mobile filter wrapping.
- Verify drawer focus containment and Escape-to-close.

## Technical accuracy note
Specific limits and acceptance criteria depend on the selected component, interface specification, operating conditions and validated analysis inputs. Toolkit labels describe tools and workflows represented in the existing portfolio; they are not proficiency ratings or certifications.
