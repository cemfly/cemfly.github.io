// Cards on the Projects page, in this order.
// Texts can be written as { en, tr, de }, or as one plain string when they don't change.
// links: [{ label: 'GitHub', href: 'https://github.com/...' }]
// hidden: true keeps a card in this file without showing it on the site.
//
// A project can also have its own page:
//   slug: 'nvg'      -> /<lang>/projects/nvg/, written in content/<lang>/projects/nvg.md
//   image            picture on top of the card (16:9, white background)
//   share            picture shown when the page is shared (1200 x 630 JPG)
//   compare          two pictures with a sliding line, placed at <!-- compare --> in the .md file

export const projects = [
  {
    title: {
      en: 'Doped CdS thin films for self-powered photodetectors',
      tr: 'Kendinden beslemeli fotodedektörler için katkılı CdS ince filmler',
      de: 'Dotierte CdS-Dünnschichten für selbstversorgte Photodetektoren',
    },
    tag: { en: 'Research · ATÜ', tr: 'Araştırma · ATÜ', de: 'Forschung · ATÜ' },
    period: { en: 'Sep 2025 – present', tr: 'Eyl 2025 – devam ediyor', de: 'Sep. 2025 – heute' },
    description: {
      en: 'Na-, K- and Ca-doped CdS thin films grown by chemical bath deposition and characterized with XRD, UV-Vis and electrical measurements. I also built a temperature-control protocol for the bath and an XRD analysis pipeline (smoothing, sample-displacement correction, peak-significance testing).',
      tr: 'Kimyasal banyo biriktirme ile büyütülen ve XRD, UV-Vis ve elektriksel ölçümlerle karakterize edilen Na, K ve Ca katkılı CdS ince filmler. Banyo için bir sıcaklık kontrol protokolü ve bir XRD analiz akışı da kurdum (yumuşatma, numune kayma düzeltmesi, pik anlamlılık testi).',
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
    period: { en: 'Dec 2026 – present', tr: 'Ara 2026 – devam ediyor', de: 'Dez. 2026 – heute' },
    description: {
      en: 'Night vision without an image intensifier tube. A Raspberry Pi lines up noisy frames from an F1.2 camera as the head moves, adds them together and shows the result on a small round display in front of the eye. The code, the 3D-printable body and the measurements are on GitHub.',
      tr: 'Görüntü güçlendirici tüpü olmayan bir gece görüş cihazı. Raspberry Pi, F1.2 lensli kameradan gelen gürültülü kareleri kafa dönerken üst üste oturtup topluyor ve gözün önündeki küçük yuvarlak ekranda gösteriyor. Kod, 3D baskı gövde ve ölçümler GitHub’da.',
      de: 'Nachtsicht ohne Bildverstärkerröhre. Ein Raspberry Pi legt die verrauschten Bilder einer F1.2-Kamera auch bei Kopfbewegung passend übereinander, summiert sie und zeigt das Ergebnis auf einem kleinen runden Display vor dem Auge. Code, 3D-druckbares Gehäuse und Messungen liegen auf GitHub.',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/cemfly/nvg' }],
    compare: {
      before: { src: '/projects/nvg/one-frame.webp', label: { en: 'One camera frame', tr: 'Tek kamera karesi', de: 'Ein Kamerabild' } },
      after: { src: '/projects/nvg/version-06.webp', label: { en: 'Version 0.6', tr: 'Sürüm 0.6', de: 'Version 0.6' } },
      caption: {
        en: 'Drag across the picture. The small upright shape at the lower right is a person walking.',
        tr: 'Görüntünün üstünde sürükle. Sağ alttaki küçük dik şekil yürüyen bir kişi.',
        de: 'Über das Bild ziehen. Die kleine aufrechte Form unten rechts ist eine gehende Person.',
      },
    },
  },
  {
    title: { en: 'Multi-sensor UAV detection', tr: 'Çok sensörlü İHA tespiti', de: 'Multisensor-Drohnenerkennung' },
    tag: { en: 'Personal project', tr: 'Kişisel proje', de: 'Eigenes Projekt' },
    period: { en: '2024 – present', tr: '2024 – devam ediyor', de: '2024 – heute' },
    description: {
      en: 'A portable, modular drone detector with an AR helmet display, running machine vision on embedded hardware. Presented to my advisors at the ATÜ Faculty of Engineering.',
      tr: 'AR kask ekranlı, taşınabilir ve modüler bir drone tespit sistemi; makine görüsü gömülü donanımda çalışıyor. ATÜ Mühendislik Fakültesi’ndeki danışmanlarıma sundum.',
      de: 'Ein tragbarer, modularer Drohnendetektor mit AR-Helmdisplay; das maschinelle Sehen läuft auf Embedded-Hardware. Vorgestellt vor meinen Betreuern an der Ingenieurfakultät der ATÜ.',
    },
    links: [],
  },
  {
    title: 'Quantis',
    tag: { en: 'Software studio', tr: 'Yazılım stüdyosu', de: 'Softwarestudio' },
    period: { en: '2025 – present', tr: '2025 – devam ediyor', de: '2025 – heute' },
    description: {
      en: 'My software studio for mobile and web apps. Right now: Rafla, an app that compares supermarket prices, and a few digital card games.',
      tr: 'Mobil ve web uygulamaları için yazılım stüdyom. Şu an: süpermarket fiyatlarını karşılaştıran Rafla uygulaması ve birkaç dijital kart oyunu.',
      de: 'Mein Softwarestudio für Mobile- und Web-Apps. Aktuell: Rafla, eine App zum Vergleichen von Supermarktpreisen, und ein paar digitale Kartenspiele.',
    },
    links: [{ label: 'thequantis.com', href: 'https://thequantis.com/site/' }],
  },
  {
    title: {
      en: 'Microwave absorbers from industrial and agricultural waste',
      tr: 'Endüstriyel ve tarımsal atıklardan mikrodalga soğurucular',
      de: 'Mikrowellenabsorber aus Industrie- und Agrarabfällen',
    },
    tag: {
      en: 'TÜBİTAK 2209-A proposal · under review',
      tr: 'TÜBİTAK 2209-A önerisi · değerlendirmede',
      de: 'TÜBİTAK-2209-A-Antrag · in Begutachtung',
    },
    description: {
      en: 'X-band absorber composites designed around waste-derived magnetic and carbon fillers.',
      tr: 'Atıklardan elde edilen manyetik ve karbon dolgulara dayalı X-bant soğurucu kompozitler.',
      de: 'Absorberkomposite für das X-Band auf Basis magnetischer und kohlenstoffhaltiger Füllstoffe aus Abfällen.',
    },
    links: [],
  },
];
