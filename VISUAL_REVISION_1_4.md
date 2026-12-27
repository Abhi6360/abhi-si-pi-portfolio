# Visual Revision 1.4 — Deterministic Intro Lifecycle

Date: 12 November 2026

## Reported behaviour

1. On the first direct URL entry, the intro content could appear without the expected opening movement.
2. Reloading during the intro produced the animation.
3. After the intro transitioned to the homepage, refreshing the homepage skipped the intro.

## Root causes

- The previous implementation wrote an `intro seen` marker to `sessionStorage`. That intentionally suppressed the intro after it completed once in a browser session, including refreshes from the hero.
- Child intro animations relied on Motion's client-side hydration to play. During a cold first visit, users could see the server-rendered composition without the intended first-mount movement.

## Changes

- Removed sessionStorage-based intro suppression. Every full document load starts the intro, including refreshes after the homepage is visible.
- Skip and natural completion dismiss only the current mounted intro. Refreshing afterward starts a new intro.
- Replaced nested Motion entrance animations with CSS keyframes that begin with the first styled paint. The Motion wrapper remains responsible for the exit transition.
- Kept the automatic transition at 5.65 seconds, Skip Intro, reduced-motion bypass and `?intro=1` preview support.
- Added timer cleanup when the user skips the intro or the component unmounts.
- The `intro=1` query parameter is removed after natural completion or skip.

## Expected lifecycle

| User action | Expected behaviour |
|---|---|
| Open `/` in a fresh tab | Intro appears and animates |
| Open `/?intro=1` | Intro appears and animates; query is cleaned on exit |
| Refresh while intro is playing | Intro restarts from the opening frame |
| Wait for hero, then refresh | Intro plays again |
| Skip intro, then refresh | Intro plays again |
| Navigate to an in-page section | Intro does not replay during same-document hash navigation |
| Reduced-motion preference enabled | Intro is bypassed |

## Verification

- TypeScript/TSX parser: passed for all source files.
- CSS parser: passed.
- Package JSON: passed.
- Relative import and required asset checks: see release validation.
- Lifecycle source assertions: passed.
- A full Next.js production build and real browser automation could not be run in the packaging environment because project dependencies are not installed and the npm registry is unavailable. Run `npm run typecheck` and `npm run build` on the target Windows PC after dependency installation.
