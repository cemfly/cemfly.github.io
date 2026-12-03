import Link from 'next/link';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { publications } from '@/content/publications';
import { EmptyState, PageHeader, Sheet } from '@/components/ui';

export const metadata = { title: 'Publications' };

export default function Publications() {
  return (
    <>
      <PageHeader title="Publications" />
      {publications.length === 0 ? (
        <EmptyState icon={FlaskConical} title="Still in the chemical bath.">
          Good films grow ion by ion, and so do papers. Until the first one comes out, see what I&apos;m working on in{' '}
          <Link href="/projects/" className="link">
            Projects
          </Link>
          .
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
                    Read <ArrowUpRight className="size-3.5" />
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
