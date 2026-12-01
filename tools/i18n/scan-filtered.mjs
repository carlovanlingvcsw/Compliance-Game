// Toont gefilterde (niet vertaalde) stukjes die op Nederlandse tekst lijken.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
import { ROOT, JS_FILES, isText } from "./extract.mjs";
const require = createRequire("/opt/npm-tools/node_modules/");
const acorn = require("acorn"); const walk = require("acorn-walk");
const EN = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/i18n/en.json"), "utf8"));
const tok = (s) => (s.toLowerCase().match(/[a-zà-ÿ]{3,}/g) || []);
const D = new Set(Object.keys(EN).flatMap(tok)); const E = new Set(Object.values(EN).flatMap(tok));
const ONLY = process.argv[2];
const NL = new Set([...D].filter((w) => !E.has(w)));
for (const f of JS_FILES) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8"); let ast;
  for (const st of ["module", "script"]) { try { ast = acorn.parse(src, { ecmaVersion: "latest", sourceType: st, locations: true }); break; } catch {} }
  walk.full(ast, (n) => {
    let v = null;
    if (n.type === "Literal" && typeof n.value === "string") v = n.value;
    else if (n.type === "TemplateElement") v = n.value.cooked ?? "";
    if (v == null || isText(v)) return;
    const hits = tok(v).filter((w) => NL.has(w));
    if (hits.length && (!ONLY || f.includes(ONLY))) console.log(f.split("/").slice(-2).join("/") + ":" + n.loc.start.line, JSON.stringify(v).slice(0, 110), " <<", JSON.stringify(src.slice(Math.max(0, n.start - 60), n.start)).slice(-62), ">>", JSON.stringify(src.slice(n.end, n.end + 40)));
  });
}
