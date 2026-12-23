"use client";

import { useEffect, useRef } from "react";

const LAYERS = [4, 7, 7, 5, 2];

type Node = { x: number; y: number; layer: number; phase: number; glow: number };
type Pulse = { from: number; to: number; t: number; speed: number };

/** Animated feed-forward network: signals travel left → right through the layers. */
export default function NeuralNet({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let layerStart: number[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = true;
    let last = performance.now();

    // Theme colours live in globals.css
    let accent = "";
    let edge = "";
    let nodeFill = "";
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      accent = css.getPropertyValue("--accent-rgb").trim();
      edge = css.getPropertyValue("--edge-rgb").trim();
      nodeFill = css.getPropertyValue("--color-bg").trim();
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      layerStart = [];
      const padX = width * 0.08;
      const padY = height * 0.12;
      LAYERS.forEach((count, l) => {
        layerStart.push(nodes.length);
        const x = padX + ((width - padX * 2) * l) / (LAYERS.length - 1);
        for (let i = 0; i < count; i++) {
          const y = padY + ((height - padY * 2) * (i + 0.5)) / count;
          nodes.push({ x, y, layer: l, phase: Math.random() * Math.PI * 2, glow: 0 });
        }
      });
      pulses = [];
    };

    const layerNodes = (l: number) =>
      Array.from({ length: LAYERS[l] }, (_, i) => layerStart[l] + i);

    const spawn = (from?: number) => {
      const src = from ?? layerNodes(0)[Math.floor(Math.random() * LAYERS[0])];
      const next = nodes[src].layer + 1;
      if (next >= LAYERS.length) return;
      const targets = layerNodes(next);
      const to = targets[Math.floor(Math.random() * targets.length)];
      pulses.push({ from: src, to, t: 0, speed: 0.9 + Math.random() * 0.6 });
    };

    const pos = (n: Node, time: number) => ({
      x: n.x,
      y: n.y + Math.sin(time / 1400 + n.phase) * 4,
    });

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Edges
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${edge}, 0.09)`;
      ctx.beginPath();
      for (let l = 0; l < LAYERS.length - 1; l++) {
        for (const a of layerNodes(l)) {
          const pa = pos(nodes[a], time);
          for (const b of layerNodes(l + 1)) {
            const pb = pos(nodes[b], time);
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
          }
        }
      }
      ctx.stroke();

      // Pulses with a short trail
      for (const p of pulses) {
        const a = pos(nodes[p.from], time);
        const b = pos(nodes[p.to], time);
        const t0 = Math.max(0, p.t - 0.25);
        const grad = ctx.createLinearGradient(
          a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0,
          a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t,
        );
        grad.addColorStop(0, `rgba(${accent}, 0)`);
        grad.addColorStop(1, `rgba(${accent}, 0.85)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0);
        ctx.lineTo(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t);
        ctx.stroke();

        ctx.fillStyle = `rgba(${accent}, 1)`;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      for (const n of nodes) {
        const { x, y } = pos(n, time);
        if (n.glow > 0.01) {
          ctx.fillStyle = `rgba(${accent}, ${0.18 * n.glow})`;
          ctx.beginPath();
          ctx.arc(x, y, 6 + 10 * n.glow, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = nodeFill;
        ctx.strokeStyle = n.glow > 0.05 ? `rgba(${accent}, ${0.5 + 0.5 * n.glow})` : `rgba(${edge}, 0.35)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    };

    const step = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;

      if (Math.random() < dt * 2.4 && pulses.length < 24) spawn();
      for (const p of pulses) p.t += dt * p.speed;
      for (const p of pulses) {
        if (p.t >= 1) {
          nodes[p.to].glow = 1;
          if (Math.random() < 0.85) spawn(p.to);
        }
      }
      pulses = pulses.filter((p) => p.t < 1);
      for (const n of nodes) n.glow = Math.max(0, n.glow - dt * 1.6);

      draw(time);
      raf = visible ? requestAnimationFrame(step) : 0;
    };

    const start = () => {
      if (reduced || raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    readColors();
    build();
    if (reduced) draw(0);
    else start();

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
