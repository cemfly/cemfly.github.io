# Mehmet Cem Asutay — personal site

Next.js (static export) + Tailwind CSS, published to GitHub Pages by GitHub Actions on every push to `main`.

## Edit

| What | File |
| --- | --- |
| Name, e-mail, social links, background | `site.config.js` |
| Background map | `public/medetsiz.svg`, line colour in `--map-ink` (`app/globals.css`) |
| Home intro | `content/home.md` |
| About me | `content/about.md` |
| Hobbies | `content/hobbies.md` |
| Projects | `content/projects.js` |
| Milestones | `content/milestones.js` |
| Publications | `content/publications.js` |
| Notebook / Thoughts posts | `content/notebook/*.md`, `content/thoughts/*.md` |
| Photo | `public/avatar.jpg` |
| CV | `public/cv.pdf` (a "CV" button appears automatically) |

**New note:** open `content/notebook/hello-world.md`, write, and delete the `draft: true` line.
For more notes, copy `content/notebook/_template.md` to a new file; the file name becomes the URL.

Instagram and Spotify stay hidden until their `YOUR_...` placeholders in `site.config.js` are replaced with real links.

## Publish a change

```bash
git add .
git commit -m "Update site"
git push
```

GitHub rebuilds the site in about a minute (see the repo's **Actions** tab).
The workflow lives in `.github/workflows/deploy.yml`. First time only: repo → **Settings → Pages → Source** → **GitHub Actions**.

## Preview locally (optional, needs Node.js 20+)

```bash
npm install
npm run dev        # http://localhost:3000
```

## Custom domain (later)

At the registrar's DNS settings:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `cemfly.github.io` |

(On Cloudflare, set these records to **DNS only**.)

Then repo → **Settings → Pages → Custom domain** → enter the domain → Save, and tick **Enforce HTTPS** when it becomes available.
Finally change `url` in `site.config.js` to the new address.
