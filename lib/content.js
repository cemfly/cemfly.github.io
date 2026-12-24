import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked, marked } from 'marked';
import { defaultLang, languages } from './languages';

const root = path.join(process.cwd(), 'content');

export function readMarkdown(lang, file) {
  const full = path.join(root, lang, file);
  if (!fs.existsSync(full)) return { data: {}, html: '', empty: true };
  const { data, content } = matter(fs.readFileSync(full, 'utf8'));
  const text = content.trim();
  return { data, html: text ? marked.parse(text) : '', empty: !text };
}

// Newest first, without drafts and files starting with _
export function getPosts(lang, collection) {
  const dir = path.join(root, lang, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
      return {
        slug: f.replace(/\.md$/, ''),
        title: data.title ?? f.replace(/\.md$/, ''),
        date: data.date ? new Date(data.date) : null,
        description: data.description ?? '',
        draft: Boolean(data.draft),
        html: marked.parse(content.trim()),
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

// A paragraph with only pictures becomes a row, the alt text is the caption.
const projectMarkdown = new Marked({
  renderer: {
    paragraph({ tokens }) {
      const images = tokens.filter((t) => t.type === 'image');
      if (!images.length || !tokens.every((t) => t.type === 'image' || !t.raw.trim())) return false;
      const figures = images.map(
        ({ href, text }) =>
          `<figure><div class="plate"><img src="${href}" alt="${text}"></div><figcaption>${text}</figcaption></figure>`,
      );
      return `<div class="plates">${figures.join('')}</div>\n`;
    },
  },
});

// English if there is no translation
export function getProject(lang, slug) {
  const file = [lang, defaultLang].map((l) => path.join(root, l, 'projects', `${slug}.md`)).find((f) => fs.existsSync(f));
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { description: data.description ?? '', html: projectMarkdown.parse(content.trim()) };
}

export function formatDate(date, lang = 'en') {
  const locale = languages.find((l) => l.code === lang)?.locale ?? 'en-GB';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
