# oscarwennerstrom.se

Min hemsida. Den är helt statisk och ligger i `public`, utan byggsteg. Startsidan är `index.html` och Roslagen Rally och 3D-kontoret har egna sidor i `roslagen-rally/` och `3d-kontoret/`. Videon `public/film` är en loop inspelad ur spelet, och när spelet har fått sin adress kan den bytas mot en iframe (då behövs `frame-src` i `_headers`). Spelet Roslagen Rally har ett eget repo och en egen Worker, så de påverkar inte varandra.

- **Titta lokalt:** `npx wrangler dev`
- **Lägga ut:** Cloudflare gör det vid push till `main`, när repot är kopplat till Workern `oscarwennerstrom`.
- **Sök och AI:** `robots.txt` släpper in sökmotorer och AI-sök men stänger ute robotar som samlar in träningsdata. Stäng av Cloudflares egen hanterade robots.txt och "Block AI bots", annars kan de ändra på det.
- **Bilder och kartor:** `visa.js` öppnar dem i helskärm. En ny bild är en rad i listan `.strip` och tre storlekar i `bilder`. Kartorna i `kartor` är ritade av spelets egen kod (`src/karta.js`), en för liggande och en för stående skärm.
- **Affischer:** `bilder/affisch-*.webp` på 3D-kontorets sida länkar till spelet med `?start=<plats>`. Platserna heter som i `PLACES` i spelets `src/walk.js`. Ett okänt namn ger en slumpad start.
- **När något ändras:** uppdatera datumen i `sitemap.xml` och i JSON-LD på sidorna, och håll `llms.txt` lika med sidan.

Typsnittet är Familjen Grotesk (SIL OFL 1.1, `public/typsnitt/OFL.txt`).
