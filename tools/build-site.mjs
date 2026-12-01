// Stelt de map site/ samen met alleen wat online moet: de game in het Nederlands en het Engels.
// Tools, testbestanden en het losse bestand blijven buiten de site.
// Gebruik: AZURE_TENANT_ID=<map-ID> node tools/build-site.mjs
//          node tools/build-site.mjs --local   (zonder tenant, om lokaal te bekijken)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "site");
const local = process.argv.includes("--local");
const fail = (msg) => { console.error("FOUT: " + msg); process.exit(1); };

// 1. Tenant controleren. Zonder tenant zou elk Microsoft-account kunnen inloggen, dus dan stopt de build.
const tenant = (process.env.AZURE_TENANT_ID || "").trim();
if (!local && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tenant))
  fail("AZURE_TENANT_ID ontbreekt of is geen geldige map-ID (tenant-ID). Zet hem als repository variable in GitHub.");

// 2. Bestanden kiezen: alleen wat in git staat, zodat losse werkbestanden nooit mee gaan.
const parts = ["index.html", "index.en.html", "assets", "levels", "oefenrondes"];
const files = execFileSync("git", ["ls-files", "--", ...parts], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
if (!files.includes("index.html") || !files.includes("index.en.html")) fail("index.html of index.en.html ontbreekt.");

// 3. Engelse versie compleet: bij elke Nederlandse pagina en elk script hoort een .en-versie.
const missingEn = files.filter((f) => /(^|\/)(index\.html|game\.js)$/.test(f) && !files.includes(f.replace(/\.(html|js)$/, ".en.$1")));
if (missingEn.length) fail("Engelse versie ontbreekt voor " + missingEn.join(", ") + ". Draai node tools/i18n/build-en.mjs en commit het resultaat.");

// 4. Kopiëren.
fs.rmSync(out, { recursive: true, force: true });
for (const f of files) {
  fs.mkdirSync(path.join(out, path.dirname(f)), { recursive: true });
  fs.copyFileSync(path.join(root, f), path.join(out, f));
}

// 5. Figtree is optioneel. Ontbreekt het bestand, dan gaat de regel uit fonts.css, zodat er geen 404 ontstaat.
if (!fs.existsSync(path.join(root, "assets/fonts/Figtree-latin.woff2"))) {
  const p = path.join(out, "assets/css/fonts.css");
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/@font-face\s*\{[^}]*Figtree[^}]*\}\s*/, ""));
  console.warn("LET OP: assets/fonts/Figtree-latin.woff2 ontbreekt, koppen gebruiken het systeemlettertype. Zie assets/fonts/README.md.");
}

// 6. Geen externe lettertypen of andere verzoeken naar Google.
const leaks = files.filter((f) => /\.(html|js|css)$/.test(f)).filter((f) => /fonts\.(googleapis|gstatic)\.com/.test(fs.readFileSync(path.join(out, f), "utf8")));
if (leaks.length) fail("Nog een verwijzing naar Google Fonts in " + leaks.join(", "));

// 7. Configuratie van Azure Static Web Apps met de tenant.
const config = fs.readFileSync(path.join(root, "tools/azure/staticwebapp.config.json"), "utf8").replace("__TENANT_ID__", local ? "00000000-0000-0000-0000-000000000000" : tenant);
fs.writeFileSync(path.join(out, "staticwebapp.config.json"), config);

const size = files.reduce((n, f) => n + fs.statSync(path.join(out, f)).size, 0);
console.log(`Site klaar in site/: ${files.length} bestanden, ${(size / 1048576).toFixed(1)} MB${local ? " (lokaal, zonder tenant)" : ""}`);
