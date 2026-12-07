import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { FileText, Mail } from 'lucide-react';
import site from '@/site.config';
import MobileMenu from './MobileMenu';
import SidebarContent from './SidebarContent';
import ThemeToggle from './ThemeToggle';

// The CV button only appears once public/cv.pdf exists.
const hasCv = fs.existsSync(path.join(process.cwd(), 'public', 'cv.pdf'));

// Desktop: floating controls top-right. Phone: a glass bar across the top.
export default function TopBar() {
  return (
    <>
      <div className="fixed right-6 top-5 z-20 hidden items-center gap-2.5 md:flex">
        <ThemeToggle />
        {hasCv && (
          <a href="/cv.pdf" target="_blank" rel="noopener" className="btn-secondary px-4">
            <FileText className="size-4" strokeWidth={1.75} />
            CV
          </a>
        )}
        {site.email && (
          <a href={`mailto:${site.email}`} className="btn-primary">
            Contact me
          </a>
        )}
      </div>

      <header className="glass fixed inset-x-3 top-3 z-30 flex h-[58px] items-center justify-between rounded-full px-2 md:hidden">
        <MobileMenu>
          <SidebarContent />
        </MobileMenu>
        <Link href="/" className="flex items-center gap-2">
          <img src={site.avatar} alt="" width={30} height={30} className="size-[30px] rounded-full object-cover" />
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1.5">
          {site.email && (
            <a href={`mailto:${site.email}`} aria-label="E-mail me" className="btn-secondary">
              <Mail className="size-[18px]" strokeWidth={1.75} />
            </a>
          )}
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}
