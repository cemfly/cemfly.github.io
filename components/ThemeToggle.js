'use client';

import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ label }) {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {}
  };

  return (
    <button type="button" onClick={toggle} aria-label={label} className="btn-secondary">
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.75} />
      <Sun className="hidden size-[18px] dark:block" strokeWidth={1.75} />
    </button>
  );
}
