'use client';

import { useState } from 'react';

// Two pictures of the same moment in one circle; drag (or use the arrow keys) to move the line between them.
export default function Compare({ before, after, caption }) {
  const [x, setX] = useState(50);
  return (
    <figure className="my-8">
      <div className="compare" style={{ '--x': `${x}%` }}>
        <img src={after.src} alt={after.label} />
        <img src={before.src} alt={before.label} className="compare-before" />
        <span className="compare-line" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          aria-label={`${before.label} / ${after.label}`}
        />
      </div>
      <div className="mx-auto mt-4 flex max-w-[440px] justify-between text-[14px] font-medium text-ink">
        <span>{before.label}</span>
        <span>{after.label}</span>
      </div>
      <figcaption className="mx-auto mt-1.5 max-w-[440px] text-[14px] leading-[21px] text-faint">{caption}</figcaption>
    </figure>
  );
}
