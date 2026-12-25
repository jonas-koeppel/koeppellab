# Koeppel Lab website

A static, single-page research lab website. It uses plain HTML, CSS, and JavaScript; there is no package installation, framework, build step, database, or application secret required to run it locally.

## Get a copy

Repository: <https://github.com/jonas-koeppel/koeppellab>

```sh
git clone https://github.com/jonas-koeppel/koeppellab.git
cd koeppellab
```

Cloning retrieves only changes that have been committed and pushed. Keep a separate copy of any uncommitted changes when moving between computers.

## Preview locally

From the project folder, with Python 3 installed:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

On Windows, use `py -3 -m http.server 8765 --bind 127.0.0.1` if `python3` is unavailable.

Open <http://127.0.0.1:8765/> in a browser. Keep the terminal running; press Ctrl+C to stop. If port 8765 is occupied, choose another port and use the same number in the address. A preview must be started again on the new computer; an old chat's localhost link is not a hosted website.

Opening `index.html` directly is also useful for a quick static look, but use the local server for checking links and behavior. Fonts load from Google Fonts; offline previews use fallback fonts.

## File map

| File or folder | Purpose |
| --- | --- |
| `index.html` | All page content, navigation, links, SEO and structured metadata |
| `styles.css` | Colors, typography, layout, responsive rules, focus and motion styles |
| `script.js` | Mobile menu, current-section navigation, header border, reveal effects |
| `assets/lab/` | Web copies of lab photos. Keep originals in the ignored `lab_photos/` folder. |
| `assets/resources/` | CytoFeather and T2T-HAP1 icons |
| `assets/publications/` | Figures for the selected papers |
| `assets/research/` | Chromosome illustration and three research diagrams |
| `assets/team/` | Portraits and social icons |
| `assets/team/Jonas_Koeppel_CV.pdf` | Replace this file to update the CV without changing the download link |
| `logo.svg`, `favicon-96.png` | Site icons |
| `CNAME` | Custom domain declaration: `koeppellab.com` |
| `robots.txt`, `sitemap.xml`, `google56637b36636d79ff.html` | Search discovery and ownership verification |

Use relative paths for local assets so previews and hosting under a subdirectory both work. Filenames are case-sensitive on many hosts. Preserve image dimensions, alternative text, and lazy loading when replacing images.

## Editing and checking

1. Inspect `git status --short` and existing changes before editing.
2. Update content in `index.html`, styling in `styles.css`, and interaction behavior in `script.js`.
3. When changing CSS or JavaScript, update the corresponding `?v=` value in `index.html` so returning visitors receive the new version.
4. Preview at desktop and phone widths. Check the menu, section links, publication and talk links, CytoFeather, email, and CV download.
5. Check keyboard focus, Escape to close the mobile menu, reduced motion, and content visibility with JavaScript disabled.
6. Run `git diff --check` and review `git diff` for unintended edits.

There is no checked-in automated test suite or build command. Do not describe source checks as browser testing.

## Publishing

This is an existing GitHub repository with a GitHub Pages-style custom domain declaration. No Sites configuration or deployment workflow is checked into this snapshot. Confirm the actual publishing source under the repository's **Settings → Pages**, and inspect its deployment status before assuming which branch or folder publishes the site.

Pushing to a configured publishing branch may update the public website. For an authorized release, commit only the intended files, push to the confirmed publishing source, then verify the deployed page and assets. Do not change hosting providers or domain settings as part of ordinary content maintenance.

GitHub write access and domain administration require the owner's access on the new computer. Authenticate there as needed; do not transfer passwords, tokens, or browser sessions in this repository.
