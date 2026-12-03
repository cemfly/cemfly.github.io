import '@fontsource-variable/inter';
import './globals.css';

import site from '@/site.config';
import Background from '@/components/Background';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';

// Sets light/dark before the first paint: saved choice, otherwise the system setting.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    images: [{ url: site.avatar }],
  },
  twitter: { card: 'summary' },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f7' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans text-body antialiased">
        <Background particles={site.background?.particles} orbs={site.background?.orbs} />
        <div className="relative z-10">
          <Sidebar />
          <TopBar />
          <div className="flex min-h-dvh flex-col md:pl-[304px]">
            <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pt-[104px] md:px-10 md:pt-[13vh]">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
