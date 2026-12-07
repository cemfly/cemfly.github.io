import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { languages } from './languages';

const root = path.join(process.cwd(), 'content');

// A Markdown page like content/tr/about.md. `empty` is true while it has no text yet.
export function readMarkdown(lang, file) {
  const full = path.join(root, lang, file);
  if (!fs.existsSync(full)) return { data: {}, html: '', empty: true };
  const { data, content } = matter(fs.readFileSync(full, 'utf8'));
  const text = content.trim();
  return { data, html: text ? marked.parse(text) : '', empty: !text };
}

// All posts in content/<lang>/<collection>/*.md, newest first.
// Files starting with "_" and posts with `draft: true` are skipped.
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

export function formatDate(date, lang = 'en') {
  const locale = languages.find((l) => l.code === lang)?.locale ?? 'en-GB';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
