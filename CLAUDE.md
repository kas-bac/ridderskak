# Ridderskak
Skak-webapp til børn, på iPad. Ren HTML/CSS/JS uden byggetrin. Tekst er kort dansk, som en ny læser kan klare.

- `motor.js` regler og modstander (`TRIN` styrer styrken for borg 1-12), `app.js` skærme, `grafik.js` borge, kortets mål og lys på brikkerne, `figurer.js` de 12 modstandere (humør: rolig, glad, taenker, ked, chok), `fx.js` partikler, `opgaver.js` er genereret.
- Ingen træk-hjælp: vis ikke lovlige felter, fortryd, tip eller advarsler. Det er et bevidst valg.
- Ingen persondata og ingen kald til andre servere.

## Landskaber og brætter
Seks temaer (eng, soe, skov, sne, ruin, ild) med to borge hver, se `LAND` i `grafik.js`. Billederne i `billeder/` er genererede: ret i `vaerktoej/lav-billeder.js` og kør `node vaerktoej/lav-billeder.js [navn ...]` (kræver Google Chrome). Borgenes pladser på kortet står i `LIG` og `HOEJ` i `grafik.js`. Flyttes de, så lav `kort-l` og `kort-h` igen. Nye filer skal med i `FILER` i `sw.js`.

## Tilføj et nyt skaksæt
1. Kopiér `saet/klassisk.js` til `saet/<id>.js`. Sæt `id` (samme som filnavnet) og `navn`.
2. `farver.w`/`farver.b`: `f` fyld, `s` streg, `a` pynt.
3. Tegn `p r n b q k` som SVG-indhold i 100 x 100. Former får fyld, streg og bløde farveovergange automatisk. `class="a"` bruger pyntefarven, `class="l"` er kun streg, `class="lys"` er et lyst glimt og `class="skyg"` en skygge. Andre farver skrives som `fill="#rrggbb"`. `lys: 'vandret'` på sættet giver drejet træ. Skal hvid og sort have forskellige former, så brug `brikker: { w: {...}, b: {...} }` som i `saet/eventyr.js`.
4. Skriv id'et i `saet/liste.js`. Så kommer sættet selv med i valget og offline.
5. Kør `node vaerktoej/test.js`, og se sættet på begge feltfarver i lille størrelse. Typerne skal kunne kendes fra hinanden, og hvid fra sort.

## Test
- `node vaerktoej/test.js` regler, opgaver, skaksæt (sekunder)
- `node vaerktoej/styrke.js` niveauer mod hinanden (kun når `motor.js` er ændret)

## Udgivelse
Ligger på GitHub Pages fra grenen `main`: https://kas-bac.github.io/ridderskak/. Projektet er offentligt, så skriv aldrig navne, alder eller andre personlige oplysninger i filer eller commits. iPad'en henter selv nye udgaver, næste gang spillet åbnes med net.
