import site, { nav } from '@/site.config';
import { getPosts } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  const pages = nav.map((n) => ({ url: `${base}${n.href}` }));
  const posts = ['notebook', 'thoughts'].flatMap((c) =>
    getPosts(c).map((p) => ({ url: `${base}/${c}/${p.slug}/`, lastModified: p.date ?? undefined })),
  );
  return [...pages, ...posts];
}
