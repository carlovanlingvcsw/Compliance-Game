// Haalt Nederlandse teksten uit JS- en HTML-bestanden van de game.
// Gebruik: node tools/i18n/extract.mjs  -> schrijft tools/i18n/strings.json (bron) en meldt omvang.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/opt/npm-tools/node_modules/");
const acorn = require("acorn");
const walk = require("acorn-walk");

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
export const JS_FILES = [
  "assets/js/orion.js", "assets/js/station.js", "assets/js/orion-bridge.js",
  ...fs.readdirSync(path.join(ROOT, "levels")).map((d) => `levels/${d}/game.js`),
  ...fs.readdirSync(path.join(ROOT, "oefenrondes")).filter((d) => d !== "shared").map((d) => `oefenrondes/${d}/game.js`),
  "oefenrondes/shared/mini.js", "oefenrondes/shared/orion-oefen.js", "oefenrondes/shared/scene3d.js",
].filter((f) => fs.existsSync(path.join(ROOT, f)));
export const HTML_FILES = [
  "index.html",
  ...fs.readdirSync(path.join(ROOT, "levels")).map((d) => `levels/${d}/index.html`),
  ...fs.readdirSync(path.join(ROOT, "oefenrondes")).filter((d) => d !== "shared").map((d) => `oefenrondes/${d}/index.html`),
].filter((f) => fs.existsSync(path.join(ROOT, f)));

// Is dit stukje tekst iets wat een speler leest?
export function isText(s) {
  const t = s.replace(/<[^>]*>/g, " ").replace(/\$\{[^}]*\}/g, " ").replace(/&[a-z#0-9]+;/gi, " ").trim();
  if (!/[A-Za-zÀ-ÿ]{2,}/.test(t)) return false;
  if (/^(https?:|data:|\.\/|\.\.\/|#|\/)/.test(t)) return false;
  if (/^[a-z0-9_-]+(\s+[a-z0-9_-]+)*$/.test(t) && !/\s/.test(t)) return false; // één kleine token: klasse of sleutel
  if (/^[a-z][a-zA-Z0-9_-]*$/.test(t)) return false;
  if (/^[\w-]+(:|=)/.test(t) && !/\s\w+\s/.test(t)) return false;
  if (/^(\.|\[|#)[\w-]/.test(t)) return false; // selector
  if (/^[a-z-]+(\s+[a-z-]+)+$/.test(t) && !/\b(de|het|een|en|van|je|is|niet|wat|met|op|in|voor|naar)\b/.test(t)) return false; // klassenlijst
  if (/^(rgba?|hsla?|var|calc|translate|scale|rotate|cubic-bezier)\(/.test(t)) return false;
  if (/^[\d\s.,:%px#a-f()-]+$/i.test(t)) return false;
  return true;
}

export function jsSegments(file, all = false) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  let ast;
  for (const sourceType of ["module", "script"]) {
    try { ast = acorn.parse(src, { ecmaVersion: "latest", sourceType, allowHashBang: true }); break; } catch (e) { if (sourceType === "script") throw new Error(file + ": " + e.message); }
  }
  const segs = [];
  walk.full(ast, (n) => {
    if (n.type === "Literal" && typeof n.value === "string") {
      const raw = src.slice(n.start + 1, n.end - 1);
      if (all || isText(n.value)) segs.push({ start: n.start + 1, end: n.end - 1, raw, cooked: n.value, text: isText(n.value), q: src[n.start] });
    } else if (n.type === "TemplateElement") {
      const raw = src.slice(n.start, n.end);
      const c = n.value.cooked ?? raw;
      if (all || isText(c)) segs.push({ start: n.start, end: n.end, raw, cooked: c, text: isText(c), q: "`" });
    }
  });
  // geen imports of property keys
  return { src, segs: segs.sort((a, b) => a.start - b.start) };
}

export function htmlSegments(file) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const segs = [];
  // sla script- en style-blokken over
  const skip = [];
  for (const m of src.matchAll(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi)) skip.push([m.index, m.index + m[0].length]);
  const inSkip = (i) => skip.some(([a, b]) => i >= a && i < b);
  for (const m of src.matchAll(/>([^<>]+)</g)) {
    const i = m.index + 1; if (inSkip(i)) continue;
    const t = m[1]; if (!t.trim() || !isText(t)) continue;
    const lead = t.match(/^\s*/)[0].length, trail = t.match(/\s*$/)[0].length;
    segs.push({ start: i + lead, end: i + t.length - trail, raw: t.trim(), q: "html" });
  }
  for (const m of src.matchAll(/\s(aria-label|title|placeholder|alt|content)="([^"]+)"/g)) {
    const i = m.index + m[0].length - m[2].length - 1; if (inSkip(i)) continue;
    if (m[1] === "content" && !/\s/.test(m[2])) continue;
    if (isText(m[2])) segs.push({ start: i, end: i + m[2].length, raw: m[2], q: "attr" });
  }
  return { src, segs: segs.sort((a, b) => a.start - b.start) };
}

if (process.argv[1] && process.argv[1].endsWith("extract.mjs")) {
  const all = {};
  let n = 0, chars = 0;
  for (const f of [...JS_FILES, ...HTML_FILES]) {
    const { segs } = f.endsWith(".js") ? jsSegments(f) : htmlSegments(f);
    const uniq = [...new Set(segs.map((s) => s.raw))];
    all[f] = uniq; n += uniq.length; chars += uniq.reduce((a, s) => a + s.length, 0);
    console.log(f.padEnd(52), String(uniq.length).padStart(5), String(uniq.reduce((a, s) => a + s.length, 0)).padStart(7));
  }
  fs.writeFileSync(path.join(ROOT, "tools/i18n/strings.json"), JSON.stringify(all, null, 1));
  console.log("totaal", n, "teksten,", chars, "tekens");
}
