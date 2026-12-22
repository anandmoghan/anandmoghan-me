import assert from "node:assert/strict";
import test from "node:test";
import { safeReturnPath } from "../lib/returnPath";

test("keeps paths on this site, with their query and hash", () => {
  for (const path of ["/", "/account", "/posts/a-post#comments", "/posts?drafts=1"]) assert.equal(safeReturnPath(path), path);
});

test("anything that could leave the site becomes the home page", () => {
  for (const raw of [null, "", "account", "https://evil.test", "javascript:alert(1)", "//evil.test", "/\\evil.test", "/\t/evil.test", "/.//evil.test", "/x/..//evil.test"]) {
    assert.equal(safeReturnPath(raw), "/", String(raw));
  }
});
