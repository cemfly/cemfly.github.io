import { notFound } from 'next/navigation';
import { projects } from '@/content/projects';
import { getProject } from '@/lib/content';
import { alternates, localize, pick, t } from '@/lib/i18n';
import { ProjectCard, ProjectView } from '@/components/Project';
import { PageHeader } from '@/components/ui';

// One route serves both /<lang>/projects/ (the list) and /<lang>/projects/<slug>/.
const PATH = '/projects/';
const visible = projects.filter((p) => !p.hidden);
const find = (slug) => (slug.length === 1 ? visible.find((p) => p.slug === slug[0]) : null);

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...visible.filter((p) => p.slug).map((p) => ({ slug: [p.slug] }))];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!slug?.length) return { title: t(lang, 'nav.projects'), alternates: alternates(lang, PATH) };
  const project = find(slug);
  if (!project) return {};
  const title = pick(project.title, lang);
  const { description } = getProject(lang, project.slug);
  return {
    title,
    description,
    alternates: alternates(lang, `${PATH}${project.slug}/`),
    openGraph: { title, description, type: 'article', images: project.share ? [{ url: project.share }] : undefined },
    twitter: { card: project.share ? 'summary_large_image' : 'summary' },
  };
}

export default async function Projects({ params }) {
  const { lang, slug } = await params;

  if (slug?.length) {
    const project = find(slug);
    if (!project) notFound();
    return <ProjectView lang={lang} project={project} page={getProject(lang, project.slug)} backHref={localize(lang, PATH)} />;
  }

  return (
    <>
      <PageHeader title={t(lang, 'nav.projects')} />
      <ul className="grid gap-4">
        {visible.map((p) => (
          <ProjectCard key={pick(p.title, 'en')} lang={lang} project={p} href={p.slug && localize(lang, `${PATH}${p.slug}/`)} />
        ))}
      </ul>
    </>
  );
}
