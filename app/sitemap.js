import site, { nav } from '@/site.config';
import { getPosts } from '@/lib/content';
import { languages } from '@/lib/languages';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  const url = (lang, path) => `${base}/${lang}${path}`;

  const pages = languages.flatMap((l) =>
    nav.map((n) => ({
      url: url(l.code, n.href),
      alternates: { languages: Object.fromEntries(languages.map((o) => [o.code, url(o.code, n.href)])) },
    })),
  );
  const posts = languages.flatMap((l) =>
    ['notebook', 'thoughts'].flatMap((c) =>
      getPosts(l.code, c).map((p) => ({ url: url(l.code, `/${c}/${p.slug}/`), lastModified: p.date ?? undefined })),
    ),
  );
  return [...pages, ...posts];
}
