# Portfolio v1.6.1 — Root Hydration Warning Mitigation

## Change

Added `suppressHydrationWarning` to the root `<html>` element only. The reported React hydration warning showed browser-extension-injected `webcrx` and `webcrx-bridged` attributes on `<html>`, which were present on the client but absent from the server-rendered document.

This is a narrowly scoped mitigation for third-party DOM mutation at the document root. It does not suppress hydration warnings inside the portfolio components and does not remove or control browser extensions.

## Unchanged

- v1.6.0 cinematic portrait asset and references
- Intro sequence, skip behavior, lifecycle and transition
- Hero composition, typography, wordmark placement and responsive rules
- Portfolio sections, navigation and interactive Signal Lab

## Validation

- TypeScript/TSX syntax parsing: passed
- Root-layout change assertion: passed
- Portrait references and assets: passed
- ZIP integrity: passed
- Full Next.js production build: not run in this environment (dependencies are not installed here)

## Browser verification recommended

Open the site in a private/incognito window with extensions disabled. If the warning disappears there, that confirms a browser extension was mutating the root HTML before React hydration.
