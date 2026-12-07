import { useId } from 'react';

// Small flag icons, drawn as SVG so they look the same everywhere
// (Windows doesn't show emoji flags).
export default function Flag({ code, className = '' }) {
  const id = `flag${useId().replace(/[^\w-]/g, '')}`;
  const props = {
    className,
    'aria-hidden': true,
    preserveAspectRatio: 'xMidYMid slice',
  };

  if (code === 'tr') {
    return (
      <svg viewBox="0 -30000 90000 60000" {...props}>
        <path fill="#e30a17" d="M0-30000h90000v60000H0z" />
        <path
          fill="#fff"
          d="m41750 0 13568-4408-8386 11541V-7133l8386 11541zm925 8021a15000 15000 0 1 1 0-16042 12000 12000 0 1 0 0 16042z"
        />
      </svg>
    );
  }

  if (code === 'de') {
    return (
      <svg viewBox="0 0 5 3" {...props}>
        <path fill="#000" d="M0 0h5v1H0z" />
        <path fill="#d00" d="M0 1h5v1H0z" />
        <path fill="#ffce00" d="M0 2h5v1H0z" />
      </svg>
    );
  }

  // United Kingdom
  return (
    <svg viewBox="0 0 60 30" {...props}>
      <clipPath id={`${id}t`}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path fill="#012169" d="M0 0h60v30H0z" />
      <path stroke="#fff" strokeWidth="6" d="m0 0 60 30m0-30L0 30" />
      <path stroke="#c8102e" strokeWidth="4" d="m0 0 60 30m0-30L0 30" clipPath={`url(#${id}t)`} />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#c8102e" strokeWidth="6" d="M30 0v30M0 15h60" />
    </svg>
  );
}
