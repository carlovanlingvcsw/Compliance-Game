# Lettertypen

De game levert zijn lettertypen zelf mee, zodat er geen verzoek naar Google Fonts gaat.

| Bestand | Lettertype | Licentie |
| --- | --- | --- |
| `SourceSans3-latin.woff` | Source Sans 3, variabel gewicht, Latijnse tekens | `OFL-SourceSans3.txt` |
| `Figtree-latin.woff2` | Figtree, variabel gewicht | Nog toevoegen, met `OFL-Figtree.txt` |

## Figtree toevoegen

1. Download Figtree van fonts.google.com/specimen/Figtree (knop Get font, dan Download all). Het zip-bestand bevat `Figtree-VariableFont_wght.ttf` en `OFL.txt`.
2. Zet het om naar woff2, bijvoorbeeld met `pyftsubset Figtree-VariableFont_wght.ttf --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212" --flavor=woff2 --layout-features='*' --output-file=Figtree-latin.woff2` (vraagt het Python-pakket brotli).
3. Zet `Figtree-latin.woff2` en `OFL.txt` (als `OFL-Figtree.txt`) in deze map.

Zonder dit bestand vallen de koppen terug op het systeemlettertype. De rest werkt gewoon.
