#!/usr/bin/env node
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

const SITE_TITLE = "AI for Librarians";
const SITE_TAGLINE =
  "A friendly, tested manual for small public and school librarians handling AI questions, privacy worries, and everyday desk work.";

const CHAPTERS = [
  {
    file: "01-plain-english-ai.md",
    label: "Plain-English AI",
    blurb: "A one-minute explanation of AI, safe desk uses, and a four-part prompt that keeps a human in charge.",
  },
  {
    file: "02-patron-privacy.md",
    label: "Patron privacy",
    blurb: "The postcard rule, the redaction habit, school records, vendor questions, and what to do when something goes wrong.",
  },
  {
    file: "03-policy-review.md",
    label: "Policy review",
    blurb: "A one-page policy, a 30-minute review conversation, and model language for public, school, and solo libraries.",
  },
  {
    file: "04-accessibility.md",
    label: "Accessibility",
    blurb: "Plain language, flyer checks, useful alt text, contrast, and a five-minute accessibility pass.",
  },
  {
    file: "05-verification-habits.md",
    label: "Verification habits",
    blurb: "The two-source rule, lateral reading, citation checks, and a verification log you will actually keep.",
  },
  {
    file: "06-desk-scripts.md",
    label: "Desk scripts",
    blurb: "Fifteen word-for-word scripts for patron questions, privacy moments, and colleague requests.",
  },
  {
    file: "07-program-planning-worksheet.md",
    label: "Program worksheet",
    blurb: "A printable worksheet for planning an accessible program, with prompts, checklists, and space for notes.",
  },
  {
    file: "08-staff-ai-checklist.md",
    label: "Staff checklist",
    blurb: "A before/during/after checklist, privacy boundaries, and an incident quick card for staff.",
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function plainText(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

function slugify(value) {
  return plainText(value)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function rewriteHref(href) {
  if (href.startsWith("#") || /^[a-z]+:/i.test(href)) return href;
  if (href.endsWith(".md")) return href.slice(0, -3) + ".html";
  return href;
}

function inline(value) {
  let text = escapeHtml(value);
  const codeSpans = [];
  text = text.replace(/`([^`]+)`/g, (_, code) => {
    const token = `\u0000CODE${codeSpans.length}\u0000`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const clean = rewriteHref(href);
    const extra = /^[a-z]+:/i.test(clean)
      ? ' rel="noreferrer noopener"'
      : "";
    return `<a href="${clean}"${extra}>${label}</a>`;
  });
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => codeSpans[Number(index)]);
  return text;
}

function isTableSeparator(line) {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes("-");
}

function splitRow(line) {
  return line
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let paragraph = [];
  let listType = null;
  let listItems = [];
  let index = 0;

  function flushParagraph() {
    if (!paragraph.length) return;
    out.push(`<p>${inline(paragraph.join(" "))}</p>`);
    paragraph = [];
  }

  function flushList() {
    if (!listType) return;
    const tag = listType;
    out.push(`<${tag}>`);
    for (const item of listItems) out.push(`<li>${inline(item)}</li>`);
    out.push(`</${tag}>`);
    listType = null;
    listItems = [];
  }

  function flushAll() {
    flushParagraph();
    flushList();
  }

  while (index < lines.length) {
    const line = lines[index];

    if (/^```/.test(line)) {
      flushAll();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    if (!line.trim()) {
      flushAll();
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      const text = heading[2];
      out.push(`<h${level} id="${slugify(text)}">${inline(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      flushAll();
      out.push("<hr>");
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      flushAll();
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      out.push(`<blockquote><p>${inline(quote.join(" "))}</p></blockquote>`);
      continue;
    }

    if (
      line.includes("|") &&
      index + 1 < lines.length &&
      isTableSeparator(lines[index + 1])
    ) {
      flushAll();
      const headers = splitRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
        rows.push(splitRow(lines[index]));
        index += 1;
      }
      out.push("<div class=\"table-wrap\"><table>");
      out.push("<thead><tr>");
      for (const header of headers) out.push(`<th scope="col">${inline(header)}</th>`);
      out.push("</tr></thead><tbody>");
      for (const row of rows) {
        out.push("<tr>");
        for (const cell of row) out.push(`<td>${inline(cell)}</td>`);
        out.push("</tr>");
      }
      out.push("</tbody></table></div>");
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(unordered[1]);
      index += 1;
      continue;
    }

    const ordered = line.match(/^\d+\.\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(ordered[1]);
      index += 1;
      continue;
    }

    flushList();
    paragraph.push(line.trim());
    index += 1;
  }

  flushAll();
  return out.join("\n");
}

function firstTitle(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? plainText(match[1]) : "Untitled";
}

function firstParagraph(markdown) {
  const blocks = markdown.split(/\n\s*\n/);
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("---")) continue;
    if (/^\*Part of the AI for Librarians guide/i.test(trimmed)) continue;
    const text = plainText(trimmed).replace(/\s+/g, " ");
    if (text.length <= 180) return text;
    const cut = text.slice(0, 177);
    const lastSpace = cut.lastIndexOf(" ");
    return `${cut.slice(0, lastSpace > 120 ? lastSpace : 177)}…`;
  }
  return SITE_TAGLINE;
}

function pageShell({ title, description, body, relativeRoot }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | ${SITE_TITLE}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="stylesheet" href="${relativeRoot}style.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header">
    <div class="wrap">
      <p class="site-name"><a href="${relativeRoot}index.html">${SITE_TITLE}</a></p>
      <nav aria-label="Guide chapters">
        <ul class="nav-list">
${CHAPTERS.map((chapter) => {
  const slug = chapter.file.replace(/\.md$/, ".html");
  const current = slug === currentSlug ? ' aria-current="page"' : "";
  return `          <li><a href="${relativeRoot}docs/${slug}"${current}>${chapter.label}</a></li>`;
}).join("\n")}
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" class="wrap">
${body}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p>${SITE_TITLE} is an open guide from Asdale Dynamics, LLC. Licensed under the <a href="${relativeRoot}../LICENSE">MIT License</a>.</p>
      <p>Built for offline use. No accounts, no tracking, no patron data.</p>
    </div>
  </footer>
</body>
</html>
`;
}

let currentSlug = "";

async function buildSite({ docsDir, siteDir } = {}) {
  const sourceDir = docsDir ?? path.join(root, "docs");
  const outDir = siteDir ?? path.join(root, "site");
  const docsOut = path.join(outDir, "docs");
  await mkdir(docsOut, { recursive: true });

  const files = (await readdir(sourceDir))
    .filter((file) => file.endsWith(".md"))
    .sort();

  const chapters = [];
  for (const file of files) {
    const markdown = await readFile(path.join(sourceDir, file), "utf8");
    const title = firstTitle(markdown);
    const blurb = CHAPTERS.find((chapter) => chapter.file === file)?.blurb;
    const description = blurb ?? firstParagraph(markdown);
    const slug = file.replace(/\.md$/, ".html");
    chapters.push({ file, slug, title, description });

    currentSlug = slug;
    const body = `<article class="chapter">
${markdownToHtml(markdown)}
</article>`;
    const html = pageShell({
      title,
      description,
      body,
      relativeRoot: "../",
    });
    await writeFile(path.join(docsOut, slug), html, "utf8");
  }

  currentSlug = "";
  const cards = chapters
    .map(
      (chapter) => `        <li class="card">
          <h2><a href="docs/${chapter.slug}">${escapeHtml(chapter.title)}</a></h2>
          <p>${escapeHtml(chapter.description)}</p>
        </li>`,
    )
    .join("\n");

  const indexBody = `    <section class="hero">
      <p class="eyebrow">A practical manual for one-person libraries</p>
      <h1>AI help at the desk, without losing the human touch</h1>
      <p class="lede">${SITE_TAGLINE}</p>
      <p class="hero-actions"><a class="button" href="docs/01-plain-english-ai.html">Start with plain-English AI</a> <a class="button button-quiet" href="docs/06-desk-scripts.html">Jump to desk scripts</a></p>
    </section>
    <section aria-labelledby="chapters-heading">
      <h2 id="chapters-heading">The manual</h2>
      <p>Eight short chapters and printables. Read in order, or grab the page you need before a shift.</p>
      <ul class="card-grid">
${cards}
      </ul>
    </section>
    <section aria-labelledby="use-heading">
      <h2 id="use-heading">How to use this site</h2>
      <ul>
        <li>Open <code>site/index.html</code> in any browser. It works offline.</li>
        <li>Print the desk scripts, worksheet, and checklist for the staff area.</li>
        <li>Run <code>npm test</code> to check that every local link resolves and the docs meet the content requirements.</li>
      </ul>
    </section>
    <section aria-labelledby="credits-heading">
      <h2 id="credits-heading">Credits and license</h2>
      <p>Written for small public and school librarians by Asdale Dynamics, LLC. This guide is practical education, not legal advice. Licensed under the MIT License; see the <a href="../LICENSE">LICENSE file</a>.</p>
    </section>`;

  const indexHtml = pageShell({
    title: "A friendly AI manual for small libraries",
    description: SITE_TAGLINE,
    body: indexBody,
    relativeRoot: "",
  });
  await writeFile(path.join(outDir, "index.html"), indexHtml, "utf8");

  return chapters;
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  buildSite()
    .then((chapters) => {
      console.log(`Built ${chapters.length} chapter pages and site/index.html`);
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}

export { buildSite, markdownToHtml, slugify, escapeHtml };
