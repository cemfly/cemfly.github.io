import Link from 'next/link';
import { ArrowRight, NotebookPen } from 'lucide-react';
import { getPosts, readMarkdown } from '@/lib/content';
import { alternates, localize, t } from '@/lib/i18n';
import { EmptyState, Markdown, PostList } from '@/components/ui';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { alternates: alternates(lang) };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const intro = readMarkdown(lang, 'home.md');
  const posts = getPosts(lang, 'notebook').slice(0, 5);

  return (
    <>
      <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[48px]">
        {t(lang, 'greeting')}
      </h1>
      <Markdown html={intro.html} className="mt-6 text-[17px] leading-[1.65]" />
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href={localize(lang, '/projects/')} className="btn-primary">
          {t(lang, 'seeProjects')} <ArrowRight className="size-4" />
        </Link>
        <Link href={localize(lang, '/about/')} className="btn-secondary px-5">
          {t(lang, 'nav.about')}
        </Link>
      </div>

      <section className="mt-20">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="section-title">{t(lang, 'nav.notebook')}</h2>
          {posts.length > 0 && (
            <Link href={localize(lang, '/notebook/')} className="link text-[15px]">
              {t(lang, 'allNotes')}
            </Link>
          )}
        </div>
        {posts.length > 0 ? (
          <PostList lang={lang} posts={posts} base={localize(lang, '/notebook/')} />
        ) : (
          <EmptyState lang={lang} icon={NotebookPen} title={t(lang, 'noNotes')} />
        )}
      </section>
    </>
  );
}
