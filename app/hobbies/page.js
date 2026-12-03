import { Mountain } from 'lucide-react';
import { readMarkdown } from '@/lib/content';
import { EmptyState, Markdown, PageHeader, Sheet } from '@/components/ui';

export const metadata = { title: 'Hobbies' };

export default function Hobbies() {
  const hobbies = readMarkdown('hobbies.md');
  return (
    <>
      <PageHeader title="Hobbies" />
      {hobbies.empty ? (
        <EmptyState icon={Mountain} title="Nothing here yet." />
      ) : (
        <Sheet>
          <Markdown html={hobbies.html} />
        </Sheet>
      )}
    </>
  );
}
