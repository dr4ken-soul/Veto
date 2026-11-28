'use client';

import { useEffect, useRef } from 'react';

type DriftNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const LINK_DISTANCE = 168;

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

      const count = Math.max(8, Math.min(20, Math.round((width * height) / 78000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: 1 + Math.random() * 1.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(217, 74, 58, 0.11)';
      ctx.fillStyle = 'rgba(217, 74, 58, 0.22)';

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > LINK_DISTANCE) continue;
          ctx.globalAlpha = 1 - distance / LINK_DISTANCE;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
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
      draw();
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
        draw();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => sync();
    const handleMotionChange = () => sync();
    const observer = new ResizeObserver(() => {
      resize();
      draw();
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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{
          background:
            'radial-gradient(circle at 78% 18%, rgba(217,74,58,0.14), transparent 42%), radial-gradient(circle at 20% 72%, rgba(217,74,58,0.07), transparent 46%)',
        }}
      />
    </div>
  );
}
