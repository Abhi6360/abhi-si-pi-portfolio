"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";
import { Activity, Calculator, Thermometer, Zap } from "lucide-react";
import {
  calculateCopperTrace,
  calculateReflection,
  calculateTargetImpedance,
  calculateThermalRise,
} from "@/lib/engineering-calculations";

type ModuleId = "si" | "pi" | "dc" | "thermal";
type FieldDefinition = { key: string; label: string; unit: string; hint: string; min?: string; step?: string };
type ResultLine = { label: string; value: string; emphasis?: boolean };
type CalculationView = { title: string; formula: string; results: ResultLine[]; note: string };

const modules: { id: ModuleId; label: string; subtitle: string; icon: typeof Activity }[] = [
  { id: "si", label: "SI / Reflection", subtitle: "Load mismatch", icon: Activity },
  { id: "pi", label: "PI / Target Z", subtitle: "Rail impedance", icon: Zap },
  { id: "dc", label: "DC / Copper path", subtitle: "Trace resistance", icon: Calculator },
  { id: "thermal", label: "Thermal / Rise", subtitle: "Lumped thermal path", icon: Thermometer },
];

const fields: Record<ModuleId, FieldDefinition[]> = {
  si: [
    { key: "z0", label: "Characteristic impedance", unit: "Ω", hint: "e.g. 50 Ω single-ended reference", min: "0.001", step: "any" },
    { key: "zl", label: "Load impedance", unit: "Ω", hint: "Enter the resistive load used for this first-order example", min: "0.001", step: "any" },
  ],
  pi: [
    { key: "rail", label: "Nominal rail voltage", unit: "V", hint: "Nominal DC rail value", min: "0.001", step: "any" },
    { key: "tolerance", label: "Allocated voltage tolerance", unit: "%", hint: "Use the tolerance allocated to the transient event", min: "0.001", step: "any" },
    { key: "step", label: "Load-step current", unit: "A", hint: "Current change used for the impedance target", min: "0.001", step: "any" },
  ],
  dc: [
    { key: "current", label: "DC current", unit: "A", hint: "Current through the copper segment", min: "0.001", step: "any" },
    { key: "length", label: "Trace length", unit: "mm", hint: "Conductor path length; not routed path extraction", min: "0.001", step: "any" },
    { key: "width", label: "Trace width", unit: "mm", hint: "Uniform rectangular copper width", min: "0.001", step: "any" },
    { key: "thickness", label: "Copper thickness", unit: "µm", hint: "Physical finished copper thickness", min: "0.001", step: "any" },
  ],
  thermal: [
    { key: "ambient", label: "Ambient temperature", unit: "°C", hint: "Reference environment temperature", step: "any" },
    { key: "power", label: "Dissipated power", unit: "W", hint: "Power dissipated by the thermal source", min: "0", step: "any" },
    { key: "theta", label: "Effective thermal resistance", unit: "°C/W", hint: "Use a resistance appropriate to the actual heat-flow path", min: "0", step: "any" },
    { key: "limit", label: "Maximum temperature (optional)", unit: "°C", hint: "Enter only when a relevant limit is known", step: "any" },
  ],
};

const initialValues: Record<ModuleId, Record<string, string>> = {
  si: { z0: "", zl: "" },
  pi: { rail: "", tolerance: "", step: "" },
  dc: { current: "", length: "", width: "", thickness: "" },
  thermal: { ambient: "", power: "", theta: "", limit: "" },
};

function parseRequired(values: Record<string, string>, keys: string[]): number[] | null {
  const raw = keys.map((key) => values[key]?.trim() ?? "");
  if (raw.some((value) => value === "")) return null;
  const parsed = raw.map(Number);
  if (parsed.some((value) => !Number.isFinite(value))) throw new RangeError("Enter a valid number in every required field.");
  return parsed;
}

function fixed(value: number, digits = 3): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(value);
}

function evaluate(moduleId: ModuleId, values: Record<string, string>): CalculationView | null {
  if (moduleId === "si") {
    const input = parseRequired(values, ["z0", "zl"]);
    if (!input) return null;
    const result = calculateReflection(input[0], input[1]);
    return {
      title: "Reflection estimate",
      formula: "Γ = (ZL − Z0) / (ZL + Z0)",
      results: [
        { label: "Reflection coefficient Γ", value: fixed(result.gamma, 5), emphasis: true },
        { label: "Magnitude |Γ|", value: fixed(result.magnitude, 5) },
        { label: "Return loss", value: result.returnLossDb === null ? "∞ dB (ideal match)" : `${fixed(result.returnLossDb, 2)} dB` },
        { label: "VSWR", value: Number.isFinite(result.vswr) ? `${fixed(result.vswr, 3)} : 1` : "∞" },
      ],
      note: "Resistive, steady-state load model only. It does not model frequency-dependent impedance, transmission-line loss, rise time, multiple discontinuities or receiver behaviour.",
    };
  }
  if (moduleId === "pi") {
    const input = parseRequired(values, ["rail", "tolerance", "step"]);
    if (!input) return null;
    const result = calculateTargetImpedance(input[0], input[1], input[2]);
    return {
      title: "Target impedance estimate",
      formula: "Ztarget = (Vrail × tolerance fraction) / ΔI",
      results: [
        { label: "Target impedance", value: `${fixed(result.impedanceMilliOhms, 3)} mΩ`, emphasis: true },
        { label: "Allowed transient voltage", value: `${fixed(result.toleranceVoltage, 4)} V` },
        { label: "Equivalent impedance", value: `${fixed(result.impedanceOhms, 6)} Ω` },
      ],
      note: "This is a first-order target calculation. It assumes the entered tolerance is fully allocated to the load-step event; regulator response, DC error, ripple, AC noise, margin allocation and frequency range must be handled separately.",
    };
  }
  if (moduleId === "dc") {
    const input = parseRequired(values, ["current", "length", "width", "thickness"]);
    if (!input) return null;
    const result = calculateCopperTrace(input[0], input[1], input[2], input[3]);
    return {
      title: "Copper trace estimate",
      formula: "R = ρL/A · ΔV = IR · P = I²R · J = I/A",
      results: [
        { label: "DC voltage drop", value: `${fixed(result.voltageDropVolts * 1000, 3)} mV`, emphasis: true },
        { label: "Conductor resistance", value: `${fixed(result.resistanceOhms * 1000, 4)} mΩ` },
        { label: "Copper loss", value: `${fixed(result.powerLossWatts, 4)} W` },
        { label: "Current density", value: `${fixed(result.currentDensityAmm2, 3)} A/mm²` },
        { label: "Copper cross-section", value: `${fixed(result.crossSectionMm2, 5)} mm²` },
      ],
      note: "Uses ρ = 1.724 × 10⁻⁸ Ω·m as a nominal copper resistivity at approximately 20°C. The entered length is one conductor path; add the return-path resistance separately when it is part of the same loop. It assumes a uniform rectangular conductor and excludes temperature rise, plating variation, skin/proximity effects, vias, plane spreading, etch geometry and solver-specific current crowding. Not an IPC-2152 ampacity replacement.",
    };
  }
  const ambientText = values.ambient?.trim() ?? "";
  const powerText = values.power?.trim() ?? "";
  const thetaText = values.theta?.trim() ?? "";
  if (!ambientText || !powerText || !thetaText) return null;
  const ambient = Number(ambientText);
  const power = Number(powerText);
  const theta = Number(thetaText);
  const limitText = values.limit?.trim() ?? "";
  const limit = limitText === "" ? undefined : Number(limitText);
  if (![ambient, power, theta].every(Number.isFinite) || (limit !== undefined && !Number.isFinite(limit))) {
    throw new RangeError("Enter valid numeric values for ambient, power, thermal resistance and optional limit.");
  }
  const result = calculateThermalRise(ambient, power, theta, limit);
  return {
    title: "Lumped thermal estimate",
    formula: "ΔT = P × Rθ · Testimate = Tambient + ΔT",
    results: [
      { label: "Estimated temperature", value: `${fixed(result.estimatedTemperatureC, 2)} °C`, emphasis: true },
      { label: "Temperature rise", value: `${fixed(result.temperatureRiseC, 2)} °C` },
      ...(result.marginToLimitC === null ? [] : [{ label: "Margin to entered limit", value: `${fixed(result.marginToLimitC, 2)} °C` }]),
    ],
    note: "A single equivalent thermal resistance is a simplified lumped model. Use a resistance that matches the selected heat-flow path and boundary conditions. Do not substitute RθJA, RθJC or RθJB without confirming the reference environment and thermal path. This is not a board-level thermal solver.",
  };
}

export default function EngineeringCalculatorLab() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeModule, setActiveModule] = useState<ModuleId>("pi");
  const [values, setValues] = useState(initialValues);
  const [calculationError, setCalculationError] = useState<string | null>(null);
  const [calculatedSnapshot, setCalculatedSnapshot] = useState("");
  const activeFields = fields[activeModule];
  const currentValues = values[activeModule];

  const inputSnapshot = JSON.stringify([activeModule, currentValues]);
  const calculation = useMemo(() => {
    if (!calculatedSnapshot || calculatedSnapshot !== inputSnapshot) return null;
    try {
      return evaluate(activeModule, currentValues);
    } catch {
      return null;
    }
  }, [activeModule, currentValues, calculatedSnapshot, inputSnapshot]);

  const updateValue = (key: string, value: string) => {
    setValues((current) => ({ ...current, [activeModule]: { ...current[activeModule], [key]: value } }));
    setCalculationError(null);
    setCalculatedSnapshot("");
  };

  const runCalculation = () => {
    try {
      const result = evaluate(activeModule, currentValues);
      if (!result) {
        setCalculationError("Complete all required inputs to calculate a result.");
        return;
      }
      setCalculationError(null);
      setCalculatedSnapshot(inputSnapshot);
    } catch (error) {
      setCalculatedSnapshot("");
      setCalculationError(error instanceof Error ? error.message : "Unable to calculate with these inputs.");
    }
  };

  const missingRequired = activeFields.some((field) => field.key !== "limit" && (currentValues[field.key] ?? "").trim() === "");
  const selectedModule = modules.find((module) => module.id === activeModule) ?? modules[0];

  return (
    <section className="engineering-calculator-section" id="engineering-lab" aria-labelledby="engineering-lab-title" data-motion-reveal>
      <div className="page-shell">
        <div className="section-heading">
          <div className="section-kicker"><span>04</span><i />INDEPENDENT ENGINEERING LAB</div>
          <h2 id="engineering-lab-title">From engineering inputs to a first-order estimate.</h2>
          <p>Independent, first-order engineering calculators with visible units, equations and model boundaries. They demonstrate calculation methods; they do not reproduce professional project models, HyperLynx / Ansys solver outputs, protocol compliance or validated design reviews.</p>
        </div>

        <div className="independent-demo-note" role="note"><span className="eyebrow-mono">INDEPENDENT CALCULATION / USER-ENTERED INPUTS</span><p>Results are calculated from the values entered here using the stated simplified equations. No confidential project inputs, customer files, measured results or commercial solver data are embedded in this lab.</p></div>
        <div className="calculator-workspace" data-motion-stagger>
          <aside className="calculator-sidebar" data-motion-item aria-label="Choose engineering calculator">
            <span className="eyebrow-mono">CALCULATION MODULES / 04</span>
            {modules.map(({ id, label, subtitle, icon: Icon }) => (
              <button key={id} className={`calculator-module${activeModule === id ? " active" : ""}`} onClick={() => { setActiveModule(id); setCalculationError(null); setCalculatedSnapshot(""); }} aria-pressed={activeModule === id}>
                <Icon size={17} aria-hidden="true" />
                <span><strong>{label}</strong><small>{subtitle}</small></span>
              </button>
            ))}
            <div className="calculator-sidebar-note"><strong>Model discipline</strong><p>Every result is conditional on the inputs and assumptions shown with the selected calculation.</p></div>
          </aside>

          <div className="calculator-main" data-motion-item>
            <div className="calculator-main-heading">
              <div><span className="eyebrow-mono">{selectedModule.label.toUpperCase()} / INPUT SETUP</span><h3>{selectedModule.subtitle}</h3></div>
              <span className="calculator-state"><i /> READY FOR INPUT</span>
            </div>
            <form className="calculator-form" noValidate onSubmit={(event) => { event.preventDefault(); runCalculation(); }}>
            <div className="calculator-fields">
              {activeFields.map((field) => (
                <label className="calculator-field" key={field.key}>
                  <span>{field.label}<b>{field.unit}</b></span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={field.min}
                    step={field.step ?? "any"}
                    value={currentValues[field.key] ?? ""}
                    onChange={(event) => updateValue(field.key, event.target.value)}
                    aria-describedby={`calc-hint-${activeModule}-${field.key}`}
                  />
                  <small id={`calc-hint-${activeModule}-${field.key}`}>{field.hint}</small>
                </label>
              ))}
            </div>
            <div className="calculator-actions">
              <button type="submit" className="button button-primary">Calculate <Calculator size={15} /></button>
              <button type="button" className="button button-quiet" onClick={() => { setValues((current) => ({ ...current, [activeModule]: initialValues[activeModule] })); setCalculationError(null); setCalculatedSnapshot(""); }}>Clear inputs</button>
              <span>EMPTY FIELDS ARE NOT ASSUMED</span>
            </div>
            </form>

            <div className="calculator-result" aria-live="polite" aria-atomic="true">
              <div className="calculator-result-top"><span className="eyebrow-mono">CALCULATION OUTPUT</span><span className="calculator-result-mark">REFERENCE MODEL / NOT SOLVER DATA</span></div>
              <AnimatePresence mode="wait" initial={false}>
                {calculation ? (
                  <motion.div
                    key={inputSnapshot}
                    className="calculator-result-content"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 9 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.editorial }}
                  >
                    <h4>{calculation.title}</h4>
                    <p className="calculator-formula">{calculation.formula}</p>
                    <div className="calculator-result-grid">
                      {calculation.results.map((result, index) => <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: motionTokens.duration.standard, delay: shouldReduceMotion ? 0 : Math.min(index * 0.045, 0.18) }} className={result.emphasis ? "primary-result" : ""} key={result.label}><span>{result.label}</span><strong>{result.value}</strong></motion.div>)}
                    </div>
                    <p className="calculator-result-note">{calculation.note}</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="calculator-empty-state"
                    className="calculator-empty"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: motionTokens.duration.micro }}
                  ><Calculator size={24} /><strong>Enter inputs to calculate</strong><p>{missingRequired ? "The calculator will not fill in missing values or silently assume a design requirement." : "Complete the inputs, then calculate to validate the set and display the reference estimate."}</p></motion.div>
                )}
              </AnimatePresence>
              {calculationError && <p className="calculator-error" role="alert">{calculationError}</p>}
            </div>
          </div>
        </div>
        <p className="calculator-disclaimer"><strong>Engineering boundary:</strong> Outputs are educational first-order estimates. They are not compliance limits, IPC ampacity results, measured data, SI/PI solver output or thermal simulation results. Verify units, temperature dependence, geometry, boundary conditions and applicable component/interface requirements before using any value in a design decision.</p>
      </div>
    </section>
  );
}
