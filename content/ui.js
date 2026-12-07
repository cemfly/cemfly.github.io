// Every short text on the site, in all three languages side by side.
// Longer pages are Markdown files in content/en, content/tr and content/de.

export const ui = {
  greeting: { en: "Hello world! I'm Cem", tr: 'Merhaba dünya! Ben Cem', de: 'Hallo Welt! Ich bin Cem' },
  title: {
    en: 'Materials Science & Engineering Student',
    tr: 'Malzeme Bilimi ve Mühendisliği Öğrencisi',
    de: 'Student der Materialwissenschaft',
  },
  location: { en: 'Adana, Türkiye', tr: 'Adana, Türkiye', de: 'Adana, Türkei' },
  description: {
    en: 'Materials Science and Engineering student at ATÜ working on CdS thin-film photodetectors, embedded systems and machine vision.',
    tr: "ATÜ'de Malzeme Bilimi ve Mühendisliği öğrencisi. CdS ince film fotodedektörler, gömülü sistemler ve makine görüsü üzerine çalışıyorum.",
    de: 'Student der Materialwissenschaft und Werkstofftechnik an der ATÜ. Ich arbeite an CdS-Dünnschicht-Photodetektoren, eingebetteten Systemen und maschinellem Sehen.',
  },

  nav: {
    home: { en: 'Home', tr: 'Ana Sayfa', de: 'Start' },
    about: { en: 'About me', tr: 'Hakkımda', de: 'Über mich' },
    milestones: { en: 'Milestones', tr: 'Kilometre Taşları', de: 'Meilensteine' },
    notebook: { en: 'Notebook', tr: 'Defter', de: 'Notizbuch' },
    thoughts: { en: 'Thoughts', tr: 'Düşünceler', de: 'Gedanken' },
    projects: { en: 'Projects', tr: 'Projeler', de: 'Projekte' },
    publications: { en: 'Publications', tr: 'Yayınlar', de: 'Publikationen' },
    hobbies: { en: 'Hobbies', tr: 'Hobiler', de: 'Hobbys' },
  },

  follow: { en: 'Follow', tr: 'Takip et', de: 'Folgen' },
  contact: { en: 'Contact me', tr: 'İletişim', de: 'Kontakt' },
  emailMe: { en: 'E-mail me', tr: 'E-posta gönder', de: 'E-Mail schreiben' },
  seeProjects: { en: 'See my projects', tr: 'Projelerime bak', de: 'Meine Projekte' },
  allNotes: { en: 'All notes →', tr: 'Tüm notlar →', de: 'Alle Notizen →' },
  read: { en: 'Read', tr: 'Oku', de: 'Lesen' },
  credit: { en: 'Inspired by onur.dev', tr: "onur.dev'den ilham alındı", de: 'Inspiriert von onur.dev' },

  inProgress: { en: 'In progress', tr: 'Hazırlanıyor', de: 'In Arbeit' },
  workingOnIt: { en: "I'm working on this page.", tr: 'Bu sayfa üzerinde çalışıyorum.', de: 'Ich arbeite an dieser Seite.' },
  noNotes: { en: 'No notes yet.', tr: 'Henüz not yok.', de: 'Noch keine Notizen.' },
  noThoughts: { en: 'No thoughts yet.', tr: 'Henüz yazı yok.', de: 'Noch keine Gedanken.' },
  noMilestones: { en: 'No milestones yet.', tr: 'Henüz bir şey yok.', de: 'Noch keine Meilensteine.' },
  noPublications: { en: 'No publications yet.', tr: 'Henüz yayın yok.', de: 'Noch keine Publikationen.' },
  nothingHere: { en: 'Nothing here yet.', tr: 'Burada henüz bir şey yok.', de: 'Hier gibt es noch nichts.' },
  // "See what I'm working on in [Projects]."
  seeWork: {
    before: { en: "See what I'm working on in ", tr: 'Neler üzerinde çalıştığımı ', de: 'Woran ich gerade arbeite, steht unter ' },
    after: { en: '.', tr: ' sayfasında görebilirsin.', de: '.' },
  },

  mapNote: {
    place: { en: 'Map: Medetsiz, 3524 m', tr: 'Harita: Medetsiz, 3524 m', de: 'Karte: Medetsiz, 3524 m' },
    detail: {
      en: 'Bolkar Mountains · 50 m contours',
      tr: 'Bolkar Dağları · 50 m eş yükselti',
      de: 'Bolkar-Gebirge · 50-m-Höhenlinien',
    },
  },

  notFound: {
    text: { en: "This page isn't on the map.", tr: 'Bu sayfa haritada yok.', de: 'Diese Seite ist nicht auf der Karte.' },
    back: { en: 'Back home', tr: 'Ana sayfaya dön', de: 'Zur Startseite' },
  },

  a11y: {
    openMenu: { en: 'Open menu', tr: 'Menüyü aç', de: 'Menü öffnen' },
    closeMenu: { en: 'Close menu', tr: 'Menüyü kapat', de: 'Menü schließen' },
    theme: { en: 'Toggle dark mode', tr: 'Karanlık modu aç/kapat', de: 'Dunkelmodus umschalten' },
    language: { en: 'Language', tr: 'Dil', de: 'Sprache' },
  },
};
