// How the legal name is written on the site. Meta's first check is automated and compares it letter for letter, capitals included
// (owner, 2026-12-23), so "Brand Foods Pvt Ltd" or "Brand Foods Private Limited" is not BRAND FOODS PRIVATE LIMITED.
// Saying only "not found" sent a client looking for a name that was right there (B'lore Cafe Co).
const COMPANY = new Set(["private", "pvt", "p", "limited", "ltd", "llp", "opc"]);
const MAX_FORMS = 5;

const tidy = (s) => String(s || "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function pattern(legal) {
  const words = tidy(legal).toLowerCase().match(/[\p{L}\p{N}]+|&/gu) || [];
  const all = words.length;
  while (words.length && COMPANY.has(words[words.length - 1])) words.pop();
  if (!words.length) return null;
  const core = words.map((w) => (w === "and" || w === "&" ? "(?:and|&)" : escape(w))).join("[\\s.,'()-]{0,3}");
  const company = "(?:[\\s.,()-]{1,4}(?:private|pvt|p|limited|ltd|llp|opc)(?![\\p{L}\\p{N}]))";
  // one word alone ("EDEN" of EDEN PRIVATE LIMITED) is the brand, not another way to write the legal name
  const need = words.length === 1 && all > 1 ? "+" : "*";
  return new RegExp(`(?<![\\p{L}\\p{N}])${core}(?![\\p{L}\\p{N}])${company}${need}`, "giu");
}

/** { exact, page, forms }: the page that has it letter for letter, or else the ways it is written instead, the fullest first. */
function legalNameOnSite(pages, legalName) {
  const legal = tidy(legalName);
  const page = pages.find((p) => tidy(p.text).includes(legal)) || null;
  if (page) return { exact: true, page, forms: [] };
  const re = pattern(legal);
  const forms = [];
  for (const p of re ? pages : []) {
    for (const m of tidy(p.text).matchAll(re)) {
      if (!forms.some((f) => f.text === m[0])) forms.push({ text: m[0], page: p });
    }
  }
  forms.sort((a, b) => b.text.length - a.text.length);
  return { exact: false, page: null, forms: forms.slice(0, MAX_FORMS) };
}

module.exports = { legalNameOnSite };
