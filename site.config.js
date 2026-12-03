// Everything personal lives in this file. Edit it first.
// Links still containing YOUR_... are hidden on the site and listed as a warning at build time.

const site = {
  name: 'Mehmet Cem Asutay',
  greeting: "Hello world! I'm Cem",
  title: 'Materials Science & Engineering Student',
  location: 'Adana, Türkiye',

  // Address of the live site (used for the sitemap and link previews).
  // Change to 'https://cemasutay.com' once the domain is connected.
  url: 'https://cemfly.github.io',
  description:
    'Materials Science and Engineering student at ATÜ working on CdS thin-film photodetectors, embedded systems and machine vision.',

  email: 'mehmetcemasutay@hotmail.com',
  avatar: '/avatar.jpg',

  // Sidebar "Follow" list, in this order.
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/YOUR_HANDLE' },
    { label: 'Spotify', href: 'https://open.spotify.com/user/YOUR_ID' },
    { label: 'GitHub', href: 'https://github.com/cemfly' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mehmet-cem-asutay-455621228/' },
  ],

  background: {
    contours: true, // slowly moving topographic lines
    orbs: true, // soft moving light behind the glass
  },

  credit: { label: 'Inspired by onur.dev', href: 'https://onur.dev' },
};

// Sidebar menu. Remove a line to hide a page from the menu.
export const nav = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/about/', label: 'About me', icon: 'user' },
  { href: '/milestones/', label: 'Milestones', icon: 'signpost' },
  { href: '/notebook/', label: 'Notebook', icon: 'notebook' },
  { href: '/thoughts/', label: 'Thoughts', icon: 'thoughts' },
  { href: '/projects/', label: 'Projects', icon: 'code' },
  { href: '/publications/', label: 'Publications', icon: 'book' },
  { href: '/hobbies/', label: 'Hobbies', icon: 'mountain' },
];

export const socials = site.socials.filter((s) => s.href && !s.href.includes('YOUR_'));

export default site;
