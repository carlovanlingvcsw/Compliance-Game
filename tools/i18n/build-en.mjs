// Bouwt de Engelse versie van de game uit de Nederlandse bronbestanden en tools/i18n/en.json.
// Het Nederlands blijft de enige bron: pas teksten en logica alleen in de gewone bestanden aan
// en draai daarna dit script. Ontbrekende vertalingen worden gemeld en blijven Nederlands.
// Gebruik: node tools/i18n/build-en.mjs [--check]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT, JS_FILES, HTML_FILES, jsSegments, htmlSegments } from "./extract.mjs";
const require = createRequire("/opt/npm-tools/node_modules/");
const acorn = require("acorn");

const EN = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/i18n/en.json"), "utf8"));
// Per bestand: woorden die het filter overslaat (kleine losse woorden) maar die de speler wel ziet.
// "tekst" vervangt elk stukje met precies die tekst, "tekst@regel" alleen op die regel,
// "sub:tekst" vervangt dat stuk binnen elk stukje tekst van het bestand.
const CTX = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/i18n/en-ctx.json"), "utf8"));
const ctxUsed = new Set();
const checkOnly = process.argv.includes("--check");
const missing = new Map();

const enName = (f) => f.replace(/\.(js|html)$/, ".en.$1");

function escapeFor(q, s) {
  if (q === "`") return s.replace(/\\?`/g, (m) => (m.length === 2 ? m : "\\`")).replace(/\$\{/g, "\\${");
  if (q === '"' || q === "'") {
    // laat bestaande escapes staan, escape losse aanhalingstekens van het eigen soort
    let out = "", i = 0;
    while (i < s.length) {
      if (s[i] === "\\") { out += s.slice(i, i + 2); i += 2; continue; }
      out += s[i] === q ? "\\" + q : s[i]; i++;
    }
    return out;
  }
  if (q === "attr") return s.replace(/"/g, "&quot;");
  return s;
}

// Vaste aanpassingen die geen tekst zijn: paden naar de Engelse bestanden, taal, opslag.
const POST = [
  [/\blang="nl"/g, 'lang="en"'],
  [/(["'/])index\.html/g, "$1index.en.html"],
  [/\bsrc="game\.js"/g, 'src="game.en.js"'],
  [/\.\.\/shared\/mini\.js/g, "../shared/mini.en.js"],
  [/\.\.\/shared\/orion-oefen\.js/g, "../shared/orion-oefen.en.js"],
  [/assets\/js\/orion\.js/g, "assets/js/orion.en.js"],
  [/assets\/js\/station\.js/g, "assets/js/station.en.js"],
  [/"nl-NL"/g, '"en-GB"'],
  [/'nl-NL'/g, "'en-GB'"],
  [/localeCompare\(([^,]+), "nl"\)/g, 'localeCompare($1, "en")'],
  [/"orion-datawacht-v1"/g, '"orion-datawacht-v1-en"'],
  [/"proefhal-"/g, '"proefhal-en-"'],
];

let files = 0, segsDone = 0;
for (const f of [...JS_FILES, ...HTML_FILES]) {
  const isJs = f.endsWith(".js");
  const ctx = { ...(CTX["*"] || {}), ...(CTX[f] || {}) };
  const used = (k) => ctxUsed.add((CTX[f] && k in CTX[f] ? f : "*") + "|" + k);
  const subs = Object.entries(ctx).filter(([k]) => k.startsWith("sub:")).map(([k, v]) => [k.slice(4), v, k]);
  const { src, segs } = isJs ? jsSegments(f, true) : htmlSegments(f);
  const lineAt = (i) => src.slice(0, i).split("\n").length;
  let out = "", pos = 0;
  for (const s of segs) {
    if (s.start < pos) continue; // overlap (zou niet moeten voorkomen)
    let t;
    const key = s.cooked ?? s.raw, lk = key + "@" + lineAt(s.start);
    if (ctx[lk] !== undefined) { t = escapeFor(s.q, ctx[lk]); used(lk); }
    else if (ctx[key] !== undefined && !/^(sub|post):/.test(key)) { t = escapeFor(s.q, ctx[key]); used(key); }
    else if (s.text === false) t = s.raw;
    else {
      t = EN[s.raw];
      if (t === undefined) { missing.set(s.raw, f); t = s.raw; } else { segsDone++; if (t !== s.raw) t = escapeFor(s.q, t); }
    }
    for (const [from, to, k] of subs) {
      for (const [a, b] of [[from, to], [from.replace(/"/g, '\\"'), to.replace(/"/g, '\\"')]]) {
        if (t.includes(a)) { t = t.split(a).join(b); used(k); }
      }
    }
    out += src.slice(pos, s.start) + t;
    pos = s.end;
  }
  out += src.slice(pos);
  for (const [re, rep] of POST) out = out.replace(re, rep);
  for (const [k, v] of Object.entries(ctx)) if (k.startsWith("post:") && out.includes(k.slice(5))) { out = out.split(k.slice(5)).join(v); used(k); }
  if (f.endsWith(".js")) out = out.replace(/(["'`])(\.\.\/)+index\.html/g, (m) => m.replace("index.html", "index.en.html"));
  if (isJs) {
    try { acorn.parse(out, { ecmaVersion: "latest", sourceType: /\bimport\b|\bexport\b/.test(out) ? "module" : "script" }); }
    catch (e) {
      try { acorn.parse(out, { ecmaVersion: "latest", sourceType: "script" }); }
      catch (e2) { console.error("SYNTAXFOUT in", enName(f), e.message); process.exitCode = 1; }
    }
  }
  if (!checkOnly) fs.writeFileSync(path.join(ROOT, enName(f)), out);
  files++;
}
for (const [f, m] of Object.entries(CTX)) for (const k of Object.keys(m)) if (!ctxUsed.has(f + "|" + k)) console.log("Ongebruikt in en-ctx.json:", f, JSON.stringify(k));
console.log(`${files} bestanden, ${segsDone} teksten vertaald, ${missing.size} ontbreken`);
if (missing.size) {
  fs.writeFileSync(path.join(ROOT, "tools/i18n/missing.json"), JSON.stringify(Object.fromEntries(missing), null, 1));
  console.log("Zie tools/i18n/missing.json");
}
