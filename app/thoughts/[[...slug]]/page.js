import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { getPosts } from '@/lib/content';
import { EmptyState, PageHeader, PostList, PostView } from '@/components/ui';

// One route serves both /thoughts/ (the list) and /thoughts/<post>/.
const COLLECTION = 'thoughts';
const TITLE = 'Thoughts';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...getPosts(COLLECTION).map((p) => ({ slug: [p.slug] }))];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!slug?.length) return { title: TITLE };
  const post = getPosts(COLLECTION).find((p) => p.slug === slug[0]);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function ThoughtsPage({ params }) {
  const { slug } = await params;
  const posts = getPosts(COLLECTION);

  if (slug?.length) {
    const post = slug.length === 1 ? posts.find((p) => p.slug === slug[0]) : null;
    if (!post) notFound();
    return <PostView post={post} backHref={`/${COLLECTION}/`} backLabel={TITLE} />;
  }

  return (
    <>
      <PageHeader title={TITLE} />
      {posts.length === 0 ? (
        <EmptyState icon={MessageCircle} title="No thoughts yet.">
          I&apos;m working on this page.
        </EmptyState>
      ) : (
        <PostList posts={posts} base={`/${COLLECTION}/`} />
      )}
    </>
  );
}
