import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { PageHeader } from '@/components/ui';

export const metadata = { title: 'Projects' };

export default function Projects() {
  const visible = projects.filter((p) => !p.hidden);
  return (
    <>
      <PageHeader title="Projects" />
      <ul className="grid gap-4">
        {visible.map((p) => (
          <li key={p.title} className="glass rounded-[26px] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              {p.tag && <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-faint">{p.tag}</p>}
              {p.period && <p className="text-[13px] text-faint">{p.period}</p>}
            </div>
            <h2 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">{p.title}</h2>
            <p className="mt-2 text-[15px] leading-[23px] text-body">{p.description}</p>
            {p.links?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-4">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
                    {l.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
