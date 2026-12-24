# ashleylyh.github.io

Source for my personal website: **[ashleylyh.github.io](https://ashleylyh.github.io)**

It covers my background, research and work experience, publications and projects. The blog at [ashleylyh.github.io/blog](https://ashleylyh.github.io/blog/) lives in its own repository and is linked from the menu.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com/) and [daisyUI](https://daisyui.com/), starting from the [Astrofy](https://github.com/manuelernestog/astrofy) template.

## Run locally

```bash
npm install
npm run dev        # live preview at http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build
```

Google Analytics only loads in the production build, so local previews aren't counted.

## Editing content

Almost everything on the site is Markdown under `src/content/`. The fields each collection accepts are defined, with comments, in `src/content/config.ts`.

| Folder | Shows up on | Notes |
| --- | --- | --- |
| `pages/home.md` | Home | Name, headline, intro text, `photo` |
| `pages/about.md` | About | Awards, certifications, skills, languages, interests |
| `education/` | About | One file per school; `endDate` left out means "Present" |
| `experience/` | Experience | One file per role; `section: activity` puts it under Leadership and activities; `pi` / `piUrl` add a linked supervisor line |
| `projects/` | Projects, Home | `featured: true` shows it on Home in rows of three; `dates` is when you worked on it (hidden while empty); `order` sets the position; `tags` create tag pages |
| `publications/` | Research, Home | `selected: true` marks a selected paper; `draft: true` hides it. Copy `_example-publication.md` (files starting with `_` are ignored) to add one |

Images go in `public/images/` (`icons/`, `projects/`, `publications/`) and are referenced as `/images/...`.

Experience entries and projects can have optional photos, shown as a small row that enlarges on click:

```yaml
photos:
  - src: /images/photos/itri-demo.jpg
    caption: Presenting the simulation platform at ITRI
```

Use web copies about 1600 px wide with the location data removed. Keep the originals in `photo-originals/`, which git ignores.

Site-wide settings are in `src/config.ts`: page title and description, `AUTHOR_NAMES` (my name is highlighted in publication author lists), `CONTACT_LINKS` (email, LinkedIn, GitHub, CV), and `GA_MEASUREMENT_ID`.

The menu is in `src/components/Header.astro`. Colours, page width and layout are in `src/styles/global.css`; fonts are in `tailwind.config.cjs`.

## Project structure

```
src/
├── components/      # header, footer, cards, timeline, publication item, head tags
├── content/         # all the Markdown content (see above)
├── layouts/         # BaseLayout wraps every page
├── lib/             # helpers that sort and group projects, publications, timeline
├── pages/           # routes: index, about, experience, publications, projects/
└── config.ts        # site-wide settings
public/              # static files served as-is (images, favicon, robots.txt)
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages, usually in under a minute.

## License

Code is under the MIT license (see `LICENSE`), inherited from the Astrofy template by Manuel Ernesto Garcia. The written content and images are my own.
