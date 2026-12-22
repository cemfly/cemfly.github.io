import site, { nav } from '@/site.config';
import { projects } from '@/content/projects';
import { getPosts } from '@/lib/content';
import { languages } from '@/lib/languages';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  const url = (lang, path) => `${base}/${lang}${path}`;

  const paths = [...nav.map((n) => n.href), ...projects.filter((p) => p.slug && !p.hidden).map((p) => `/projects/${p.slug}/`)];
  const pages = languages.flatMap((l) =>
    paths.map((path) => ({
      url: url(l.code, path),
      alternates: { languages: Object.fromEntries(languages.map((o) => [o.code, url(o.code, path)])) },
    })),
  );
  const posts = languages.flatMap((l) =>
    ['notebook', 'thoughts'].flatMap((c) =>
      getPosts(l.code, c).map((p) => ({ url: url(l.code, `/${c}/${p.slug}/`), lastModified: p.date ?? undefined })),
    ),
  );
  return [...pages, ...posts];
}
