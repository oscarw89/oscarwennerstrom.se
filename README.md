# oscarwennerstrom.se

Min hemsida. Den är helt statisk och ligger i `public`, utan byggsteg. Startsidan är `index.html` och Roslagen Rally, 3D-kontoret och Kör Roslagsbanan har egna sidor i `roslagen-rally/`, `3d-kontoret/` och `roslagsbanan/`. Videon `public/film` är en loop inspelad ur spelet. Spelet Roslagen Rally ligger på https://rally.oscarwennerstrom.se/ och har ett eget repo och en egen Worker, så de påverkar inte varandra. Kör Roslagsbanan ligger på samma sätt på https://roslagsbanan.oscarwennerstrom.se/.

- **Titta lokalt:** `npx wrangler dev`
- **Lägga ut:** Cloudflare gör det vid push till `main`, när repot är kopplat till Workern `oscarwennerstrom`.
- **Sök och AI:** `robots.txt` släpper in sökmotorer och AI-sök men stänger ute robotar som samlar in träningsdata. Stäng av Cloudflares egen hanterade robots.txt och "Block AI bots", annars kan de ändra på det.
- **Bilder och kartor:** `visa.js` öppnar dem i helskärm. En ny bild är en rad i listan `.strip` och tre storlekar i `bilder`. Kartorna i `kartor` är ritade av spelets egen kod (`src/karta.js`), en för liggande och en för stående skärm.
- **Startsidans bildspel:** `bildspel.js` blandar bilderna i listan `games`. En ny bild är en rad där och tre storlekar i `bilder`.
- **Affischer:** `bilder/affisch-*.webp` på 3D-kontorets sida länkar till spelet med `?start=<plats>`. Platserna heter som i `PLACES` i spelets `src/walk.js`. Ett okänt namn ger en slumpad start.
- **Kör Roslagsbanan:** sidan är en försmak som fylls på. Underlaget finns i spelets repo, `docs/PLAN.md` och `dagbok/`. Kartorna `kartor/bana-*.webp` är ritade av koden i dess `kartor/index.html`. En ny bild är en rad i rätt lista `.smatt` (tågen, läget eller husen), nyast först. Tågen som snurrar är videor (`film/snurr-*.mp4`), ritade ur modellerna i `~/Projekt/Roslagsbanan-modeller`.
- **Nya bilder:** pusha bilderna först och sidan som visar dem när de svarar 200. Annars kan Cloudflare spara ett 404-svar i en vecka. Byter en bild innehåll får den `?2` efter namnet.
- **När något ändras:** uppdatera datumen i `sitemap.xml` och i JSON-LD på sidorna, och håll `llms.txt` lika med sidan.

Typsnittet är Familjen Grotesk (SIL OFL 1.1, `public/typsnitt/OFL.txt`).
