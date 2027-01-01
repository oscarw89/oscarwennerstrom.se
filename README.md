# oscarwennerstrom.se

Min hemsida. Den är helt statisk och ligger i `public`, utan byggsteg. Videon `public/film` är en loop inspelad ur spelet, och när spelet har fått sin adress kan den bytas mot en iframe (då behövs `frame-src` i `_headers`). Spelet Roslagen Rally har ett eget repo och en egen Worker, så de påverkar inte varandra.

- **Titta lokalt:** `npx wrangler dev`
- **Lägga ut:** Cloudflare gör det vid push till `main`, när repot är kopplat till Workern `oscarwennerstrom`.
- **Sök och AI:** `robots.txt` släpper in sökmotorer och AI-sök men stänger ute robotar som samlar in träningsdata. Stäng av Cloudflares egen hanterade robots.txt och "Block AI bots", annars kan de ändra på det.
- **När något ändras:** uppdatera datumen i `sitemap.xml` och i JSON-LD i `index.html`, och håll `llms.txt` lika med sidan.

Typsnittet är Familjen Grotesk (SIL OFL 1.1, `public/typsnitt/OFL.txt`).
