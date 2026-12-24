'use client';

import { useEffect } from 'react';
import { t } from '@/lib/i18n';

const mountain = String.raw`
            /\
           /  \        /\
      /\  /    \      /  \
     /  \/      \  /\/    \
    /            \/        \
    Medetsiz, 3524 m
`;

// A hello for whoever opens F12. The lines are in content/ui.js.
export default function Console({ lang, email }) {
  useEffect(() => {
    const hello = t(lang, 'console.hello');
    const jokes = t(lang, 'console.jokes');
    let i = 0;
    window.cano = () => jokes[i++ % jokes.length];

    console.log(`%c${hello}`, 'font: 700 34px system-ui, sans-serif');
    console.log(mountain);
    console.log(`${t(lang, 'console.bug')} ${email}\n${t(lang, 'console.hint')}`);

    let title;
    let timer;
    const onKey = (e) => {
      if (e.key !== 'F12' || document.title === hello) return;
      title = document.title;
      document.title = hello;
      timer = setTimeout(() => {
        if (document.title === hello) document.title = title;
      }, 3000);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, [lang, email]);

  return null;
}
