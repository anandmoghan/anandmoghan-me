import assert from "node:assert/strict";
import test from "node:test";
import { isAutomatedBrowser, isLocalHost, isUntracked, shouldLogVisit } from "../lib/automation";

const real = { webdriver: false, userAgent: "Mozilla/5.0 (Macintosh) Chrome/130 Safari/537", hostname: "anandmoghan.me" };

test("a real browser on the live site is tracked", () => {
  assert.equal(isUntracked(real), false);
  assert.equal(isUntracked({}), false);
});

test("automated browsers are detected by webdriver or a headless user agent", () => {
  assert.ok(isAutomatedBrowser({ ...real, webdriver: true }));
  assert.ok(isAutomatedBrowser({ ...real, userAgent: "Mozilla/5.0 HeadlessChrome/130.0" }));
  assert.ok(!isAutomatedBrowser(real));
});

test("local hosts are detected", () => {
  for (const hostname of ["localhost", "127.0.0.1", "[::1]", "LOCALHOST", "app.localhost"]) assert.ok(isLocalHost({ hostname }), hostname);
  for (const hostname of ["anandmoghan.me", "localhost.evil.com", "127.0.0.2", ""]) assert.ok(!isLocalHost({ hostname }), hostname);
});

test("visits are logged only for real, non-admin visitors", () => {
  assert.equal(shouldLogVisit(real, false), true);
  assert.equal(shouldLogVisit(real, true), false);
  assert.equal(shouldLogVisit({ ...real, webdriver: true }, false), false);
  assert.equal(shouldLogVisit({ ...real, hostname: "127.0.0.1" }, false), false);
});
