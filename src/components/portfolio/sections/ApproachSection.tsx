import SectionHeading from "./SectionHeading";

export default function ApproachSection() {
  const steps = [
    ["01", "Define the requirement", "Identify the interface, rail, component, operating conditions and acceptance criteria."],
    ["02", "Validate inputs", "Check model provenance, units, revisions, corners and source assumptions."],
    ["03", "Configure analysis", "Set up the relevant channel, PDN, DC path or thermal workflow."],
    ["04", "Evaluate evidence", "Compare results against applicable datasheets, standards and agreed limits."],
    ["05", "Recommend action", "Document observations, limitations, corrective actions and open items."],
  ];
  return <section className="approach-section" id="approach" data-motion-reveal><div className="page-shell"><SectionHeading index="07" eyebrow="ENGINEERING APPROACH" title="A disciplined path from input to decision." description="Good analysis is more than a plot. My analysis approach connects requirements, reviewed inputs and technical interpretation to traceable engineering observations and recommendations." /><div className="approach-grid" data-motion-stagger>{steps.map(([number, title, description]) => <article className="approach-step" data-motion-item key={number}><span className="approach-number">/{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>;
}
