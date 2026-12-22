import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Compare from './Compare';
import { Markdown, Sheet } from './ui';
import { pick, t } from '@/lib/i18n';

function ExternalLinks({ links, lang }) {
  return links?.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[15px]">
      {pick(l.label, lang)}
      <ArrowUpRight className="size-3.5" />
    </a>
  ));
}

// A project on the Projects page. With a `slug` its title and picture lead to its own page.
export function ProjectCard({ lang, project: p, href }) {
  const title = pick(p.title, lang);
  return (
    <li className="card overflow-hidden rounded-[26px]">
      {p.image && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="plate block">
          <img src={p.image} alt="" className="aspect-[16/9] w-full object-cover" />
        </Link>
      )}
      <div className="p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          {p.tag && <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-faint">{pick(p.tag, lang)}</p>}
          {p.period && <p className="text-[13px] text-faint">{pick(p.period, lang)}</p>}
        </div>
        <h2 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
          {href ? (
            <Link href={href} className="transition-colors hover:text-link">
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        <p className="mt-2 text-[15px] leading-[23px] text-body">{pick(p.description, lang)}</p>
        {(href || p.links?.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-4">
            {href && (
              <Link href={href} className="link text-[15px]">
                {t(lang, 'read')}
              </Link>
            )}
            <ExternalLinks links={p.links} lang={lang} />
          </div>
        )}
      </div>
    </li>
  );
}

// The page of one project. `<!-- compare -->` in its Markdown file is where the comparison picture goes.
export function ProjectView({ lang, project: p, page, backHref }) {
  const [before, after] = page.html.split('<!-- compare -->');
  return (
    <article>
      <Link href={backHref} className="text-[15px] text-faint transition-colors hover:text-ink">
        ← {t(lang, 'nav.projects')}
      </Link>
      <h1 className="mt-4 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink md:text-[38px]">{pick(p.title, lang)}</h1>
      <div className="mt-2.5 flex flex-wrap items-baseline gap-x-5 gap-y-1">
        {p.period && <p className="text-[14px] text-faint">{pick(p.period, lang)}</p>}
        <ExternalLinks links={p.links} lang={lang} />
      </div>
      <Sheet className="mt-8">
        <Markdown html={before} />
        {after !== undefined && p.compare && (
          <Compare
            before={{ src: p.compare.before.src, label: pick(p.compare.before.label, lang) }}
            after={{ src: p.compare.after.src, label: pick(p.compare.after.label, lang) }}
            caption={pick(p.compare.caption, lang)}
          />
        )}
        {after !== undefined && <Markdown html={after} />}
      </Sheet>
    </article>
  );
}
