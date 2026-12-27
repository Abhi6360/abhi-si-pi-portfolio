# Project Handoff — v1.7.5

This release refines only the intro information hierarchy and optional narration. It is based on v1.7.4.

### Approved composition preserved
The `PORTFOLIO.` SVG wordmark element and its desktop/mobile positioning rules were not changed. Portrait placement and overall intro layout remain intact.

### Key behaviour
- Name and engineering specialization appear earlier.
- Intro names SERDES, PCIe, USB, Ethernet, DDR, PDN and PCB thermal analysis.
- Silent intro auto-dismisses after 4.6 seconds.
- Skip Intro remains visible.
- Optional Play Voice uses browser-native speech synthesis after an explicit click. The intro timer pauses during narration; Skip cancels speech and exits immediately.
- Reduced-motion preference continues to bypass the intro.

### Run and verify
```bash
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

Manually verify: desktop and mobile wordmark position against the approved reference; no-audio intro duration; Play Voice availability; speech end; Stop Voice; Skip during speech; keyboard focus cycling; Escape; reduced-motion mode; browser with speech synthesis disabled.

Voice timbre and accent are browser/OS-dependent. A recorded studio voice-over would require a separately supplied or approved audio recording.
