import assert from "node:assert/strict";
import test from "node:test";
import { guestNickname, isGuestNickname, isValidNickname, toNickname } from "../lib/firebase/nickname";

test("nicknames are 2 to 30 letters, numbers, spaces, - or _, with no space at either end", () => {
  for (const name of ["ab", "Ada Lovelace", "x_1-y", "a".repeat(30)]) assert.ok(isValidNickname(name), name);
  for (const name of ["", "a", " ab", "ab ", "a".repeat(31), "a@b.test", "<b>x</b>"]) assert.ok(!isValidNickname(name), name);
});

test("a guest name is stable for a uid and recognised as generated", () => {
  assert.equal(guestNickname("uid-1"), guestNickname("uid-1"));
  assert.ok(isGuestNickname(guestNickname("uid-1")));
  assert.ok(isValidNickname(guestNickname("uid-1")));
});

test("account names are cleaned into valid nicknames, or dropped", () => {
  assert.equal(toNickname("  Zoë   O'Neil "), "Zoe ONeil");
  assert.equal(toNickname("李"), null);
  assert.equal(toNickname(null), null);
});
