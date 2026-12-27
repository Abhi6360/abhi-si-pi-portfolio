# Project Handoff — v1.7.7

v1.7.7 extends the v1.7.6 theme system into the cinematic intro. Dark / Light / System can now be selected before the visitor enters the portfolio. The choice uses the existing local-storage preference and persists into the full page.

## Changed files
- `src/components/portfolio/PortfolioExperience.tsx`: IntroSequence receives theme state/callback and renders the shared ThemeControl inside its action group.
- `src/app/globals.css`: intro-specific Light palette, compact intro theme-control layout and reduced-motion treatment.

## Preserved
- Approved `PORTFOLIO.` SVG geometry and responsive anchor rules.
- Portrait asset, portrait frame/layout and copy hierarchy.
- Skip Intro visibility, voice playback and automatic intro timing.
- Existing Dark intro appearance.

## Local validation
```bash
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

Test all three theme options from the intro and confirm that the same theme remains active after skipping into the main portfolio. Test Light mode at 320px, 390px, 768px portrait and 1440px. Check that the name, specialization, technology line, data tags, voice control and Skip Intro remain legible and do not overlap. In System mode, change the OS appearance while the intro is open and confirm that the intro and underlying page palette update together. Check reduced-motion behaviour remains unchanged.
