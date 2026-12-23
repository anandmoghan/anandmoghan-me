import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
type Block = { source: string; headers: { key: string; value: string }[] };
const blocks: Block[] = JSON.parse(readFileSync(path.join(root, "firebase.json"), "utf8")).hosting.headers;
const header = (source: string, key: string) =>
  blocks.find((b) => b.source === source)?.headers.find((h) => h.key === key)?.value;

const csp = header("**", "Content-Security-Policy") ?? "";
const directives = new Map(csp.split(";").map((d) => d.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));

test("scripts come from the site and the two Google loaders only, never inline", () => {
  assert.deepEqual(directives.get("script-src"), ["'self'", "https://apis.google.com", "https://www.googletagmanager.com"]);
  assert.equal(directives.get("default-src")?.join(" "), "'self'");
});

test("framing, plugins, base and form targets are locked down", () => {
  assert.deepEqual(directives.get("frame-ancestors"), ["'none'"]);
  assert.deepEqual(directives.get("object-src"), ["'none'"]);
  assert.deepEqual(directives.get("base-uri"), ["'self'"]);
  assert.deepEqual(directives.get("form-action"), ["'self'"]);
});

test("the browser talks only to the site, Firebase and Google Analytics", () => {
  assert.deepEqual(directives.get("connect-src"), [
    "'self'",
    "https://identitytoolkit.googleapis.com",
    "https://securetoken.googleapis.com",
    "https://firestore.googleapis.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
  ]);
  assert.deepEqual(directives.get("frame-src"), ["https://anandmoghan-me.firebaseapp.com"]);
});

test("the other security headers apply everywhere", () => {
  assert.equal(header("**", "X-Content-Type-Options"), "nosniff");
  assert.equal(header("**", "Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(header("**", "Permissions-Policy"), "camera=(), microphone=()");
});

test("no path overrides the site-wide Permissions-Policy", () => {
  const overrides = blocks.filter((b) => b.source !== "**" && b.headers.some((h) => h.key === "Permissions-Policy"));
  assert.deepEqual(overrides, []);
});

const hosting: {
  redirects: { source?: string; regex?: string; destination: string; type: number }[];
  rewrites: { source?: string; regex?: string; destination?: string }[];
} = JSON.parse(readFileSync(path.join(root, "firebase.json"), "utf8")).hosting;

function redirect(url: string): string | null {
  for (const { source, regex, destination } of hosting.redirects) {
    if (source === url) return destination;
    const match = regex && new RegExp(regex).exec(url);
    if (match) return destination.replace(":1", match[1]);
  }
  return null;
}

test("old app addresses redirect to apps.anandmoghan.me without the /apps prefix", () => {
  assert.equal(redirect("/apps"), "https://apps.anandmoghan.me/");
  assert.equal(redirect("/apps/one"), "https://apps.anandmoghan.me/one");
  assert.equal(redirect("/apps/one/"), "https://apps.anandmoghan.me/one/");
  assert.equal(redirect("/apps/one/two/three"), "https://apps.anandmoghan.me/one/two/three");
  assert.equal(redirect("/apps/one/two/file.pdf"), "https://apps.anandmoghan.me/one/two/file.pdf");
  assert.equal(redirect("/settings"), "https://apps.anandmoghan.me/settings");
  assert.equal(redirect("/notifications"), "https://apps.anandmoghan.me/notifications");
  assert.equal(redirect("/posts"), null);
});

test("redirects to the apps host are temporary, so browsers do not cache them", () => {
  const moved = hosting.redirects.filter(({ destination }) => destination.startsWith("https://apps."));
  assert.ok(moved.length > 0);
  for (const { type, destination } of moved) assert.equal(type, 302, destination);
});

test("old app service workers are replaced, not redirected: a redirected worker script never updates", () => {
  const url = "/apps/one-sw.js";
  assert.equal(redirect(url), null);
  const rewrite = hosting.rewrites.find(({ regex }) => regex && new RegExp(regex).test(url));
  assert.equal(rewrite?.destination, "/retired-app-sw.js");
  assert.ok(existsSync(path.join(root, "public", "retired-app-sw.js")));
});
