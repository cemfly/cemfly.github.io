import Link from 'next/link';
import { ArrowRight, NotebookPen } from 'lucide-react';
import site from '@/site.config';
import { getPosts, readMarkdown } from '@/lib/content';
import { EmptyState, Markdown, PostList } from '@/components/ui';

export default function Home() {
  const intro = readMarkdown('home.md');
  const posts = getPosts('notebook').slice(0, 5);

  return (
    <>
      <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[48px]">
        {site.greeting}
      </h1>
      <Markdown html={intro.html} className="mt-6 text-[17px] leading-[1.65]" />
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/projects/" className="btn-primary">
          See my projects <ArrowRight className="size-4" />
        </Link>
        <Link href="/about/" className="glass-btn px-5">
          About me
        </Link>
      </div>

      <section className="mt-20">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="section-title">Notebook</h2>
          {posts.length > 0 && (
            <Link href="/notebook/" className="link text-[15px]">
              All notes →
            </Link>
          )}
        </div>
        {posts.length > 0 ? (
          <PostList posts={posts} base="/notebook/" />
        ) : (
          <EmptyState icon={NotebookPen} title="First notes are on the way.">
            Notes from the lab bench, the workshop and the mountains.
          </EmptyState>
        )}
      </section>
    </>
  );
}
