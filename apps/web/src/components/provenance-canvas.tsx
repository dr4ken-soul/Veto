'use client';

import { useEffect, useRef } from 'react';

type DriftNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const LINK_DISTANCE = 190;
const ACCENT = '217, 74, 58';

export default function ProvenanceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let nodes: DriftNode[] = [];
    let width = 1;
    let height = 1;
    let frame = 0;
    let previousTime = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 8 : Math.max(16, Math.min(38, Math.round((width * height) / 34000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        radius: 1.5 + Math.random() * 1.5,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > LINK_DISTANCE) continue;
          const alpha = (1 - distance / LINK_DISTANCE) * 0.55;
          ctx.strokeStyle = `rgba(${ACCENT}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Provenance packets travel along a few live connections so motion is legible.
      let packets = 0;
      for (let i = 0; i < nodes.length && packets < 6; i += 1) {
        for (let j = i + 1; j < nodes.length && packets < 6; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) > LINK_DISTANCE) continue;
          if ((i * 7 + j * 3) % 9 !== 0) continue;
          const t = ((time / 2600) + (i + j) * 0.11) % 1;
          ctx.fillStyle = `rgba(${ACCENT}, 0.55)`;
          ctx.shadowBlur = 12;
          ctx.shadowColor = `rgba(${ACCENT}, 0.5)`;
          ctx.beginPath();
          ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 2.4, 0, Math.PI * 2);
          ctx.fill();
          packets += 1;
        }
      }
      ctx.shadowBlur = 0;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (i % 3 === 0) {
          const phase = ((time / 1800) + i * 0.17) % 1;
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(${ACCENT}, ${(0.3 * (1 - phase)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + phase * 14, 0, Math.PI * 2);
          ctx.stroke();
        }
        const pulse = 0.38 + 0.16 * Math.sin(time / 900 + i * 0.7);
        ctx.fillStyle = `rgba(${ACCENT}, ${pulse.toFixed(3)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${ACCENT}, 0.45)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // A slow provenance trace sweeps across the field and makes the canvas read as live.
      const progress = ((time / 16000) % 1) * (width + 320) - 160;
      const gradient = ctx.createLinearGradient(progress - 140, 0, progress + 140, height);
      gradient.addColorStop(0, `rgba(${ACCENT}, 0)`);
      gradient.addColorStop(0.5, `rgba(${ACCENT}, 0.24)`);
      gradient.addColorStop(1, `rgba(${ACCENT}, 0)`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(progress - 90, 0);
      ctx.lineTo(progress + 90, height);
      ctx.stroke();
    };

    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 48) : 16;
      previousTime = time;
      const scale = elapsed / 16;
      for (const node of nodes) {
        node.x += node.vx * scale;
        node.y += node.vy * scale;
        if (node.x < -LINK_DISTANCE) node.x = width + LINK_DISTANCE;
        if (node.x > width + LINK_DISTANCE) node.x = -LINK_DISTANCE;
        if (node.y < -LINK_DISTANCE) node.y = height + LINK_DISTANCE;
        if (node.y > height + LINK_DISTANCE) node.y = -LINK_DISTANCE;
      }
      draw(time);
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    };

    const sync = () => {
      stop();
      if (reducedMotion.matches || document.hidden) {
        draw(0);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => sync();
    const handleMotionChange = () => sync();
    const observer = new ResizeObserver(() => {
      resize();
      draw(0);
    });

    resize();
    sync();
    observer.observe(canvas);
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotion.addEventListener('change', handleMotionChange);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotion.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="provenance-canvas pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
