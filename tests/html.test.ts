import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";
import { renderSections } from "../lib/html";

const dir = mkdtempSync(path.join(os.tmpdir(), "sections-"));
after(() => rmSync(dir, { recursive: true }));

function render(source: string) {
  const file = path.join(dir, "10-a.html");
  writeFileSync(file, source);
  return renderSections([file]);
}

test("a section file with one section and one h2 renders; tags in code and comments do not count", () => {
  const { headings } = render(
    '<section id="a"><h2>A</h2><!-- <h2> --><h3 id="b">B</h3><pre><code>&lt;h1&gt;</code></pre></section>',
  );
  assert.deepEqual(headings.map(({ id }) => id), ["a", "b"]);
});

test("a malformed section file fails the build", () => {
  const cases: [string, RegExp][] = [
    ["<h2>A</h2>", /start with <section/],
    ['<section id="a"><h2>A</h2>', /end with <\/section>/],
    ['<section id="a"><h2>A</h2></section><section id="b"></section>', /exactly one <section>/],
    ['<section id="a"><p>x</p></section>', /exactly one <h2>/],
    ['<section id="a"><h2>A</h2><h2>B</h2></section>', /exactly one <h2>/],
    ['<section id="a"><h2 id="x">A</h2></section>', /takes its id from the section/],
    ['<section id="a"><h2>A</h2><h1>B</h1></section>', /no <h1>/],
  ];
  for (const [source, message] of cases) assert.throws(() => render(source), message, source);
});
