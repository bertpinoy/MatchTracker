# Matchpuls

Een mobiele web-app om een jeugdvoetbalwedstrijd bij te houden vanaf de zijlijn: klok, score, acties per ploeg, opstelling en wissels, een PDF-verslag achteraf en een live link waarmee de ouders kunnen meekijken. Ontstaan bij KWSC Lauwe, nu bruikbaar voor elke club met een eigen link in de clubkleuren.

**Live:** <https://matchpuls.be/> (homepagina voor bezoekers; KWSC Lauwe: <https://matchpuls.be/?club=KWSCLauwe>)

Een korte gebruikershandleiding staat in de app zelf (het **?**-icoon) en op <https://matchpuls.be/handleiding.html>.

Om te delen met trainers en ouders:
- **Homepagina** met uitleg, live voorbeeld en de proefmaand: <https://matchpuls.be/>
- **Club aanmelden** (1 maand gratis proberen, daarna € 99 per seizoen excl. btw): <https://matchpuls.be/aanmelden.html>
- **Video-uitleg** (1 minuut): <https://matchpuls.be/tutorial.html>
- **Live voorbeeld** van de ouderview (fictieve wedstrijd die altijd loopt): <https://matchpuls.be/?volg=demo>

Geschikt voor elk jeugdteam: elke trainer vult zijn eigen ploegnaam en spelers in, alles staat per telefoon. Andere clubs krijgen hun eigen naam, logo en kleur via een eigen link (zie [Andere clubs](#andere-clubs)).

De clublink op een telefoon openen en via *Deel → Zet op beginscherm* (iPhone) of *⋮ → Toevoegen aan startscherm* (Android) installeren; icoon en naam komen van de club. Daarna werkt de app als een gewone app, ook zonder internet op het veld.

---

## Screenshots

Met fictieve demodata (geen echte spelers). Bijwerken: zie [Screenshots vernieuwen](#screenshots-vernieuwen).

**Coach-app**

| Instellen | Tijdens de wedstrijd | Op het veld & doelpunten |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-instellen.png" width="250" alt="Instellen"> | <img src="docs/screenshots/02-wedstrijd.png" width="250" alt="Wedstrijdscherm"> | <img src="docs/screenshots/03-veld-doelpunten.png" width="250" alt="Op het veld, doelpunten en tijdlijn"> |
| **Wie scoorde?** | **Opstelling met keeper** | **Verslag** |
| <img src="docs/screenshots/04-wie-scoorde.png" width="250" alt="Spelerkeuze bij een doelpunt"> | <img src="docs/screenshots/05-opstelling.png" width="250" alt="Opstelling kiezen"> | <img src="docs/screenshots/06-verslag.png" width="250" alt="Verslagscherm"> |

**Ouderview (live link)**

| Live volgen | Animatie bij een doelpunt | Verloop & doelpuntenmakers |
|:---:|:---:|:---:|
| <img src="docs/screenshots/08-ouderview.png" width="250" alt="Ouderview"> | <img src="docs/screenshots/09-ouderview-goal.png" width="250" alt="GOAL-animatie"> | <img src="docs/screenshots/10-ouderview-verloop.png" width="250" alt="Verloop en rangschikking"> |

**Verder:** [doelpunten in het verslag](docs/screenshots/07-verslag-doelpunten.png) · [handleiding](docs/screenshots/11-handleiding.png)

---

## Inhoud van de repo

| Bestand | Wat het is |
|---|---|
| `rondleiding.html` | **Rondleiding in 3D** voor clubs (± 45 s, speelt vanzelf): drie telefoons (trainer, ouder, club) en voor het clubdashboard een tv in de kantine, in CSS-3D met de belangrijkste schermen in de blauwe Matchpuls-stijl, en op het einde *Club aanmelden*. Op een telefoon telkens één toestel groot. Schermen: `docs/rondleiding/*.jpg`; `docs/rondleiding/matchpuls-rondleiding.html` is dezelfde rondleiding als één bestand (alle schermen erin, ook zonder internet) om mee te sturen. Beide maak je met `tools/rondleiding.mjs` (zie de uitleg bovenaan dat script). `?scene=0…6` start bij een scène. |
| `home.html` | **Homepagina** voor bezoekers van matchpuls.be: uitleg, live voorbeeld in een telefoon, delen via verschillende apps, wat offline werkt, *Waarom Matchpuls?* (uitleg bij de naam) en *Club aanmelden*. Schermen in de blauwe Matchpuls-stijl (`docs/home/`). |
| `index.html` | De volledige app: HTML, CSS en JavaScript in één bestand, zonder externe bibliotheken of build-stap. |
| `aanmelden.html` | Aanmeldpagina voor clubs (contactgegevens, club, website). Verstuurt via een Azure Function (code en stappenplan in de privé-repo `MatchTracker-admin`); zolang die niet gekoppeld is, opent een ingevulde mail. Gelinkt onderaan alle pagina's (*Club aanmelden*). |
| `privacy.html` | Privacyverklaring (verantwoordelijke en rollen, wat staat waar, live delen met bewaartermijn van 3 maanden, kijkers en reacties, licentie en facturatie, partijen en doorgifte buiten de EU, monitoring, rechtsgronden, rechten). Gelinkt onderaan alle pagina's, samen met *Contact* (hello@matchpuls.be). |
| `handleiding.html` | Korte handleiding voor gebruikers, te openen via het **?**-menu op het instellingenscherm en via *Menu → Handleiding*. Ook offline beschikbaar. |
| `nieuw.html` | *Wat is er nieuw*: nieuwe functies, verbeteringen en opgeloste fouten per dag (nieuwste bovenaan), met uitsnedes in de clubkleuren. Te openen via het **?**-menu en *Menu → Wat is er nieuw*. Ook offline beschikbaar. |
| `opslag.js` | Wordt als eerste geladen (app, handleiding, nieuws): kopieert de oude opslagsleutels `kwsc.…` naar `mt.…` (zie [Opslag op de telefoon](#opslag-op-de-telefoon)). |
| `versie.js` | Het versienummer van de app (`APP_VERSION`), op één plek; elke pagina toont het onderaan (`class="app-version"`). |
| `nieuw.js` | De inhoud van *Wat is er nieuw* (`NEWS`) en de laatste nieuwsversie (`NEWS_LATEST`), gedeeld met de app voor het bolletje op het vraagteken. |
| `tutorial.html` | Video-uitleg van ±1 minuut om te delen met trainers: **https://matchpuls.be/tutorial.html**. Speelt de stappen af met echte schermen uit de app; gelinkt vanuit het instellingenscherm en de handleiding. Met knop voor volledig scherm (op de iPhone vult de video het venster) en een sluitknop rechtsboven. |
| `tutorial.mp4` | Dezelfde uitleg als videobestand (720×1280, ±5 MB), om te downloaden of door te sturen via WhatsApp: **https://matchpuls.be/tutorial.mp4**. |
| `mockups/iconen.html` | Ontwerp-mockup van de actie-iconen (variant A/B voor de kaarten). Niet gebruikt door de app. |
| `mockups/symbolen.html` | Ontwerp-mockup van de overige symbolen (knoppen, menu, live delen). Niet gebruikt door de app. |
| `mockups/ouderview.html` | Ontwerp-mockup van het doelpuntenoverzicht in de ouderview (variant B is ingebouwd). Niet gebruikt door de app. |
| `mockups/goal-animaties.html` | Mockup met zes mogelijke animaties bij een doelpunt in de ouderview (variant 6, volledig scherm, is ingebouwd). |
| `mockups/verloop.html` | Mockup met drie voorstellen om het doelpuntenverloop in kolommen te tonen. |
| `mockups/verloop-v2.html` | Mockup van het gekozen verloop: stand als bolletje links, daarnaast tijd, scorer en assist (ingebouwd). |
| `mockups/mijn-wedstrijden.html` | Mockup van een scherm "Mijn wedstrijden": geschiedenis op het toestel, verslag/PDF opnieuw openen, live wedstrijd verwijderen. |
| `mockups/home.html` | Mockup met drie voorstellen voor een homepagina op matchpuls.be (uitleg, schermen, live voorbeeld, Club aanmelden). |
| `mockups/home-v2.html` | Mockup v2 van de homepagina (variant C): live demo, delen via verschillende apps, uitleg over offline. |
| `mockups/aanmelden.html` | Mockup van de aanmeldpagina met wat de club krijgt en de nadruk op gratis (twee varianten). |
| `mockups/aanmelden-v2.html` | Mockup v2 van de aanmeldpagina: "gratis tijdens de opstart" en sobere lijn-iconen in de stijl van de app. |
| `mockups/logo.html` | Mockup met vier voorstellen voor een generiek logo (icoon op het startscherm, tabblad, voorbeeld bij delen via WhatsApp). |
| `mockups/logo-v2.html` | Mockup v2: concept A (vier kwarten rond een bal) in de kleuren van B (nachtblauw), in vier varianten. |
| `mockups/thema.html` | Mockup van een licht en donker thema met een zon/maan-icoon op het trainer- en ouderscherm (KWSC Lauwe en KFC Heist). |
| `mockups/nieuw.html` | Mockup van het vraagteken-menu en de pagina *Wat is er nieuw* (`mockups/nieuw-pagina.html`) met uitsnedes per club uit `docs/nieuw/<club>/` (gemaakt met `tools/nieuw-shots.mjs`). |
| `mockups/reacties.html` | Mockup van reageren met een emoji (lang drukken) op doelpunten, reddingen en mooie acties van de eigen ploeg, bij ouder en trainer. |
| `mockups/reacties-meer.html` | Mockup van meer emoji: een +-knop in de emojibalk met een raster van 24 extra emoji, en tellers ingekort tot de 4 meest gekozen. |
| `mockups/aanmelden-v3.html` | Mockup van de aanmeldpagina met 1 maand gratis proberen, alle functies (12) en één prijs per seizoen (€ 99; na de proef geen live delen en geen verslagen meer; zie roadmap #13). |
| `mockups/proef.html` | Mockup van de meldingen voor de trainer tijdens en na de proefperiode, het geblokkeerde verslag en live delen, en de herinnering bij een seizoen (roadmap #13). |
| `mockups/melden.html` | Mockup van *Idee of probleem melden*: optie in het vraagteken-menu, het venster (A: GitHub of e-mail, B: formulier in de app via de Azure Function) en de formulieren voor issues op GitHub. |
| `mockups/zonder-clublink.html` | Mockup van wat iemand zonder clublink ziet: de homepagina met de melding *Al een clublink?*, een generiek icoon op het beginscherm en Matchpuls in plaats van KWSC Lauwe als standaard. |
| `mockups/naam-matchpuls.html` | Mockup van de naamswijziging Match Tracker → Matchpuls (v115): schrijfwijze (gekozen: tweekleurig woordmerk op de homepagina), de zichtbare plaatsen en wat technisch hetzelfde blijft. |
| `mockups/logo-matchpuls.html` | Mockup van het nieuwe logo na de naamswijziging: het oude logo en de varianten A tot D (met C3 tot C6). Gekozen: C4, de voetbal boven een hartslaglijn (v121). |
| `mockups/home-hartslag.html` | Mockup van de homepagina met "De hartslag van de match" boven de titel en een compacter blok *Waarom Matchpuls?* (v125, gebouwd zoals in de mockup). |
| `mockups/tour-3d.html` | Mockup van de rondleiding in 3D (gebouwd als `rondleiding.html`). |
| `mockups/opstelling-3d.html` · `mockups/opstelling-trainer.html` | Mockups van *Op het veld in 3D* voor de ouders (gebouwd in v128: keeper in doel, automatische opstelling per aantal spelers, ter illustratie) en van de stap waarin de trainer de spelers op hun echte plaats sleept (gebouwd in v129: *Posities op het veld* in *Opstelling kiezen*, `pos` in de opstelling, onthouden per ploeg als `fieldPos`). |
| `mockups/uitslag-afbeelding.html` | Mockup van *Uitslag delen als afbeelding* (roadmap #25): knop bij trainer en ouders, de kaart in de clubkleuren, delen via het deelmenu (gelijk welk kanaal) of downloaden. |
| `mockups/aanwezig.html` | Mockup van *Wie is er vandaag?* (roadmap #24): afwezigen aanduiden voor de aftrap, laatkomer toevoegen; afwezigen staan nergens tijdens of na de wedstrijd. |
| `mockups/meerdere-ploegen.html` | Mockup van *Meerdere ploegen op één toestel* (roadmap #27): ploeg kiezen en beheren op het instellingenscherm, filter per ploeg in *Mijn wedstrijden*. Nog niet gebouwd. |
| `docs/screenshots/` | Screenshots voor deze README (fictieve demodata). |
| `docs/architectuur.html` | Grafisch overzicht van hoe de app werkt, in de algemene Matchpuls-stijl: architectuur (met kijkerssignaal en emoji-reacties via `/reactions`), gegevensmodel, wedstrijdtoestanden, updates en alle onderdelen. Niet meer gelinkt vanuit de pagina's (enkel voor beheer). Online: **https://matchpuls.be/docs/architectuur.html**. Het logo zit erin ingebed, dus de pagina werkt ook als los bestand. |
| `docs/home/` | Schermen voor de homepagina, gemaakt met de blauwe club `matchtracker` (`node tools/screenshots.mjs --club matchtracker --opp "FC De Kampioenen" --oppcolor "#fad800" --out <map>`). |
| `docs/handleiding/` | Uitsnedes van schermen voor de handleiding (enkel het relevante stuk), gemaakt door `tools/screenshots.mjs`. Ook offline beschikbaar. |
| `docs/tutorial/` | Schermen en tikposities (`taps.json`) voor de video-uitleg, gemaakt door `tools/screenshots.mjs`. |
| `tools/screenshots.mjs` | Script dat de screenshots (README én video-uitleg) automatisch maakt met Chrome/Edge in de achtergrond. |
| `tools/nieuw-shots.mjs` | Script dat per club de uitsnedes voor *Wat is er nieuw* maakt (`docs/nieuw/<club>/`), in de kleuren van die club. Werkt met meerdere rondes (club × thema) tegelijk (`--jobs`, standaard 4) en toont de voortgang; met `--nieuw` enkel de uitsnedes die nog niet bestaan. |
| `docs/nieuw/<club>/` | Uitsnedes voor *Wat is er nieuw*, per club in de clubkleuren (enkel het stuk waar het nieuwtje over gaat); `licht/` bevat dezelfde in het lichte thema. |
| `tools/brand.mjs` | Maakt de afbeeldingen in `brand/` opnieuw uit `brand/logo.svg` (Chrome/Edge op de achtergrond, geen webserver nodig). |
| `tools/tutorial-video.mjs` | Neemt `tutorial.html` op als `tutorial.mp4`. |
| `tools/mp4-faststart.mjs` | Zet de opname van Chrome om naar een gewone MP4 (juiste lengte, spoelen werkt); wordt door `tutorial-video.mjs` gebruikt. |
| `sw.js` | Service worker: bewaart de app offline en zorgt dat nieuwe versies meteen binnenkomen. |
| `manifest.webmanifest` | Web-app-manifest (naam, icoon, kleuren) zodat de app op het beginscherm geïnstalleerd kan worden. |
| `logo.png` | Clublogo van KWSC Lauwe (app-icoon, kop van de app en van het PDF-verslag). |
| `database.rules.json` | Beveiligingsregels van de Firebase Realtime Database voor het live delen. Ter referentie: de regels moeten met de hand in de Firebase-console geplakt worden. |
| `ROADMAP.md` | Mogelijke uitbreidingen (o.a. speelminuten per speler), met links naar de roadmap-issues op GitHub. |
| `clubs.js` | De clubs (naam, logo, kleuren) voor de app en de handleiding. Hier voeg je een club toe (zie [Andere clubs](#andere-clubs)). |
| `clubs/<id>/` | Huisstijl van een andere club: `logo.png` en `manifest.webmanifest` (zie [Andere clubs](#andere-clubs)). `clubs/voorbeeld/` is een fictieve testclub; `clubs/kfcheist/` is KFC Heist (logo en kleuren van kfcheist.be, met hun akkoord); `clubs/kskvlierzele/` is KSK Vlierzele (logo van kskvlierzele.be, kleur gemeten uit het logo); `clubs/neutraal/` is de grijze fictieve club 'Onze club' voor de schermafbeeldingen. |
| `brand/` | Generiek logo van Matchpuls (sinds v121: een voetbal boven een blauwe hartslaglijn met het rode live-bolletje, variant C4 uit `mockups/logo-matchpuls.html`; daarvoor een bal in een ring van vier kwarten): `logo.svg` (bron) en de afbeeldingen die daaruit gemaakt worden: iconen (512, 192, 180, 32 px, maskable) en `og.png` (1200 × 630, voorbeeld bij delen via WhatsApp). |
| `google52d7d830d9411f84.html` | Verificatiebestand van Google Search Console. Niet verwijderen. |
| `.github/ISSUE_TEMPLATE/` | Formulieren voor issues op GitHub: *Idee* (`idee.yml`, label `idee`) en *Probleem* (`probleem.yml`, label `probleem`), met een waarschuwing dat het openbaar is; `config.yml` schakelt lege issues uit en toont een contactlink *Liever privé melden?* naar het formulier in de app (`?club=matchtracker&melden`). Gebruik daar enkel `https://`-links: een `mailto:`-link maakt de hele config ongeldig, waarna GitHub de keuze tussen *Idee* en *Probleem* niet meer toont. |
| `robots.txt` · `sitemap.xml` | Voor zoekmachines: wat gecrawld mag worden en welke pagina's in Google horen (zie [Zoekmachines](#zoekmachines-en-google-search-console)). |
| `CNAME` | Eigen domein voor GitHub Pages: `matchpuls.be` (niet verwijderen). |
| `.gitignore` | Sluit lokale instellingen (`.claude/`) uit. |

---

## Functies

**Instellen**
- **Meerdere ploegen** (roadmap #27, `mockups/meerdere-ploegen.html`): bovenaan een ploegkaart met *Wissel*. Elke ploeg (`mt.teams`, gekozen ploeg `mt.team`, max. 8) heeft een korte naam, ploegnaam, spelers, speelwijze en *Enkel rugnummers*; `mt.prefs.v2` blijft de voorkeuren van de gekozen ploeg bevatten. Een wedstrijd onthoudt haar ploeg (`st.teamId`, ook in *Mijn wedstrijden*, met filter per ploeg). Wisselen kan niet terwijl een wedstrijd bezig is. *Exporteren* kan ook alle ploegen samen. Club, tegenstanders, thema en login blijven gedeeld.
- Datum en aanvangsuur (standaard vandaag en het volgende volle of halve uur, zolang je ze niet zelf aanpast).
- Ons team (standaard de naam van de club), tegenstander, kleur tegenstander (knop *Kleur* in het veld Tegenstander: 10 vaste kleuren of een eigen kleur, in een paneel; de knop pulseert tot er één keer op getikt is, `mt.oppKleurGezien`), thuis of uit.
- Eerdere tegenstanders: de app onthoudt elke tegenstander met zijn kleur (bij *Naar de wedstrijd* en bij het einde van een wedstrijd) en toont suggesties tijdens het typen; aantikken vult naam en kleur in. De lijst wordt de eerste keer aangevuld uit *Mijn wedstrijden*.
- Speelwijze: aantal periodes, minuten per periode, aantal spelers op het veld (incl. keeper), klok toont gespeelde of resterende tijd.
- Spelers: raster van rugnummers waar je een naam aan koppelt; het aantal rugnummers in de selectie is instelbaar. Spelers worden onthouden voor volgende wedstrijden.
- Overzetten: *Exporteren* geeft een code met de clubcode vooraan (bv. `KWSCLAUWE1:…`, `KFCHEIST1:…`) met spelers, ploegnaam, speelwijze en eerdere tegenstanders; die plak je op een ander toestel of nieuw adres bij *Importeren*. Oude codes (`KWSC1:…`) en codes van een andere club worden ook gelezen; bij een andere club vermeldt de bevestiging van welke club de code is.

**Tijdens de wedstrijd**
- Klok per periode met pauze, aanpassen (±10 s, ±1 min, exact instellen) en een alarm (geluid + trillen) als de tijd om is. De klok blijft correct lopen als de telefoon vergrendeld wordt; het scherm blijft aan zolang de klok loopt.
- 16 acties voor beide ploegen: doelpunt (met optionele assist), strafschop raak/gemist, eigen doelpunt, schot, redding, hoekschop, vrije trap, buitenspel, gele/rode kaart, wissel, blessure, grote kans, mooie actie, notitie.
- Voor onze ploeg verschijnt een keuzevenster met rugnummers en namen; voor de tegenstander alleen een optioneel rugnummer.
- Na elke actie verschijnt onderaan een korte melding in de clubkleur met *Ongedaan* (ook in Safari op iPhone goed zichtbaar, boven de browserbalk). De melding staat in een doorzichtige vaste houder (`.toastwrap`) en is onzichtbaar als ze weg is: Safari 26 kleurt anders zijn balk onderaan in de kleur van een vast element aan de onderrand en houdt die kleur tot een herlaadbeurt.
- Elke actie kan ongedaan gemaakt, bewerkt (ploeg, tijd, spelers, notitie) of verwijderd worden.
- Zodra er gescoord is, toont de wedstrijdpagina een kaart met doelpuntenmakers en assistgevers; onze ploeg staat daarin altijd eerst (ook in de ouderview, het verslag en de PDF), ook bij een uitwedstrijd.
- Op de kaart *Op het veld* staat een gele kaart naast spelers die al geel kregen.
- Elk keuzevenster sluit met de ✕ rechtsboven, door het naar beneden te vegen of door ernaast te tikken.

**Opstelling**
- **Wie is er vandaag?** (roadmap #24, `mockups/aanwezig.html`): bij de eerste opstelling voor de aftrap eerst aanduiden wie afwezig is (`st.absent`, rugnummers bij deze wedstrijd; `presentList()`). Afwezigen verdwijnen uit opstelling, bank, spelerkeuze en speelminuten; tijdens en na de wedstrijd staan ze nergens, behalve bij *Menu → Laatkomer toevoegen* (laatkomer naar de bank). Niet in de live link; wel bewaard in *Mijn wedstrijden* (nodig voor het verslag).
- De selectie (`squadList()`) is dezelfde op het instellingenscherm, in de opstelling, op de bank en bij het kiezen van een speler: de rugnummers in `players` (met of zonder naam, bv. `{"7":"Lucas","11":""}`), aangevuld met rugnummers zonder naam (vanaf 1) tot `squadSize`. Bij *Onze spelers* pas je per speler naam en rugnummer aan of verwijder je hem; elke aanpassing legt alle rugnummers vast in `players` (`setSquad()`), zodat een gewijzigd nummer niet opnieuw aangevuld wordt.
- Bij de aftrap en op het einde van elke periode kies je wie (start) op het veld staat, en duid je een keeper en een kapitein aan (de keeper mag ook kapitein zijn). Nooit meer spelers dan ingesteld.
- Wissels werken de opstelling automatisch bij (erin = bank, eruit = veld). Een redding wordt meteen aan de keeper gekoppeld; wie de keeper vervangt wordt keeper.
- Rood of twee keer geel haalt een speler van het veld; uitgesloten spelers kunnen niet meer terugkomen.
- In de tijdlijn staat elke opstelling met nummer en naam; de keeper (handschoen-badge) en de kapitein (C-badge), beide in de clubkleur, zijn gemarkeerd, ook bij *Op het veld* en bij de ouders. De kapitein blijft dat tot de volgende opstelling; op de bank of uitgesloten verdwijnt de C. Tik je in de opstelling de keeper of kapitein weg en terug, of komt de laatste kapitein of keeper van de bank terug in de opstelling, dan is hij het vanzelf weer; enkel *–* kiezen haalt het weg.

**Na de wedstrijd**
- Verslag met eindstand, score per periode, statistieken, doelpunten (eerst het verloop met tussenstand, dan de rangschikking van doelpuntenmakers en assistgevers), speelminuten en alle acties. Tijdens de match te openen via *Menu → Verslag & PDF*.
- **Speelminuten** (roadmap #1): per speler de minuten per periode en in totaal, in het verslag, de PDF en de tekst; enkel voor de trainer, niet in de ouderview. `playMinutes()` rekent ze uit met dezelfde regels als *Op het veld* (`walkLineup()`): van de start van een periode (sec 0) tot `period_end` (of de klok nu), met wissels, rood/2× geel en een aangepaste opstelling op hun tijdstip. Een opstelling die in de eerste 30 s van een periode aangepast wordt (`LINEUP_GRACE`), geldt als startopstelling. Periodes zonder opstelling krijgen een `?` en een opmerking.
- PDF-verslag (A4, met clublogo, aanvangsuur en een overzicht van doelpuntenmakers en assistgevers) delen of downloaden, of het verslag als tekst delen (bv. WhatsApp).
- **Uitslag delen als afbeelding** (roadmap #25, `mockups/uitslag-afbeelding.html`): na het einde een PNG van 1080 px breed in de clubkleuren met eindstand, score per periode en doelpunten (meer dan 8: per speler samengevat), in de browser getekend (`buildResultImage()`, canvas) en gedeeld via het deelmenu van de telefoon, anders gedownload. De hoogte past zich aan het aantal doelpunten aan. In het verslag (trainer, geblokkeerd na de vervaldatum) en op de live pagina na het einde (ouders, altijd). Doelpunten van de tegenstander staan als "Tegenstander"; namen volgen *Enkel rugnummers*.
- *Mijn wedstrijden*: de laatste 30 wedstrijden van dit toestel (bewaard op de telefoon, ook zonder live delen). Per wedstrijd: verslag terug openen, PDF of live link opnieuw delen, de live wedstrijd uit de database verwijderen (alleen als dit toestel de eigenaar is) of uit de lijst halen. Bij *Uit mijn lijst verwijderen* van een wedstrijd die nog live staat, vraagt de app of hij ook uit de database moet (*Ook live verwijderen*) of enkel uit de lijst; in dat laatste geval blijft de ouderlink werken. Met ＋ voeg je een oudere live wedstrijd toe via de live link. De spelerslijst staat niet in Firebase; de namen komen dan uit de opstellingen en acties van die wedstrijd (`playersFromEvents()`), zodat ze ook in de speelminuten en de PDF staan.

**Homepagina, clubs en aanmelden**
- Bezoekers zonder clublink krijgen de homepagina (`home.html`): uitleg, het live voorbeeld in een telefoon, delen via verschillende apps, wat offline werkt, en *Club aanmelden*. Trainers, ouders met een live link en apps op het beginscherm gaan meteen naar de app (zie [Homepagina of app?](#homepagina-of-app)).
- Elke club heeft een eigen link (`?club=<code>`) met naam, logo, kleuren, en icoon en naam op het beginscherm; ook de handleiding en het PDF-verslag volgen de club (zie [Andere clubs](#andere-clubs)).
- *Club aanmelden* (`aanmelden.html`): wat de club krijgt (18 functies), 1 maand gratis proberen en daarna € 99 per club per seizoen, excl. btw (voor elke club, ook het eerste seizoen; factuur op naam van de vzw, geen automatische verlenging), met de vermelding dat zonder seizoen live delen en verslagen stoppen, en een formulier dat via een Azure Function mailt (code in de privé-repo `MatchTracker-admin`). De proefperiode en licentie worden afgedwongen (v94, roadmap #13): zie [Licentie en proefperiode](#licentie-en-proefperiode).
- Homepagina, privacy, aanmelden en de handleiding vanaf de homepagina hebben dezelfde nachtblauwe Matchpuls-stijl; het generieke logo staat in `brand/`. Enkel de club `matchtracker` geeft de handleiding en *Wat is er nieuw* die stijl; de grijze club `neutraal` krijgt er zijn eigen clubstijl (logo en kleur), zoals elke andere club.

**Licht of donker thema**
- Zon/maan-icoon op het instellingenscherm (naast *Mijn wedstrijden*), op het wedstrijdscherm (naast live delen) en op de live pagina van de ouders. Standaard donker; de keuze wordt per toestel onthouden (`mt.theme`).
- In licht houden knoppen en vlakken de clubkleur; tekst in de clubkleur gebruikt de donkere variant uit `clubs.js` (`pdfDark`), en ploegkleuren als tekst worden donkerder gemengd. De ingebedde demo op de homepagina blijft donker.

**Hulp en nieuws**
- Het **?**-icoon op het instellingenscherm opent een klein menu: *Handleiding*, *Video-uitleg* en *Wat is er nieuw*. Ook in *Menu* (⋯) op het wedstrijdscherm staat *Wat is er nieuw*.
- Op de live pagina van de ouders staat tussen het zon/maan-icoon en de sluitknop een ✦-icoon: `nieuw.html?club=<club>&volg=<code>` toont enkel de punten met `o:1` (eventueel met eigen titel/tekst `oh`/`op`) en *Terug naar de wedstrijd*. Bolletje zolang `NEWS_LATEST_OUDERS` niet gezien is (`mt.newsSeenOuders`).
- *Wat is er nieuw* volgt het licht/donker thema van de app, met uitsnedes in dat thema (`docs/nieuw/<club>/` en `docs/nieuw/<club>/licht/`).
- **Idee of probleem melden** (vraagteken-menu en *Menu*, ook via `?melden` en de links in *Wat is er nieuw* en de handleiding): een kort formulier (idee of probleem, tekst, optioneel e-mail) dat met versie, club en toestel naar de Azure Function `melding` gaat (privé-repo `MatchTracker-admin`), die mailt naar hello@ en eventueel een GitHub-issue maakt. Lukt dat niet, dan opent een ingevulde mail. Op GitHub zelf zijn er formulieren voor *Idee* en *Probleem* (`.github/ISSUE_TEMPLATE/`, labels `idee` en `probleem`); lege issues zijn uitgeschakeld. De link *Open een issue* onderaan het formulier in de app (`GH_NEW`) gaat naar `github.com/BPITConsulting/MatchTracker/issues/new/choose`.
- *Wat is er nieuw* (`nieuw.html`) toont per dag de nieuwe functies, verbeteringen en opgeloste fouten, met uitsnedes in de clubkleuren. Is er nieuws sinds het laatste bezoek, dan krijgt het vraagteken een bolletje in de clubkleur en staat er *Nieuw* bij de optie (`mt.newsSeen`).

**Melding vanuit de beheersite** (roadmap #114, `mockups/melding.html`)
- Een banner bovenaan voor trainers (`#mb`, op elk scherm), op de live pagina van de ouders en op het clubdashboard (in de kop; op het kantinescherm compact en zonder ✕). Niveau *info* (blauw), *onderhoud* (oranje) of *storing* (rood, niet weg te tikken).
- Bron: Firebase `/status` = `{id, niveau, titel, tekst, voor:'trainer,ouders,dashboard', clubs:'*' of 'a,b', van, tot, t}`; iedereen leest, enkel het beheeraccount schrijft (tab *Banner* in de beheersite, met een logboek in `/beheer/statuslog`).
- De app haalt `/status` op bij het openen, elke 5 minuten zolang de pagina zichtbaar is, bij terugkomen en bij terug online (±200 bytes), en kijkt elke minuut of `van`/`tot` voorbij is. Weggetikt: `mt.statusSeen` = id. Offline of geen antwoord: geen banner. Niet in het live voorbeeld (`?volg=demo`).

**Tornooi** (roadmap #26)
- Bovenaan het instellingenscherm kies je *Wedstrijd* of *Tornooi*. Een tornooi heeft een naam en een eigen speelwijze (standaard 1 × 12 min) die de speelwijze van de ploeg niet verandert (`st.teamPlan` bewaart die van de ploeg; zie `save()`).
- Elke wedstrijd van het tornooi is een gewone wedstrijd met `st.trn = {id, name, nr}`. Na het eindsignaal start *Volgende wedstrijd* in het verslag de volgende: tegenstander (suggesties zonder wie al gespeeld werd), aanvangsuur en optioneel de opstelling van de vorige als voorstel (`lineupHint`); afwezigen, ploeg, thuis/uit, beker en de live-keuzes gaan mee.
- Balk bovenaan het wedstrijdscherm en *Menu → Tornooi* openen het overzicht van de dag: uitslagen (W1, W2 …), gewonnen/gelijk/verloren, doelpunten, speelminuten van vandaag (enkel trainer), delen als PDF, afbeelding (1080 px) of tekst, *Volgende wedstrijd* en *Tornooi afsluiten*.
- Live: elke wedstrijd heeft haar eigen live code. Na de eerste geslaagde publicatie van een tornooiwedstrijd schrijft de trainer `volgende: <nieuwe code>` in de vorige wedstrijden van het tornooi (enkel zijn eigen wedstrijden, dus geen nieuwe Firebase-regels). Een ouder op een oude link springt vanzelf mee (`switchVolg`, de adresbalk volgt). `liveBody` bevat `trn: {name, nr, closed, prev}` met de vorige uitslagen; tussen twee wedstrijden ziet de ouder *Wachten op de volgende wedstrijd*, na het afsluiten het eindoverzicht (delen als afbeelding). Op het clubdashboard krijgt een tornooiwedstrijd het tornooi-icoon.
- *Mijn wedstrijden* toont een tornooi als één kaart; een tornooi telt als één plaats in de lijst van 30 (`saveHist`).
- Het tornooi loopt tot *Tornooi afsluiten* of tot middernacht; *Nieuwe wedstrijd* tijdens een tornooi vraagt eerst of het afgelopen is.

**Live link voor ouders**
- *Namen in de live link* (in het venster *Live link voor ouders*, voor en tijdens live delen): **Voornamen** (standaard) of **Enkel rugnummers** (`liveNumbersOnly`, onthouden per toestel en mee in *Exporteren*). Met enkel rugnummers haalt `liveEvents()` de namen uit alle spelerslabels (`"#7 Lucas"` → `"#7"`) voor ze naar Firebase gaan; notities gaan ongewijzigd mee. Lokaal blijven de namen staan. Geen nieuwe Firebase-regels nodig.
- Met 📡 *Start live delen* krijg je een link (`…/index.html?volg=<code>&club=<club>`; de code is 18 veilig willekeurige tekens, `rid()` met `crypto.getRandomValues`, en de app gaat eerst na dat ze nog niet bestaat), te delen via WhatsApp, Signal, Messenger, Telegram, sms, Teams, een club-app of e-mail. Ouders zien zonder account het aanvangsuur (tot de aftrap), de score, de klok, wie op het veld staat (tot het einde van de match), het verloop van de doelpunten met daaronder de doelpuntenmakers en assistgevers, en de tijdlijn, live bijgewerkt.
- **Live voorbeeld** (`?volg=demo`, ook via de handleiding en ingebed in de homepagina met `&embed`): een fictieve wedstrijd die de klok rond loopt, in de echte ouderview. Geen Firebase en geen server: de stand wordt uit het uur berekend, dus iedereen ziet op hetzelfde moment hetzelfde. Elke ronde duurt 30 min (2 min voor de aftrap, 4 × 5 min met 1 min rust, 5 min einde) en heeft een eigen tegenstander, verloop en een fictief aantal kijkers. Deelbaar met iedereen: https://matchpuls.be/?volg=demo
- Het aantal (anonieme) kijkers is zichtbaar voor ouders en coach.
- Een knipperend rood bolletje toont dat de klok loopt; ouders sluiten de live pagina met ✕ rechtsboven (terug naar de vorige pagina, of het venster sluiten).
- Scoort onze ploeg, dan wordt het scorebord bij de ouders ±2,5 s geel met "GOAL!", scorer, assist en nieuwe stand (niet bij een tegendoelpunt en niet als de telefoon "minder beweging" gebruikt).
- Is de live wedstrijd verwijderd (of klopt de link niet), dan ziet de ouder enkel het clublogo, de titel en "Wedstrijd niet gevonden"; geen leeg scorebord of kaarten.
- Voor de aftrap toont de grote klok bij de ouders dezelfde tekst als linksboven (bv. "Aftrap om 15:30").
- Tijdens de rust na een kwart of helft toont de grote klok bij de ouders én bij de trainer geen stilstaande tijd, maar dezelfde tekst als linksboven (bv. "Rust na K2").
- **Reageren met een emoji**: ouders houden een doelpunt (ook strafschop raak), redding of mooie actie van onze ploeg ingedrukt en kiezen 👏 🔥 ⚽ 😍 💪 of 😮, of via **+** uit een raster met 24 extra emoji (één per ouder per actie; nog eens tikken haalt ze weg, een teller aantikken kiest die emoji). Opslag in `/reactions/<wedstrijd>/<actie>/<kijker-ID>` met een code (`clap`, `fire`, `ball`, `love`, `strong`, `wow` en de 24 extra codes uit `RX_EXTRA` in `index.html`); de regels laten enkel die codes toe en enkel bij acties die de trainer in `react` van de wedstrijd vrijgeeft. De telefoon van de trainer haalt de reacties elke 15 s op en stuurt ze mee in de wedstrijd (`rx`), zodat ouders de tellers krijgen zonder extra verbinding; de trainer ziet ze in de tijdlijn en het verloop. Onder een actie staan de 4 meest gekozen emoji en "+N" voor de rest (tik om alles te tonen). Het live voorbeeld toont fictieve reacties.
- In het verloop van de doelpunten bij de ouders staat het meest recente doelpunt bovenaan; bij de trainer, in het verslag en de PDF blijft het chronologisch.
- Elke andere nieuwe actie van onze ploeg op de tijdlijn (schot, redding, kaart, wissel …) toont bij de ouders een korte melding onderaan in de clubkleur, net als bij de trainer. Geen melding voor doelpunten, acties van de tegenstander of bij het eerste laden.
- Een nieuwe wedstrijd starten of *Stop live delen* sluit het delen netjes af ("Live gestopt").
- Live wedstrijden blijven in de database tot je ze verwijdert via *Mijn wedstrijden* → *Live wedstrijd verwijderen* (er wordt niets automatisch gewist).

---

## Hoe het werkt

### Opslag op de telefoon
Alles staat in `localStorage` van de browser; er is geen eigen server.
Alle sleutels beginnen met `mt.`. Tot v106 was dat `kwsc.` (uit de tijd dat de app enkel voor KWSC Lauwe was): `opslag.js` kopieert bij het openen elke oude sleutel naar de nieuwe naam als die nog niet bestaat, zodat niemand iets kwijtraakt (ook niet de anonieme login, die eigenaar is van de live wedstrijden). De oude sleutels blijven voorlopig staan en kunnen in een latere versie weg.

| Sleutel | Inhoud |
|---|---|
| `mt.match.v2` | De huidige wedstrijd: instellingen, status, klok en alle acties. |
| `mt.prefs.v2` | Voorkeuren die bewaard blijven tussen wedstrijden (team, speelwijze, spelers). |
| `mt.auth` | Anoniem Firebase-account van deze telefoon (tokens), alleen nodig voor live delen. |
| `mt.published` | Live wedstrijden die deze telefoon aanmaakte. |
| `mt.viewerId` | Willekeurige anonieme code als deze telefoon als ouder meekijkt. |
| `mt.history` | Mijn wedstrijden: de laatste 30 wedstrijden (instellingen en alle acties); een tornooi telt als één. |
| `mt.trn` | Het lopende tornooi: `{id, name, date, teamId, plan, lives, closed}` (speelwijze van het tornooi en de live codes van zijn wedstrijden). |
| `mt.oppKleurGezien` | `1` zodra de trainer één keer op de knop *Kleur* (kleur tegenstander) tikte; daarna pulseert die knop niet meer. |
| `mt.statusSeen` | Id van de laatste melding uit de beheersite die op dit toestel weggetikt werd. |
| `mt.opponents` | Eerdere tegenstanders met hun kleur (max. 80), voor de suggesties bij het typen. |

### Gegevensmodel
Een wedstrijd is een lijst **acties** (`events`). Score, statistieken, opstelling, keeper en uitsluitingen worden telkens **uit die lijst afgeleid** in plaats van apart bijgehouden. Daardoor blijft alles kloppen na ongedaan maken, bewerken of verwijderen.

- Gewone actie: `{type, team:'us'|'them', period, sec, player, assist, in, out, note}`
- Systeemactie (`sys:true`): `period_start`, `period_end` en `lineup` (opstelling met `players`, `keeper` en `captain`, en optioneel `pos`: de posities die de trainer koos, `{rugnummer: [x, y]}` in procent van het veld, keeper niet meegerekend; bij een wissel neemt de invaller de positie over, zie `walkLineup`).
- Spelers worden opgeslagen als label, bv. `"#7 Lucas"`.

### Live delen (Firebase)
- Firebase Realtime Database via de **REST-API**, zonder Firebase-SDK.
- De coach-telefoon meldt zich **anoniem** aan (Firebase Authentication) en schrijft de volledige wedstrijd naar `/matches/<code>` bij elke wijziging (zonder echo terug: `print=silent`). Tijdens het spel stuurt hij elke 20 s enkel een klein klokseintje (PATCH van de klokvelden, ±130 bytes i.p.v. de hele wedstrijd), zodat de klok bij de ouders synchroon blijft. Staat *Clubdashboard* aan (standaard; `liveDash` per ploeg), dan schrijft hij na elke volledige update ook een korte samenvatting naar `/live/<club>/<code>` (ploeg, tegenstander, kleur, stand, status, periode, klok, beker en strafschoppen; geen namen). Het **clubdashboard** (`index.html?club=<id>&live`, kantine: `&tv`) leest enkel `/live/<club>` elke 20 s, zonder open verbinding; een tik opent `?volg=<code>&club=<id>&van=dashboard` met een terugknop. Zonder `&van=dashboard` heeft de live pagina rechtsboven een knopje *Alle wedstrijden* naar het dashboard. Voorbeeldclubs tonen fictieve wedstrijden. Zonder de regels voor `/live` weigert Firebase de samenvatting en werkt live delen gewoon verder. De nachtelijke opkuis (admin-repo) wist elke nacht de samenvattingen van vorige dagen (laatste update ouder dan 3 uur om 3:00 UTC; de regels laten het opkuis-account wissen vanaf 2 uur oud); de wedstrijd zelf blijft 90 dagen. Elke volledige update bevat `ver` (de app-versie van de coach-telefoon op dat moment) en `ver0` (de versie waarmee de wedstrijd op die telefoon aangemaakt werd; ontbreekt bij wedstrijden van vóór v140).
- Ouders lezen mee via `EventSource` (server-sent events) en voegen de klokseintjes samen met wat ze al hebben. Om zuinig te blijven met verbindingen en download (Firebase staat sinds december 2026 op het Blaze-plan: 10 GB download per maand gratis, daarboven betalend), is die live verbinding er enkel als de pagina zichtbaar is én de wedstrijd bezig is (spel, pauze, rust). Voor de aftrap wordt elke 15 s opgehaald, na het einde elke 60 s, op de achtergrond niet. Valt de live verbinding weg (of wordt ze geweigerd), dan wordt elke 15 s opgehaald.
- Download: ±0,5 MB per kijker per wedstrijd (ruwe schatting; 10 GB/maand gratis). Het echte verbruik (verbindingen, download, opslag) staat onderaan de beheersite en in Zabbix (admin-repo), en in de Firebase-console bij *Realtime Database → Gebruik*.
- De klok bij de ouders volgt de gespeelde tijd die de coach doorstuurt, zodat een verschil tussen de klokken van beide telefoons geen rol speelt.
- Kijkers schrijven elke 30 s een servertijdstip naar `/viewers/<code>/<anonieme code>`; wie in de laatste 70 s een seintje gaf, telt mee.

Configuratie staat bovenaan het blok *LIVE DELEN* in `index.html` (`LIVE.apiKey`, `LIVE.dbUrl`). Deze waarden zijn bij Firebase publiek bedoeld; de beveiliging zit in de regels.

### Licentie en proefperiode
Per club staat in Firebase `/clubs/<id>`: ofwel `{tot: <tijdstip in ms>, proef: true|false}`, ofwel `{onbeperkt: true}` (uitzondering). Alleen de beheerder past dit aan in de Firebase-console (*Realtime Database → Data*); de regels laten niemand anders schrijven.
- De trainer-app haalt de status op bij het openen, bij terug online en bij terugkomen in de app, en bewaart ze (`mt.lic`), zodat het ook offline werkt. De klok terugzetten helpt niet: de app rekent met de laatst geziene tijd (`mt.timeSeen`).
- Meldingen bovenaan het instellingenscherm: tijdens de proef met het aantal resterende dagen; de laatste 5 dagen oranje (ook op het wedstrijdscherm en één keer per dag als melding onderaan); bij een betaalde licentie pas 14 dagen voor het einde; na de vervaldatum rood.
- Na de vervaldatum: geen nieuwe wedstrijd starten (de knop *Naar de wedstrijd* is uitgeschakeld; een lopende wedstrijd mag uit), geen live delen (ook de regels weigeren het) en geen verslag, PDF of tekst; oude verslagen in *Mijn wedstrijden* blijven leesbaar. De knop *Licentie verlengen* opent een mail naar hello@matchpuls.be.
- Club niet gevonden in `/clubs`: verlopen. Toestel dat de status nog nooit kon ophalen: alles toegelaten.
- Testen: `?club=voorbeeld` is altijd verlopen, `?club=voorbeeld&proef=5` toont 5 resterende dagen. `neutraal` en `matchtracker` zijn onbeperkt (homepagina, screenshots).
- Een licentie verlengen: zet `tot` op het einde van het seizoen (bv. 30 juni) en `proef` op `false`. Publiceren is niet nodig; de app neemt de nieuwe datum over bij het volgende openen.
- Nieuwe club: voeg ze toe onder `/clubs` (bv. `{tot: <einde proef>, proef: true}`), anders geldt ze als verlopen. Dat kan in de beheersite (Verlengen) of in de console. Welke club welke licentie heeft, staat bewust niet in deze openbare repo: kijk in de beheersite of in Firebase.
- Tijdstippen in ms: bv. 31/12/2026 23:59 = `1798757999000`, 30/06/2027 23:59 = `1814392799000` (berekenen met `node -e "console.log(Date.parse('2027-06-30T23:59:59+02:00'))"`).

### Beveiligingsregels (`database.rules.json`)
- `/clubs/<id>`: iedereen mag lezen, niemand schrijven (enkel de beheerder via de console).
- `/matches/<code>`: iedereen met de link mag lezen; alleen het account dat de wedstrijd aanmaakte mag ze wijzigen of verwijderen. De lijst van alle wedstrijden opvragen kan niet, behalve voor het alleen-lezen monitoringaccount van Zabbix (anonieme gebruiker `qqcPVNHZTcOSWH2DOsKbrp6vg913`), dat zo het aantal live wedstrijden en kijkers telt. Daarvoor staat er ook een index op `srv` (`.indexOn`), zodat enkel recente wedstrijden opgehaald worden. Wordt die gebruiker verwijderd of de regel weggehaald, dan meldt Zabbix "No live match data". Een wedstrijd mag enkel live als de club in `/clubs` `onbeperkt` is of een `tot` in de toekomst heeft. Wedstrijden van de voorbeeld- en testclubs (`neutraal`, `matchtracker`, `voorbeeld`) worden geweigerd: die clubs kunnen niet live delen (zie `NO_LIVE_CLUBS` in `clubs.js`), zodat ze geen gratis achterdeur zijn als er later een proefperiode komt (#13).
- **Beheeraccount** (anonieme gebruiker `NJLAy2Cmf6VNJ9BbdcOtMykQUUw2`, gebruikt door de beheersite admin.matchpuls.be in de privé-repo `MatchTracker-admin`): mag de lijst van `matches` (de laatste 7 dagen, via de index op `srv`) en `live` lezen, om per club het aantal wedstrijden te tellen. Daarnaast verlengt het licenties: het mag `/clubs/<id>` schrijven, maar enkel een geldige licentie (`{tot: <getal>}`, eventueel met `proef: true`, of `{onbeperkt: true}`, niets anders). Het mag een licentie ook wissen: de beheersite doet dat voor een club die niet in `clubs.js` staat (bv. na een test met de wizard Nieuwe club), voor de testclub van de ketentest, en bij *Club verwijderen* (samen met een PR die de club uit `clubs.js` haalt). Elke wijziging komt in `/beheer/historiek` (club, tijdstip, wie, van en naar, notitie): alleen dit account mag die lezen, en het mag er enkel regels bijschrijven, niet wijzigen of wissen.
- **Back-up** (`/beheer/backup`): elke nacht maakt de Azure Function `backup` (privé-repo) met het opkuis-account een back-up van `/clubs` en heel `/beheer` naar Azure Blob Storage (35 dagen, zie `privacy.html`). Daarvoor mag het opkuis-account `/beheer` lezen; in `/beheer/backup` schrijft het een kort verslag (tijdstip, ok, bestandsnaam, grootte, aantallen), dat de beheersite en Zabbix lezen. De wedstrijden zitten niet in de back-up.
- **Contactpersonen** (`/beheer/contacten/<club>`, sinds v159): per club hoogstens 3 personen (`naam`, `email`, `tel`, `rol`: `hoofdcontact`, `facturatie` of `andere`), `facturatie` (`vzw`, `adres`, `ondernemingsnummer`, `email`), `automatisch` (herinneringen aan/uit), `notitie`, en `t` (servertijd) en `door` van de laatste wijziging. Enkel het beheeraccount schrijft; *Club verwijderen* wist alles. In `mails/<key>` komt elke herinnering die naar de club ging (servertijd, `door`, `sjabloon`, `onderwerp`, `auto`; niet de tekst of de adressen), enkel toevoegen: door het beheeraccount (knop *Herinnering sturen*) of door het opkuis-account (de Azure Function `herinnering`, 14, 7 en 1 dag voor het einde van de licentie; enkel bij een club die al contactgegevens heeft). Beide accounts lezen. De app zelf leest of schrijft hier niets.
- **Ketentest** (`/beheer/ketentest`): het resultaat van de laatste ketentest van de beheersite (tijdstip in servertijd, `ok`, `ms`, `door`, de stappen). Enkel het beheeraccount leest en schrijft; elke test vervangt de vorige. De app zelf leest of schrijft hier niets.
- **Verslagen van de geplande taken** (`/beheer/taken/herinnering`, `/beheer/taken/opkuis`): na elke uitvoering schrijft de Azure Function `herinnering` of `opkuis` (privé-repo) met het opkuis-account een kort verslag (servertijd `t`, `ok`, duur `ms`, korte `fout`), dat de beheersite en Zabbix lezen om te zien of de taken nog lopen. Geen namen of adressen.
- **Gebruik per club** (`/beheer/gebruik/<club>/<code>`, `/beheer/gebruikverslag`, sinds v160): elke nacht telt de Azure Function `gebruik` (privé-repo) met het opkuis-account per gestarte wedstrijd van een club met een licentie `d` (datum), `ploeg`, `af` (afgewerkt), `kijkers`, `rx` (aantal reacties) en `ver` (app-versie); geen namen, tegenstander of score. Bewaard voor het lopende en het vorige seizoen (zie `privacy.html`), ook als de wedstrijd zelf na 90 dagen gewist is. Het opkuis-account schrijft, met een verslag in `/beheer/gebruikverslag` (servertijd, ok, aantallen); het beheeraccount leest en mag enkel het gebruik van een club wissen (*Club verwijderen*). De app zelf leest of schrijft hier niets.
- **Aanmeldingen** (`/beheer/aanmeldingen`, sinds v154): de Azure Function van de aanmeldpagina bewaart elke aanmelding hier met het opkuis-account (enkel nieuwe toevoegen, met status `nieuw` en servertijd). Het beheeraccount leest ze, zet de status (`nieuw`, `behandeld`, `club gemaakt`) of een notitie en mag ze verwijderen; het opkuis-account wist ze na 12 maanden (zie `privacy.html`). De app zelf leest of schrijft hier niets.
- **Meldingen** (`/beheer/meldingen`, sinds v155): de Azure Function `melding` bewaart elk idee of probleem uit de app (*Idee of probleem melden*) hier met het opkuis-account, op dezelfde manier als de aanmeldingen (enkel nieuwe toevoegen, met status `nieuw` en servertijd; velden `soort`, `tekst`, `club`, `versie`, `toestel`, `email`). Het beheeraccount leest ze, zet de status (`nieuw`, `in behandeling`, `opgelost`, `niet weerhouden`), een notitie of het nummer van het GitHub-issue (`issue`), en mag ze verwijderen; het opkuis-account wist ze na 12 maanden. Stuurt de beheersite de melder een antwoord (mail van hello@), dan bewaart het beheeraccount dat in `antwoorden/<key>` (sinds v156: servertijd, `door`, `sjabloon`, `onderwerp`; niet de tekst of het adres), enkel toevoegen. De app zelf leest of schrijft hier niets.
- **Opkuis-account** (anonieme gebruiker `aZNOFWRoUNVliy0FWMzyA4jSE852`, gebruikt door de nachtelijke Azure Function in de privé-repo `MatchTracker-admin`): mag de lijst van `matches` lezen en de sleutels van `viewers` en `reactions`, en mag enkel wissen: wedstrijden waarvan de laatste update (`srv`) ouder is dan 90 dagen of die geen `srv` hebben, en kijkers en reacties van zo'n wedstrijd of zonder wedstrijd. Bewaartermijn: zie `privacy.html` (3 maanden).
- `/viewers/<code>/<id>`: een kijker mag alleen een eigen tijdstip schrijven, en alleen bij een bestaande wedstrijd. De eigenaar van de wedstrijd mag de kijkers wissen.
- `/reactions/<code>/<actie>/<id>`: een kijker mag alleen op die plek een emoji-code uit de vaste lijst schrijven of wissen (zie `RX` in `index.html`; nieuwe emoji = code toevoegen in `RX_EXTRA` én in de regels), en alleen bij een actie die in `/matches/<code>/react` staat (eigen doelpunt, redding, mooie actie). De eigenaar van de wedstrijd mag alle reacties wissen.

Firebase-project: `kwsc-matchtracker` (historische naam uit de tijd dat de app enkel voor KWSC Lauwe was; een project-ID kan niet hernoemd worden). In de Firebase-console moet **Authentication → Anoniem** aanstaan (zonder *auto clean-up*: een gewist account kan zijn lopende wedstrijd niet meer bijwerken).

### PDF
Het PDF-verslag wordt in de browser zelf gemaakt door een kleine ingebouwde PDF-generator (Helvetica, A4, logo als JPEG). Daardoor werkt het ook offline.

### Iconen
Alle iconen zijn inline SVG-symbolen bovenaan `<body>` in `index.html`: `i-…` voor de acties, `s-…` voor de overige symbolen. Gebruik in de code via `ico('goal')` en `sym('live')`.

`handleiding.html` bevat een **kopie** van dezelfde symbolen. Pas je een icoon aan in `index.html`, kopieer dan het `<svg … aria-hidden="true">`-blok ook naar de handleiding. De ontwerpen staan in `mockups/` (open ze lokaal in de browser).

---

## Structuur van `index.html`

Het script is opgedeeld in blokken met een kopcommentaar:

1. **Constanten**: acties (`TYPES`), vragen in de keuzevensters, kleuren.
2. **state**: laden/bewaren van de wedstrijd en voorkeuren; meekijkmodus bij `?volg=`; demo bij `?volg=demo`.
3. **helpers**: namen, kleuren, tijdnotatie, score, beschrijving van acties.
4. **views / INSTELLEN / LIVE**: de schermen instellen en wedstrijd, klok en knoppen.
5. **opstelling**: wie op het veld staat, keeper, uitsluitingen, opstellingsvenster.
6. **sheets**: keuzevensters (spelers, notitie, bewerken, klok, menu).
7. **VERSLAG**: verslagscherm, statistieken, delen als tekst.
8. **PDF**: PDF-generator.
9. **TORNOOI**: tornooimodus, volgende wedstrijd, overzicht, delen (PDF, afbeelding, tekst) en het meespringen van de ouderpagina.
10. **LIVE DELEN**: Firebase-aanmelding, publiceren, kijkers, meekijkpagina.
11. **start**: opstarten en updates van de service worker.

---

## Ontwikkelen en publiceren

**Lokaal draaien** (een webserver is nodig; `file://` werkt niet door `localStorage` en de service worker):

```powershell
python -m http.server 5173
```

en open <http://localhost:5173>.

**Publiceren:** de site draait op GitHub Pages vanaf de `main`-branch (root), op het eigen domein `matchpuls.be` (bij GoDaddy: vier A-records voor `matchpuls.be` naar GitHub Pages, `185.199.108.153` tot `185.199.111.153`, en `www` als CNAME naar `bpitconsulting.github.io`; HTTPS verplicht; het domein is geverifieerd met een TXT-record `_github-pages-challenge-BPITConsulting`). Tot v113 draaide de app op `matchtracker.bpitconsulting.be`; dat adres is niet meer in gebruik (DNS-record verwijderd op 2/12/2026) en verwijst niet door (bewust: gegevens op de telefoons en oude links gaan niet mee). De repo staat in de organisatie BPITConsulting; het oude repo-adres `github.com/bertpinoy/MatchTracker` stuurt automatisch door, het oude Pages-adres `bertpinoy.github.io/MatchTracker` niet meer (wel `bpitconsulting.github.io/MatchTracker`). Elke push naar `main` staat binnen ongeveer een minuut online.

**Bij een nieuwe functie:** werk ook `handleiding.html` bij als het gebruik verandert.

**Bij elke wijziging aan de app:** verhoog het versienummer van `CACHE` in `sw.js` én `APP_VERSION` in `versie.js` (bv. `v101` → `v102`; de versie staat onderaan elke pagina en op het instellingenscherm). Dan installeert de nieuwe versie zich op de telefoons en herlaadt de app zichzelf de volgende keer dat hij geopend wordt.

**Merkt een trainer of ouder de wijziging?** Zet dan een punt bovenaan `NEWS` in `nieuw.js` (label `new`, `imp` of `fix`, eventueel een uitsnede) en zet `NEWS_LATEST` op de nieuwe versie; dan krijgt het vraagteken weer een bolletje. Geldt het ook voor ouders, voeg dan `o:1` toe (en eventueel `oh`/`op` met tekst voor ouders) en zet ook `NEWS_LATEST_OUDERS` op de nieuwe versie. **Elk nieuwtje krijgt een gepaste uitsnede** (`img`, eventueel `narrow:1` voor een smal beeld): voeg ze toe in `tools/nieuw-shots.mjs` en draai `node tools/nieuw-shots.mjs --nieuw` (alle clubs, donker en licht, enkel wat nog niet bestaat; een paar minuten) met de lokale webserver aan. Commit de nieuwe bestanden. Wil je een bestaande uitsnede vernieuwen, verwijder ze dan eerst. Enkel wat je niet op een scherm kan tonen (bv. het nieuwe adres of een fout met het toetsenbord) blijft zonder beeld.

**Firebase-regels wijzigen:** pas `database.rules.json` aan en plak de inhoud in de Firebase-console (*Realtime Database → Regels → Publiceren*). De repo publiceert de regels niet automatisch.

### Homepagina of app?

Wie naar <https://matchpuls.be> surft, krijgt de homepagina (`home.html`), tenzij:
- de link een clubcode (`?club=`), een live link (`?volg=`) of `?app` bevat;
- de app vanaf het beginscherm start;
- of deze telefoon de app al gebruikte (een wedstrijd of een onthouden club).

In al die gevallen opent gewoon de app. De homepagina gebruikt de blauwe voorbeeldclub `matchtracker` voor het live voorbeeld en opent de handleiding in dezelfde nachtblauwe stijl (`?club=matchtracker`). De privacypagina heeft ook die stijl. Die twee voorbeeldclubs worden nooit op de telefoon van een bezoeker onthouden.

### Andere clubs

Eén app voor meerdere clubs: de link kiest de huisstijl. Zonder clubcode in de link en zonder onthouden club gaat de app naar de homepagina; kwam je vanuit de app (beginscherm of `?app`), dan staat daar bovenaan *Al een clublink?* (`home.html?geenclub`, zie `mockups/zonder-clublink.html`). Waar toch een club nodig is (bv. de handleiding zonder `?club=`), wordt het `DEFAULT_CLUB` in `clubs.js`: de generieke `matchtracker` (tot v107 KWSC Lauwe). Telefoons van vóór de clublinks, met gegevens maar zonder onthouden club, onthouden eenmalig KWSC Lauwe (`opslag.js`, `mt.clubCheck`). Het oude `manifest.webmanifest` en `logo.png` in de hoofdmap blijven KWSC Lauwe: oude beginscherm-iconen van KWSC verwijzen ernaar. Alle links die de app zelf maakt (live link, handleiding, beginscherm) bevatten altijd de clubcode, zodat ze juist blijven als de standaardclub ooit wijzigt.

- Link voor de trainer: `https://matchpuls.be/?club=<id>` (bv. [`?club=voorbeeld`](https://matchpuls.be/?club=voorbeeld), een fictieve testclub). De telefoon onthoudt de club, ook op het beginscherm.
- Naam, logo en hoofdkleur veranderen overal: schermen, live link, GOAL-animatie, PDF-verslag en het icoon op het beginscherm. Onderaan het instellingenscherm staat de club naast het versienummer.
- De live link bevat de club (`&club=<id>`) en de club zit ook in de wedstrijdgegevens: ouders zien dus altijd de juiste huisstijl. Een ouder die een link van een andere club opent, houdt zijn eigen instelling.
- KWSC Lauwe: `?club=KWSCLauwe`. De oude code `kwsc` werkt nog: `CLUB_ALIASES` in `clubs.js` zet ze om, ook op telefoons die ze nog onthouden en in oudere live wedstrijden.
- De voorbeeld- en testclubs (`neutraal`, `matchtracker`, `voorbeeld`) kunnen niet live delen: de app toont dan een melding met *Club aanmelden* en het live voorbeeld, en de Firebase-regels weigeren het ook.
- Clubs nu: KWSC Lauwe (`?club=KWSCLauwe`), KFC Heist (`?club=KFCHeist`; hoofdletters maken niet uit), KSK Vlierzele (`?club=KSKVlierzele`), de testclub VV Voorbeeld (`?club=voorbeeld`) en de neutrale club 'Onze club' (`?club=neutraal`, enkel voor schermafbeeldingen).
- Firebase is gedeeld: elke wedstrijd heeft haar eigen code. Alle clubs samen delen het gratis deel van 10 GB download per maand.
- Het clublogo staat in de app en op het beginscherm. De **handleiding** volgt ook de club: logo, kleur en de clubnaam in de tekst (de app geeft de club mee, en de handleiding kent ook de club die de telefoon onthoudt). Een nieuwe club vraagt daar geen extra werk. Voor *Wat is er nieuw* maak je de uitsnedes van de nieuwe club met `node tools/nieuw-shots.mjs --clubs <id>`.
- Clubneutraal: de afbeeldingen in de handleiding en de README zijn gemaakt met de grijze fictieve club 'Onze club', zodat ze bij elke club passen. De video-uitleg, de voorbeeldafbeelding bij gedeelde links (WhatsApp) en de iconen van de video-uitleg en het overzicht gebruiken het generieke Matchpuls-logo en de nachtblauwe stijl (`brand/`).

**Een club toevoegen**
1. Voeg in `clubs.js` een regel toe aan `CLUBS`: `id: {name, short, team, logo, color, on, pdf, pdfDark}`. `short` is de naam onder het icoon op het beginscherm (de clubnaam, max. ±12 tekens; zet dezelfde naam als `short_name` in het manifest van de club), `color` is de hoofdkleur op het donkere scherm, `on` de tekstkleur op die kleur, `pdf` en `pdfDark` de kleuren voor het PDF-verslag (op wit). `pdfDark` is ook de tekstkleur in de clubkleur bij het lichte thema; kies dus een donkere variant die leesbaar is op wit.
2. Maak `clubs/<id>/logo.png` (vierkant, liefst 512 × 512, transparante achtergrond) en kopieer `clubs/voorbeeld/manifest.webmanifest` met de juiste naam en `start_url`.
3. Verhoog de versie (`CACHE` en `APP_VERSION`), commit en push.
4. Stuur de contactpersoon de **welkomstmail** met de link, in de clubstijl. Dat script en de Azure Function voor de aanmeldpagina staan in de privé-repo `MatchTracker-admin`.

### Zoekmachines en Google Search Console
- In Google horen enkel de homepagina en de infopagina's: `home.html`, `aanmelden.html`, `handleiding.html?club=matchtracker`, `tutorial.html`, `nieuw.html?club=matchtracker` en `privacy.html` (zie `sitemap.xml`). Elke pagina heeft een titel, een beschrijving en een canonical-link.
- De app zelf (`index.html`, clublinks en live links `?volg=`) staat op `noindex`: live wedstrijden horen niet in Google. Wie zonder clublink op het adres komt (zoals Google), wordt doorgestuurd naar `home.html`.
- `robots.txt` sluit `mockups/`, `tools/` en `docs/architectuur.html` uit en verwijst naar de sitemap.
- `home.html` heeft gestructureerde gegevens (schema.org `WebApplication` met prijs). `home.html` en `index.html` (de root `/`) hebben ook een schema.org `WebSite` met de sitenaam *Matchpuls*; Google gebruikt die als naam boven het zoekresultaat.
- Naamswijziging (v115, december 2026): de oude naam *Match Tracker* staat als `alternateName` in de gestructureerde gegevens en één keer in de tekst van de homepagina (blok *Waarom Matchpuls?*), zodat wie nog op de oude naam zoekt de site vindt. Elke infopagina heeft `og:site_name` en `application-name` *Matchpuls*.
- **Search Console:** voeg het best een *domeineigendom* toe voor `matchpuls.be` en bevestig met het TXT-record bij de domeinbeheerder (geen wijziging in de repo nodig). Alternatief: *URL-voorvoegsel* met een HTML-tag; plak dan de `<meta name="google-site-verification" …>` in de `<head>` van `home.html`. Dien daarna `https://matchpuls.be/sitemap.xml` in bij *Sitemaps*.
- Status (2/12/2026): eigendom voor `matchpuls.be` geverifieerd en `https://matchpuls.be/sitemap.xml` ingediend in Search Console. `index.html` verschijnt daar onder *Uitgesloten door noindex*; dat is de bedoeling.
- Tot v113: *URL-voorvoegsel* `https://matchtracker.bpitconsulting.be/` met het verificatiebestand `google52d7d830d9411f84.html` in de root. Dat bestand blijft staan (**niet verwijderen**). Op 2/12/2026 is voor dat oude adres een verwijderingsverzoek ingediend (alle URL's met dat voorvoegsel, ongeveer 6 maanden) en is de oude eigenschap uit Search Console verwijderd. Geen *adreswijziging* gebruikt: die vraagt doorverwijzingen, en die zijn er bewust niet.
- Pas je een infopagina aan, zet dan in `sitemap.xml` de `lastmod` van die pagina op de datum van vandaag.

### Screenshots vernieuwen
Na een zichtbare wijziging kan je de screenshots in `docs/screenshots/` opnieuw laten maken. Start de lokale webserver en draai daarna het script (Node 22+ en Chrome of Edge nodig):

```powershell
node tools/screenshots.mjs
```

Het script opent de app onzichtbaar op telefoonformaat, vult fictieve demodata in en bewaart elf screenshots, de schermen voor de video-uitleg in `docs/tutorial/` en de uitsnedes voor de handleiding in `docs/handleiding/`. Er gaat niets naar Firebase.

### Video-uitleg vernieuwen
Pas eventueel de teksten aan in de lijst `scenes` in `tutorial.html` en neem daarna de video opnieuw op (±1 minuut, met de lokale webserver aan):

```powershell
node tools/tutorial-video.mjs
```

---

## Privacy

- De wedstrijd en de spelerslijst staan alleen op de telefoon van de coach.
- Bij live delen gaan alleen de wedstrijdgegevens naar Firebase, inclusief de voornamen die bij acties of in de opstelling gekozen zijn; niet de volledige spelerslijst. Wie de link heeft, kan meekijken.
- Kijkers zijn anoniem: alleen een willekeurige code (20 tekens, `crypto`) met een tijdstip.
- Live wedstrijden en hun kijkers- en reactiegegevens blijven bewaard tot de coach ze verwijdert via *Mijn wedstrijden*, en **hoogstens 3 maanden** (bewaartermijn in `privacy.html`). Een nachtelijke Azure Function in de privé-repo `MatchTracker-admin` (timer `opkuis`, 3:00 UTC) wist wedstrijden waarvan de laatste update ouder is dan 90 dagen, met hun kijkers en reacties, en ook kijkers en reacties zonder wedstrijd. Ze gebruikt het beperkte opkuis-account (zie *Beveiligingsregels*) en logt enkel aantallen. Ze staat eerst in droogloop (`OPKUIS_DROOG=1`); zie roadmap #14. Dat gebeurt in één atomaire schrijfactie (`matches`, `viewers` en `reactions` samen), zodat er nooit kijkers of reacties achterblijven zonder wedstrijd.
- Aanmeldingen van clubs (naam, e-mail, telefoon, club, website) gaan als mail via de eigen Microsoft 365-omgeving naar hello@matchpuls.be; de aanvrager krijgt een bevestiging. Niets daarvan komt in de app of in Firebase.
- Geen externe scripts of lettertypes: alle pagina's (ook `docs/architectuur.html`) gebruiken enkel lettertypes van het systeem, geen Google Fonts. De enige externe diensten zijn Firebase (live delen, licentie) en, op de aanmeldpagina, de Azure Function. Hou dat zo, anders klopt de privacyverklaring niet meer.
- Volledige privacyverklaring: [`privacy.html`](privacy.html), gelinkt onderaan elke pagina. Ze vermeldt de verantwoordelijke (BP IT Consulting, BE 0731.635.861), de rollen (voor live gegevens is de club verwerkingsverantwoordelijke en BP IT Consulting verwerker; verwerkersovereenkomst op vraag), de rechtsgronden, de bewaartermijnen (live: 3 maanden; facturen: volgens de boekhoudwet), de monitoring, Firebase Authentication en de doorgifte buiten de EU (Data Privacy Framework).
- Onderaan elke pagina (app, handleiding, *Wat is er nieuw*, homepagina, privacy, aanmelden, video-uitleg) staat de versie uit `versie.js`.
