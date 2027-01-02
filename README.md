# Historische kaart

Historische kaarten van Vlaanderen en België, van ca. 1560 tot nu, naast de kaart van vandaag.

## Bekijken

Open de site via GitHub Pages, of open `index.html` rechtstreeks in een browser. Er is geen build-stap. De kaartlagen en de lettertypes komen van het internet.

## Bediening

- **Tijdlijn** onderaan: een oude kaart blijft staan tot de volgende begint. Helemaal rechts zie je enkel de onderlaag. ▶ speelt de jaren af (1 tot 25 jaar per seconde), ‹ en › gaan een jaar terug of verder.
- **Noordpijl**: draait mee met de kaart; klikken zet het noorden terug boven. **Lagen uit** zet alles boven de onderlaag uit en daarna weer aan.
- **Schuifbalk**: links de oude kaart, rechts de onderlaag.
- **Kaartlagen** rechts, gesorteerd op datum en te verbergen met de knop bovenaan. ▽ opent de transparantie van een laag.
- **Onderlaag**: OpenStreetMap, OpenHistoricalMap (toont enkel wat in het gekozen jaar bestond), GRB, luchtfoto of NGI.
- **Eigen diensten**: plak het adres van een WMTS, WMS, WFS of `{z}/{x}/{y}`-dienst en kies een laag. De dienst moet toegang vanuit een webpagina toelaten (CORS).
- Klik op de kaart voor de coördinaten in Lambert 72, Lambert 2008 en WGS84.

- **Mijn locatie** (ronde knop rechtsonder): toont de plaats met de nauwkeurigheid en laat de kaart volgen. Zelf slepen stopt het volgen; nog eens tikken volgt opnieuw of zet de locatie uit. De locatie wordt niet opgeslagen. De kaartdiensten zien wel welk stuk kaart opgevraagd wordt.

- **Kaarten per gebied:** Harrewijn (1711) en Craan (1835) verschijnen enkel boven Brussel: het midden van het beeld in het gewest of tot ongeveer 3 km errond, vanaf zoomniveau 11,5. Ze gaan daar voor op de andere kaarten: Harrewijn tot 1835, Craan tot 1860. Een andere kaart aantikken kan altijd. Het gebied staat als `BRUSSEL` in `lagen.js`.

## Als app

De kaart is te installeren vanaf de website: op Android via **Kaartlagen → Installeren** of het menu van Chrome, op iPhone en iPad via het deelmenu met **Zet op beginscherm**. De app zelf opent ook zonder verbinding, de kaartbeelden hebben internet nodig.

## Bestanden

- `index.html`: de pagina, met de kleuren.
- `lagen.js`: de vaste lagen, één regel per laag.
- `kaart.js` en `kaart.css`: de werking en de vormgeving.
- `manifest.webmanifest`, `sw.js` en `icoon/`: maken de site installeerbaar. Een nieuw eigen bestand ook in de lijst `EIGEN` van `sw.js` zetten.
- `lib/`: OpenLayers 10.11.0 (BSD-2) en proj4js 2.23.1 (MIT), ongewijzigd overgenomen van npm.

De kaart stond eerst als tabblad in [BA-Vastgoed-Landmeten](https://github.com/JordyVandenbussche/BA-Vastgoed-Landmeten).
