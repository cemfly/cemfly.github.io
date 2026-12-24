// Short texts. The long ones are in content/<lang>/*.md

export const ui = {
  greeting: { en: "Hello world! I'm Cem", tr: 'Merhaba dünya, ben Cem', de: 'Hallo Welt! Ich bin Cem' },
  title: {
    en: 'Materials Science & Engineering Student',
    tr: 'Malzeme Bilimi ve Mühendisliği Öğrencisi',
    de: 'Student der Materialwissenschaft',
  },
  location: { en: 'Adana, Türkiye', tr: 'Adana, Türkiye', de: 'Adana, Türkei' },
  description: {
    en: 'Materials Science and Engineering student at ATÜ working on CdS thin-film photodetectors, embedded systems and machine vision.',
    tr: "ATÜ'de Malzeme Bilimi ve Mühendisliği okuyorum. CdS ince film fotodedektörler, gömülü sistemler ve görüntü işleme üzerine çalışıyorum.",
    de: 'Student der Materialwissenschaft und Werkstofftechnik an der ATÜ. Ich arbeite an CdS-Dünnschicht-Photodetektoren, eingebetteten Systemen und maschinellem Sehen.',
  },

  nav: {
    home: { en: 'Home', tr: 'Ana Sayfa', de: 'Start' },
    about: { en: 'About me', tr: 'Hakkımda', de: 'Über mich' },
    milestones: { en: 'Milestones', tr: 'Dönüm Noktaları', de: 'Meilensteine' },
    notebook: { en: 'Notebook', tr: 'Notlar', de: 'Notizbuch' },
    thoughts: { en: 'Thoughts', tr: 'Yazılar', de: 'Gedanken' },
    projects: { en: 'Projects', tr: 'Projeler', de: 'Projekte' },
    publications: { en: 'Publications', tr: 'Yayınlar', de: 'Publikationen' },
    hobbies: { en: 'Hobbies', tr: 'Hobiler', de: 'Hobbys' },
  },

  follow: { en: 'Follow', tr: 'Takip et', de: 'Folgen' },
  contact: { en: 'Contact me', tr: 'Bana yaz', de: 'Kontakt' },
  emailMe: { en: 'E-mail me', tr: 'E-posta at', de: 'E-Mail schreiben' },
  seeProjects: { en: 'See my projects', tr: 'Projelerime bak', de: 'Meine Projekte' },
  allNotes: { en: 'All notes →', tr: 'Tüm notlar →', de: 'Alle Notizen →' },
  read: { en: 'Read', tr: 'Oku', de: 'Lesen' },
  credit: { en: 'Inspired by onur.dev', tr: 'İlham: onur.dev', de: 'Inspiriert von onur.dev' },

  inProgress: { en: 'In progress', tr: 'Hazırlanıyor', de: 'In Arbeit' },
  workingOnIt: { en: "I'm working on this page.", tr: 'Burası henüz boş, üzerinde çalışıyorum.', de: 'Ich arbeite an dieser Seite.' },
  noNotes: { en: 'No notes yet.', tr: 'Daha not yazmadım.', de: 'Noch keine Notizen.' },
  noThoughts: { en: 'No thoughts yet.', tr: 'Daha yazı yazmadım.', de: 'Noch keine Gedanken.' },
  noMilestones: { en: 'No milestones yet.', tr: 'Daha bir şey eklemedim.', de: 'Noch keine Meilensteine.' },
  noPublications: { en: 'No publications yet.', tr: 'Henüz yayınım yok.', de: 'Noch keine Publikationen.' },
  nothingHere: { en: 'Nothing here yet.', tr: 'Burada daha bir şey yok.', de: 'Hier gibt es noch nichts.' },
  seeWork: {
    before: { en: "See what I'm working on in ", tr: 'Şu an uğraştıklarım ', de: 'Woran ich gerade arbeite, steht unter ' },
    after: { en: '.', tr: ' sayfasında.', de: '.' },
  },

  mapNote: {
    place: { en: 'Map: Medetsiz, 3524 m', tr: 'Harita: Medetsiz, 3524 m', de: 'Karte: Medetsiz, 3524 m' },
    detail: {
      en: 'Bolkar Mountains · 50 m contours',
      tr: 'Bolkar Dağları · 50 metrede bir çizgi',
      de: 'Bolkar-Gebirge · 50-m-Höhenlinien',
    },
  },

  notFound: {
    text: { en: "This page isn't on the map.", tr: 'Bu sayfa haritada yok.', de: 'Diese Seite ist nicht auf der Karte.' },
    back: { en: 'Back home', tr: 'Ana sayfaya dön', de: 'Zur Startseite' },
  },

  // F12
  console: {
    hello: { en: 'What are you looking at, mate?', tr: 'Ne baktın cano?', de: 'Na, was guckst du?' },
    bug: {
      en: "If you found a bug, keep it between us. Or write to me and I'll fix it:",
      tr: 'Hata bulduysan aramızda kalsın. Ya da yaz, düzelteyim:',
      de: 'Fehler gefunden? Bleibt unter uns. Oder schreib mir, dann behebe ich ihn:',
    },
    hint: { en: 'Bored? Type cano()', tr: 'Canın sıkıldıysa cano() yaz', de: 'Langeweile? Tipp cano() ein' },
    jokes: {
      en: [
        'Still looking, mate?',
        'Nothing hidden here. The CdS is in the lab.',
        'Climbing Medetsiz was easier than centering a div.',
        'Break whatever you like, a refresh fixes it.',
        "That's enough. Go make some tea.",
      ],
      tr: [
        'Hâlâ mı bakıyorsun cano?',
        'Burada gizli bir şey yok. CdS de yok, o laboratuvarda.',
        "Medetsiz'e çıkmak bir div'i ortalamaktan kolaydı.",
        'Boz bozabildiğin kadar, sayfayı yenileyince düzeliyor.',
        'Tamam yeter, git bir çay koy.',
      ],
      de: [
        'Na, guckst du immer noch?',
        'Hier ist nichts versteckt. Das CdS liegt im Labor.',
        'Auf den Medetsiz zu steigen war leichter, als ein div zu zentrieren.',
        'Mach ruhig alles kaputt, Neuladen repariert es.',
        'So, reicht. Mach dir einen Tee.',
      ],
    },
  },

  a11y: {
    openMenu: { en: 'Open menu', tr: 'Menüyü aç', de: 'Menü öffnen' },
    closeMenu: { en: 'Close menu', tr: 'Menüyü kapat', de: 'Menü schließen' },
    theme: { en: 'Toggle dark mode', tr: 'Açık/koyu tema', de: 'Dunkelmodus umschalten' },
    language: { en: 'Language', tr: 'Dil', de: 'Sprache' },
  },
};
