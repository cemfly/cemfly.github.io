import { defaultLang, languages } from '@/lib/languages';

// "/" has no page of its own: it sends visitors on to their language.
// The choice made with the flags comes first, then the browser language, then English.
const codes = JSON.stringify(languages.map((l) => l.code));
const redirect = `(function(){var c=${codes},l;try{l=localStorage.getItem('lang')}catch(e){}if(c.indexOf(l)<0){l='${defaultLang}';var n=navigator.languages||[navigator.language];for(var i=0;i<n.length;i++){var s=String(n[i]||'').slice(0,2).toLowerCase();if(c.indexOf(s)>-1){l=s;break}}}location.replace('/'+l+'/')})();`;

export const metadata = {
  alternates: {
    canonical: `/${defaultLang}/`,
    languages: Object.fromEntries(languages.map((l) => [l.code, `/${l.code}/`])),
  },
};

export default function Root() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <noscript>
        <nav className="relative z-10 flex min-h-dvh items-center justify-center gap-6 text-[15px]">
          {languages.map((l) => (
            <a key={l.code} href={`/${l.code}/`} hrefLang={l.code} className="link">
              {l.name}
            </a>
          ))}
        </nav>
      </noscript>
    </>
  );
}
