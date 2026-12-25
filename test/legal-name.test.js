const assert = require("node:assert/strict");
const { test } = require("node:test");
const { legalNameOnSite } = require("../lib/legal-name");

const on = (text, legal = "QUILLMARK VENTURES PRIVATE LIMITED") => {
  const r = legalNameOnSite([{ label: "Home", text }], legal);
  return r.exact ? "exact" : r.forms.map((f) => f.text);
};

test("the same words are the legal name, whatever the capitals", () => {
  assert.equal(on("© 2026 QUILLMARK VENTURES\n PRIVATE LIMITED. All rights reserved"), "exact");
  assert.equal(on("A unit of Quillmark Ventures Private Limited HOME"), "exact");
});
test("in other capitals only as whole words, never inside another word", () => {
  assert.deepEqual(on("Meet Kushal, our chef", "USHA"), []);
  assert.equal(on("Run by Usha.", "USHA"), "exact");
  assert.equal(on("Tern Foods (India) LLP", "TERN FOODS (INDIA) LLP"), "exact");
});
test("the short forms are seen for what they are", () => {
  assert.deepEqual(on("A unit of Quillmark Ventures Pvt Ltd HOME ABOUT US"), ["Quillmark Ventures Pvt Ltd"]);
  assert.deepEqual(on("by Quillmark Ventures (P) Ltd."), ["Quillmark Ventures (P) Ltd"]);
  assert.deepEqual(on("QUILLMARK VENTURES PVT. LTD. | Menu"), ["QUILLMARK VENTURES PVT. LTD"]);
  assert.deepEqual(on("Quillmark Ventures, Pune"), ["Quillmark Ventures"]);
  assert.deepEqual(on("T & T Foods", "T AND T FOODS"), ["T & T Foods"]);
});
test("the fullest form first, each once", () => {
  assert.deepEqual(on("Quillmark Ventures. Quillmark Ventures Pvt Ltd. Quillmark Ventures"), ["Quillmark Ventures Pvt Ltd", "Quillmark Ventures"]);
});
test("another company or the brand alone is not it", () => {
  assert.deepEqual(on("Quillmarks Ventures Pvt Ltd, Quill Ventures"), []);
  assert.deepEqual(on("Welcome to Tern", "TERN PRIVATE LIMITED"), []);
  assert.deepEqual(on("Tern Pvt Ltd", "TERN PRIVATE LIMITED"), ["Tern Pvt Ltd"]);
  assert.deepEqual(on("private limited offer", "PRIVATE LIMITED"), []);
});
