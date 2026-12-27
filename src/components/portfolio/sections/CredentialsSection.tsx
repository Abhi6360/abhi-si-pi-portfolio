import { BadgeCheck } from "lucide-react";
import { achievements, certifications, education } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function CredentialsSection() {
  return (
    <section className="credentials-section page-shell" id="credentials" data-motion-reveal>
      <SectionHeading index="08" eyebrow="EDUCATION & CREDENTIALS" title="The foundation behind the work." description="Academic background, continued learning and technical achievements." />
      <div className="credentials-grid" data-motion-stagger>
        <div className="credential-block" data-motion-item><span className="eyebrow-mono">EDUCATION / 01</span><h3>{education.qualification}</h3><p>{education.discipline}</p><strong>{education.institution}</strong><span className="eyebrow-mono">{education.period}</span><div className="credential-list"><div><BadgeCheck size={15} /> Electrical and Electronics Engineering</div><div><BadgeCheck size={15} /> High-speed digital and electronic systems analysis</div></div></div>
        <div className="credential-block" data-motion-item><span className="eyebrow-mono">CERTIFICATIONS / CONTINUOUS LEARNING</span><div className="credential-list">{certifications.map((certification) => <div key={certification}><BadgeCheck size={15} />{certification}</div>)}</div></div>
      </div>
      <div className="achievement-strip" data-motion-stagger>{achievements.map((item) => <div data-motion-item key={item.title}><span className="eyebrow-mono">{item.type}</span><strong>{item.title}</strong><small>{item.detail}</small></div>)}</div>
    </section>
  );
}
