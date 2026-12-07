import '@fontsource-variable/inter';
import './globals.css';

import site from '@/site.config';
import Background from '@/components/Background';
import { languages } from '@/lib/languages';

// Runs before the first paint: light/dark from the saved choice or the system setting,
// and <html lang> from the first part of the address (/tr/..., /de/...).
const codes = JSON.stringify(languages.map((l) => l.code));
const headScript = `(function(){var r=document.documentElement;try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;r.classList.toggle('dark',d);}catch(e){}var l=location.pathname.split('/')[1];if(${codes}.indexOf(l)>-1)r.lang=l;})();`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5f1' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

// The page chrome (sidebar, top bar, footer) lives in app/[lang]/layout.js.
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="min-h-dvh font-sans text-body antialiased">
        <Background map={site.background?.map} />
        {children}
      </body>
    </html>
  );
}
