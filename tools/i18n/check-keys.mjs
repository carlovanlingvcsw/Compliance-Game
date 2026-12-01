// Zoekt objectsleutels die ook als vertaalde tekst voorkomen: dan kan een opzoeking in de Engelse versie mislukken.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
import { ROOT, JS_FILES, isText } from "./extract.mjs";
const require = createRequire("/opt/npm-tools/node_modules/");
const acorn = require("acorn"); const walk = require("acorn-walk");
const EN = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/i18n/en.json"), "utf8"));
const CTX = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/i18n/en-ctx.json"), "utf8"));
for (const f of JS_FILES) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8"); let ast;
  for (const st of ["module", "script"]) { try { ast = acorn.parse(src, { ecmaVersion: "latest", sourceType: st, locations: true }); break; } catch {} }
  const keys = new Map(), vals = new Map(); const ctx = CTX[f] || {};
  walk.full(ast, (n) => {
    if (n.type === "Property" && !n.computed) { const k = n.key.type === "Identifier" ? n.key.name : n.key.value; if (typeof k === "string") keys.set(k, n.loc.start.line); }
    if (n.type === "Literal" && typeof n.value === "string") {
      const raw = src.slice(n.start + 1, n.end - 1);
      const t = ctx[n.value + "@" + n.loc.start.line] ?? ctx[n.value] ?? (isText(n.value) ? EN[raw] : undefined);
      if (t !== undefined && t !== raw) vals.set(n.value, n.loc.start.line);
    }
  });
  for (const [k, l] of keys) if (vals.has(k)) console.log(f + ": sleutel", JSON.stringify(k), "regel", l, "en tekst op regel", vals.get(k));
}
