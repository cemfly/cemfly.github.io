import { readMarkdown } from '@/lib/content';
import { Markdown, PageHeader, Sheet } from '@/components/ui';

export const metadata = { title: 'About me' };

export default function About() {
  const about = readMarkdown('about.md');
  return (
    <>
      <PageHeader title="About me" />
      <Sheet>
        <Markdown html={about.html} />
      </Sheet>
    </>
  );
}
