"use client";

import { useEffect, useRef } from "react";

export type VisualMode = "eye" | "sparams" | "pdn" | "thermal" | "coupling";

type Props = {
  mode: VisualMode;
  className?: string;
  label?: string;
};

type Pointer = { x: number; y: number };
type Plot = { left: number; right: number; top: number; bottom: number };
type AxisTick = { label: string; position: number };

const BLUE = "#2563EB";
const CYAN = "#38BDF8";
const MUTED = "rgba(148, 163, 184, .76)";
const GRID = "rgba(38, 52, 73, 0.5)";

function plotBounds(w: number, h: number): Plot {
  const left = Math.max(56, w * 0.095);
  const right = Math.max(left, w - Math.max(16, w * 0.035));
  const top = 19;
  const bottom = Math.max(top, h - 52);
  return { left, right, top, bottom };
}

function drawAxes(
  ctx: CanvasRenderingContext2D,
  h: number,
  p: Plot,
  xLabel: string,
  yLabel: string,
  xTicks: AxisTick[],
  yTicks: string[],
) {
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  ctx.save();
  ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textBaseline = "middle";
  ctx.textAlign = "right";
  yTicks.forEach((tick, i) => {
    const y = p.top + (plotH * i) / Math.max(1, yTicks.length - 1);
    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(p.left, y); ctx.lineTo(p.right, y); ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(tick, p.left - 9, y);
  });
  xTicks.forEach((tick) => {
    const x = p.left + plotW * tick.position;
    ctx.strokeStyle = GRID;
    ctx.beginPath(); ctx.moveTo(x, p.top); ctx.lineTo(x, p.bottom); ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(tick.label, x, p.bottom + 8);
  });
  ctx.strokeStyle = "rgba(204, 220, 220, .62)";
  ctx.lineWidth = 1.15;
  ctx.beginPath(); ctx.moveTo(p.left, p.top); ctx.lineTo(p.left, p.bottom); ctx.lineTo(p.right, p.bottom); ctx.stroke();
  ctx.fillStyle = "rgba(217, 228, 226, .84)";
  ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText(xLabel, (p.left + p.right) / 2, h - 3);
  ctx.save();
  ctx.translate(13, (p.top + p.bottom) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
  ctx.restore();
}

function drawEye(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, pointer: Pointer) {
  const p = plotBounds(w, h);
  drawAxes(ctx, h, p, "TIME  /  UI", "NORMALIZED AMPLITUDE", [{ label: "-1", position: 0 }, { label: "-0.5", position: 0.25 }, { label: "0", position: 0.5 }, { label: "+0.5", position: 0.75 }, { label: "+1", position: 1 }], ["+1.0", "+0.5", "0", "-0.5", "-1.0"]);
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  const centerY = (p.top + p.bottom) / 2;
  const amplitude = plotH * 0.39;
  const jitterBias = (pointer.x - 0.5) * 0.045;
  const traces = 34;

  // A softly highlighted sampling neighbourhood; this is a conceptual aperture, not a compliance mask.
  ctx.fillStyle = "rgba(56, 189, 248, .025)";
  ctx.fillRect(p.left + plotW * 0.455, p.top, plotW * 0.09, plotH);
  ctx.strokeStyle = "rgba(56, 189, 248, .30)";
  ctx.setLineDash([3, 5]);
  ctx.beginPath(); ctx.moveTo(p.left + plotW * 0.5, p.top); ctx.lineTo(p.left + plotW * 0.5, p.bottom); ctx.stroke();
  ctx.setLineDash([]);

  for (let i = 0; i < traces; i += 1) {
    const startHigh = i % 2 === 0;
    const jitter = Math.sin(i * 19.17 + time * 0.00035) * 0.018 + jitterBias;
    const phase = Math.sin(i * 7.3 + time * 0.00016) * 0.018;
    const level = (t: number) => {
      const bit = Math.floor(t);
      const currentHigh = ((bit + (startHigh ? 1 : 0)) % 2) === 0;
      const transition = bit + 0.5 + jitter + phase;
      const progress = Math.max(0, Math.min(1, (t - (transition - 0.12)) / 0.24));
      const eased = progress * progress * (3 - 2 * progress);
      const y0 = currentHigh ? -1 : 1;
      const y1 = -y0;
      const overshoot = Math.sin(progress * Math.PI) * (i % 6 === 0 ? 0.035 : 0.012);
      return y0 + (y1 - y0) * eased + (y1 - y0) * overshoot;
    };
    ctx.beginPath();
    const steps = 180;
    for (let s = 0; s <= steps; s += 1) {
      const t = (s / steps) * 2;
      const x = p.left + plotW * (s / steps);
      const noise = Math.sin(s * 0.36 + i * 3.2 + time * 0.0007) * 0.008;
      const y = centerY + (level(t) + noise) * amplitude;
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = i % 7 === 0 ? "rgba(56, 189, 248, .29)" : `rgba(37, 99, 235, ${0.09 + (i % 4) * 0.025})`;
    ctx.lineWidth = i % 7 === 0 ? 1.3 : 1;
    ctx.stroke();
  }
  ctx.fillStyle = MUTED;
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("SAMPLE REGION", p.left + plotW * 0.56, p.top + 12);
}

function drawSParams(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, pointer: Pointer) {
  const p = plotBounds(w, h);
  drawAxes(ctx, h, p, "FREQUENCY  /  GHz  ·  LOG SCALE", "MAGNITUDE  /  dB", [{ label: "0.1", position: 0 }, { label: "0.3", position: 0.208 }, { label: "1", position: 0.434 }, { label: "3", position: 0.642 }, { label: "10", position: 0.869 }, { label: "20", position: 1 }], ["0", "-10", "-20", "-30", "-40"]);
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  const yMap = (db: number) => p.top + ((0 - db) / 40) * plotH;
  const xMap = (n: number) => p.left + n * plotW;

  ctx.save();
  ctx.strokeStyle = "rgba(56, 189, 248, .65)";
  ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.moveTo(p.left, yMap(-20)); ctx.lineTo(p.right, yMap(-20)); ctx.stroke();
  ctx.setLineDash([]);
  const series = [
    { color: BLUE, width: 2.2, value: (n: number) => -0.8 - 31 * Math.pow(n, 1.22) - 1.1 * Math.sin(n * 22 + time * 0.00025) + Math.exp(-Math.pow((n - 0.63) * 17, 2)) * 2.2 * (pointer.y - 0.5) },
    { color: CYAN, width: 1.65, value: (n: number) => -25 + 10 * Math.pow(n, 1.7) + 1.1 * Math.sin(n * 15 + 1.2) + Math.exp(-Math.pow((n - pointer.x) * 10, 2)) * 1.5 },
  ];
  series.forEach((s) => {
    ctx.beginPath();
    for (let i = 0; i <= 300; i += 1) {
      const n = i / 300;
      const x = xMap(n);
      const y = yMap(Math.max(-39.5, Math.min(-0.1, s.value(n))));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = s.color; ctx.lineWidth = s.width; ctx.shadowBlur = 3; ctx.shadowColor = s.color; ctx.stroke(); ctx.shadowBlur = 0;
  });
  ctx.fillStyle = MUTED;
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("-20 dB REFERENCE", p.left + 7, yMap(-20) - 8);
  ctx.restore();
}

function drawPdn(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, pointer: Pointer) {
  const p = plotBounds(w, h);
  drawAxes(ctx, h, p, "FREQUENCY  /  Hz  ·  LOG SCALE", "IMPEDANCE  /  mΩ  ·  LOG SCALE", [{ label: "10k", position: 0 }, { label: "30k", position: 0.159 }, { label: "100k", position: 0.333 }, { label: "300k", position: 0.492 }, { label: "1M", position: 0.667 }, { label: "3M", position: 0.826 }, { label: "10M", position: 1 }], ["100", "10", "1", "0.1"]);
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  const yMap = (mOhm: number) => p.top + ((2 - Math.log10(Math.max(0.1, mOhm))) / 3) * plotH;
  const target = 15; // Display-only example reference; not a calculated rail requirement.
  ctx.save();
  ctx.strokeStyle = "rgba(56, 189, 248, .83)";
  ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(p.left, yMap(target)); ctx.lineTo(p.right, yMap(target)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = CYAN;
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.fillText("EXAMPLE TARGET  /  15 mΩ", p.left + 8, yMap(target) - 8);

  ctx.beginPath();
  for (let i = 0; i <= 320; i += 1) {
    const n = i / 320;
    const logF = 4 + n * 3;
    const peakA = 19 * Math.exp(-Math.pow((logF - 5.12) / 0.22, 2));
    const peakB = 25 * Math.exp(-Math.pow((logF - 6.28) / 0.19, 2));
    const pointerShift = Math.exp(-Math.pow((n - pointer.x) * 12, 2)) * (pointer.y - 0.5) * 1.8;
    const ripple = Math.sin(n * 58 + time * 0.00025) * 0.18;
    const z = Math.max(0.22, 1.4 + 0.35 * Math.pow(10, n * 0.9) + peakA + peakB + pointerShift + ripple);
    const x = p.left + n * plotW;
    const y = yMap(Math.min(96, z));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = BLUE; ctx.lineWidth = 1.9; ctx.shadowColor = BLUE; ctx.shadowBlur = 4; ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore();
}

function drawThermal(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, pointer: Pointer) {
  const p = plotBounds(w, h);
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  ctx.fillStyle = "#080B12";
  ctx.fillRect(p.left, p.top, plotW, plotH);
  const base = ctx.createLinearGradient(p.left, p.top, p.right, p.bottom);
  base.addColorStop(0, "#080B12"); base.addColorStop(0.55, "#0D1320"); base.addColorStop(1, "#121B2B");
  ctx.fillStyle = base; ctx.fillRect(p.left, p.top, plotW, plotH);
  const points = [
    [0.28, 0.30, 0.34, "rgba(56, 189, 248, .92)"],
    [0.70, 0.51, 0.28, "rgba(37, 99, 235, .83)"],
    [0.48, 0.78, 0.22, "rgba(56, 189, 248, .38)"],
  ] as const;
  points.forEach(([px, py, radius, color], i) => {
    const drift = Math.sin(time * 0.00013 + i) * 0.012;
    const x = p.left + (px + drift + (pointer.x - 0.5) * 0.045) * plotW;
    const y = p.top + (py - drift + (pointer.y - 0.5) * 0.045) * plotH;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, Math.min(plotW, plotH) * radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.35, color.replace(/,[^,]+\)$/, ",0.24)"));
    gradient.addColorStop(1, "rgba(8,18,25,0)");
    ctx.fillStyle = gradient; ctx.fillRect(p.left, p.top, plotW, plotH);
  });
  ctx.save();
  ctx.strokeStyle = "rgba(213,225,222,.16)";
  ctx.lineWidth = 1;
  for (let i = 1; i < 8; i += 1) {
    const x = p.left + (plotW * i) / 8;
    ctx.beginPath(); ctx.moveTo(x, p.top); ctx.lineTo(x, p.bottom); ctx.stroke();
  }
  for (let i = 1; i < 5; i += 1) {
    const y = p.top + (plotH * i) / 5;
    ctx.beginPath(); ctx.moveTo(p.left, y); ctx.lineTo(p.right, y); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(204,220,220,.62)";
  ctx.strokeRect(p.left, p.top, plotW, plotH);
  ctx.restore();
  ctx.fillStyle = MUTED;
  ctx.font = "9px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("RELATIVE PCB POSITION  →", p.left + plotW / 2, h - 3);
  ctx.save();
  ctx.translate(13, p.top + plotH / 2); ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center"; ctx.fillText("RELATIVE PCB POSITION  ↑", 0, 0);
  ctx.restore();
  const legendY = p.top + 10;
  const grad = ctx.createLinearGradient(p.right - 150, 0, p.right - 16, 0);
  grad.addColorStop(0, "#080B12"); grad.addColorStop(0.5, "#38BDF8"); grad.addColorStop(1, "#2563EB");
  ctx.fillStyle = grad; ctx.fillRect(p.right - 150, legendY, 134, 5);
  ctx.fillStyle = "rgba(245,235,221,.78)"; ctx.textAlign = "right";
  ctx.fillText("LOW", p.right - 156, legendY + 3);
  ctx.textAlign = "left"; ctx.fillText("HIGH", p.right - 12, legendY + 3);
}

function drawCoupling(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, pointer: Pointer) {
  const p = plotBounds(w, h);
  drawAxes(ctx, h, p, "TIME  /  ns", "NORMALIZED VOLTAGE", [{ label: "0", position: 0 }, { label: "2", position: 0.2 }, { label: "4", position: 0.4 }, { label: "6", position: 0.6 }, { label: "8", position: 0.8 }, { label: "10", position: 1 }], ["+1.0", "+0.5", "0", "-0.5", "-1.0"]);
  const plotW = p.right - p.left;
  const plotH = p.bottom - p.top;
  const yMap = (v: number) => p.top + ((1 - v) / 2) * plotH;
  const xMap = (n: number) => p.left + n * plotW;
  const edge = (n: number, edgeAt: number) => 1 / (1 + Math.exp(-(n - edgeAt) * 150));
  const victimScale = 0.07 + pointer.y * 0.055;

  // Aggressor: normalized step transitions. Victim: intentionally smaller edge-correlated disturbances.
  ctx.beginPath();
  for (let i = 0; i <= 500; i += 1) {
    const n = i / 500;
    const pulse = 0.78 * (edge(n, 0.19) - edge(n, 0.46)) - 0.72 * (edge(n, 0.66) - edge(n, 0.88));
    const x = xMap(n); const y = yMap(pulse);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = BLUE; ctx.lineWidth = 1.9; ctx.shadowColor = BLUE; ctx.shadowBlur = 4; ctx.stroke(); ctx.shadowBlur = 0;

  ctx.beginPath();
  for (let i = 0; i <= 500; i += 1) {
    const n = i / 500;
    const ringing = Math.sin((n - 0.19) * 180) * Math.exp(-Math.max(0, n - 0.19) * 45) * (n >= 0.19 ? 1 : 0);
    const ringing2 = Math.sin((n - 0.66) * 180) * Math.exp(-Math.max(0, n - 0.66) * 45) * (n >= 0.66 ? 1 : 0);
    const induced = victimScale * (ringing - ringing2);
    const x = xMap(n); const y = yMap(induced);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = CYAN; ctx.lineWidth = 1.55; ctx.shadowColor = CYAN; ctx.shadowBlur = 3; ctx.stroke(); ctx.shadowBlur = 0;
}

export default function VisualizerCanvas({ mode, className = "", label = "Interactive engineering visualization" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const context = canvas?.getContext("2d", { alpha: false, desynchronized: true });
    if (!canvas || !host || !context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let isVisible = true;
    let pageVisible = !document.hidden;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const draw = (time: number) => {
      context.fillStyle = "#0a1115";
      context.fillRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.075;
      pointer.y += (pointer.targetY - pointer.y) * 0.075;
      if (mode === "eye") drawEye(context, width, height, time, pointer);
      else if (mode === "sparams") drawSParams(context, width, height, time, pointer);
      else if (mode === "pdn") drawPdn(context, width, height, time, pointer);
      else if (mode === "thermal") drawThermal(context, width, height, time, pointer);
      else drawCoupling(context, width, height, time, pointer);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const tick = (time: number) => {
      if (!isVisible || !pageVisible) { frame = 0; return; }
      draw(time);
      if (!reducedMotion) frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame && isVisible && pageVisible && !reducedMotion) frame = window.requestAnimationFrame(tick);
      if (reducedMotion) draw(performance.now());
    };
    const stop = () => { if (frame) window.cancelAnimationFrame(frame); frame = 0; };
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
      pointer.targetY = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
    };
    const onPointerLeave = () => { pointer.targetX = 0.5; pointer.targetY = 0.5; };
    const onVisibility = () => { pageVisible = !document.hidden; if (pageVisible) start(); else stop(); };
    const onMotionChange = (event: MediaQueryListEvent) => { reducedMotion = event.matches; stop(); start(); };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersection = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start(); else stop();
    }, { threshold: 0.05 });
    intersection.observe(host);
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", onMotionChange);
    start();

    return () => {
      stop(); resizeObserver.disconnect(); intersection.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onMotionChange);
    };
  }, [mode]);

  return (
    <div ref={hostRef} className={`visualizer-canvas ${className}`} aria-label={label} role="img">
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
