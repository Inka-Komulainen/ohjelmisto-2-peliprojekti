# ohjelmisto-2-peliprojekti

# Go Fish

# Game idea and objective
You are a fisherman, and all you know is that you must fish. You have your hook on the pier, and fish swim past. You swing your hook when it is aligned the way you want, and if the hook catches a fish you succeed. Each fish you catch affects your point total. Each level has a point target. If you do not earn the points in the time limit, you fail the level and must restart the current level. If you hit the target point in each level, you earned the target points and level up. If you beat level 3, you win the game!

Every level has a time limit of 30 seconds.

Level 1: 100 points
Level 2: 200 points
Level 3: 300 points

Any points you get during a level you get to keep for upgrades, such as faster hook speed. Player profiles are saved in the backend.

There are three types of fish, of which the medium one is endangered and catching it will result in a point fine.

# How sustainable development was accounted for
The goal "life below water" was accounted for in the game. Catching the endangered fish results in a fine to discourage harmful overfishing.

# Main features
Main feature which the player has control over is the hook. The hook rotates in a 180 degree radius, and the player can choose the angle by clicking. The hook interacts with fish, which randomly choose a height, direction and species every time they appear. Points, upgrades, player information, upgrades, levels and time are tallied and stored.

# Technologies used
wip

# How to run this application
Run app.py, and open index.html. The game opens to a form, input your name and age. If you are at least 12 years old, the game will open. Press "start game" to start the game.

Or go to the website https://ohjelmisto-2-peliprojekti-1.onrender.com/. The game is hosted there and will start in the same way.

# Team members and division of work

## Yu Yu Khaing

Work includes making HTML-documents, making the pop up pause box functions(pause,resume,restart,exit), functions for points counter, tools upgrading, levels upgrading, gameover and restart current-level functions. 

## Inka Komulainen

Work includes making art for the game, functions for hook (hookRotation(), hookCatch()), function detecting when hook and fish overlap aka the catching of the fish (isOverlap()), initial function for the timer.

## Phirasin Puisto

Work includes backend functions, functions for login, game states

## Eetu Sarviranta

Work includes CSS-styling, UI design, readme, functions for fish movement

# Program tree

```
 ├── static
 │   ├── fish-code
 │   │   ├── fish-logic.js
 │   │   ├── test.html
 │   │   └── testcss.css
 │   ├── visuals
 │   │   ├── bigfish1.png
 │   │   ├── favicon.ico
 │   │   ├── game_beach.png
 │   │   ├── game_lake.png
 │   │   ├── game-beach1.png
 │   │   ├── game-lake1.png
 │   │   ├── gofish_logo.png
 │   │   ├── gofish_pic1.png
 │   │   ├── gofish-logo1.png
 │   │   ├── intropage2.png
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
 │   ├── style.css
 │   └── userinfo.json
 ├── app.py
 ├── README.md
 └── requirements.txt
```

# Version history
## 06.12.2026 

Kalapäivitys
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
