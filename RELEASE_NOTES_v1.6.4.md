# Portfolio v1.6.4 — Reference-video wordmark alignment

## Scope
This release changes only the decorative `PORTFOLIO.` backdrop in the cinematic intro and homepage hero. The approved portrait, text content, CTA buttons, navigation, hero columns, section geometry, intro lifecycle and other responsive components are preserved.

## What changed
- Replaced the HTML wordmark with a single SVG text layer in both intro and hero.
- Removed the obsolete duplicate outlined intro wordmark element.
- Anchored the wordmark to the same left content rail as the identity copy.
- Sized the wordmark to span nearly the full stage width. SVG `textLength` and `lengthAdjust` keep the final period visible and prevent clipping at different aspect ratios.
- Kept the existing stacked tablet/mobile compositions; the same wordmark treatment is positioned behind the portrait zone at those widths.

## Preserved
- Portrait assets, framing and lighting.
- Intro animation timing and skip/transition lifecycle.
- Hero copy, headings, buttons, stats and portrait geometry.
- Header, navigation, Signal Lab and remaining sections.

## Verification status
Source-level markup/CSS checks and ZIP integrity are performed for this package. A full Next.js build and actual-browser visual regression are still required on a machine with the project dependencies installed. Use the existing Responsive QA Kit after starting this version.
