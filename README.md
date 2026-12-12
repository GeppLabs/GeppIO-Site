# GeppIO website

The GeppIO product tour, Windows downloads, release archive and getting-started guides in English and Brazilian Portuguese.

## Local development

Use Node.js 22 or newer. No installation or package manager is required.

```sh
node build.mjs
node --test
python -m http.server 8080 --directory dist
```

Open http://localhost:8080/ or http://localhost:8080/pt-br/. Run the build again after changing the templates or static assets. Deploy only the contents of `dist/` with directory indexes enabled. Links also work under a project subdirectory. All pages have their own URLs and static HTML.

## Release data

The browser reads public releases from GeppLabs/GeppIO through the GitHub REST API. No key is required. The build uses a checked-in snapshot if the service is unavailable. Refresh it with `node refresh.mjs` before rebuilding. Never put a GitHub token in the client. Release text is rendered as text, and download destinations are limited to this project's GitHub URLs.

## Assets

Gepp is the GeppIO mascot. The workshop illustration was made for this site using the mascot as a reference. The interactive workbench is an illustration built with HTML and CSS. Inter is self-hosted under the SIL Open Font License, included in `site/assets/Inter-LICENSE.txt`.

## GitHub Pages

Publish the contents of `dist/` (including `.nojekyll`) to the root of the `gh-pages` branch. Keep the source on `main`. Rebuild and update the publishing branch after changes to templates or assets. App releases refresh directly from GitHub without a site rebuild.
