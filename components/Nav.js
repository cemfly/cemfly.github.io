'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Code,
  House,
  MessageCircle,
  Mountain,
  NotebookPen,
  Signpost,
  Sparkles,
  User,
} from 'lucide-react';

const icons = {
  home: House,
  user: User,
  signpost: Signpost,
  notebook: NotebookPen,
  thoughts: MessageCircle,
  code: Code,
  book: BookOpen,
  mountain: Mountain,
  sparkles: Sparkles,
};

const clean = (p) => (p || '/').replace(/\/+$/, '') || '/';

export default function Nav({ items }) {
  const pathname = clean(usePathname());

  return (
    <nav className="mt-7" aria-label="Main">
      <ul className="space-y-0.5">
        {items.map((item) => {
          const href = clean(item.href);
          const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
          const Icon = icons[item.icon] ?? Sparkles;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-item ${active ? 'nav-item-active' : ''}`}
              >
                <Icon className="size-[18px] shrink-0" strokeWidth={active ? 2 : 1.75} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
