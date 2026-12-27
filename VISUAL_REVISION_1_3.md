# Visual Revision 1.3 — First-paint Intro Reliability

Date: 12 November 2026

## User-reported issue

On the first direct visit to `http://localhost:3000/?intro=1`, the intro background and top/bottom chrome appeared, but the central portrait and typography were initially absent. Reloading the URL caused the expected intro to appear and transition to the hero.

## Root cause

The intro's foreground elements used `opacity: 0` and fully clipped text as their Motion `initial` states. In a cold first load, Next.js can paint the server-rendered initial state before the client bundle hydrates and starts Motion. That creates a visible blank interval. A reload can appear to fix it because the JavaScript and image assets are already cached and hydration happens sooner.

## Fix

- The portrait is now visible in the initial server-rendered state and animates upward into place.
- The name lines are visible immediately and animate with a restrained vertical lift instead of being fully clipped/transparent.
- The backdrop wordmark has a visible initial state and animates into final position/scale.
- Supporting copy and portrait location label are visible on first paint and use subtle position transitions.
- The intro progress bar now runs for 5.05 seconds, closer to the 5.6-second overall intro duration, reducing the long static pause after progress reaches 100%.
- Existing reduced-motion behaviour, Skip Intro, forced intro query parameter and session handling remain intact.

## Expected result

A cold visit and a warm reload should both show the intro composition immediately. Motion enhances the visible composition instead of being required to reveal it.

## Verification

- Source changes are limited to the intro animation initial states and package version / revision notes.
- Requires local `npm run typecheck` and `npm run build` on the user's PC, because dependency-backed builds are unavailable in the packaging environment.
