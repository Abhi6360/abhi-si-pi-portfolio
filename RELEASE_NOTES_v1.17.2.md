# Release Notes — v1.17.2

## Precision Motion Studio: visible-motion and route-delivery correction

This release supersedes the v1.17.1 static-route hotfix and includes both fixes required by the browser review:

1. Directory-based static case-study routes are retained through `trailingSlash: true` and are verified by the post-build route checker.
2. Homepage motion reveals are no longer allowed to run behind the cinematic intro overlay. They begin only after the intro's exit transition completes.

## Visible motion changes

- Hero copy enters from the left; the portrait stage enters from the right with a controlled scale and blur settle.
- Hero name lines, role copy, portrait, technical floating tags and caption have coordinated entrance timings.
- Hero SVG signal traces use a longer, brighter moving dash and retain their decorative, `aria-hidden` status.
- Section headings animate with a separate editorial title and rule reveal.
- Staggered content items use a larger vertical offset, restrained perspective rotation, blur settle and 100 ms item staggering.
- Case-study rows and technical cards have more perceptible hover feedback on hover-capable devices.
- Reading progress and active navigation indicators have been strengthened without hijacking scrolling.
- Motion timing tokens were updated to align with the new stagger cadence.

## Accessibility and stability

- Reduced-motion users receive visible static content and do not receive the scroll-progress animation or decorative signal motion.
- Reveal elements remain progressively enhanced; unhydrated/JavaScript-disabled content is not hidden.
- No wheel interception, scroll hijacking, or page-layout animation was introduced.
- Portrait master asset, crop, theme-specific shadow treatment, data, calculations, and application architecture are preserved.

## Static routes

`next.config.ts` keeps `output: "export"` and `trailingSlash: true`. The post-build checker requires:

- `out/index.html`
- `out/404.html`
- one `out/case-studies/<slug>/index.html` file for each of the four reviewed case studies.

## Validation

Source-level tests passed in the build workspace: 17 portrait checks, engineering calculation tests, portfolio integrity checks, v1.16 architecture checks, 32 v1.17.2 motion architecture checks, TS/TSX syntax transpilation for 22 files, and PostCSS parsing. A synthetic static-output fixture also passed the route checker.

The dependency-backed TypeScript semantic typecheck, Next.js production build, and real-browser/device visual QA remain to be run on the Windows environment. This release is not represented as production-certified until those gates pass.
