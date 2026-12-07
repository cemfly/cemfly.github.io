import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { FileText, Mail } from 'lucide-react';
import site from '@/site.config';
import { localize, t } from '@/lib/i18n';
import LanguageSwitch from './LanguageSwitch';
import MobileMenu from './MobileMenu';
import SidebarContent from './SidebarContent';
import ThemeToggle from './ThemeToggle';

// The CV button only appears once public/cv.pdf exists.
const hasCv = fs.existsSync(path.join(process.cwd(), 'public', 'cv.pdf'));

// Desktop: floating controls top-right. Phone: a glass bar across the top.
export default function TopBar({ lang }) {
  const theme = t(lang, 'a11y.theme');
  const languageLabel = t(lang, 'a11y.language');

  return (
    <>
      <div className="fixed right-6 top-5 z-20 hidden items-center gap-2.5 md:flex">
        <LanguageSwitch lang={lang} label={languageLabel} className="mr-1" />
        <ThemeToggle label={theme} />
        {hasCv && (
          <a href="/cv.pdf" target="_blank" rel="noopener" className="btn-secondary px-4">
            <FileText className="size-4" strokeWidth={1.75} />
            CV
          </a>
        )}
        {site.email && (
          <a href={`mailto:${site.email}`} className="btn-primary">
            {t(lang, 'contact')}
          </a>
        )}
      </div>

      <header className="glass fixed inset-x-3 top-3 z-30 flex h-[58px] items-center justify-between rounded-full px-2 md:hidden">
        <MobileMenu
          openLabel={t(lang, 'a11y.openMenu')}
          closeLabel={t(lang, 'a11y.closeMenu')}
          top={<LanguageSwitch lang={lang} label={languageLabel} className="-mt-3 mb-6" />}
        >
          <SidebarContent lang={lang} />
        </MobileMenu>
        <Link href={localize(lang)} className="flex items-center gap-2">
          <img src={site.avatar} alt="" width={30} height={30} className="size-[30px] rounded-full object-cover" />
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1.5">
          {site.email && (
            <a href={`mailto:${site.email}`} aria-label={t(lang, 'emailMe')} className="btn-secondary">
              <Mail className="size-[18px]" strokeWidth={1.75} />
            </a>
          )}
          <ThemeToggle label={theme} />
        </div>
      </header>
    </>
  );
}
