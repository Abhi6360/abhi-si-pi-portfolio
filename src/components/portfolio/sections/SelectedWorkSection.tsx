"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import VisualizerCanvas from "../VisualizerCanvas";
import SectionHeading from "./SectionHeading";

const filters = ["ALL", "SIGNAL INTEGRITY", "POWER INTEGRITY", "THERMAL ANALYSIS", "SI + PI"];

export default function SelectedWorkSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState("ALL");
  const visibleStudies = caseStudies.filter((study) => filter === "ALL" || study.domain === filter);

  return (
    <section className="content-section page-shell" id="selected-work" data-motion-reveal>
      <SectionHeading
        index="06"
        eyebrow="SANITIZED TECHNICAL CASE STUDIES"
        title="Analysis, interpreted with engineering context."
        description="Four sanitized case studies describe the analysis work, technical reasoning and reporting scope across SI, PI and thermal domains. They are generalized professional-practice summaries—not identifiable customer engagements or project-specific performance claims."
      />
      <div className="case-proof-boundary" role="note">
        <ShieldCheck size={17} aria-hidden="true" />
        <p><strong>Disclosure boundary</strong> — Organization names are intentionally not mapped to individual case studies. No customer board data, proprietary limits, project identifiers, measured plots or restricted simulation outputs are published.</p>
      </div>
      <div className="case-filter-bar" role="group" aria-label="Filter engineering case studies">
        {filters.map((option) => <button key={option} type="button" className={filter === option ? "active" : ""} aria-pressed={filter === option} onClick={() => { setFilter(option); setExpanded(null); }}>{option}</button>)}
        <span>{visibleStudies.length} / {caseStudies.length} CASE STUDIES</span>
      </div>
      <div className="case-study-list" data-motion-stagger>
        {visibleStudies.map((study) => {
          const isOpen = expanded === study.number;
          const detailId = `case-details-${study.number}`;
          const detailGroups = [
            { number: "01", title: "Analysis scope", subtitle: "What was evaluated", items: study.scope },
            { number: "02", title: "Analysis inputs", subtitle: "Evidence reviewed", items: study.inputs },
            { number: "03", title: "Evaluation basis", subtitle: "How findings are interpreted", items: study.evaluation },
            { number: "04", title: "Analysis outputs", subtitle: "Technical documentation and recommendations", items: study.outputs },
          ];
          return (
            <article className={`case-study ${isOpen ? "expanded" : ""}`} data-motion-item key={study.slug}>
              <button className="case-study-trigger" aria-expanded={isOpen} aria-controls={detailId} onClick={() => setExpanded(isOpen ? null : study.number)}>
                <span className="case-number">/{study.number}</span>
                <span className="case-main">
                  <span className="eyebrow-mono">{study.domain}</span>
                  <strong>{study.title}</strong>
                  <small>{study.description}</small>
                  <span className="case-tags">
                    <i className="case-type-tag">SANITIZED ANALYSIS</i>
                    {study.tags.map((tag) => <i key={tag}>{tag}</i>)}
                  </span>
                </span>
                <span className="case-toggle" aria-hidden="true">{isOpen ? <X size={16} /> : <ArrowDownRight size={17} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                <motion.div
                  id={detailId}
                  className="case-expanded"
                  initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: motionTokens.duration.emphasis, ease: motionTokens.ease.editorial }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="case-visual-method-grid">
                    <div className="project-visual">
                      <VisualizerCanvas mode={study.visual} label={`${study.domain} explanatory visual`} />
                      <span className="project-visual-label">CONCEPTUAL VISUAL / NOT PROJECT DATA</span>
                    </div>
                    <div className="case-method">
                      <span className="eyebrow-mono">MY CONTRIBUTION / ANALYSIS & INTERPRETATION</span>
                      <p className="case-contribution-copy">{study.contribution}</p>
                      <ol>{study.method.map((step) => <li key={step}>{step}</li>)}</ol>
                      <div className="case-method-foot"><span className="status-dot" /> REQUIREMENTS → INPUT REVIEW → ANALYSIS → INTERPRETATION</div>
                    </div>
                  </div>
                  <div className="case-evidence-heading">
                    <span className="eyebrow-mono">ENGINEERING EVIDENCE MAP / {study.number}</span>
                    <p>Traceability is maintained by stating what was reviewed, how it was evaluated and which engineering outputs can be disclosed.</p>
                  </div>
                  <div className="case-detail-grid">
                    {detailGroups.map((group) => <section className="case-detail-card" key={group.number}>
                      <div className="case-detail-card-heading"><span>{group.number}</span><div><h3>{group.title}</h3><p>{group.subtitle}</p></div></div>
                      <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>)}
                  </div>
                  <div className="case-tools-row"><span className="eyebrow-mono">RELEVANT TOOLS / TECHNICAL ARTIFACTS</span><div>{study.relevantTools.map((tool) => <span key={tool}>{tool}</span>)}</div><small>Specific tool selection and data availability vary by analysis engagement.</small></div>
                  <div className="case-integrity-note">
                    <ShieldCheck size={16} />
                    <div><strong>{study.evidenceClass}</strong><p>{study.disclosure} {study.engineeringNote}</p></div>
                    <span>NO PROJECT DATA</span>
                  </div>
                  <div className="case-detail-action"><Link className="button button-outline" href={`/case-studies/${study.slug}/`}>Open full technical case study <ArrowUpRight size={14} /></Link></div>
                </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
