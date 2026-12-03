import { notFound } from 'next/navigation';
import { NotebookPen } from 'lucide-react';
import { getPosts } from '@/lib/content';
import { EmptyState, PageHeader, PostList, PostView } from '@/components/ui';

// One route serves both /notebook/ (the list) and /notebook/<post>/.
// This keeps the static export working while there are no posts yet.
const COLLECTION = 'notebook';
const TITLE = 'Notebook';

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

export default async function NotebookPage({ params }) {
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
        <EmptyState icon={NotebookPen} title="First notes are on the way.">
          Notes from the lab bench, the workshop and the mountains.
        </EmptyState>
      ) : (
        <PostList posts={posts} base={`/${COLLECTION}/`} />
      )}
    </>
  );
}
