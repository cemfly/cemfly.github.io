import { ui } from '@/content/ui';
import { defaultLang, languages } from './languages';

export * from './languages';

// A text is either one string for every language or { en, tr, de }.
export function pick(text, lang) {
  if (text == null || typeof text !== 'object' || Array.isArray(text)) return text;
  return text[lang] ?? text[defaultLang];
}

// t('tr', 'nav.home') -> 'Ana Sayfa'
export function t(lang, key) {
  return pick(key.split('.').reduce((o, k) => o?.[k], ui), lang) ?? key;
}

// localize('tr', '/about/') -> '/tr/about/'
export const localize = (lang, path = '/') => `/${lang}${path}`;

// hreflang links for a page, used in metadata
export function alternates(lang, path = '/') {
  return {
    canonical: localize(lang, path),
    languages: Object.fromEntries(languages.map((l) => [l.code, localize(l.code, path)])),
  };
}
