'use client';

import { useEffect, useRef } from 'react';
import { createNoise3D } from '@/lib/noise';

// Topographic contour lines that slowly reshape themselves, over a few soft
// light orbs that the glass panels blur. The lines are traced with marching
// squares on a 3D noise field; the cursor raises a small hill they bend around,
// and on the 404 page the map sinks into a crater around the number.

const LEVELS = 17; // lines from the lowest to the highest point
const STEP = 0.09; // height difference between two lines
const MAJOR = 4; // every 4th line is stronger, like index contours on a map
const HILL = 170; // px: size of the bump under the cursor
const CELL = 11; // px: grid size, smaller is smoother but slower
const CRATER = 0.28; // crater radius, as a share of the shorter screen side

function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const get = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    from: get('--contour-1', '0, 113, 227'),
    via: get('--contour-2', '88, 86, 214'),
    to: get('--contour-3', '175, 82, 222'),
    alpha: parseFloat(get('--contour-alpha', '0.2')) || 0.2,
  };
}

export default function Background({ contours = true, orbs = true }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!contours) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const noise = createNoise3D();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hill = { x: 0, y: 0, tx: 0, ty: 0, size: 0, target: 0 };
    const crater = { el: null, x: 0, y: 0, size: 0 };
    let theme = readTheme();
    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    let scale = 1;
    let field = new Float32Array(0);
    let time = Math.random() * 100;
    let raf = 0;
    let last = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(W / CELL) + 1;
      rows = Math.ceil(H / CELL) + 1;
      field = new Float32Array(cols * rows);
      // based on width only, so the phone address bar sliding away doesn't rescale the map
      scale = 1 / Math.min(Math.max(W * 0.42, 320), 640);
    }

    function sample() {
      const z = time * 0.035;
      const drift = time * 0.006;
      const r2 = HILL * HILL;
      const craterR = Math.min(W, H) * CRATER;
      for (let j = 0; j < rows; j++) {
        const y = j * CELL;
        for (let i = 0; i < cols; i++) {
          const x = i * CELL;
          const nx = x * scale + drift;
          const ny = y * scale;
          let v = noise(nx, ny, z) * 0.85 + noise(nx * 2.3 + 7, ny * 2.3, z * 1.4) * 0.15;
          if (hill.size > 0.001) {
            const dx = x - hill.x;
            const dy = y - hill.y;
            v += hill.size * 0.42 * Math.exp(-(dx * dx + dy * dy) / r2);
          }
          if (crater.size > 0.001) {
            const d = Math.hypot(x - crater.x, y - crater.y) / craterR;
            // a deep bowl with a slightly raised rim
            v += crater.size * (0.4 * Math.exp(-((d - 1.1) ** 2) / 0.12) - 1.05 * Math.exp(-2 * d * d));
          }
          field[j * cols + i] = v;
        }
      }
    }

    // Marching squares: for every grid cell, add the piece of the line at
    // this height that passes through it.
    function trace(path, level) {
      const seg = (x1, y1, x2, y2) => {
        path.moveTo(x1, y1);
        path.lineTo(x2, y2);
      };
      for (let j = 0; j < rows - 1; j++) {
        const y = j * CELL;
        for (let i = 0; i < cols - 1; i++) {
          const o = j * cols + i;
          const a = field[o]; // top left
          const b = field[o + 1]; // top right
          const c = field[o + cols + 1]; // bottom right
          const d = field[o + cols]; // bottom left
          const id = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
          if (id === 0 || id === 15) continue;

          const x = i * CELL;
          const top = x + (CELL * (level - a)) / (b - a);
          const bottom = x + (CELL * (level - d)) / (c - d);
          const left = y + (CELL * (level - a)) / (d - a);
          const right = y + (CELL * (level - b)) / (c - b);
          switch (id) {
            case 1:
            case 14:
              seg(x, left, bottom, y + CELL);
              break;
            case 2:
            case 13:
              seg(bottom, y + CELL, x + CELL, right);
              break;
            case 3:
            case 12:
              seg(x, left, x + CELL, right);
              break;
            case 4:
            case 11:
              seg(top, y, x + CELL, right);
              break;
            case 6:
            case 9:
              seg(top, y, bottom, y + CELL);
              break;
            case 7:
            case 8:
              seg(x, left, top, y);
              break;
            case 5:
              seg(x, left, top, y);
              seg(bottom, y + CELL, x + CELL, right);
              break;
            case 10:
              seg(top, y, x + CELL, right);
              seg(x, left, bottom, y + CELL);
              break;
          }
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      sample();

      const { from, via, to } = theme;
      // phones put the text right on top of the lines, so keep them quieter there
      const alpha = W < 768 ? theme.alpha * 0.75 : theme.alpha;
      // the colour sweep turns slowly, about once every five minutes
      const turn = time * 0.02;
      const r = Math.hypot(W, H) / 2;
      const dx = Math.cos(turn) * r;
      const dy = Math.sin(turn) * r;
      const ink = ctx.createLinearGradient(W / 2 - dx, H / 2 - dy, W / 2 + dx, H / 2 + dy);
      ink.addColorStop(0, `rgb(${from})`);
      ink.addColorStop(0.5, `rgb(${via})`);
      ink.addColorStop(1, `rgb(${to})`);
      ctx.strokeStyle = ink;
      ctx.lineCap = 'round';

      for (let k = 0; k < LEVELS; k++) {
        const path = new Path2D();
        trace(path, (k - (LEVELS - 1) / 2) * STEP);
        // higher ground is drawn a little brighter, which gives the map some depth
        const a = alpha * (0.55 + (0.45 * k) / (LEVELS - 1));
        if (k % MAJOR === 0) {
          ctx.globalAlpha = a * 0.35;
          ctx.lineWidth = 4;
          ctx.stroke(path);
          ctx.globalAlpha = a * 1.9;
          ctx.lineWidth = 1.1;
        } else {
          ctx.globalAlpha = a;
          ctx.lineWidth = 0.7;
        }
        ctx.stroke(path);
      }
      ctx.globalAlpha = 1;
    }

    function follow(dt) {
      if (hill.size < 0.01) {
        hill.x = hill.tx;
        hill.y = hill.ty;
      }
      const ease = 1 - Math.exp(-dt * 5);
      hill.x += (hill.tx - hill.x) * ease;
      hill.y += (hill.ty - hill.y) * ease;
      hill.size += (hill.target - hill.size) * (1 - Math.exp(-dt * 2));
      placeCrater();
      crater.size += ((crater.el ? 1 : 0) - crater.size) * (1 - Math.exp(-dt * 0.9));
    }

    function placeCrater() {
      if (!crater.el) return;
      const r = crater.el.getBoundingClientRect();
      crater.x = r.left + r.width / 2;
      crater.y = r.top + r.height / 2;
    }

    // the 404 page marks its number with data-crater
    function findCrater() {
      const el = document.querySelector('[data-crater]');
      if (el === crater.el) return;
      crater.el = el;
      if (reduce.matches) {
        placeCrater();
        crater.size = el ? 1 : 0;
        draw();
      }
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      follow(dt);
      draw();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        hill.size = 0;
        placeCrater();
        crater.size = crater.el ? 1 : 0;
        draw();
      } else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }

    const onResize = () => {
      resize();
      if (reduce.matches) draw();
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      hill.tx = e.clientX;
      hill.ty = e.clientY;
      hill.target = 1;
    };
    const onLeave = () => {
      hill.target = 0;
    };
    const observer = new MutationObserver(() => {
      theme = readTheme();
      if (reduce.matches) draw();
    });
    const pages = new MutationObserver(findCrater);

    resize();
    findCrater();
    start();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    reduce.addEventListener('change', start);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    pages.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      reduce.removeEventListener('change', start);
      observer.disconnect();
      pages.disconnect();
    };
  }, [contours]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {orbs && (
        <>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </>
      )}
      {contours && <canvas ref={ref} className="absolute inset-0 size-full" />}
    </div>
  );
}
