# Portfolio v1.6.3 — Responsive Intro Collision Fix

## Based on actual-browser QA

This release follows the uploaded Playwright/Chromium report captured against the running local Next.js application at `http://localhost:3000` across 15 viewports.

The report returned HTTP 200, `PASS_BASIC_LAYOUT`, no detected horizontal document overflow, no uncaught page errors, no failed requests, and successful menu/drawer checks for the tested viewport classes. Screenshot review nevertheless found a visual defect: the decorative S-PARAMETERS label crossed the intro portrait's face/neck at tablet and compact landscape sizes, and sat too close to the jaw on laptop/desktop sizes.

## Changes

- Hide the decorative intro S-PARAMETERS tag at viewport widths up to 1180px, where the responsive portrait/copy composition does not leave a reliable safe lane.
- At widths 1181px and above, move the tag down to the torso-safe band.
- No change to the hero S-PARAMETERS tag.
- No change to the portrait asset, facial treatment, title typography, PORTFOLIO wordmark, intro choreography, skip behavior, navigation, section content, or drawers.

## Verification status

- Source-level change and package version validated.
- CSS syntax parsed and archive integrity checked.
- The prior actual-browser report remains the baseline evidence for v1.6.2.
- v1.6.3 still requires rerunning the same QA kit against the updated local app to verify the new tag placement in the real browser. This release is not being represented as fully browser-certified yet.
