# Visual Revision 1.2 — Review Fixes

Date: 12 November 2026

## Addressed from the user screenshot

1. Intro felt absent because it was remembered as played in the same browser tab. Session key changed to v3 so the new sequence appears once after this update.
2. Intro display is now 5.6 seconds (was 3.3 seconds), with the existing Skip Intro control retained.
3. Added explicit replay route: `/?intro=1`, which bypasses the session flag for review and removes the query parameter after completion/skip.
4. Fixed hard-reload hash navigation by re-applying a valid URL hash after hydration. This addresses cases where `#selected-work` remains in the address bar while the page visually stays at the hero.
5. Navigation active state updates on click and continues to be corrected by IntersectionObserver while scrolling.
6. Reduced oversized background typography contrast and refined its placement; increased readability of the floating engineering labels and supporting copy.

## Notes

- The hero remains intentionally editorial: portrait as the main visual anchor, oversized red wordmark as a background layer, and technical tags as restrained annotations.
- The Canvas visualizers remain in Signal Lab / project details, not as competing hero cards.
- This revision still requires a local dependency-backed `npm run build` and browser QA on the user's Windows machine.
