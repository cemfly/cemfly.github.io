// Links with YOUR_ in them stay hidden.

const site = {
  name: 'Mehmet Cem Asutay',

  url: process.env.SITE_URL || 'https://cemfly.github.io',

  email: 'mehmetcemasutay@hotmail.com',
  avatar: '/avatar.jpg',

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/YOUR_HANDLE' },
    { label: 'Spotify', href: 'https://open.spotify.com/user/YOUR_ID' },
    { label: 'GitHub', href: 'https://github.com/cemfly' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mehmet-cem-asutay-455621228/' },
  ],

  background: {
    map: true,
  },

  credit: { href: 'https://onur.dev' },
};

// key: the name in content/ui.js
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
