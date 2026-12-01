# Engelse versie van de game

Het Nederlands is de enige bron. De Engelse bestanden (`*.en.js` en `index.en.html`) worden gemaakt met een script. Pas ze niet met de hand aan, want de volgende build overschrijft ze.

## Werkwijze na een wijziging in de Nederlandse tekst

1. Pas de tekst of logica aan in de gewone bestanden.
2. Draai `node tools/i18n/build-en.mjs`.
3. Staan er teksten in `tools/i18n/missing.json`, zet de vertaling dan in `tools/i18n/en.json` (Nederlands als sleutel, Engels als waarde) en draai stap 2 opnieuw.
4. Draai `node tools/i18n/check-keys.mjs` en `node tools/i18n/test-en.mjs` (server op poort 8080) en los meldingen op.
5. Bundel met `node tools/bundle.mjs --en` voor één los Engels bestand.

## Bestanden

| Bestand | Doel |
| --- | --- |
| `extract.mjs` | Haalt teksten uit de JS en HTML. Losse kleine woorden slaat het over, omdat dat meestal sleutels of klassen zijn. |
| `en.json` | De vertalingen, per volledige tekst. |
| `en-ctx.json` | Vertalingen per bestand voor wat het filter overslaat. `tekst` geldt overal in het bestand, `tekst@regel` op één regel, `sub:tekst` vervangt een stuk binnen een tekst, `post:tekst` vervangt een stuk code na de build. De sectie `*` geldt voor alle bestanden. |
| `build-en.mjs` | Bouwt de Engelse bestanden en controleert of de JS nog geldig is. |
| `check-keys.mjs` | Waarschuwt als een vertaalde tekst ook als objectsleutel dient. Dan kan een opzoeking in het Engels mislukken. |
| `scan-filtered.mjs` | Toont overgeslagen stukjes die op Nederlands lijken. |
| `test-en.mjs` | Opent elk scherm in het Engels en meldt fouten en Nederlandse resten. |

Let op: `tekst@regel` hangt aan het regelnummer in het Nederlandse bestand. Verschuift dat, dan meldt de build de regel als ongebruikt.

De Engelse versie bewaart de voortgang apart van de Nederlandse. De Engelse tekst is concept, net als de Nederlandse, tot de privacy officer hem goedkeurt.
