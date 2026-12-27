# Graph Report - portfolio_v117  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 273 nodes · 431 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 12

## God Nodes (most connected - your core abstractions)
1. `PortfolioExperience()` - 21 edges
2. `compilerOptions` - 16 edges
3. `SectionHeading()` - 13 edges
4. `VisualizerCanvas()` - 12 edges
5. `scripts` - 12 edges
6. `lucide-react` - 11 edges
7. `react` - 11 edges
8. `next` - 10 edges
9. `evaluate()` - 9 edges
10. `motion` - 8 edges

## Surprising Connections (you probably didn't know these)
- `HomePage()` --calls--> `PortfolioExperience()`  [EXTRACTED]
  src/app/page.tsx → src/components/portfolio/PortfolioExperience.tsx
- `PortfolioExperience()` --calls--> `EngineeringCalculatorLab()`  [EXTRACTED]
  src/components/portfolio/PortfolioExperience.tsx → src/components/portfolio/labs/EngineeringCalculatorLab.tsx
- `CaseStudyDetailPage()` --calls--> `MotionOrchestrator()`  [EXTRACTED]
  src/app/case-studies/[slug]/page.tsx → src/components/portfolio/MotionSystem.tsx
- `CaseStudyDetailPage()` --calls--> `ScrollProgressIndicator()`  [EXTRACTED]
  src/app/case-studies/[slug]/page.tsx → src/components/portfolio/MotionSystem.tsx
- `CaseStudyDetailPage()` --calls--> `VisualizerCanvas()`  [EXTRACTED]
  src/app/case-studies/[slug]/page.tsx → src/components/portfolio/VisualizerCanvas.tsx

## Import Cycles
- None detected.

## Communities (13 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.09
Nodes (33): lucide-react, motion, react, CaseStudyDetailPage(), HomePage(), MotionOrchestrator(), ScrollProgressIndicator(), ContactDrawer() (+25 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (33): calculators, component, failures, layout, math, nextConfig, packageJson, profile (+25 more)

### Community 2 - "Community 2"
Cohesion: 0.10
Nodes (25): dependencies, lucide-react@^0.468.0, motion@^14.12.0, next@16.4.6, react@^19.2.0, react-dom@^19.2.0, devDependencies, postcss@^8.5.6 (+17 more)

### Community 3 - "Community 3"
Cohesion: 0.14
Nodes (21): CalculationView, EngineeringCalculatorLab(), runCalculation(), evaluate(), FieldDefinition, fields, fixed(), initialValues (+13 more)

### Community 4 - "Community 4"
Cohesion: 0.12
Nodes (15): displayFont, editorialFont, metadata, personSchema, publicSiteUrl, uiFont, viewport, achievements (+7 more)

### Community 5 - "Community 5"
Cohesion: 0.16
Nodes (12): AxisTick, drawAxes(), drawCoupling(), drawEye(), drawPdn(), drawSParams(), drawThermal(), Plot (+4 more)

### Community 6 - "Community 6"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "Community 7"
Cohesion: 0.13
Nodes (7): nextConfig, next, dynamicParams, PageProps, dynamic, dynamic, caseStudies

### Community 8 - "Community 8"
Cohesion: 0.12
Nodes (14): calculator, caseDetail, css, failures, nextConfig, packageJson, portfolio, root (+6 more)

### Community 9 - "Community 9"
Cohesion: 0.13
Nodes (12): detail, experience, fail, lab, profile, root, selected, signalLab (+4 more)

### Community 10 - "Community 10"
Cohesion: 0.17
Nodes (12): scripts, build, check:motion, check:portfolio, check:portfolio-v116, check:portrait, dev, postbuild (+4 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `typescript` connect `Community 2` to `Community 1`?**
  _High betweenness centrality (0.367) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09125188536953242 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 2`, `Community 3`, `Community 4`, `Community 5`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04625346901017576 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Community 7` to `Community 0`, `Community 2`, `Community 4`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._