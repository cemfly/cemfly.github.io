import { Signpost } from 'lucide-react';
import { milestones } from '@/content/milestones';
import { EmptyState, PageHeader, Sheet } from '@/components/ui';

export const metadata = { title: 'Milestones' };

export default function Milestones() {
  return (
    <>
      <PageHeader title="Milestones" />
      {milestones.length === 0 ? (
        <EmptyState icon={Signpost} title="Timeline coming soon." />
      ) : (
        <Sheet>
          <ol className="ml-1.5 border-l border-line">
            {milestones.map((m) => (
              <li key={`${m.date}-${m.title}`} className="relative pb-8 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5.5px] top-[7px] size-[10px] rounded-full bg-dot-accent ring-4 ring-[var(--pill)]"
                />
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-faint">{m.date}</p>
                <h2 className="mt-0.5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{m.title}</h2>
                {m.description && <p className="mt-1 text-[15px] leading-[22px] text-body">{m.description}</p>}
              </li>
            ))}
          </ol>
        </Sheet>
      )}
    </>
  );
}
