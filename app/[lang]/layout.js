import { notFound } from 'next/navigation';
import site from '@/site.config';
import Console from '@/components/Console';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import { alternates, isLang, languages, t } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const description = t(lang, 'description');
  return {
    title: { default: site.name, template: `%s · ${site.name}` },
    description,
    alternates: alternates(lang),
    openGraph: {
      title: site.name,
      description,
      siteName: site.name,
      type: 'website',
      locale: languages.find((l) => l.code === lang)?.locale.replace('-', '_'),
      images: [{ url: site.avatar }],
    },
    twitter: { card: 'summary' },
  };
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <div className="relative z-10">
      <Console lang={lang} email={site.email} />
      <Sidebar lang={lang} />
      <TopBar lang={lang} />
      <div className="flex min-h-dvh flex-col md:pl-[304px]">
        <main className="mx-auto w-full max-w-[720px] flex-1 px-5 pt-[104px] md:px-10 md:pt-[13vh]">{children}</main>
        <Footer lang={lang} />
      </div>
    </div>
  );
}
