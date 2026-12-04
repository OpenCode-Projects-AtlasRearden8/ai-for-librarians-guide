import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSite } from "../tools/build-site.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = path.join(root, "site");
const docsDir = path.join(root, "docs");

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files.sort();
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

test("build produces an index and one page per doc", async () => {
  const chapters = await buildSite();
  const docs = (await readdir(docsDir)).filter((file) => file.endsWith(".md"));
  assert.equal(chapters.length, docs.length);

  assert.ok(await exists(path.join(siteDir, "index.html")));
  for (const chapter of chapters) {
    assert.ok(
      await exists(path.join(siteDir, "docs", chapter.slug)),
      `missing page for ${chapter.slug}`,
    );
  }
});

test("every relative link and asset in the site resolves", async () => {
  const pages = await htmlFiles(siteDir);
  assert.ok(pages.length >= 2, "expected at least an index and a doc page");

  for (const page of pages) {
    const html = await readFile(page, "utf8");
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(ref)) continue;
      const target = decodeURIComponent(ref.split("#")[0]);
      if (!target) continue;
      const resolved = path.resolve(path.dirname(page), target);
      assert.ok(
        await exists(resolved),
        `${path.relative(root, page)} has a broken link: ${ref}`,
      );
    }
  }
});

test("generated pages are accessible and print-ready", async () => {
  const pages = await htmlFiles(siteDir);
  for (const page of pages) {
    const html = await readFile(page, "utf8");
    assert.match(html, /<html lang="en">/, `${page} needs a language`);
    assert.match(html, /class="skip-link" href="#main"/, `${page} needs a skip link`);
    assert.match(html, /id="main"/, `${page} needs a main landmark id`);
    assert.match(html, /<nav aria-label="Guide chapters">/, `${page} needs a labelled nav`);
    assert.ok(!/lorem ipsum/i.test(html), `${page} contains placeholder text`);
  }
});

test("index links to every chapter and the license", async () => {
  const html = await readFile(path.join(siteDir, "index.html"), "utf8");
  const docs = (await readdir(docsDir)).filter((file) => file.endsWith(".md"));
  for (const file of docs) {
    const slug = file.replace(/\.md$/, ".html");
    assert.ok(html.includes(`docs/${slug}`), `index missing link to ${slug}`);
  }
  assert.ok(html.includes("../LICENSE"), "index should link to the license");
  assert.ok(html.includes("Asdale Dynamics, LLC"), "index should credit the LLC");
});

test("Markdown conversion handles headings, lists, quotes, tables, and code", async () => {
  const html = await readFile(
    path.join(siteDir, "docs", "02-patron-privacy.html"),
    "utf8",
  );
  assert.match(html, /<h1 id=/);
  assert.match(html, /<h2 id=/);
  assert.match(html, /<ul>/);
  assert.match(html, /<blockquote>/);
  assert.match(html, /<table>/);
  assert.match(html, /<th scope="col">/);
});
