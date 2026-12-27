# Motion Visual QA Checklist — v1.17.2

## Expected sequence after first load

1. The existing 5.4-second intro plays and is skippable.
2. The intro exits fully.
3. Only after the exit completes, homepage reveal observation starts.
4. Hero copy travels in from the left while the portrait stage enters from the right.
5. Name lines settle sequentially; the portrait, three technical tags, and caption follow in a short stagger.
6. Signal traces visibly travel through the hero SVG.

## Expected sequence while scrolling

- Each major section enters with a perceptible upward settle and focus transition.
- Section headings reveal independently from the content cards.
- Stagger groups enter item-by-item with a restrained perspective settle.
- Case-study rows and cards provide visible hover feedback on hover-capable devices.
- Scroll position is communicated by the top progress line and active navigation indicator.

## Accessibility expectations

When `prefers-reduced-motion: reduce` is active, all content remains visible, the intro is skipped, the progress line and decorative signal motion are disabled, and no content depends on animation completion.

## Browser review record

This checklist describes expected behaviour. It must be completed against the built site in a real browser; no browser recording or device FPS claim is included in this source release.
