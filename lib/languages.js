// Languages the site is published in, in the order the flags appear.
export const languages = [
  { code: 'tr', name: 'Türkçe', locale: 'tr-TR' },
  { code: 'en', name: 'English', locale: 'en-GB' },
  { code: 'de', name: 'Deutsch', locale: 'de-DE' },
];

// Used when a text is missing in a language, and for visitors whose browser language isn't listed.
export const defaultLang = 'en';

export const isLang = (code) => languages.some((l) => l.code === code);

// '/tr/about/' -> '/about/'
export const stripLang = (pathname = '/') =>
  pathname.replace(new RegExp(`^/(${languages.map((l) => l.code).join('|')})(?=/|$)`), '') || '/';
