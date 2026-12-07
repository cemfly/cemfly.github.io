'use client';

import { useEffect, useState } from 'react';
import { defaultLang, isLang, t } from '@/lib/i18n';

// Language from the address (/tr/...), then the saved choice, then the browser.
function guessLang() {
  const fromPath = window.location.pathname.split('/')[1];
  if (isLang(fromPath)) return fromPath;
  try {
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch {}
  const browser = (navigator.languages || [navigator.language]).map((l) => String(l).slice(0, 2).toLowerCase());
  return browser.find(isLang) ?? defaultLang;
}

export default function NotFoundText() {
  const [lang, setLang] = useState(defaultLang);

  useEffect(() => {
    setLang(guessLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <p className="mt-6 text-[17px]">{t(lang, 'notFound.text')}</p>
      <a href={`/${lang}/`} className="btn-primary mt-8">
        {t(lang, 'notFound.back')}
      </a>
    </>
  );
}
