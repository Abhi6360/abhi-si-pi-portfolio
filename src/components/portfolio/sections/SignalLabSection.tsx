"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";
import { Activity, ArrowUpRight, CircuitBoard, ShieldCheck, Thermometer, Waves, Zap } from "lucide-react";
import VisualizerCanvas, { type VisualMode } from "../VisualizerCanvas";
import SectionHeading from "./SectionHeading";

const labModes: { id: VisualMode; label: string; title: string; copy: string; stat: string; note: string; legend: [string, string]; guide: { label: string; detail: string }[] }[] = [
  {
    id: "eye", label: "Eye pattern", title: "SERDES signal behaviour",
    copy: "An overlaid unit-interval view of repeated bit transitions. Explore how timing displacement and voltage variation reduce the open sampling region.",
    stat: "TIME DOMAIN / UI", note: "Illustrative eye pattern · not an IBIS-AMI simulation, jitter measurement or compliance result",
    legend: ["OVERLAID BIT TRANSITIONS", "SAMPLING REGION"],
    guide: [
      { label: "Eye height", detail: "Vertical opening indicates available voltage margin at the selected sampling instant." },
      { label: "Eye width", detail: "Horizontal opening indicates timing margin around the nominal sampling point." },
      { label: "Trace spread", detail: "Transition dispersion conceptually combines timing and voltage variation; it is not a measured jitter decomposition." },
    ],
  },
  {
    id: "sparams", label: "S-parameters", title: "Channel frequency response",
    copy: "A conceptual two-trace frequency response for insertion and reflection behaviour, plotted against a logarithmic frequency axis.",
    stat: "FREQUENCY DOMAIN / dB", note: "Illustrative S21 and S11 shapes · not extracted or measured Touchstone data; no channel compliance claim",
    legend: ["S21 / INSERTION RESPONSE", "S11 / REFLECTION RESPONSE"],
    guide: [
      { label: "S21", detail: "Insertion response describes forward transmission; increasingly negative magnitude generally indicates greater channel loss." },
      { label: "S11", detail: "Reflection response indicates input mismatch behaviour. Interpret it with port reference impedance and calibration context." },
      { label: "Frequency axis", detail: "The logarithmic axis helps inspect behaviour across a wide band; actual limits depend on the interface and channel budget." },
    ],
  },
  {
    id: "pdn", label: "PDN impedance", title: "Power-delivery behaviour",
    copy: "A conceptual impedance-versus-frequency profile with resonant features and a clearly marked example target reference.",
    stat: "IMPEDANCE DOMAIN / mΩ", note: "Illustrative PDN curve · 15 mΩ is a display example only, not a calculated target or validated design limit",
    legend: ["ILLUSTRATIVE ZPDN", "EXAMPLE TARGET / 15 mΩ"],
    guide: [
      { label: "Impedance profile", detail: "Resonant peaks can indicate frequency regions where the network impedance rises." },
      { label: "Target impedance", detail: "A real target is derived from rail voltage tolerance and load-step current requirements, not selected from this illustration." },
      { label: "Design review", detail: "Compare a validated PDN model with the calculated target over the relevant frequency band." },
    ],
  },
  {
    id: "thermal", label: "Thermal field", title: "Heat distribution concept",
    copy: "A qualitative board-relative heat field that communicates the idea of local hot regions and spatial heat spreading.",
    stat: "THERMAL DOMAIN / QUALITATIVE", note: "Illustrative thermal field · no temperature scale, board geometry, material data or physical temperature prediction is represented",
    legend: ["LOWER QUALITATIVE INTENSITY", "HIGHER QUALITATIVE INTENSITY"],
    guide: [
      { label: "Hotspot location", detail: "A hotspot is interpreted relative to component power, copper spreading and nearby thermal paths." },
      { label: "Heat spreading", detail: "Board copper, vias, planes, airflow and interfaces influence the spatial temperature distribution." },
      { label: "Temperature evidence", detail: "A defensible result needs power dissipation, materials, boundary conditions and validated thermal properties." },
    ],
  },
  {
    id: "coupling", label: "Crosstalk", title: "Aggressor and victim coupling",
    copy: "A conceptual time-domain view of an aggressor waveform and smaller edge-correlated disturbances on a victim net.",
    stat: "COUPLING DOMAIN / TIME", note: "Illustrative aggressor/victim waveforms · not extracted crosstalk data or a victim-noise limit",
    legend: ["AGGRESSOR", "INDUCED VICTIM RESPONSE"],
    guide: [
      { label: "Aggressor", detail: "A switching net can couple energy into nearby conductors through capacitive and inductive paths." },
      { label: "Victim response", detail: "The induced disturbance depends on spacing, parallel run length, stack-up, return path and terminations." },
      { label: "Noise margin", detail: "Assess victim noise against the receiver thresholds and timing window for the actual interface." },
    ],
  },
];

export default function SignalLabSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeMode, setActiveMode] = useState<VisualMode>("eye");
  const active = labModes.find((mode) => mode.id === activeMode) ?? labModes[0];
  const labIcon = (mode: VisualMode) => mode === "eye" ? <Waves size={15} /> : mode === "sparams" ? <Activity size={15} /> : mode === "pdn" ? <Zap size={15} /> : mode === "thermal" ? <Thermometer size={15} /> : <CircuitBoard size={15} />;
  return (
    <section className="lab-section" id="signal-lab" data-motion-reveal>
      <div className="page-shell lab-shell">
        <SectionHeading index="03" eyebrow="INDEPENDENT TECHNICAL DEMONSTRATION" title="Explore the behaviour.\nUnderstand the system." description="Independently developed, synthetic visualizations for common SI, PI and thermal concepts. They explain engineering behaviour and are not customer simulation results, measured data or protocol-compliance evidence." />
        <div className="independent-demo-note" role="note"><span className="eyebrow-mono">INDEPENDENT ENGINEERING DEMONSTRATION</span><p>All curves, waveforms and thermal fields in this visualizer are generated for explanation. They are not extracted from customer designs, measured on hardware or produced by a commercial SI/PI solver.</p></div>
        <div className="lab-workspace" data-motion-stagger>
          <aside className="lab-side-panel" data-motion-item>
            <div className="lab-panel-heading"><span className="eyebrow-mono">VISUALIZER / CONTROL</span><span className="module-status"><span /> ACTIVE</span></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMode}
                className="lab-mode-description"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.editorial }}
              >
                <h3>{active.title}</h3><p>{active.copy}</p>
              </motion.div>
            </AnimatePresence>
            <div className="lab-mode-list" role="group" aria-label="Choose engineering visualization">
              {labModes.map((mode) => <button key={mode.id} className={activeMode === mode.id ? "active" : ""} onClick={() => setActiveMode(mode.id)} aria-pressed={activeMode === mode.id}><span className="lab-mode-icon">{labIcon(mode.id)}</span><span>{mode.label}</span><ArrowUpRight size={13} /></button>)}
            </div>
            <div className="lab-info-box"><span className="eyebrow-mono">ENGINEERING CONTEXT</span><p>{active.note}</p></div>
          </aside>
          <div className="lab-plot-panel" data-motion-item>
            <div className="plot-topbar"><div><span className="plot-live-mark" /><span className="eyebrow-mono">{active.stat}</span></div><span className="eyebrow-mono">INTERACTIVE / 2D CANVAS</span></div>
            <div className="lab-main-canvas"><VisualizerCanvas mode={activeMode} label={`${active.label} conceptual visualization`} /></div>
            <div className="plot-legend">
              <span><i className="legend-cyan" /> {active.legend[0]}</span>
              <span><i className="legend-amber" /> {active.legend[1]}</span>
              <span className="plot-interaction-note">POINTER-RESPONSIVE VIEW</span>
            </div>
            <div className="plot-bottomline"><span>ABHIJITH / ENGINEERING PORTFOLIO</span><span>ILLUSTRATIVE VISUAL — NOT SOLVER OUTPUT</span></div>
          </div>
        </div>
        <div className="lab-reading-panel" data-motion-reveal aria-live="polite">
          <div className="lab-reading-heading"><span className="eyebrow-mono">ENGINEERING READOUT</span><span className="eyebrow-mono">{active.stat}</span></div>
          <div className="lab-reading-grid" data-motion-stagger>
            {active.guide.map((item, index) => (
              <article className="lab-reading-item" data-motion-item key={`${activeMode}-${item.label}`}>
                <span className="lab-reading-index">0{index + 1}</span>
                <div><h4>{item.label}</h4><p>{item.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
        <p className="lab-disclaimer"><ShieldCheck size={14} /> These demonstrations explain concepts only. Real engineering conclusions require validated source models, board geometry, boundary conditions, protocol criteria and/or measurement evidence.</p>
      </div>
    </section>
  );
}
