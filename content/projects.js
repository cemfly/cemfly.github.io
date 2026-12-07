// Cards on the Projects page, in this order.
// Texts can be written as { en, tr, de }, or as one plain string when they don't change.
// links: [{ label: 'GitHub', href: 'https://github.com/...' }]
// hidden: true keeps a card in this file without showing it on the site.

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
