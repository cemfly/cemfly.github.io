'use client';

import { useEffect, useRef } from 'react';

// Drifting particles joined by faint lines (same idea as the Quantis site),
// over a few soft, slowly moving light orbs that the glass panels blur.

const LINK = 140; // px: particles closer than this get a line
const REPEL = 100; // px: the cursor pushes particles away inside this radius

function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const get = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    dot: get('--dot', '71, 85, 105'),
    glow: get('--glow', '0, 113, 227'),
    line: get('--link-line', '0, 113, 227'),
    dotAlpha: parseFloat(get('--dot-alpha', '0.55')) || 0.55,
    lineAlpha: parseFloat(get('--line-alpha', '0.16')) || 0.16,
  };
}

export default function Background({ particles = true, orbs = true }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!particles) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: -9999, y: -9999 };
    let theme = readTheme();
    let stars = [];
    let W = 0;
    let H = 0;
    let raf = 0;
    let last = performance.now();

    function sizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      const count = Math.max(36, Math.min(170, Math.round((W * H) / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 18, // px per second
        vy: (Math.random() - 0.5) * 18,
        r: Math.random() * 1.6 + 0.5,
        a: Math.random() * 0.7 + 0.3,
        phase: Math.random() * Math.PI * 2,
        pulse: Math.random() * 1.2 + 0.6,
      }));
    }

    function step(dt) {
      for (const s of stars) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 0) s.x += W;
        else if (s.x > W) s.x -= W;
        if (s.y < 0) s.y += H;
        else if (s.y > H) s.y -= H;
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const d = Math.hypot(dx, dy);
        if (d < REPEL && d > 0.01) {
          const f = (REPEL - d) / REPEL;
          s.x -= (dx / d) * f * 120 * dt;
          s.y -= (dy / d) * f * 120 * dt;
        }
        s.phase += s.pulse * dt;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const { dot, glow, line, dotAlpha, lineAlpha } = theme;

      ctx.lineWidth = 0.6;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${line}, ${(1 - Math.sqrt(d2) / LINK) * lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const s of stars) {
        const r = s.r * (1 + 0.3 * Math.sin(s.phase));
        if (s.r > 1.3) {
          ctx.fillStyle = `rgba(${glow}, ${s.a * 0.25})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${dot}, ${s.a * dotAlpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        draw();
      } else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }

    let lastWidth = 0;
    const onResize = () => {
      sizeCanvas();
      // phones fire resize when the address bar hides; only reseed on real width changes
      if (Math.abs(W - lastWidth) > 40) {
        seed();
        lastWidth = W;
      }
      if (reduce.matches) draw();
    };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const observer = new MutationObserver(() => {
      theme = readTheme();
      if (reduce.matches) draw();
    });

    onResize();
    start();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    reduce.addEventListener('change', start);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      reduce.removeEventListener('change', start);
      observer.disconnect();
    };
  }, [particles]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {orbs && (
        <>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </>
      )}
      {particles && <canvas ref={ref} className="absolute inset-0" />}
    </div>
  );
}
