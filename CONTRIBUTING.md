# Contributing

This repository holds the public website for Signal Peak Instruments, served by
GitHub Pages at <https://signalpeakinstruments.com>. **The repository is public:**
never commit confidential designs, pricing, customer information or credentials.

## Branching: GitHub Flow

`main` is always deployable. Every push to `main` goes live within a minute or two.

1. Update your local `main`:
   ```sh
   git switch main
   git pull
   ```
2. Create a short-lived branch named `<type>/<short-description>`:
   ```sh
   git switch -c feature/product-page-voltmeter
   ```
   | Prefix      | Use for                                   |
   |-------------|-------------------------------------------|
   | `feature/`  | New pages, sections or functionality      |
   | `fix/`      | Broken links, layout bugs, typos          |
   | `content/`  | Copy, product details, images             |
   | `chore/`    | Config, tooling, housekeeping             |
3. Commit in small, focused steps (see below) and push the branch:
   ```sh
   git push -u origin feature/product-page-voltmeter
   ```
4. Open a pull request into `main`. Check the pages locally, then have the other
   owner review when the change is significant.
5. **Squash and merge**, then delete the branch.

## Commit messages: Conventional Commits

Format: `<type>(<optional scope>): <summary>`

- Summary in the imperative mood, lower case, no trailing period, about 72
  characters or fewer: `add`, not `added` or `adds`.
- Add a body after a blank line when the *why* isn't obvious.

| Type       | Meaning                                         |
|------------|-------------------------------------------------|
| `feat`     | A new page, section or feature                  |
| `fix`      | A bug fix                                       |
| `content`  | Copy or media changes with no code change       |
| `style`    | Visual or CSS changes                           |
| `refactor` | Restructuring with no visible change            |
| `docs`     | README, CONTRIBUTING and other documentation    |
| `chore`    | Config, tooling, housekeeping                   |

Examples:

```
feat(products): add page for first bench instrument
fix(nav): close mobile menu on Escape
content(about): update founding story
style: tighten hero spacing on mobile
```

## Previewing locally

Pages use root-relative links (`/css/styles.css`), so open the site through a
local web server rather than double-clicking the HTML files. From the
repository folder:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Site structure

```
/                   Home (index.html)
/products/          Products overview
/about/             About
/contact/           Contact and quote requests
/404.html           Not-found page
/css/styles.css     All styles (design tokens at the top)
/js/main.js         Mobile menu and footer year
/images/brand/      Logo files (light and dark) and app icons
/images/social-preview.png  Image shown when the site is shared (1200x630)
/images/            Product images
favicon.ico, favicon.svg, apple-touch-icon.png, site.webmanifest  Browser icons
CNAME               Custom domain for GitHub Pages: do not delete
```

The header and footer are repeated in every page. When you change one, change
it in all pages. Once the site grows past a handful of pages, move to a static
site generator (such as Eleventy or Astro) so they live in one shared template.

## Adding a product

See the instructions in the comment at the top of the product grid in
`products/index.html`. Label unverified specifications as targets.

## Adding a product page with a 3D model

Product pages live at `/products/<slug>/index.html` (see
`products/dsub-9-breakout/` for the pattern). Each one has:

- **Images** in `/images/products/<slug>/`: `render-1600.jpg` (page and 3D
  poster), `render-800.jpg` (product card) and `social.jpg` (1200x630 link
  preview).
- **A 3D model** at `/products/<slug>/<slug>.glb`, shown with
  [`<model-viewer>`](https://modelviewer.dev), which is self-hosted at
  `/js/vendor/model-viewer.min.js` so no third-party servers are contacted.

To make the web GLB from a Fusion export (GLB preferred, OBJ/MTL also works):

```sh
cd tools/model-convert
npm install
node convert.mjs path/to/MODEL-SHELL.glb ../../products/<slug>/<slug>.glb
```

Fusion's own GLB export is several times larger than needed; the script merges
and compresses it without changing how it looks.
For dense models (lots of pins or fine detail), add `--simplify` before the
input path to drop detail too small to see; check the result in the viewer.

Keep GLB files under about 5 MB. Remember the model file is public: anyone can
download it.

Then add the page to `sitemap.xml` and link it from `products/index.html`.

