// Everything personal lives in this file. Edit it first.
// Texts that change with the language (greeting, title, menu names...) are in content/ui.js.
// Links still containing YOUR_... are hidden on the site and listed as a warning at build time.

const site = {
  name: 'Mehmet Cem Asutay',

  // Address of the live site (used for the sitemap and link previews).
  // Change to 'https://mehmetcemasutay.com' once the domain is connected.
  url: 'https://cemfly.github.io',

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
    map: true, // contour map of Medetsiz behind the page (public/medetsiz.svg)
  },

  credit: { href: 'https://onur.dev' },
};

// Sidebar menu. Remove a line to hide a page from the menu.
// `key` is the menu name in content/ui.js (nav section).
export const nav = [
  { href: '/', key: 'home', icon: 'home' },
  { href: '/about/', key: 'about', icon: 'user' },
  { href: '/milestones/', key: 'milestones', icon: 'signpost' },
  { href: '/notebook/', key: 'notebook', icon: 'notebook' },
  { href: '/thoughts/', key: 'thoughts', icon: 'thoughts' },
  { href: '/projects/', key: 'projects', icon: 'code' },
  { href: '/publications/', key: 'publications', icon: 'book' },
  { href: '/hobbies/', key: 'hobbies', icon: 'mountain' },
];

export const socials = site.socials.filter((s) => s.href && !s.href.includes('YOUR_'));

export default site;
