import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import VisualizerCanvas from "@/components/portfolio/VisualizerCanvas";
import { MotionOrchestrator, ScrollProgressIndicator } from "@/components/portfolio/MotionSystem";

type PageProps = { params: Promise<{ slug: string }> };

// Static export deliberately publishes only the four reviewed case-study slugs.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return { title: "Technical case study not found" };
  return {
    title: study.title,
    description: `${study.domain} — sanitized professional analysis summary. Generalized methodology and engineering interpretation; no project-specific data disclosed.`,
    alternates: { canonical: `/case-studies/${slug}/` },
    robots: { index: true, follow: true },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  const detailGroups = [
    { number: "01", title: "Analysis scope", subtitle: "Engineering areas evaluated", items: study.scope },
    { number: "02", title: "Inputs reviewed", subtitle: "Data required to support the analysis", items: study.inputs },
    { number: "03", title: "Evaluation criteria", subtitle: "How technical behaviour is interpreted", items: study.evaluation },
    { number: "04", title: "Analysis outputs", subtitle: "Technical observations and recommendations", items: study.outputs },
  ];

  return (
    <>
    <MotionOrchestrator />
    <ScrollProgressIndicator />
    <main className="case-detail-page page-shell">
      <div className="case-detail-topbar" data-motion-reveal>
        <Link href="/#selected-work" className="case-back-link"><ArrowLeft size={15} /> Back to technical case studies</Link>
        <Link href="/#profile" className="case-detail-brand">ABHIJITH G MOGAVEER <span>/ ENGINEERING PORTFOLIO</span></Link>
      </div>

      <header className="case-detail-hero" data-motion-reveal>
        <div className="case-detail-eyebrow"><span>{study.domain}</span><i /> <span>{study.evidenceClass}</span></div>
        <p className="case-detail-index">CASE STUDY / {study.number}</p>
        <h1>{study.title}</h1>
        <p className="case-detail-lede">{study.description}</p>
        <div className="case-detail-tags" data-motion-stagger>{study.tags.map((tag) => <span data-motion-item key={tag}>{tag}</span>)}</div>
      </header>

      <section className="case-detail-contribution" aria-labelledby="case-contribution-title" data-motion-reveal>
        <div><span className="eyebrow-mono">PERSONAL TECHNICAL CONTRIBUTION</span><h2 id="case-contribution-title">Analysis and engineering interpretation.</h2></div>
        <p>{study.contribution}</p>
      </section>

      <section className="case-detail-visual-method" aria-label="Analysis methodology" data-motion-reveal>
        <div className="case-detail-visual">
          <VisualizerCanvas mode={study.visual} label={`${study.domain} illustrative explanatory visual`} />
          <span>CONCEPTUAL VISUALIZATION / NOT CUSTOMER DATA</span>
        </div>
        <div className="case-detail-method">
          <span className="eyebrow-mono">ANALYSIS SEQUENCE</span>
          <h2>From validated inputs to defensible recommendations.</h2>
          <ol>{study.method.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      </section>

      <section className="case-detail-evidence" aria-labelledby="case-evidence-title" data-motion-reveal>
        <div className="case-detail-section-heading"><span className="eyebrow-mono">ENGINEERING EVIDENCE / TRACEABILITY</span><h2 id="case-evidence-title">What supports the analysis.</h2><p>Actual acceptance limits depend on the relevant interface, component, operating conditions, specifications and approved project requirements.</p></div>
        <div className="case-detail-evidence-grid" data-motion-stagger>
          {detailGroups.map((group) => <article className="case-detail-evidence-card" data-motion-item key={group.number}>
            <span>{group.number}</span><div><h3>{group.title}</h3><p>{group.subtitle}</p></div>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>)}
        </div>
      </section>

      <section className="case-detail-tools" aria-label="Relevant engineering tools" data-motion-reveal>
        <span className="eyebrow-mono">RELEVANT TOOLS & TECHNICAL ARTIFACTS</span>
        <div>{study.relevantTools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        <p>Specific tool selection, model availability and analysis configuration vary by engagement. This list describes relevant professional tool experience, not a claim that every listed item was used together on one project.</p>
      </section>

      <section className="case-detail-disclosure" aria-labelledby="case-disclosure-title" data-motion-reveal>
        <ShieldCheck size={21} aria-hidden="true" />
        <div><span className="eyebrow-mono">CONFIDENTIALITY & EVIDENCE CLASSIFICATION</span><h2 id="case-disclosure-title">Sanitized professional analysis</h2><p>{study.disclosure} {study.engineeringNote}</p><p>No customer identity is assigned to this case study. No proprietary schematic, PCB layout, stack-up, component configuration, raw simulation output, measured waveform, project limit or customer deliverable is reproduced.</p></div>
      </section>

      <div className="case-detail-footer-actions" data-motion-reveal>
        <Link className="button button-outline" href="/#experience">Professional experience</Link>
        <Link className="button button-primary" href="/#selected-work">Explore other case studies <ArrowUpRight size={15} /></Link>
      </div>
    </main>
    </>
  );
}
