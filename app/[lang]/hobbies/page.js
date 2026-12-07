import { Mountain } from 'lucide-react';
import { readMarkdown } from '@/lib/content';
import { alternates, t } from '@/lib/i18n';
import { EmptyState, Markdown, PageHeader, Sheet } from '@/components/ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang, 'nav.hobbies'), alternates: alternates(lang, '/hobbies/') };
}

export default async function Hobbies({ params }) {
  const { lang } = await params;
  const hobbies = readMarkdown(lang, 'hobbies.md');
  return (
    <>
      <PageHeader title={t(lang, 'nav.hobbies')} />
      {hobbies.empty ? (
        <EmptyState lang={lang} icon={Mountain} title={t(lang, 'nothingHere')} />
      ) : (
        <Sheet>
          <Markdown html={hobbies.html} />
        </Sheet>
      )}
    </>
  );
}
