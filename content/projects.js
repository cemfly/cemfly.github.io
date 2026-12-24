// A text is { en, tr, de }, or one string if it's the same in all three.
// hidden: true takes a project off the site.
//
// For a project with its own page:
//   slug      name of the file in content/<lang>/projects/
//   image     on the card, 16:9 on white
//   share     link preview, 1200x630 jpg
//   compare   before/after slider, goes where <!-- compare --> is

export const projects = [
  {
    title: {
      en: 'Doped CdS thin films for self-powered photodetectors',
      tr: 'Kendinden beslemeli fotodedektörler için katkılı CdS ince filmler',
      de: 'Dotierte CdS-Dünnschichten für selbstversorgte Photodetektoren',
    },
    tag: { en: 'Research · ATÜ', tr: 'Araştırma · ATÜ', de: 'Forschung · ATÜ' },
    period: { en: 'Sep 2025 – present', tr: "Eylül 2025'ten beri", de: 'Sep. 2025 – heute' },
    description: {
      en: 'Na-, K- and Ca-doped CdS thin films grown by chemical bath deposition and characterized with XRD, UV-Vis and electrical measurements. I also built a temperature-control protocol for the bath and an XRD analysis pipeline (smoothing, sample-displacement correction, peak-significance testing).',
      tr: 'Na, K ve Ca katkılı CdS ince filmleri kimyasal banyoda büyütüyor, XRD, UV-Vis ve elektriksel ölçümlerle karakterize ediyorum. Banyonun sıcaklık kontrolü için bir protokol, XRD verileri için de bir analiz akışı hazırladım (yumuşatma, numune kayması düzeltmesi, pik anlamlılık testi).',
      de: 'Na-, K- und Ca-dotierte CdS-Dünnschichten, per chemischer Badabscheidung hergestellt und mit XRD, UV-Vis und elektrischen Messungen charakterisiert. Dazu habe ich ein Protokoll zur Temperaturregelung des Bads und eine XRD-Auswertung gebaut (Glättung, Korrektur der Probenverschiebung, Signifikanztest der Peaks).',
    },
    links: [],
  },
  {
    slug: 'nvg',
    image: '/projects/nvg/front.webp',
    share: '/projects/nvg/share.jpg',
    title: {
      en: 'Head-mounted digital night vision',
      tr: 'Kafaya takılan dijital gece görüş',
      de: 'Digitales Nachtsichtgerät für den Kopf',
    },
    tag: { en: 'Personal project', tr: 'Kişisel proje', de: 'Eigenes Projekt' },
    period: { en: 'Dec 2026 – present', tr: "Aralık 2026'dan beri", de: 'Dez. 2026 – heute' },
    description: {
      en: 'Night vision without an image intensifier tube. A Raspberry Pi lines up noisy frames from an F1.2 camera as the head moves, adds them together and shows the result on a small round display in front of the eye. The code, the 3D-printable body and the measurements are on GitHub.',
      tr: "Görüntü güçlendirici tüpü olmayan bir gece görüş cihazı. Raspberry Pi, F1.2 lensli kameradan gelen gürültülü kareleri kafa dönerken bile üst üste oturtup topluyor, sonucu gözün önündeki küçük yuvarlak ekrana veriyor. Kodu, 3D baskıya hazır gövdesi ve ölçümleri GitHub'da.",
      de: 'Nachtsicht ohne Bildverstärkerröhre. Ein Raspberry Pi legt die verrauschten Bilder einer F1.2-Kamera auch bei Kopfbewegung passend übereinander, summiert sie und zeigt das Ergebnis auf einem kleinen runden Display vor dem Auge. Code, 3D-druckbares Gehäuse und Messungen liegen auf GitHub.',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/cemfly/nvg' }],
    compare: {
      before: { src: '/projects/nvg/one-frame.webp', label: { en: 'One camera frame', tr: 'Kameradan tek kare', de: 'Ein Kamerabild' } },
      after: { src: '/projects/nvg/version-06.webp', label: { en: 'Version 0.6', tr: 'Sürüm 0.6', de: 'Version 0.6' } },
      caption: {
        en: 'Drag across the picture. The small upright shape at the lower right is a person walking.',
        tr: 'Çizgiyi sağa sola sürükle. Sağ altta dik duran küçük şey, yürüyen bir insan.',
        de: 'Über das Bild ziehen. Die kleine aufrechte Form unten rechts ist eine gehende Person.',
      },
    },
  },
  {
    title: { en: 'Multi-sensor UAV detection', tr: 'Çok sensörlü drone tespiti', de: 'Multisensor-Drohnenerkennung' },
    tag: { en: 'Personal project', tr: 'Kişisel proje', de: 'Eigenes Projekt' },
    period: { en: '2024 – present', tr: "2024'ten beri", de: '2024 – heute' },
    description: {
      en: 'A portable, modular drone detector with an AR helmet display, running machine vision on embedded hardware. Presented to my advisors at the ATÜ Faculty of Engineering.',
      tr: "AR kask ekranı olan, taşınabilir ve modüler bir drone tespit sistemi. Görüntü işleme gömülü donanımın üzerinde çalışıyor. ATÜ Mühendislik Fakültesi'ndeki danışman hocalarıma sundum.",
      de: 'Ein tragbarer, modularer Drohnendetektor mit AR-Helmdisplay; das maschinelle Sehen läuft auf Embedded-Hardware. Vorgestellt vor meinen Betreuern an der Ingenieurfakultät der ATÜ.',
    },
    links: [],
  },
  {
    title: 'Quantis',
    tag: { en: 'Software studio', tr: 'Yazılım stüdyosu', de: 'Softwarestudio' },
    period: { en: '2025 – present', tr: "2025'ten beri", de: '2025 – heute' },
    description: {
      en: 'My software studio for mobile and web apps. Right now: Rafla, an app that compares supermarket prices, and a few digital card games.',
      tr: "Mobil ve web uygulamaları yaptığım yazılım stüdyom. Şu sıralar market fiyatlarını karşılaştıran Rafla'yla ve birkaç dijital kart oyunuyla uğraşıyorum.",
      de: 'Mein Softwarestudio für Mobile- und Web-Apps. Aktuell: Rafla, eine App zum Vergleichen von Supermarktpreisen, und ein paar digitale Kartenspiele.',
    },
    links: [{ label: 'thequantis.com', href: 'https://thequantis.com/site/' }],
  },
  {
    title: {
      en: 'Microwave absorbers from industrial and agricultural waste',
      tr: 'Sanayi ve tarım atıklarından mikrodalga soğurucular',
      de: 'Mikrowellenabsorber aus Industrie- und Agrarabfällen',
    },
    tag: {
      en: 'TÜBİTAK 2209-A proposal · under review',
      tr: 'TÜBİTAK 2209-A başvurusu · değerlendirmede',
      de: 'TÜBİTAK-2209-A-Antrag · in Begutachtung',
    },
    description: {
      en: 'X-band absorber composites designed around waste-derived magnetic and carbon fillers.',
      tr: 'Atıktan elde edilen manyetik ve karbon dolgularla X-bandı için soğurucu kompozitler.',
      de: 'Absorberkomposite für das X-Band auf Basis magnetischer und kohlenstoffhaltiger Füllstoffe aus Abfällen.',
    },
    links: [],
  },
];
