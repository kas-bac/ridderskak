# Ridderskak: brief
Skakspil til børn, som kan reglerne og læser korte ord. Køres på iPad som webapp med ikon.

| Krav | Sådan tjekkes det |
|---|---|
| Alle skakregler er rigtige | `node vaerktoej/test.js` (perft mod kendte tal) |
| Modstanderen bliver stærkere borg for borg | Niveauer spiller mod hinanden i testen |
| Sværhed følger barnet | Sejr åbner næste borg, klar sejr åbner to, to nederlag i træk gør modstanderen blidere |
| Opgaver er korrekte | Hver opgave regnes efter i testen |
| To spillere på samme iPad | Prøves i browser |
| Ingen træk-hjælp | Ingen markering af lovlige felter, fortryd, tip eller advarsel |
| Kort dansk tekst med oplæsning | Højttalerknap |
| Skift mellem skaksæt, nye kan tilføjes | Én fil pr. sæt i `saet/`, se `CLAUDE.md` |
| Virker offline, ingen persondata | Service worker, alt gemmes kun på iPad'en |
