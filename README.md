# ohjelmisto-2-peliprojekti

# Go Fish

# Pelin idea
Olet kalastaja. Et tiedä missä olet, miksi olet täällä tai mitään muuta. Kaikki mitä tiedät on että sinun täytyy kalastaa. Koukkusi on laiturilla, ja kalat uivat ohi. Heität koukkusi sen ollessa haluamassasi kulmassa. Onnistut ja saat pisteitä jos koukku osuu kalaan. Varo kuitenkin saimaannierien kalastusta… tai saat sakot! Jos saat aikarajassa tason vaaditun pistemäärän, onnistut ja pääset seuraavalle tasolle. Muutoin joudut aloittamaan tason alusta! Voitat pelin jos läpäiset kolme tasoa!

Jokaisen tason aikaraja on 30 sekuntia.

Taso 1: 100 pistettä
Taso 2: 200 pistettä
Taso 3: 300 pistettä

Voit päivittää tasojen välillä saamillasi pisteillä koukkuasi.

Peliprofiilit tallennetaan taustapalveluun.

# Kuinka kestävä kehitys huomioidaan
Tavoite "vedenalainen elämä" huomioidaan pelissä. Uhanalaisen saimaannieriän kalastaminen johtaa sakkoon estääkseen vahingoittavaa ylikalastusta.

# Ominaisuudet
Pelin pääominaisuus jota pelaaja pystyy ohjaamaan on koukku. Koukku pyörii itsekseen 180 asteen kulmassa, ja pelaaja pystyy heittämään koukun haluamassaan kulmassa klikkaamalla pelikenttää. Koukku vuorovaikuttaa kalojen kanssa, jotka satunnaisesti valitsevat korkeuden, uinti suunnan sekä kalalajin kolmesta vaihtoehdosta syntyessään. Kalat tulevat sekunnin välein itsestään pelikentälle. Pisteet, päivitykset, pelaajan tiedot, tasot ja aika säilytetään muuttujissa.

# Käytetyt teknologiat
Projektissa on käytetty kieliä HTML, CSS, JavaScript ja Python. JavaScriptissä on käytetty lukuisia teknologioita, kuten oliot, setInterval, localstorage, asynkroniset funktiot, Flask, json.

# Sovelluksen käyttäminen
Käynnistä app.py ja avaa index.html. Peli avaa lomakkeen, syötä nimesi ja ikäsi. Jos olet vähintään 12-vuotias, peli avautuu.

Vaihtoehtoisesti mene sivustolle https://ohjelmisto-2-peliprojekti-1.onrender.com/. Peli aukeaa samalla tavalla. 

Pelin ohjeet ovat about sivulla. Jos tahdot tallentaa pelin, nappi löytyy pause menusta. Jos tahdot ladata viimeisimmän tallennetun pelin, klikkaa load.

# Ryhmän jäsenet ja työn jako

## Yu Yu Khaing

Työ sisältää HTML-dokumentit, pause laatikon funktiot, funktiot pistelaskurille, päivityksille, tasoille, pisteille, pelin lopun sekä tasojen uudelleen aloittamiselle.

## Inka Komulainen

Työskenteli pelin visuaalien parissa ja ohjelmoi koukun toimintaan liittyvät funktiot. Koukkua liikuttavat funktiot hookRotation(), hookCatch() ja moveCatcher() ja koukun osumista kalaan seuraa checkOverlap()-funktio.

## Phirasin Puisto

Tein alku rakenteen projektin kansiolle. Tein myös log in funktion joka tarkastaa että pelaaja on yli 12 vuotias. Sitten tein backend app.py. Tein myös Eetun avustuksella save ja load funktiot eli pelaaja voi tallentaa save napilla pisteet tason yms lähettämällä ne json tiedostoon ja sitten load napilla pelaaja lataa tiedot takaisin.

## Eetu Sarviranta

Työ sisältää CSS-työstön, UI-suunnittelun, readme:n, funktiot kalalogiikkaan, yleinen tuki ja osallistuminen muun muassa bugien työstöön, taiteeseen ja backendiin

# Ohjelman rakenne

```
 ├── static
 │   ├── visuals
 │   │   ├── bigfish1.png
 │   │   ├── favicon.ico
 │   │   ├── gain20p.png
 │   │   ├── gain50p.png
 │   │   ├── game-beach1.png
 │   │   ├── game-lake1.png
 │   │   ├── gofish-logo1.png
 │   │   ├── intropage2.png
 │   │   ├── lose20p.png
 │   │   ├── mediumfish1.png
 │   │   ├── smallfish1.png
 │   │   ├── tool_1.png
 │   │   ├── tool_2.png
 │   │   └── tool_3.png
 │   ├── gofish_page2.html
 │   ├── gofish_page3.html
 │   ├── gofish_page4.html
 │   ├── gofish_page5.html
 │   ├── index.html
 │   ├── paaohjelma.js
 │   └── style.css
 ├── app.py
 ├── README.md
 ├── requirements.txt
 └── userinfo.json
```

# Versiohistoria
## 07.12.2026 
Added today in paaohjelma.js (YU YU KHAING)
- Balance and points separated
- Added new in html page2_ balance 

## 06.12.2026 

Kalapäivitys (Eetu Sarviranta)
- kalat tulevat sekunnin välein itsestään kun myMove funktio kutsuttu
- menevät piiloon päästessään loppuun
- korjattu bugi jossa peli pyrkii poistamaan olemattomia kaloja
- napatessa kalan kala muuttaa muotoa esittämään saatuja pisteitä, ja lisää pisteet tulokseen
- muita korjauksia

Added today in paaohjelma.js (YU YU KHAING)
- levels upgrading functions
- addpoints changes
- gameover and restart current-level functions
- modify the endbox after level3

## 03.12.2026 

Added today in paaohjelma.js (YU YU KHAING)
- points adding function
- different tools speed changing
- saving points for going through different pages
- Upgrade tools function and reducing points after buying tools 
- updateHook appearances function(different color) for item1,2,3.
- target point to 100 and if point reach alert you win! 

## 01.12.2026 

Peli laitettu nettiin. Linkki: https://ohjelmisto-2-peliprojekti-1.onrender.com/

## 27.11.2026

Kalat liikkuvat start funktiosta. Pystyvät liikkumaan vasemmalle ja oikealle. (Eetu Sarviranta)

Added pause box functions in js and html in page2.html which refers to pop up box style (overlay) on the main game screen. In the pause box includes these functions-resume button, restart button and exit button which will end the game and lead to the log in page(index.html). (YU YU KHAING)

## 26.11.2026

Koukun päätoiminnot ovat valmiit:
- koukulla voi valita suunnan, 
- siima etenee ja palaa takaisin jos ei se saanut mitään kiinni
- koukku tunnistaa jos se osuu kalaan.

Mitä vielä puuttuu koukusta:
- koukun toiminnan aloittaminen ja lopettaminen (pelin alussa, lopussa ja pausen aikana)
- koukun toiminnan jatkaminen kalan saamisen jälkeen
- koukun nopeuden muuttaminen ja hallinta
- css tyyli ja visuaalit ei vielä ajantasalla
- siiman palautuminen, kun se osuu peliruudun reunaan??
- haavin toiminnon lisääminen 
-- Inka

## 23.11.2026
Added page2,3,4,5 html and pause html added. Page 2 is the main game screen page and the nav menu bar including in all pages except log in page(index.html). Page 3 include tools to upgrade and page 4 includes fish species and page 5 includes how to play(instructions). Pause page is supposed to create pop up message box with buttons. (YU YU KHAING)

CSS-työstöä Khaingin tekemiin HTML-sivuihin. Placeholder taidetta myös viimeiselle kalalle ja pelikentälle. CSS-työstöä myös, visuaalista ilmettä parannettu navbarissa, sommittelussa ja pelikentässä. (Eetu Sarviranta)

## 22.11.2026

Ajastin siirretty pääohjelma-tiedostoon. Aloitin koukun mekaniikkaa, jonka koodi on tällä hetkellä omissa tiedostoissaan. Koukku pystyy pyörimään tällä hetkellä, ja koukun voi pysäyttää sitä klikattaessa. Voi käydä testaamassa avaamalla inkatest.html. :DD -- Inka

## 19.11.2026

Kokeilin ajastimen tekemistä pelille. Tällä hetkellä erillisinä tiedostoina (timer-test.js ja timertest.html), kun testasin sen toimivuutta. (Siirrä tarvittaessa :D) Bigfish ja smallfish grafiikat lisätty. Bigfish väritystä tulee korjata yhteensopivaksi smallfishin kanssa, mutta valmis väliaikaiseen käyttöön. --Inka


First page of HTML and example background picture are added. The first page includes welcoming text and a short description and inputs of user name and age and start button. The first page prioritise the logo and picture view and clear version for user to register.(YU YU KHAING)


Ensimmäinen versio sivun CSS:stä tehty. Indexin takagrafiikka sekä pelin logo lisätty sivun tiedostoihin. (Eetu Sarviranta)
