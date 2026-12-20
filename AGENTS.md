# shcherban.de

Static website of a gynaecological practice in Berlin. Mostly edited by Claude Code on request, then pushed to `main`; GitHub Actions builds and deploys to GitHub Pages.

## Stack
- React Router 8 with `ssr: false` + `prerender: true`: every route becomes a real HTML file at build time (SEO). No server.
- Tailwind 4, shadcn/ui on Base UI (`components.json`, style `base-maia`). Theme colors and font live in `app/app.css`.
- pnpm. Check changes with `pnpm typecheck && pnpm build`.

## Where things live
- `app/routes.ts` – the page list. Paths mirror the old WordPress site. Each page is registered twice: German at `/<path>/`, English at `/en/<path>/`.
- `app/routes/**` – one file per page (two old service URLs reuse `krebsvorsorge.tsx`). Texts are written directly in JSX, both languages in the same file (`German()` / `English()` components or a `{ de, en }` object).
- `app/lib/practice.ts` – address, phone, opening hours, booking URL, navigation, `SITE_URL`.
- `app/lib/i18n.ts` – `useLang()`, `localizedPath()`; `app/lib/seo.ts` – `pageMeta()` for every route's `meta`.
- `app/lib/services.ts` – the services (title, teaser, icon) for the overview cards; each service also has its own page under `app/routes/leistungen/`.
- `app/components/` – header, footer, page layouts (`service-page.tsx`, `page-header.tsx`, `legal-article.tsx`), shared blocks (`service-cards.tsx`, `photo-gallery.tsx` incl. lightbox, `team-member.tsx`, `nameplate.tsx`, `opening-hours.tsx`, `doctolib-logo.tsx`), brand shapes (`brand.tsx`: logo diamond, star); `app/components/ui/` – shadcn components.
- `public/images/` – web-sized photos. `content/` – old texts as Markdown, reference only. `old-site/` – archive of the old site, local only and git-ignored (the repo is public).

## Rules
- Every text change goes into both languages. German is the original; English is a translation.
- Internal links always end with a slash (`/praxis/`) and go through `localizedPath(lang, ...)`.
- Domain: `SITE_URL` in `app/lib/practice.ts` and `public/CNAME` must match.
- Use `buttonVariants()` on `<a>`/`<Link>` for link-buttons instead of `<Button render>`.
- Don't promote the phone number: it appears only in the footer, on the Kontakt page and on the legal pages. Calls to action point to Doctolib booking or the Kontakt page.

## UI kit and design feedback (local only)
- `/ui-kit/` shows the design building blocks with lettered variants. The route exists only on the dev server (`app/routes.ts`), never in the published build.
- The dev server saves the owner's picks, comments and answers to `design/ui-kit-feedback.json` (`tooling/ui-kit-feedback.ts`). Read this file when asked to apply the UI-kit decisions.
- Ids: elements are `<category>.<letter>` (e.g. `eyebrow.B`); a comment target without a letter means the whole category; answers are keyed `<category>:<question id>`. A comment's `quote` is the text the owner selected on the page.
- Questions live in `app/components/ui-kit/questions.tsx`, the `live` / `partial` / `idea` status of every category in `app/components/ui-kit/status.ts` – update the status when decisions are applied.

## Codex workflow

- Work directly on `main` unless asked otherwise. Check Git status and fetch `origin/main` before editing. Fast-forward when safe and preserve local work.
- Use Node.js 22 and pnpm 10.17.0. In Cloud, prepend `/workspace/tools/node_modules/.bin` to PATH if the pinned tools are installed there. Install dependencies with `pnpm install --frozen-lockfile`.
- For previews, reuse the project server or use the Cloud Start skill to start it on port 3000. Show the site in the shared Cloud Desktop and verify `/` and `/en/` in a browser. Check desktop and mobile layouts after visual changes.
- A direct request to publish the website (“publish”, “deploy”, “go live”, “veröffentlichen” or equivalent) means commit the requested changes and push to `origin/main`. Setup, edits, previews and questions about publishing do not authorize a release.
- Before pushing, fetch again, review the diff and outgoing commits, and include only intended changes. Run `pnpm typecheck && pnpm build` on the final revision. Stop if checks fail. Never force-push.
- After pushing, monitor the Deploy to GitHub Pages workflow for that commit. Verify the live website, share its URL and report any checks that could not be completed.
