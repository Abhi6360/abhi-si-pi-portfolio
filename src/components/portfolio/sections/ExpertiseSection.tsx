"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AudioWaveform, ArrowUpRight, CircuitBoard, Thermometer, Zap } from "lucide-react";
import { expertise } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import { motionTokens } from "@/lib/motion-tokens";

const iconForExpertise = [AudioWaveform, Zap, Thermometer, CircuitBoard];


function ExpertiseDetailPanel({ item, placement }: { item: (typeof expertise)[number]; placement: "mobile" | "desktop" }) {
  const titleId = `expertise-detail-${placement}-title`;
  return (
    <motion.section
      key={`${item.code}-${placement}`}
      id={`expertise-detail-${placement}`}
      className={`expertise-detail-panel expertise-detail-panel--${placement} ${item.color}`}
      role="region"
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.standard }}
    >
      <div className="expertise-detail-heading">
        <div><span className="eyebrow-mono">{item.code} / ANALYSIS WORKFLOW</span><h3 id={titleId}>{item.title}</h3></div>
        <span className="expertise-detail-close-hint">SELECT THE CARD AGAIN TO CLOSE</span>
      </div>
      <div className="expertise-detail-grid">
        {([
          ["01 / INPUTS", "What enters the review", item.workflow.inputs],
          ["02 / ANALYSIS", "What is examined", item.workflow.analysis],
          ["03 / EVALUATION", "How findings are assessed", item.workflow.evaluation],
          ["04 / OUTPUTS", "Typical engineering outputs", item.workflow.outputs],
        ] as const).map(([label, heading, items]) => (
          <div className="expertise-detail-column" key={label}>
            <span className="eyebrow-mono">{label}</span><h4>{heading}</h4>
            <ul>{items.map((entry) => <li key={entry}><span />{entry}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="expertise-detail-note">Specific limits and acceptance criteria depend on the selected component, interface specification, operating conditions and validated analysis inputs.</p>
    </motion.section>
  );
}

export default function ExpertiseSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const activeExpertise = selected === null ? null : expertise[selected];
  return (
    <section className="content-section page-shell" id="expertise" data-motion-reveal>
      <SectionHeading index="02" eyebrow="CORE EXPERTISE" title="Engineering across the system." description="A connected view of signal quality, power delivery, thermal behaviour and the PCB interconnects that tie them together." />
      <div className="expertise-grid" data-motion-stagger>
        {expertise.map((item, index) => {
          const Icon = iconForExpertise[index] ?? CircuitBoard;
          const isSelected = selected === index;
          return (
            <div className="expertise-item" key={item.code} data-motion-item>
              <button className={`expertise-card ${item.color} ${isSelected ? "selected" : ""}`} onClick={() => setSelected(isSelected ? null : index)} aria-expanded={isSelected} aria-controls="expertise-detail-mobile expertise-detail-desktop">
                <div className="expertise-card-top"><span>{item.code}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>{item.points.map((point) => <li key={point}><span />{point}</li>)}</ul>
                <div className="expertise-tools"><span>TOOLS / METHODS</span><div>{item.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
                <div className="expertise-card-action"><span>{isSelected ? "CLOSE ANALYSIS SCOPE" : "EXPLORE ANALYSIS SCOPE"}</span><ArrowUpRight size={15} /></div>
              </button>
              <AnimatePresence mode="wait">
                {isSelected && <ExpertiseDetailPanel item={item} placement="mobile" />}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {activeExpertise && <ExpertiseDetailPanel item={activeExpertise} placement="desktop" />}
      </AnimatePresence>
    </section>
  );
}
