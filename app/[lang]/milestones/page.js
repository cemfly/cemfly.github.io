import { Signpost } from 'lucide-react';
import { milestones } from '@/content/milestones';
import { alternates, pick, t } from '@/lib/i18n';
import { EmptyState, PageHeader, Sheet } from '@/components/ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: t(lang, 'nav.milestones'), alternates: alternates(lang, '/milestones/') };
}

export default async function Milestones({ params }) {
  const { lang } = await params;
  return (
    <>
      <PageHeader title={t(lang, 'nav.milestones')} />
      {milestones.length === 0 ? (
        <EmptyState lang={lang} icon={Signpost} title={t(lang, 'noMilestones')} />
      ) : (
        <Sheet>
          <ol className="ml-1.5 border-l border-line">
            {milestones.map((m) => (
              <li key={`${pick(m.date, 'en')}-${pick(m.title, 'en')}`} className="relative pb-8 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5.5px] top-[7px] size-[10px] rounded-full bg-dot-accent ring-4 ring-[var(--pill)]"
                />
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-faint">{pick(m.date, lang)}</p>
                <h2 className="mt-0.5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{pick(m.title, lang)}</h2>
                {m.description && <p className="mt-1 text-[15px] leading-[22px] text-body">{pick(m.description, lang)}</p>}
              </li>
            ))}
          </ol>
        </Sheet>
      )}
    </>
  );
}
