# Mehmet Cem Asutay

My personal site. Next.js (static export) and Tailwind CSS, in Turkish, English and German.

## Where things are

| What | File |
| --- | --- |
| Name, e-mail, social links | `site.config.js` |
| Greeting, menu, buttons, F12 jokes | `content/ui.js` |
| Home, about, hobbies | `content/<lang>/*.md` |
| Projects | `content/projects.js` |
| A project's own page | `content/<lang>/projects/*.md`, pictures in `public/projects/` |
| Milestones | `content/milestones.js` |
| Publications | `content/publications.js` |
| Notes, thoughts | `content/<lang>/notebook/*.md`, `content/<lang>/thoughts/*.md` |
| Photo | `public/avatar.jpg` |
| CV | `public/cv.pdf`, the button shows up by itself |
| Background map | `public/medetsiz.svg` |

New note: copy `content/en/notebook/_template.md`, the file name becomes the address. It only shows up in the language folder it's in.

## Run

Needs Node.js 20.9+.

```bash
npm install
npm run dev
```

## Publish

Every push to `main` builds the site and puts it on GitHub Pages.

To have it on my own server too, point the domain (`@` and `www`) at the server's IP, then run this there once:

```bash
curl -fsSLO https://raw.githubusercontent.com/cemfly/cemfly.github.io/main/server/setup.sh
sudo bash setup.sh example.com
```

It sets up Caddy (HTTPS included) and prints what to add on GitHub. After that a push updates the server as well.
