// Speelt de Engelse versie door: elk level-scherm en elke oefenronde. Meldt JS-fouten en Nederlandse resten.
// Gebruik: node tools/i18n/test-en.mjs [filter]   (server op http://127.0.0.1:8080)
import { chromium } from "/opt/npm-tools/node_modules/playwright/index.mjs";
import fs from "node:fs";
const B = "http://127.0.0.1:8080/";
const only = process.argv[2] || "";
const EN = JSON.parse(fs.readFileSync(new URL("./en.json", import.meta.url), "utf8"));
const tok = (s) => (s.toLowerCase().match(/[a-zà-ÿ]{3,}/g) || []);
const E = new Set(Object.values(EN).flatMap(tok));
const KEEP = new Set(["noor", "bram", "vega", "mira", "lyra", "jansen", "joran", "femke", "jeroen", "okafor", "sanne", "vrij", "aria", "orion", "kepler", "vela", "datahub", "teams", "dekker", "maas", "ilse", "bakker", "joris", "arts", "demir", "yusuf", "hanna", "vos", "tessa", "orin", "nova", "terra", "hesper", "aerovent", "stellar", "vcsw", "avg", "uavg", "bsn", "inzageverzoek", "poortwachter", "verbetering", "wet", "terugkeer", "janssens", "vrachtdok", "statlon", "orbitpost", "servicedesk", "loon"]);
const DUTCH = new Set([...new Set(Object.keys(EN).flatMap(tok))].filter((w) => !E.has(w) && !KEEP.has(w)));
["het", "een", "niet", "wat", "voor", "naar", "jij", "jouw", "zijn", "wordt", "deze", "dit", "ook", "nog", "maar", "geen", "wel", "kan", "moet", "heeft", "hebben", "bij", "uit", "aan", "van"].forEach((w) => DUTCH.add(w));

const pages = [];
for (const s of ["start", "briefing", "dienst", "dienst2", "sorteren", "dienst4", "luchtsluis", "hut", "hut-einde", "debriefing", "aarde", "aarde-gehaald"]) pages.push(["levels/level-1-aankomst/index.en.html?scherm=" + s]);
for (const s of ["", "briefing", "dienst&nr=1", "dienst&nr=3&voorbeeld=fout", "dienst&nr=5", "sluisstart", "sluis", "debriefing&voorbeeld=goed", "aarde&voorbeeld=goed", "uitslag&voorbeeld=fout"]) pages.push(["levels/level-2-passagiersmodule/index.en.html" + (s ? "?scherm=" + s : "")]);
for (const s of ["", "briefing", "dienst", "situatie2", "situatie3", "situatie4", "luchtsluis", "sluis", "sluisopen", "resultaat", "aarde"]) pages.push(["levels/level-3-ziekenboeg/index.en.html" + (s ? "?scherm=" + s : "")]);
for (const s of ["start", "briefing", "dienst", "mail", "dienst5", "luchtsluis", "berichten", "code", "debriefing", "aarde", "uitslag", "uitslag-gehaald"]) pages.push(["levels/level-4-vrachtdok/index.en.html?scherm=" + s]);
for (const s of ["", "briefing", "dienst", "incident", "log", "luchtsluis", "sluis", "sluisdicht", "resultaat", "aarde"]) pages.push(["levels/level-5-hullbreuk/index.en.html" + (s ? "?scherm=" + s : "")]);
for (const s of ["", "briefing", "fase1", "fase2", "fase3-start", "fase3", "fase3-klaar", "fase4", "joran", "aanval-start", "aanval", "aanval-klaar", "sluis&n=1", "sluis&n=3", "sluis&n=5", "sluis-open", "afsluiting", "spiekbrief", "aarde"]) pages.push(["levels/eindmissie-bericht-van-de-aarde/index.en.html" + (s ? "?scherm=" + s : "")]);
for (const g of ["de-opruimronde", "de-postkamer", "het-telefoontje", "lek-of-geen-lek", "puzzel-de-persoon", "zwart-de-lijst"]) {
  pages.push(["oefenrondes/" + g + "/index.en.html", "start"]);
  for (const sh of ["play", "feedback", "result"]) pages.push(["oefenrondes/" + g + "/index.en.html?shot=" + sh + "&3d=uit"]);
}
pages.push(["index.en.html"], ["index.en.html?boot=uit", "shell"]);

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader"] });
const found = new Map(); let errCount = 0;
for (const [url, act] of pages) {
  if (only && !url.includes(only)) continue;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage(); const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/404|fonts\.g|ERR_|net::/.test(m.text())) errs.push(m.text()); });
  page.on("requestfailed", (r) => { if (!/fonts\.g/.test(r.url())) errs.push("REQ " + r.url().replace(B, "")); });
  await page.goto(B + url).catch((e) => errs.push(String(e)));
  await page.waitForTimeout(1800);
  if (act === "start") { const go = await page.$("[data-go]"); if (go) { await go.click(); await page.waitForTimeout(1200); } }
  if (act === "shell") {
    for (const sel of ["#open-trophies"]) { const b = await page.$(sel); if (b) { await b.click().catch(() => {}); await page.waitForTimeout(600); } }
  }
  const text = await page.evaluate(() => {
    const parts = [document.body.innerText];
    document.querySelectorAll("[aria-label],[title],[alt],[placeholder]").forEach((e) => ["aria-label", "title", "alt", "placeholder"].forEach((a) => e.getAttribute(a) && parts.push(e.getAttribute(a))));
    return parts.join("\n");
  });
  for (const line of text.split("\n")) {
    const hits = tok(line).filter((w) => DUTCH.has(w));
    if (hits.length) { const k = line.trim().slice(0, 140); if (!found.has(k)) found.set(k, url.replace(/\/index\.en\.html/, "")); }
  }
  if (errs.length) { errCount++; console.log("FOUT", url, "\n   ", [...new Set(errs)].slice(0, 4).join("\n    ")); }
  await ctx.close();
}
await browser.close();
console.log(`\n${found.size} regels met mogelijk Nederlands, ${errCount} pagina's met fouten`);
for (const [k, u] of found) console.log(u.padEnd(44).slice(0, 44), "|", k);
