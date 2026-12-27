# Runtime error correction — Portfolio v1.4.1

## Root cause
`PortfolioExperience.tsx` rendered `Header`, `Hero`, `ExpertiseSection`, `SignalLabSection`, `ExperienceSection`, `SelectedWorkSection`, `ApproachSection`, `CredentialsSection`, and `Footer`, but these components were not defined or imported in the delivered source. The visible error was `Header is not defined`; the other missing components would have produced subsequent runtime errors.

## Correction
The missing components are now implemented in `src/components/portfolio/PortfolioExperience.tsx` using the existing design-system classes, `src/data/profile.ts`, `VisualizerCanvas`, and the installed icon / motion packages.

## Update the local project
1. Stop the current Next.js server with `Ctrl + C`.
2. Extract this corrected archive.
3. Copy the contents of the extracted `Abhijith-Engineering-Portfolio-v1.4.1` folder into your current project folder and allow the updated files to replace existing files. Keep `node_modules` if it is already installed.
4. From the project directory, run `npm run dev`.
5. Open `http://localhost:3000` and verify the homepage, intro, expertise, Signal Lab, experience, selected work, approach, credentials and contact drawers.

For an additional production check, run `npm run build` after the local dev check succeeds.
