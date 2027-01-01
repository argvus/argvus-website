# Development

This document covers how to work on the ARGVUS website: the Astro and Starlight project that publishes the ARGVUS site and its documentation.

The project documentation (the pages about ARGVUS itself) is not stored here. Each ARGVUS project keeps its documentation in its own `docs/` folder, and this site reads and publishes it. See [Where the documentation comes from](#where-the-documentation-comes-from).

## Requirements

- Node.js 22 (the version used by the deploy workflow in `.github/workflows/deploy.yml`).
- npm, with the lockfile in the repository (`npm ci`).
- Git.
- Optional, for news translation: one of the CLIs OpenCode, Codex or Claude Code, installed and signed in with its own tool. See [Translate a news post](#translate-a-news-post).
- Optional, for news editing: an editor executable set in `news.editor` in `src/site-config.json`.

Node.js and npm versions are not pinned in `package.json`. The versions above are the ones the project's CI uses.

## Install and run

```sh
npm ci
npm run dev
```

`npm run dev` generates the documentation pages and the sidebar, removes version snapshots, and starts the Astro development server. `make serve` runs the same command.

To stop the development server, run:

```sh
npm run stop
```

## Build and preview

```sh
npm run build
npm run preview
```

`npm run build` runs these steps in order:

1. `generate`: runs `generate:docs` and `generate:sidebar`.
2. `check:links`: checks the internal links of the documentation.
3. `clean:versions`: removes generated version snapshots.
4. `astro build`: builds the site into `dist/`.
5. `create-sitemap-alias.mjs`: makes `dist/sitemap.xml` the sitemap file.
6. `finalize-version.mjs`: copies `version.json` to `dist/` and adds a script to `dist/404.html` that sends an address with an older documentation version (for example `/pt/0.1.0/docs/x/`) to the same page without the version.
7. `clean:versions`: removes version snapshots again.

`make build` runs `npm run build`. `make clean` removes `dist`, `node_modules` and `.jekyll-cache`.

### Broken links can fail the build

`check:links` checks every internal link in the loaded documentation and in the `link('...')` calls in `src/**/*.astro`. If any link points to a page that does not exist, the command exits with an error and the build stops. Each locale's documentation home (`/docs/`, `/pt/docs/`, and so on) counts as an existing page, because `generate:docs` serves the introduction page there.

Those documentation pages come from other ARGVUS repositories. A broken link there blocks this site's build until the link is fixed in the source repository. The deploy workflow runs the same build, so a broken link also stops the deployment. Run `npm run check:links` on its own to see the list of broken links.

## Commands

Run `npm run help` to list the npm scripts. Its descriptions are written in Portuguese.

| Command | What it does |
| --- | --- |
| `npm run dev` | Generates the documentation and sidebar, then starts the Astro development server. |
| `npm run stop` | Stops the Astro development server. |
| `npm run build` | Runs the full production build (see above). |
| `npm run preview` | Serves the last build in `dist/` locally. |
| `npm run generate` | Runs `generate:docs` and `generate:sidebar`. |
| `npm run generate:docs` | Writes the documentation pages to `src/content/docs/`. |
| `npm run generate:sidebar` | Writes `src/lib/generated-sidebar.mjs`. |
| `npm run check:links` | Checks the internal documentation links. |
| `npm run test:links` | Runs the tests of the link checker. |
| `npm run clean:versions` | Removes generated version snapshots. |
| `npm run update:version` | Updates `version.json` with the latest release of `argvus/argvus`. |
| `npm run test:version` | Runs the tests of the version scripts. |
| `npm run create:post` | Creates a news post in English. |
| `npm run edit:post` | Opens an English news post in the configured editor. |
| `npm run delete:post` | Deletes an English news post and its translations. |
| `npm run translate:posts` | Translates English news posts with a local CLI. |
| `npm run astro -- <args>` | Runs the Astro CLI with the given arguments. |

Makefile targets:

| Target | What it does |
| --- | --- |
| `make build` | Runs `npm run build`. |
| `make serve` | Runs `npm run dev`. |
| `make clean` | Removes `dist`, `node_modules` and `.jekyll-cache`. |
| `make push` | Commits all changes with `git add .` and a timestamp message, then pushes the current branch to every remote. |
| `make push-lease` | Same commit step as `make push`, then pushes with `--force-with-lease`. |
| `make branch:del <branch>` | Deletes the branch on every remote and locally. |

Warning: `make push` and `make push-lease` create a commit automatically, including every change in the working tree. Check `git status` before using them.

## Where the documentation comes from

The documentation sources are listed in `documentation` in `src/site-config.json`:

- `url_base` is `https://github.com/argvus`.
- Each entry in `projects` names a repository, the folder to read (`path`, always `docs`), the branch (`main`) and a label.
- The project marked `root: true` (`argvus`) is served without a project prefix. The others are served under their own project name.

The loader (`src/lib/documentation/loader.ts`) works like this:

- If the repository exists as a sibling checkout at `../../de/<repository>`, relative to the directory where the command runs, it is read from disk. Run the commands from the project root so this path resolves.
- Otherwise it is read from GitHub through `url_base`. If the `GITHUB_TOKEN` environment variable is set, it is sent as a bearer token. The deploy workflow does not set this variable; it always uses the local checkouts described in the Deployment section.
- Only `.md` files inside `docs/<locale>/` are read. A locale folder must be one of the locales in `src/lib/documentation/locales.ts`. Other folders, such as `internal`, are skipped with a warning.
- A project that has no `docs` folder, or that fails to load, is skipped with a warning. The build does not stop for it.

The generated pages go to `src/content/docs/`. That folder and the `src/content/docs/pt/` copy are regenerated by `npm run generate:docs`, which deletes their contents first. Do not edit them by hand. They are ignored by Git: `.gitignore` ignores `src/content/*` except `src/content/news/`.

The sidebar is generated by `npm run generate:sidebar` into `src/lib/generated-sidebar.mjs`. That file is tracked in Git, so regenerate it rather than editing it. The sidebar code has special handling for `user-guide` and `developer-guide` folder names, so pages placed in those folders are grouped in the sidebar. Other folder layouts are also loaded.

To change the documentation, edit the `docs/` folder of the project that owns the page, not this repository.

## News posts

English posts live in `src/content/news/<slug>.md`. Translations live in `src/content/news/<locale>/<slug>.md`. Post URLs are `/news/<slug>/` for English and `/news/<locale>/<slug>/` for other languages, for example `/news/pt-br/<slug>/`. The site also publishes a feed at `/news/feed.xml`.

### Create a post

```sh
npm run create:post
# Or pass the title directly:
npm run create:post -- "A New Release"
```

Without a title argument, the command asks for one. It stores the title in the front matter and creates a slug from it: lowercase, without accents, with spaces and punctuation changed to hyphens. It refuses to overwrite an existing post.

The front matter has an author name and an optional profile link:

```yaml
author:
  name: "Author Name"
  link: "https://example.com"
```

### Edit a post

```sh
npm run edit:post
```

The command lists English posts and opens the selected file in the editor set in `news.editor` in `src/site-config.json`, for example `"/usr/bin/vim"`. Enter `0` to cancel.

### Delete a post

```sh
npm run delete:post
```

Choose a post from the menu and enter `s` at the confirmation prompt. The English post and all its translations are removed. Enter `0` at the menu, or any answer other than `s` at the confirmation, to cancel without deleting files.

### Translate a news post

Run this from the project root in an interactive terminal:

```sh
npm run translate:posts
```

1. **Choose the English post.** The menu lists only posts that are missing at least one translation. Choose a number for one post, the last numbered option for all listed posts, or `0` to cancel. If every post is fully translated, the command exits without showing the menus.
2. **Choose a translation CLI.** The menu lists the CLIs it finds: OpenCode, Codex and Claude Code. If none is installed, the command stops and shows install links. Each CLI handles its own sign-in. This project does not call provider APIs directly and does not store credentials.
3. **Wait for the translations.** Each missing language is translated in turn and written to `src/content/news/<locale>/<slug>.md`. Existing translation files are skipped, so manual edits are kept. If a run stops, run the command again; the remaining languages are offered again.

The translated fields are `title`, `description` and the body. The author, date and tags are copied from the English source. Locale codes come from `src/lib/site-languages.json`: `pt-br`, `pt-pt`, `es`, `fr`, `it`, `zh`, `ja`, `de`, `ru`, `ko`, `hi`, `ar`, `bn`, `id`, `ur`, `vi` and `tr`.

The model used by each CLI is set under `news.translate` in `src/site-config.json`:

- OpenCode (`news.translate.opencode.MODEL`): `opencode/deepseek-v4.1-flash-free`
- Codex (`news.translate.codex.MODEL`): `gpt-6-luna`
- Claude Code (`news.translate.claude-code.MODEL`): `haiku`

OpenCode model IDs use the `provider/model` format. The configured model must be available to the account signed in to the selected CLI. These model IDs are the values set in the repository; this document does not check that they are available.

## Tests

| Test file | How to run it |
| --- | --- |
| `scripts/check-doc-links.test.ts` | `npm run test:links`. It loads the documentation, so it needs the sibling checkouts or GitHub access. |
| `scripts/version.test.ts` | `npm run test:version` |
| `scripts/institutional.test.ts` | `npx tsx --test scripts/institutional.test.ts` |
| `src/lib/documentation/locales.test.ts` | `npx tsx --test src/lib/documentation/locales.test.ts` |
| `src/lib/documentation/table-scroll.test.ts` | `npx tsx --test src/lib/documentation/table-scroll.test.ts` |

The tests use Node's built-in test runner. Tests with an npm script run with `npm run`; the others have no npm script, so run them with the command shown.

## Version snapshots

The site uses `starlight-versions`. The version list comes from `version.json`: the current version is labelled with its number, and the live version is labelled `Latest`. The build removes the generated version directories from `src/content/docs/` and from every locale folder inside it, and the version configuration files from `src/content/versions/`, both before and after the Astro build. Do not edit those generated directories as if they were the current source.

`version.json` holds the version the site shows. The deploy workflow sets it to the latest release of `argvus/argvus` (`npm run update:version`), but only when that release is newer. If the lookup fails, the value in the file is used, so the committed value is the fallback. The deploy does not commit the updated file back to the repository.

## Sitemap

`npm run build` leaves a single `dist/sitemap.xml` with the site's URLs. `src/public/robots.txt` points to `https://argvus.orbitbits.com/sitemap.xml`. `scripts/create-sitemap-alias.mjs` runs after the Astro build. If Astro wrote one `sitemap-N.xml` file, the script copies it to `dist/sitemap.xml`, then deletes the numbered file and Astro's `sitemap-index.xml`. If Astro wrote several numbered files, it copies `sitemap-index.xml` to `dist/sitemap.xml` instead, so the index that lists them is served under the same address. Astro splits the sitemap into several files only when a sitemap would exceed the protocol's limit of 50,000 URLs per file.

To register the sitemap, submit `https://argvus.orbitbits.com/sitemap.xml` to Google Search Console.

## Maintenance mode

Setting `"maintenance": true` in `src/site-config.json` makes the site middleware return a maintenance page for `GET` and `HEAD` requests. Static assets are not affected.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` of this repository, every hour at minute 17, and can also be started by hand. It does the following:

1. Checks out this repository at `web/argvus-website`.
2. Clones each repository listed in `documentation.projects` into `de/`, at the branch set in its `branch` field, with a shallow sparse clone of its `path` folder and of the `philosophy` folder (read by the Philosophy page). If a clone fails, the deployment stops.
3. Installs the dependencies with `npm ci`, runs `npm run update:version` (step "Use the latest ARGVUS version"), then runs `npm run build`. The build step does not receive `GITHUB_TOKEN`: the documentation is read from the clones on disk, not from the GitHub API, whose hourly limit is lower than the number of documentation files.
4. Publishes `dist/` to the `main` branch of `argvus/argvus.github.io` using a deploy key from the `DEPLOY_SSH_KEY` secret. Each deploy replaces the published files.

Documentation changes reach the site only after they are pushed to the branch named in `src/site-config.json`, which is `main` for every project. A push to another project does not start a site deployment by itself. To publish, push to `main` of this repository or start the workflow by hand.

The hourly run (the `check-release` job) compares the latest release of `argvus/argvus` with the version in `https://argvus.orbitbits.com/version.json`. It publishes only when the release is newer, so a new ARGVUS release reaches the site within about an hour. Pushes and manual runs always publish. No new token or secret is needed for this: the workflow uses the built-in `GITHUB_TOKEN`. GitHub disables scheduled workflows after 60 days without repository activity; enable the workflow again in the Actions tab when that happens.

## Other configuration

`src/site-config.json` also holds the home page effects and the contribution links. `src/lib/site-languages.json` lists the site's languages and is used by the translation script. The locale lists in `astro.config.mjs`, `src/lib/site-languages.json` and `src/lib/documentation/locales.ts` are separate and must be kept consistent by hand.
