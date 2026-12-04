# AI for Librarians

A warm, practical beginner manual for small public and school librarians who are handling AI questions, program flyers, collection blurbs, and privacy worries — often alone, often between other desk duties.

This guide is written in plain English and built to be used, not admired. It pairs everyday AI habits with patron privacy, policy review, accessibility, and verification. It includes printable desk scripts, a program-planning worksheet, and a staff AI-use checklist.

Made by [Asdale Dynamics, LLC](https://dylanasdale.github.io) for the librarians who keep small libraries running.

## What's inside

| File | What it helps with |
| --- | --- |
| [docs/01-plain-english-ai.md](docs/01-plain-english-ai.md) | A one-minute explanation of AI, safe uses, and a steady prompt pattern |
| [docs/02-patron-privacy.md](docs/02-patron-privacy.md) | Redaction, the postcard rule, school records, vendor questions, incident steps |
| [docs/03-policy-review.md](docs/03-policy-review.md) | A one-page AI policy, review conversation, and adaptable model language |
| [docs/04-accessibility.md](docs/04-accessibility.md) | Plain language, flyer checks, alt text, contrast, and web habits |
| [docs/05-verification-habits.md](docs/05-verification-habits.md) | Two-source rule, lateral reading, citation checks, and a verification log |
| [docs/06-desk-scripts.md](docs/06-desk-scripts.md) | Word-for-word scripts for common patron and staff questions |
| [docs/07-program-planning-worksheet.md](docs/07-program-planning-worksheet.md) | A printable worksheet for planning an accessible program |
| [docs/08-staff-ai-checklist.md](docs/08-staff-ai-checklist.md) | A before/during/after checklist and incident quick card |

The `site/` folder contains a static HTML version of the whole manual, generated from the Markdown docs. It has no tracking, no accounts, and no external dependencies, so it works from a laptop or a thumb drive.

## Usage

Requirements: [Node.js](https://nodejs.org/) 18 or newer. No packages to install.

```bash
cd ai-for-librarians-guide
npm test
npm run build
python3 -m http.server 8000 --directory site
```

Then open http://localhost:8000 in a browser. You can also open `site/index.html` directly — the links are relative and work offline.

To read or print the Markdown source, open any file in `docs/`. To print a desk script, worksheet, or checklist, open its page in the site and use your browser's Print command; print styles are included.

`npm test` rebuilds the site, checks that every local link resolves, confirms the docs meet the content requirements, and verifies the license and README. It runs fully offline.

## Printing at the desk

- **Desk scripts:** `site/docs/06-desk-scripts.html`
- **Program worksheet:** `site/docs/07-program-planning-worksheet.html`
- **Staff checklist:** `site/docs/08-staff-ai-checklist.html`

Print in black and white if that is what you have. The pages use large text, strong contrast, and clear headings on purpose.

## A note on scope

This is practical beginner education, not legal advice. Privacy, records, and school rules vary by state and district. When a decision has legal consequences, check with your institution's counsel or privacy officer. The guide deliberately avoids patron data, secrets, API keys, and vendor endorsements.

## Contributing and local changes

The Markdown files in `docs/` are the source of truth. Edit them, then run:

```bash
npm run build
npm test
```

The build script is a small dependency-free Markdown renderer in `tools/build-site.mjs`. It supports the subset used here: headings, paragraphs, lists, blockquotes, tables, fenced code, links, bold, italic, and inline code.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
