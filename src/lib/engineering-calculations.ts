/**
 * First-order engineering calculations used by the portfolio's educational lab.
 * Inputs are explicit SI-derived units; these functions do not model a field solver.
 */

export type ReflectionResult = {
  gamma: number;
  magnitude: number;
  returnLossDb: number | null;
  vswr: number;
};

export type TargetImpedanceResult = {
  toleranceVoltage: number;
  impedanceOhms: number;
  impedanceMilliOhms: number;
};

export type CopperTraceResult = {
  crossSectionMm2: number;
  resistanceOhms: number;
  voltageDropVolts: number;
  powerLossWatts: number;
  currentDensityAmm2: number;
};

export type ThermalRiseResult = {
  temperatureRiseC: number;
  estimatedTemperatureC: number;
  marginToLimitC: number | null;
};

function assertFinitePositive(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be a finite value greater than zero.`);
  }
}

export function calculateReflection(z0Ohms: number, loadOhms: number): ReflectionResult {
  assertFinitePositive(z0Ohms, "Characteristic impedance");
  assertFinitePositive(loadOhms, "Load impedance");
  const denominator = loadOhms + z0Ohms;
  const gamma = (loadOhms - z0Ohms) / denominator;
  const magnitude = Math.abs(gamma);
  const returnLossDb = magnitude === 0 ? null : -20 * Math.log10(magnitude);
  const vswr = magnitude >= 1 ? Number.POSITIVE_INFINITY : (1 + magnitude) / (1 - magnitude);
  return { gamma, magnitude, returnLossDb, vswr };
}

export function calculateTargetImpedance(
  railVoltage: number,
  tolerancePercent: number,
  loadStepAmps: number,
): TargetImpedanceResult {
  assertFinitePositive(railVoltage, "Rail voltage");
  assertFinitePositive(tolerancePercent, "Voltage tolerance");
  assertFinitePositive(loadStepAmps, "Load-step current");
  if (tolerancePercent >= 100) {
    throw new RangeError("Voltage tolerance must be less than 100%.");
  }
  const toleranceVoltage = railVoltage * tolerancePercent / 100;
  const impedanceOhms = toleranceVoltage / loadStepAmps;
  return {
    toleranceVoltage,
    impedanceOhms,
    impedanceMilliOhms: impedanceOhms * 1000,
  };
}

export function calculateCopperTrace(
  currentAmps: number,
  lengthMm: number,
  widthMm: number,
  thicknessMicrometres: number,
  resistivityOhmMetres = 1.724e-8,
): CopperTraceResult {
  assertFinitePositive(currentAmps, "Current");
  assertFinitePositive(lengthMm, "Trace length");
  assertFinitePositive(widthMm, "Trace width");
  assertFinitePositive(thicknessMicrometres, "Copper thickness");
  assertFinitePositive(resistivityOhmMetres, "Copper resistivity");

  const lengthM = lengthMm / 1000;
  const widthM = widthMm / 1000;
  const thicknessM = thicknessMicrometres / 1_000_000;
  const areaM2 = widthM * thicknessM;
  const areaMm2 = widthMm * (thicknessMicrometres / 1000);
  const resistanceOhms = resistivityOhmMetres * lengthM / areaM2;
  const voltageDropVolts = currentAmps * resistanceOhms;
  const powerLossWatts = currentAmps * currentAmps * resistanceOhms;
  const currentDensityAmm2 = currentAmps / areaMm2;

  return { crossSectionMm2: areaMm2, resistanceOhms, voltageDropVolts, powerLossWatts, currentDensityAmm2 };
}

export function calculateThermalRise(
  ambientCelsius: number,
  dissipatedPowerWatts: number,
  effectiveThermalResistanceCPerW: number,
  maximumTemperatureCelsius?: number,
): ThermalRiseResult {
  if (!Number.isFinite(ambientCelsius)) {
    throw new RangeError("Ambient temperature must be a finite value.");
  }
  if (!Number.isFinite(dissipatedPowerWatts) || dissipatedPowerWatts < 0) {
    throw new RangeError("Dissipated power must be zero or greater.");
  }
  if (!Number.isFinite(effectiveThermalResistanceCPerW) || effectiveThermalResistanceCPerW < 0) {
    throw new RangeError("Effective thermal resistance must be zero or greater.");
  }
  if (maximumTemperatureCelsius !== undefined && !Number.isFinite(maximumTemperatureCelsius)) {
    throw new RangeError("Maximum temperature must be a finite value when supplied.");
  }

  const temperatureRiseC = dissipatedPowerWatts * effectiveThermalResistanceCPerW;
  const estimatedTemperatureC = ambientCelsius + temperatureRiseC;
  return {
    temperatureRiseC,
    estimatedTemperatureC,
    marginToLimitC: maximumTemperatureCelsius === undefined ? null : maximumTemperatureCelsius - estimatedTemperatureC,
  };
}
