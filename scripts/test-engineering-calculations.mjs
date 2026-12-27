import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src/lib/engineering-calculations.ts');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'agm-engineering-calc-'));

try {
  const sourceText = fs.readFileSync(source, 'utf8');
  const transpiled = ts.transpileModule(sourceText, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
      strict: true,
      skipLibCheck: true,
    },
    reportDiagnostics: true,
    fileName: source,
  });
  const errors = (transpiled.diagnostics ?? []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  if (errors.length) {
    console.error(ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => root,
      getCanonicalFileName: (fileName) => fileName,
      getNewLine: () => '\n',
    }));
    throw new Error('Engineering calculation source failed TypeScript transpilation.');
  }
  fs.writeFileSync(path.join(temp, 'engineering-calculations.cjs'), transpiled.outputText, 'utf8');
  const require = createRequire(import.meta.url);
  const calculations = require(path.join(temp, 'engineering-calculations.cjs'));

  const reflection = calculations.calculateReflection(50, 150);
  assert.equal(reflection.gamma, 0.5);
  assert.equal(reflection.magnitude, 0.5);
  assert.ok(Math.abs(reflection.returnLossDb - 6.020599913) < 1e-8);
  assert.equal(reflection.vswr, 3);
  const match = calculations.calculateReflection(50, 50);
  assert.equal(match.gamma, 0);
  assert.equal(match.returnLossDb, null);
  assert.equal(match.vswr, 1);

  const target = calculations.calculateTargetImpedance(1, 5, 2.5);
  assert.equal(target.toleranceVoltage, 0.05);
  assert.equal(target.impedanceMilliOhms, 20);

  const copper = calculations.calculateCopperTrace(1, 100, 1, 35);
  assert.ok(copper.resistanceOhms > 0);
  assert.ok(copper.voltageDropVolts > 0);
  assert.ok(copper.powerLossWatts > 0);
  assert.ok(copper.currentDensityAmm2 > 0);
  assert.ok(Math.abs(copper.crossSectionMm2 - 0.035) < 1e-12);

  const thermal = calculations.calculateThermalRise(55, 2, 10, 125);
  assert.equal(thermal.temperatureRiseC, 20);
  assert.equal(thermal.estimatedTemperatureC, 75);
  assert.equal(thermal.marginToLimitC, 50);
  assert.equal(calculations.calculateThermalRise(25, 0, 0).estimatedTemperatureC, 25);

  assert.throws(() => calculations.calculateReflection(0, 50), /greater than zero/);
  assert.throws(() => calculations.calculateTargetImpedance(1, 100, 1), /less than 100%/);
  assert.throws(() => calculations.calculateCopperTrace(1, 10, 0, 35), /greater than zero/);
  assert.throws(() => calculations.calculateThermalRise(25, -1, 10), /zero or greater/);

  console.log('PASS  TypeScript transpilation through the compiler API (Windows-safe)');
  console.log('PASS  Reflection coefficient, return loss and VSWR');
  console.log('PASS  Target impedance and tolerance allocation');
  console.log('PASS  Copper resistance, voltage drop, loss and current density');
  console.log('PASS  Lumped thermal rise and entered-limit margin');
  console.log('PASS  Input-domain validation and invalid-value rejection');
  console.log('\nAll engineering calculation tests passed.');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
