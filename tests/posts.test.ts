import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { getAllPosts, getPostBySlug } from "../lib/posts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tracked = (pattern: string) =>
  execFileSync("git", ["ls-files", pattern], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);

test("every post renders, and its table of contents points at ids in the page", () => {
  const posts = getAllPosts();
  assert.ok(posts.length > 0);
  for (const { slug } of posts) {
    const post = getPostBySlug(slug);
    assert.ok(post && post.headings.length > 0, slug);
    for (const { id } of post.headings) assert.ok(post.html.includes(`id="${id}"`), `${slug}#${id}`);
  }
});

test("no draft is committed: this repository is public", () => {
  for (const file of tracked("content/posts/*/post.json")) {
    assert.notEqual(JSON.parse(readFileSync(path.join(root, file), "utf8")).published, false, file);
  }
});

test("raw HTML is rendered only for posts and JSON-LD; comments stay plain text", () => {
  const raw = [...tracked("app"), ...tracked("components")].filter((file) =>
    readFileSync(path.join(root, file), "utf8").includes("dangerouslySetInnerHTML"),
  );
  assert.deepEqual(raw, ["app/layout.tsx", "app/posts/[slug]/page.tsx"]);
});
