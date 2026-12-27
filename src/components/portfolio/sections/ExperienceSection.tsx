import { BriefcaseBusiness, Building2, ShieldCheck } from "lucide-react";
import { experience, organizationReferences } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function ExperienceSection() {
  return (
    <section className="content-section page-shell" id="experience" data-motion-reveal>
      <SectionHeading
        index="05"
        eyebrow="PROFESSIONAL EXPERIENCE"
        title="Engineering experience, grounded in analysis."
        description="A career timeline focused on hands-on signal-integrity, power-integrity and thermal-analysis work, supported by technical interpretation and engineering reporting."
      />
      <div className="timeline" data-motion-stagger>
        {experience.map((item) => (
          <article className="timeline-item" data-motion-item key={`${item.period}-${item.organization}`}>
            <div className="timeline-period"><span className="eyebrow-mono">{item.period}</span><span className="timeline-type">{item.type.toUpperCase()}</span></div>
            <span className="timeline-marker"><span /></span>
            <div className="timeline-content">
              <div className="timeline-title-row">
                <div><h3>{item.role}</h3><p>{item.organization}<span>·</span>{item.location}</p></div>
                <BriefcaseBusiness size={19} aria-hidden="true" />
              </div>
              <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>

      <section className="organization-context" id="organizations" data-motion-reveal aria-labelledby="organization-context-title">
        <div className="organization-context-heading">
          <div>
            <span className="eyebrow-mono">ORGANIZATION REFERENCES / CONTEXT ONLY</span>
            <h3 id="organization-context-title">Organizations referenced in professional project environments.</h3>
            <p>Names are disclosed as context, not as a project-by-project client list.</p>
          </div>
          <Building2 size={22} aria-hidden="true" />
        </div>
        <ul className="organization-reference-list" data-motion-stagger>
          {organizationReferences.map((organization) => (
            <li data-motion-item key={organization.name}><span>{organization.name}</span><small>{organization.context}</small></li>
          ))}
        </ul>
        <div className="organization-disclosure-note">
          <ShieldCheck size={16} aria-hidden="true" />
          <p>These names are presented only as organization references associated with professional project environments. This portfolio does not assign a specific customer, employer, supplier, contractual or program relationship to any individual name; it does not imply endorsement or disclose the identity, design data, deliverables or results of any confidential project.</p>
        </div>
      </section>
    </section>
  );
}
