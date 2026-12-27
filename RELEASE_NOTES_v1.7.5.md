# Portfolio v1.7.5 — Intro Clarity & Optional Voice

## Intro communication
- Keeps the approved `PORTFOLIO.` SVG wordmark placement and composition unchanged.
- Makes the name reveal substantially earlier and brings the specialization statement forward.
- Explicitly names the systems and analysis domains: SERDES, PCIe, USB, Ethernet, DDR, PDN and PCB thermal.
- Reduces the no-audio intro auto-duration from 6.0 s to 4.6 s.
- Keeps Skip Intro visible throughout.

## Optional voice intro
- Adds a user-initiated Play Voice control using the browser Web Speech API (`speechSynthesis`).
- No audio plays automatically; visitor interaction is required.
- Prefers an English (India) voice when installed, then English (UK), then English (US), otherwise browser default.
- When voice playback is started, the automatic intro timer pauses and the intro exits when narration ends. Skip remains available and cancels speech immediately.
- If speech synthesis is unavailable, the voice control is not shown.
- Voice quality and accent depend on the visitor's browser, operating system and installed voices; no recorded voice asset is bundled.

## Accessibility and motion
- Preserves `prefers-reduced-motion` handling; reduced-motion users bypass the intro as before.
- Keyboard focus can move between Play Voice and Skip Intro; Escape still skips.
- Voice playback is opt-in and stoppable.

## Validation status
- TSX transpilation and CSS parsing checked locally.
- Full dependency-backed typecheck, Next.js production build and cross-browser voice playback remain to be run in the user's environment.
