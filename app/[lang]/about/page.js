import { readMarkdown } from '@/lib/content';
import { alternates, t } from '@/lib/i18n';
import { Markdown, PageHeader, Sheet } from '@/components/ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang, 'nav.about'), alternates: alternates(lang, '/about/') };
}

export default async function About({ params }) {
  const { lang } = await params;
  const about = readMarkdown(lang, 'about.md');
  return (
    <>
      <PageHeader title={t(lang, 'nav.about')} />
      <Sheet>
        <Markdown html={about.html} />
      </Sheet>
    </>
  );
}
