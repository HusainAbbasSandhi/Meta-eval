const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

const read = (f) => readFileSync(join(__dirname, "..", f), "utf8");

// Capital letters do not matter to Meta (Gupshup, 2026-12-25): neither the check nor the page may ask for them.
test("nothing asks for the same capital letters", () => {
  for (const f of ["api/check.js", "index.html"]) assert.doesNotMatch(read(f), /same capital letters|casing|case sensitive|Inconsistent spelling/i, f);
});
