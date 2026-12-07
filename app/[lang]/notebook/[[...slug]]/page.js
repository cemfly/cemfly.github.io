import { notFound } from 'next/navigation';
import { NotebookPen } from 'lucide-react';
import { getPosts } from '@/lib/content';
import { alternates, localize, t } from '@/lib/i18n';
import { EmptyState, PageHeader, PostList, PostView } from '@/components/ui';

// One route serves both /<lang>/notebook/ (the list) and /<lang>/notebook/<post>/.
// This keeps the static export working while there are no posts yet.
const COLLECTION = 'notebook';
const PATH = `/${COLLECTION}/`;

export const dynamicParams = false;

export function generateStaticParams({ params: { lang } }) {
  return [{ slug: [] }, ...getPosts(lang, COLLECTION).map((p) => ({ slug: [p.slug] }))];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!slug?.length) return { title: t(lang, 'nav.notebook'), alternates: alternates(lang, PATH) };
  const post = getPosts(lang, COLLECTION).find((p) => p.slug === slug[0]);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function NotebookPage({ params }) {
  const { lang, slug } = await params;
  const posts = getPosts(lang, COLLECTION);
  const title = t(lang, 'nav.notebook');

  if (slug?.length) {
    const post = slug.length === 1 ? posts.find((p) => p.slug === slug[0]) : null;
    if (!post) notFound();
    return <PostView lang={lang} post={post} backHref={localize(lang, PATH)} backLabel={title} />;
  }

  return (
    <>
      <PageHeader title={title} />
      {posts.length === 0 ? (
        <EmptyState lang={lang} icon={NotebookPen} title={t(lang, 'noNotes')}>
          {t(lang, 'workingOnIt')}
        </EmptyState>
      ) : (
        <PostList lang={lang} posts={posts} base={localize(lang, PATH)} />
      )}
    </>
  );
}
