import { useEffect, useRef } from 'react';
import type { LivingVideoEffect } from '../data/slides';

interface VideoEffectOverlayProps {
  effect: LivingVideoEffect;
  isPlaying: boolean;
  durationSec: number;
  resetSignal?: number;
  onProgress?: (elapsedSec: number) => void;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

function seedParticles(count: number, seed: number): FloatingParticle[] {
  const arr: FloatingParticle[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = Math.sin((i + 1 + seed) * 19.31) * 43758.5453;
    const b = Math.sin((i + 1 + seed) * 73.17) * 24634.6345;
    const c = Math.sin((i + 1 + seed) * 41.89) * 18293.1234;
    const fa = a - Math.floor(a);
    const fb = b - Math.floor(b);
    const fc = c - Math.floor(c);
    arr.push({
      x: fa,
      y: fb,
      vx: (fc - 0.5) * 0.03,
      vy: -(0.02 + fa * 0.045),
      r: 1.4 + fc * 4.2,
      alpha: 0.18 + fb * 0.48,
      phase: fc * Math.PI * 2,
    });
  }
  return arr;
}

export function VideoEffectOverlay({
  effect,
  isPlaying,
  durationSec,
  resetSignal = 0,
  onProgress,
}: VideoEffectOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const durationRef = useRef(durationSec);
  const onProgressRef = useRef(onProgress);
  const elapsedRef = useRef(0);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    durationRef.current = durationSec;
  }, [durationSec]);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    elapsedRef.current = 0;
  }, [effect, resetSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const particles = seedParticles(34, effect.length * 13);
    let rafId = 0;
    let lastTs = performance.now();
    let lastDraw = 0;
    let lastReport = 0;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const drawCaustics = (w: number, h: number, t: number) => {
      // Shimmering water caustics across the pool & marble foreground
      for (let i = 0; i < 6; i += 1) {
        const cx = w * (0.3 + i * 0.085 + Math.sin(t * 0.9 + i) * 0.035);
        const cy = h * (0.68 + Math.cos(t * 0.7 + i * 1.4) * 0.05);
        const rx = w * (0.09 + Math.sin(t * 1.1 + i) * 0.02);
        const ry = rx * 0.24;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, Math.sin(t * 0.4 + i) * 0.15, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.26)';
        ctx.lineWidth = Math.max(1.2, w * 0.0014);
        ctx.stroke();
      }

      for (const p of particles) {
        const px = ((p.x + Math.sin(t * 0.8 + p.phase) * 0.02) % 1 + 1) % 1;
        const py = ((p.y + t * p.vy * 0.45) % 1 + 1) % 1;
        ctx.beginPath();
        ctx.arc(px * w, py * h, p.r * 0.7 * (w / 1280), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${p.alpha * 0.55})`;
        ctx.fill();
      }
    };

    const drawMist = (w: number, h: number, t: number) => {
      // Airborne crystalline sanitization spray droplets drifting right across marble beam
      for (const p of particles) {
        const driftX = ((0.38 + ((p.x * 0.65 + t * 0.11) % 0.62)) % 1 + 1) % 1;
        const driftY = ((0.22 + p.y * 0.52 + Math.sin(t * 1.6 + p.phase) * 0.03) % 1 + 1) % 1;
        const rad = p.r * (w / 1280);
        ctx.beginPath();
        ctx.arc(driftX * w, driftY * h, rad * 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${p.alpha * 0.24})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(driftX * w, driftY * h, rad * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 247, 250, ${p.alpha * 0.85})`;
        ctx.fill();
      }
    };

    const drawSteam = (w: number, h: number, t: number) => {
      // Rising thermal steam wisps above the laundry press
      for (let i = 0; i < 8; i += 1) {
        const progress = ((t * 0.22 + i * 0.14) % 1 + 1) % 1;
        const sx = w * (0.33 + Math.sin(progress * 4 + i) * 0.035 + (i % 3) * 0.035);
        const sy = h * (0.48 - progress * 0.34);
        const radius = w * (0.045 + progress * 0.045);
        const fade = Math.sin(progress * Math.PI);
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${0.13 * fade})`;
        ctx.fill();
      }

      for (const p of particles) {
        const py = ((0.55 - ((t * 0.15 + p.y) % 0.5)) % 1 + 1) % 1;
        const px = ((0.28 + p.x * 0.26 + Math.sin(t + p.phase) * 0.025) % 1 + 1) % 1;
        ctx.beginPath();
        ctx.arc(px * w, py * h, p.r * 0.9 * (w / 1280), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 249, 255, ${p.alpha * 0.45})`;
        ctx.fill();
      }
    };

    const drawBreeze = (w: number, h: number, t: number) => {
      // Sunlit turquoise ocean glints on the left sea horizon + gentle terrace air shimmer
      for (let i = 0; i < 14; i += 1) {
        const gx = w * (0.04 + (i % 5) * 0.085 + Math.sin(t * 0.8 + i) * 0.015);
        const gy = h * (0.24 + Math.floor(i / 5) * 0.055);
        const alpha = 0.24 + 0.24 * Math.sin(t * 2.4 + i * 1.1);
        ctx.beginPath();
        ctx.ellipse(gx, gy, w * 0.02, Math.max(1.2, h * 0.0026), 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 247, 250, ${Math.max(0, alpha)})`;
        ctx.fill();
      }

      for (const p of particles) {
        const px = ((p.x * 0.9 + t * 0.045) % 1 + 1) % 1;
        const py = ((0.18 + p.y * 0.65 + Math.sin(t * 1.2 + p.phase) * 0.025) % 1 + 1) % 1;
        ctx.beginPath();
        ctx.arc(px * w, py * h, p.r * 0.65 * (w / 1280), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.42})`;
        ctx.fill();
      }
    };

    const drawTwilight = (w: number, h: number, t: number) => {
      // Ocean wave glints on left twilight glass + warm bedside breathing glow on right
      for (let i = 0; i < 12; i += 1) {
        const gx = w * (0.06 + (i % 4) * 0.08 + Math.sin(t * 0.9 + i) * 0.015);
        const gy = h * (0.38 + Math.floor(i / 4) * 0.06);
        const alpha = 0.22 + 0.22 * Math.sin(t * 2.1 + i * 1.3);
        ctx.beginPath();
        ctx.ellipse(gx, gy, w * 0.022, Math.max(1.2, h * 0.0028), 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${Math.max(0, alpha)})`;
        ctx.fill();
      }

      const lampAlpha = 0.14 + 0.06 * Math.sin(t * 1.4);
      const lampGlow = ctx.createRadialGradient(w * 0.92, h * 0.68, 0, w * 0.92, h * 0.68, w * 0.2);
      lampGlow.addColorStop(0, `rgba(253, 186, 116, ${lampAlpha})`);
      lampGlow.addColorStop(1, 'rgba(253, 186, 116, 0)');
      ctx.fillStyle = lampGlow;
      ctx.fillRect(w * 0.7, h * 0.4, w * 0.3, h * 0.6);
    };

    const tick = (now: number) => {
      if (!prefersReducedMotion && lastDraw > 0 && now - lastDraw < 32) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;

      syncSize();
      const dt = Math.min(0.06, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      const dur = durationRef.current || 8;
      if (isPlayingRef.current && !prefersReducedMotion) {
        elapsedRef.current = (elapsedRef.current + dt) % dur;
        if (now - lastReport > 220) {
          lastReport = now;
          onProgressRef.current?.(elapsedRef.current);
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        const t = elapsedRef.current;
        if (effect === 'caustics') drawCaustics(w, h, t);
        else if (effect === 'mist') drawMist(w, h, t);
        else if (effect === 'steam') drawSteam(w, h, t);
        else if (effect === 'breeze') drawBreeze(w, h, t);
        else drawTwilight(w, h, t);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    syncSize();
    if (prefersReducedMotion) {
      tick(performance.now());
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => syncSize());
    observer.observe(canvas);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [effect]);

  return (
    <canvas
      ref={canvasRef}
      data-testid={`video-overlay-${effect}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
