import Link from 'next/link';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { publications } from '@/content/publications';
import { alternates, localize, t } from '@/lib/i18n';
import { EmptyState, PageHeader, Sheet } from '@/components/ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang, 'nav.publications'), alternates: alternates(lang, '/publications/') };
}

export default async function Publications({ params }) {
  const { lang } = await params;
  return (
    <>
      <PageHeader title={t(lang, 'nav.publications')} />
      {publications.length === 0 ? (
        <EmptyState lang={lang} icon={FlaskConical} title={t(lang, 'noPublications')}>
          {t(lang, 'seeWork.before')}
          <Link href={localize(lang, '/projects/')} className="link">
            {t(lang, 'nav.projects')}
          </Link>
          {t(lang, 'seeWork.after')}
        </EmptyState>
      ) : (
        <Sheet className="px-2 py-2 md:px-3 md:py-3">
          <ul className="divide-y divide-line">
            {publications.map((p) => (
              <li key={p.title} className="px-4 py-4">
                <p className="font-semibold tracking-[-0.015em] text-ink">{p.title}</p>
                <p className="mt-1 text-[15px] text-body">{p.authors}</p>
                <p className="mt-0.5 text-[14px] italic text-faint">
                  {p.venue}
                  {p.year ? `, ${p.year}` : ''}
                </p>
                {p.href && (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="link mt-1.5 inline-flex items-center gap-1 text-[15px]">
                    {t(lang, 'read')} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </>
  );
}
