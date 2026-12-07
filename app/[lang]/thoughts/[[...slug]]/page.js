import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { getPosts } from '@/lib/content';
import { alternates, localize, t } from '@/lib/i18n';
import { EmptyState, PageHeader, PostList, PostView } from '@/components/ui';

// One route serves both /<lang>/thoughts/ (the list) and /<lang>/thoughts/<post>/.
const COLLECTION = 'thoughts';
const PATH = `/${COLLECTION}/`;

export const dynamicParams = false;

export function generateStaticParams({ params: { lang } }) {
  return [{ slug: [] }, ...getPosts(lang, COLLECTION).map((p) => ({ slug: [p.slug] }))];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!slug?.length) return { title: t(lang, 'nav.thoughts'), alternates: alternates(lang, PATH) };
  const post = getPosts(lang, COLLECTION).find((p) => p.slug === slug[0]);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function ThoughtsPage({ params }) {
  const { lang, slug } = await params;
  const posts = getPosts(lang, COLLECTION);
  const title = t(lang, 'nav.thoughts');

  if (slug?.length) {
    const post = slug.length === 1 ? posts.find((p) => p.slug === slug[0]) : null;
    if (!post) notFound();
    return <PostView lang={lang} post={post} backHref={localize(lang, PATH)} backLabel={title} />;
  }

  return (
    <>
      <PageHeader title={title} />
      {posts.length === 0 ? (
        <EmptyState lang={lang} icon={MessageCircle} title={t(lang, 'noThoughts')}>
          {t(lang, 'workingOnIt')}
        </EmptyState>
      ) : (
        <PostList lang={lang} posts={posts} base={localize(lang, PATH)} />
      )}
    </>
  );
}
