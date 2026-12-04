# STATUS

## What was built

A complete beginner manual, **AI for Librarians**, for solo and small-team public and school librarians. The project includes:

- Eight Markdown chapters in `docs/` (about 10,000 words total), covering plain-English AI, patron privacy, policy review, accessibility, verification habits, printable desk scripts, a program-planning worksheet, and a staff AI-use checklist.
- A dependency-free static site in `site/`, generated from the Markdown by `tools/build-site.mjs`. It has an index, one page per chapter, print styles, a skip link, labelled navigation, and no tracking or external assets.
- A README with a copy-paste Usage section, an `idea.md` quality-gate record, and an MIT `LICENSE`.
- An offline test suite using `node:test` that checks content length, stub markers, local Markdown links, generated HTML links, accessibility basics, the license line, and the README requirements.

## How to run it

```bash
cd ai-for-librarians-guide
npm test
npm run build
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. You can also open `site/index.html` directly; relative links work offline.

Read the Markdown sources in `docs/`. Print the desk scripts, worksheet, or checklist from their generated pages in `site/docs/`.

## Verification results

- `npm test` passes: **13 tests, 13 passed, 0 failed** (offline, Node 20).
- Word count: **10,001 words** across eight docs; all eight are over 500 words.
- Local Markdown links: all resolve.
- Generated site links and assets: all resolve, including the license from both the index and chapter pages.
- No `TODO`, `FIXME`, `TBD`, lorem ipsum, or "coming soon" text in the docs.
- No `.github/workflows` files.
- LICENSE contains the exact required line: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README credits Asdale Dynamics, LLC and includes the Usage commands.
- The site was built and inspected manually; no external network requests are used.

## Known gaps

- This is practical education, not legal advice. Privacy, records, and school rules vary by state and district.
- The guide does not name or endorse specific AI vendors, because products and privacy settings change quickly.
- The automated accessibility checks cover structure, language, skip links, and landmarks. They are not a substitute for a screen-reader audit or a full WCAG review.
- The build script is intentionally a small Markdown subset renderer. It supports the constructs used in this guide, not arbitrary Markdown.
- Content is written for a U.S. public/school library context, with FERPA mentioned as an example. Other regions should substitute their own records law.
- No analytics, accounts, remote repositories, or publishing steps are included by design.
