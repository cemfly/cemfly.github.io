// Cards on the Projects page, in this order.
// links: [{ label: 'GitHub', href: 'https://github.com/...' }]
// hidden: true keeps a card in this file without showing it on the site.

export const projects = [
  {
    title: 'Doped CdS thin films for self-powered photodetectors',
    tag: 'Research · ATÜ',
    period: 'Sep 2025 – present',
    description:
      'Na-, K- and Ca-doped CdS thin films grown by chemical bath deposition and characterized with XRD, UV-Vis and electrical measurements. Along the way I built a temperature-control protocol for the bath and an XRD analysis pipeline: smoothing, sample-displacement correction and peak-significance testing.',
    links: [],
  },
  {
    title: 'Multi-sensor UAV detection',
    tag: 'Personal project',
    period: '2024 – present',
    description:
      'A portable, modular drone-detection system with an augmented-reality helmet-mounted display, built around an embedded machine-vision pipeline. Presented to my project advisors at the ATÜ Faculty of Engineering.',
    links: [],
  },
  {
    title: 'Quantis',
    tag: 'Software studio',
    period: '2025 – present',
    description:
      'My independent software venture for mobile and web products. The main focus right now is Rafla, a mobile app that compares supermarket prices, along with a few digital card games.',
    links: [{ label: 'thequantis.com', href: 'https://thequantis.com/site/' }],
  },
  {
    title: 'BUD',
    tag: 'Software',
    description:
      'A NotebookLM-style research assistant that answers questions from your own papers and notes using retrieval-augmented generation.',
    links: [],
  },
  {
    // Under review. Check with your advisor, then delete the `hidden` line to show it.
    title: 'Microwave absorbers from industrial and agricultural waste',
    tag: 'TÜBİTAK 2209-A proposal · under review',
    description: 'X-band absorber composites designed around waste-derived magnetic and carbon fillers.',
    links: [],
    hidden: true,
  },
];
