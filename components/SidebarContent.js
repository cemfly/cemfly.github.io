import { ArrowUpRight, MapPin } from 'lucide-react';
import site, { nav, socials } from '@/site.config';
import { localize, t } from '@/lib/i18n';
import Nav from './Nav';

export default function SidebarContent({ lang }) {
  const items = nav.map((n) => ({ href: localize(lang, n.href), label: t(lang, `nav.${n.key}`), icon: n.icon }));

  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-center px-2 text-center">
        <img
          src={site.avatar}
          alt={site.name}
          width={108}
          height={108}
          className="size-[108px] rounded-full object-cover shadow-[0_8px_24px_rgba(0,0,0,0.18)] ring-[3px] ring-white/80 dark:ring-white/15"
        />
        <p className="mt-3.5 text-[17px] font-semibold tracking-[-0.022em] text-ink">{site.name}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-faint">{t(lang, 'title')}</p>
        <p className="mt-1 flex items-center gap-1 text-[12px] text-faint">
          <MapPin className="size-3" strokeWidth={2} />
          {t(lang, 'location')}
        </p>
      </div>

      <Nav items={items} home={localize(lang)} />

      {socials.length > 0 && (
        <div className="mt-6">
          <p className="px-3 pb-1.5 text-[12px] font-semibold text-faint">{t(lang, 'follow')}</p>
          <ul className="space-y-0.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="nav-item group justify-between">
                  <span>{s.label}</span>
                  <ArrowUpRight
                    className="size-4 opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-6 px-3 text-[11px] leading-snug text-faint">
        {t(lang, 'mapNote.place')}
        <br />
        {t(lang, 'mapNote.detail')}
      </p>
    </div>
  );
}
