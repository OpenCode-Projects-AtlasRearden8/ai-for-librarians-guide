import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");

async function docFiles() {
  const files = (await readdir(docsDir)).filter((file) => file.endsWith(".md")).sort();
  return files;
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

function words(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

test("there are at least three substantial docs totaling 3000+ words", async () => {
  const files = await docFiles();
  assert.ok(files.length >= 3, `expected 3+ docs, found ${files.length}`);

  let total = 0;
  const substantial = [];
  for (const file of files) {
    const text = await readFile(path.join(docsDir, file), "utf8");
    const count = words(text);
    total += count;
    if (count >= 500) substantial.push({ file, count });
  }

  assert.ok(total >= 3000, `expected 3000+ words, found ${total}`);
  assert.ok(
    substantial.length >= 3,
    `expected 3+ docs with 500+ words, found ${substantial.length}`,
  );
});

test("every doc has a single title heading", async () => {
  for (const file of await docFiles()) {
    const text = await readFile(path.join(docsDir, file), "utf8");
    const titles = text.match(/^#\s+.+$/gm) ?? [];
    assert.equal(titles.length, 1, `${file} should have exactly one H1 title`);
  }
});

test("docs contain no stub or placeholder content", async () => {
  const patterns = [/\bTODO\b/i, /\bFIXME\b/i, /lorem ipsum/i, /coming soon/i, /\bTBD\b/i];
  for (const file of await docFiles()) {
    const text = await readFile(path.join(docsDir, file), "utf8");
    for (const pattern of patterns) {
      assert.ok(!pattern.test(text), `${file} contains placeholder marker ${pattern}`);
    }
  }
});

test("all local Markdown links resolve", async () => {
  const files = await docFiles();
  const all = new Set([...files, "..", "."]);
  for (const file of files) {
    const text = await readFile(path.join(docsDir, file), "utf8");
    const links = [...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
    for (const link of links) {
      if (/^(https?:|mailto:|tel:|#)/i.test(link)) continue;
      const target = link.split("#")[0];
      const resolved = path.resolve(docsDir, target);
      assert.ok(
        await exists(resolved),
        `${file} links to missing local target: ${link}`,
      );
    }
  }
  assert.ok(all.size >= 3);
});

test("idea.md records a concrete idea and a BUILD verdict", async () => {
  const text = await readFile(path.join(root, "idea.md"), "utf8");
  const labels = ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"];
  for (const label of labels) {
    assert.ok(text.includes(label), `idea.md missing ${label}`);
  }
  assert.match(text, /^VERDICT: BUILD\s*$/m);
  assert.ok(text.length > 400, "idea.md should contain specific detail");
});

test("LICENSE is MIT with the exact required copyright line", async () => {
  const text = await readFile(path.join(root, "LICENSE"), "utf8");
  assert.ok(text.includes("MIT License"), "LICENSE should be the MIT license");
  assert.ok(
    text.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line",
  );
});

test("README explains usage and credits the LLC", async () => {
  const text = await readFile(path.join(root, "README.md"), "utf8");
  assert.match(text, /^## Usage$/m, "README needs a Usage section");
  assert.ok(text.includes("npm test"), "README should show the test command");
  assert.ok(text.includes("npm run build"), "README should show the build command");
  assert.ok(
    text.includes("Asdale Dynamics, LLC"),
    "README should credit Asdale Dynamics, LLC",
  );
});

test("no GitHub workflow files are present", async () => {
  assert.equal(
    await exists(path.join(root, ".github", "workflows")),
    false,
    "workflow files are not allowed",
  );
});
