'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { languages, stripLang } from '@/lib/languages';
import Flag from './Flag';

// Three flags with the language name under each. Clicking one opens the same page in that language.
export default function LanguageSwitch({ lang, label, className = '' }) {
  // the head script sets this on a full page load; keep it right after switching in place too
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  let rest = stripLang(usePathname() || '/');
  // a single note may not exist in the other language, so go to the list instead
  rest = rest.replace(/^\/(notebook|thoughts)\/[^/]+\/$/, '/$1/');

  const remember = (code) => {
    try {
      localStorage.setItem('lang', code);
    } catch {}
  };

  return (
    <nav aria-label={label} className={`flex items-start ${className}`}>
      {languages.map((l) => {
        const active = l.code === lang;
        return (
          <Link
            key={l.code}
            href={`/${l.code}${rest}`}
            hrefLang={l.code}
            lang={l.code}
            aria-current={active ? 'true' : undefined}
            onClick={() => remember(l.code)}
            className={`flex w-[58px] flex-col items-center gap-1 rounded-xl py-1 text-[11px] leading-none transition ${
              active ? 'font-semibold text-ink' : 'text-faint opacity-75 hover:text-ink hover:opacity-100'
            }`}
          >
            <Flag
              code={l.code}
              className={`h-[18px] w-[27px] rounded-[4px] shadow-[0_0_0_1px_var(--line)] ${
                active ? 'outline outline-2 outline-offset-2 outline-[var(--ink)]' : ''
              }`}
            />
            {l.name}
          </Link>
        );
      })}
    </nav>
  );
}
