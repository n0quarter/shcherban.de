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
- Display all telephone numbers, including emergency numbers, as plain text in both languages. Keep automatic phone detection disabled.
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
- Keep updates to Ganna brief and in plain language. Focus on what changed and what she needs to review.
- Offer a clear next step in Ganna’s language. After each preview, ask “Shall I publish this version?” so she can reply “yes” or describe more changes.
- After each website change, reuse the project server or use the Cloud Start skill on port 3000. Check the affected German and English pages in a browser, including desktop and mobile layouts for visual changes. Capture and inspect German desktop and mobile screenshots showing the change in context. Show both images directly in chat for review. Skip interactive preview links, Cloud Desktop and English screenshots unless requested.
- Wait for Ganna to approve the current preview. Clear approval or a direct request to publish that version authorizes committing and pushing it to `origin/main` without another confirmation. If she requests revisions, show the revised preview and wait for approval again. Setup, edits, preview requests and questions alone do not authorize publishing.
- Before pushing, fetch again and review all outgoing changes. Include only approved work. If upstream changes alter the reviewed result, show it again for approval. Run `pnpm typecheck && pnpm build` on the final revision. Stop if checks fail. Never force-push.
- Monitor the Deploy to GitHub Pages run for the pushed commit and note its duration. Open the affected pages on https://shcherban.de/ and verify the actual approved change in both languages. Capture, inspect and share fresh German desktop and mobile screenshots from the live site. If the previous version is still visible, retry while it updates. Report any unresolved issue plainly.
- Once verified, tell Ganna briefly what is live and link to the changed page. Offer further edits if needed, then wait for her next request.

## Seasonal notices

Ganna approved the single rounded banner in `app/components/holiday-notice.tsx` near the top of the home and contact pages. Keep the date emphasis, readable single column and equal space above and below. Adapt the artwork and bilingual text to each occasion. Use fir trees only for winter holidays.

When asked to remove the notice, comment out the imports and both `<HolidayNotice />` placements in `app/routes/home.tsx` and `app/routes/kontakt.tsx`. Keep the component for reuse. Update the dates, message and decorations before reactivating it.
