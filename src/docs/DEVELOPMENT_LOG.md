#QuestBoard - Development Log

## Project Vision
QuestBoard soll eine gamifizierte Produktivitäts-App sein, bei der normale Aufgaben wie Quests behandelt werden. 
Mein Ziel war es, klassiche To-Do-Funktionen mit RPG-Elementen wie XP, Level, Rewards, Streaks und einem eigenen Character-System zu verbinden.
Die App soll Nutzer motiveren, Aufgaben regelmäßig zu erledigen, Fortschritt sichtbarer und spielerisch zu gestalten, sodass der Nutzer auch Spaß hat seine Ziele zu erreichen!
Gleichzeitig wollte ich eine visuelle Welt erschaffen, die ihre eigene Geschichte erzählen kann, womit sich der Nutzer verbinden kann und eintauchen kann.
Es soll sich deutlich von einer normaler To-Do-App unterscheiden auf einer magischen Art und Weise.

## Tech Stack
- React
- TypeScript
- Vite
- HTML
- CSS
- localStorage / Persistence
- Figma UI/UX
- Git / GitHub
- Vs Code


## Development Phases

## Phase 1 - Core & Layout
Status: Completed 
Note: Settings wird später beim Finalisieren hinzugefügt!

### Goal
Mein Goal war es erstmal die grundlegenden Funktionen dieses Projektes
zu bauen, die ich zuvor mir in Figma überlegt und entworfen hatte.
Zudem wollte ich dazu auch das grundlayout fertig haben, sodass ich später es einfacher
habe meine Vision zu übertragen! 
Deshalb war es mir wichtig die core funktionalität als erstes zu bauen, damit ich 
später auf keine Fehler stoße beim Finalisieren des Projekts.

### Implemented
- Quest System:
  - Daily / Weekly
  - Difficulty-Buttons
  - WeeklyTarget Days (Weekly Quests)
  - DurationButtons
  -Rewards

- Timer:
  - für activeQuests


- XP/ Level / Streak:
  - Rewards
  - Motivation
  - Milestones

- Reward-System:
  - Connected to:
  - Quests, Levels, Milestone, Streaks
  - Gems
  - Coins
  - Multiplikator je nach QuestType,Schwierigkeit

- Shop / Inventory
  - Banner / equipped / unequipped / default
  - Avatar / equipped / unequipped / default
  - Title / equipped / unequipped / default

- Persistence / localStorage: 
  - Daten speichern
  - Sicherheit
  - kein verlust beim Reload
  - Helferfunktionen damit App.tsx übersichtlich bleibt

### Technical Challenges

- Timer
  - Reload safe
  - active Quest Logik

- Daily / Weekly Quests
  - Logik different rules

- Rewards
  - Streak / Level Logik & Milestones

- Shop / Inventory
  - Equip, Unequip Logik
  
- Quest Log System
  - verschiedene Quest-Zustände konsistent halten
  - Daily- und Weekly-Quests unterschiedlich behandeln
  - Änderung korrekt im State und localStorage synchronisieren



### Solutions

- Timer:
  - sessionEndTime
  - echte Restzeit nach Reload berechnen
  - von alten Session bereinigen

- Daily / Weekly Quests:
  - unterschiedliche Regeln
  - Daily anhand des Tages geprüft
  - Weekly anhand ob die Quest noch zur aktuellen Woche gehört geprüft und Fortschritt über mehrere Tage behalten
  - Ungültige Quest werden rausgefiltert

- Rewards:
  - Quest-Belohnungen hängen von Quest-Typ, Schwierigkeit, Level ab
  - Streak und Level Milestone werden seperat geführt
  - claimed Milestones werden gespeichert, sodass diese nicht mehrfach genommen werden
  - Multiplikator für besondere fälle

- Shop / Inventory:
  - Gekaufte Items landen in ownedItems
  - Avatar, Title und Banner haben eigene equipped-State
  - Default-Items bleiben vorhanden im falle von Fehlern

- Quest Log System:
  - Quests liegen zentral im quest-State
  - Erstellen/Editieren/Löschen verändert diesen State
  - Beim starten einer Quest werden activeQuest und activeQuestId gesetzt
  - Änderungen an quests werden anschließend automatisch in localStorage gespeichert

- Persistence / localStorage:
  - später nochmal refactored und eigene Helper wie loadNumber, loadBoolean, loadQuestArray, load AllowedString gebaut
  - Helper prüfen ungültige Werte und benutzen sichere Fallbacks
  - Absichtlich kaputte Daten getestet: falsches JSON, falsche Datentypen, ungültige Quest-Objekte und ungültige Seitennamen damit später keine Probleme entstehen



### Result
Goal wurde erreicht für Phase 1. Die core Funktionen stehen und tun genau das was sie sollen. Zu dem wurde das Layout nah ans EndZiel gebracht, was die Arbeit der folgenden Phasen stark erleichern sollte. Die wichtigsten System wurden getestet, sowie die Reload speicherung. Zudem auch mehrere Edge Cases abgefangen, damit später Fehlerquellen reduziert werden können. Das Projekt ist bereit für die finale visuelle Umsetzung durch Animationen, Farben, Sound und weitere Design-Elemente!

## Phase 2 – Final Visual Implementation
Status: Completed (Static Visual Design + Desktop-Responsive V1)

### Goal
Das Design aus Figma möglichst genau in React / CSS übertragen un die bisher funktionale App visuell zu einer
zusammenhängenden Game-UI ausbauen.


### Implemented

#### Visual Design
 - finale Farbwelten aus den einzelnen Seiten umgesetzt
 - Figma-Designs in React/CSS übertragen
 - SVG-Assets eingebunden (Dekoelemente, wie Clouds, Ornaments, Hanger und weitere)
 - Shop Overlay Visuell umgesetzt
 - Inventory Overlay Visuell umgesetzt
 - Main-Pages überarbeitet
 - unterschiedliche visuelle Themes je nach Seite

#### HomePage
  - Profilecard, Progresscard und mehrere Elemente umgesetzt
  - Daily Rewards 
  - dekorative elemente um den einzelnen Elementen, wie Bamboo oder Blätter hinzugefügt
  - Hintergrund passend zum Figma umgesetzt
  - Levelanzeige

#### Todays Adventure
  - Questcard umgesetzt, die drei states besitzt, die sich je nach Aktivität anpasst umgesetzt mit Design
  - Timer mit Deko-Elementen
  - Hintergrund passend zum Figma umgesetzt
  - Daily motivation Text
  

#### Quest Log
  - Unterschiedliche Bezeichnungs Dekoelemente für den jeweiligen QuestType
  - einen Ready Button design mit Sternen, um zu Todays Adventure zu springen
  - Hintergrund passend zum Figma umgesetzt
  - Quest Description Card
  - Edit Overlay
  - Schwierigkeits anzeige

#### Character
  - Characterprofile Log mit jeweiligen Design / Dekoelemente umgesetzt
  - Overlays designed
  - Hintergrund passend zum Figma umgesetzt
  - Profil-Bio bearbeiten/speichern
  - Levelanzeige

##### Character - Shop
  - Guild-Shop-Overlay umgesetzt
  - Category Selector für Avatar / Title / Banner
  - Item Showcase
  - Item Description

##### Character - Inventory
  - Inventory nach Figma umgesetzt
  - Category Selector
  - Item-Grid
  - Floating Item Showcase
  - Item Detail Card

##### Desktop-Responsive (V1: Desktop Only)
   - Ursprüngliche Desktop Ansicht als Referenz behalten (1286 x 958)
   - Klassiches App Grundgerüst mit Sidebar, Topbar, Seiteninhalt und vollflächigen Seitenhintergründen erhalten
   - Home: Profil, ProgressCard, AdventureButton und Daily Rewards für große Desktop Ansichten vergrößert und positioniert.
   - Todays's Adventure: QuestCard unter der Überschrift, Timer davon unabhängig in der Mitte und Daily Motivation angepasst und jeweils vergrößert.
   - QuestLog: bestehendes Layout beibehalten, da es mit getesteten Desktop-Größen bereits funktioniert.
   - Character: Profilansicht auf größeren Monitor weiter zur Mitte und etwas tiefer gesetzt.
   - Character-Overlays: vorhandene Zentrierung beibehalten und für große Ansichten vergrößert.
   - Über CSS-Media-Queries nur die größere Desktop-Ansichten angepasst. Die normale Arbeitsansicht bleibt unverändert.


#### Technical Challenges
  - SVG-Assets korrekt layern
  - z-index / Stacking Contexts
  - absolute Positionierung von Dekoration
  - Klickbare Elemente wurden teilweise durch andere Layer Blockiert
  - feste Größen und Parent-Child-Abhängigkeiten
  - Figma-Layout möglichst genau in CSS übertragen
  - unterschiedliche Item-Zustände visuell darstellen
  - Vergrößerte Flex-Elemente können auf großen Monitoren unerwünschte Abstände oder Überlappungen verursachen.
  - durch globale skalierte GameStages kam es zu leerräumen und teils beschnitten layout-Elementen, was unerwünscht war, dadruch wurde die Idee einer Gamestage gestrichen und mithile von CSS-Media-Queries gelöst



#### Solutions
  - dekorative Assets mit pointer-events: none, sodass diese nicht mehr klickbar sind
  - klare Trennung zwischen Content und Dekoration
  - position: relative für relevante Parent-Container
  - Flexbox / Grid für Content-Bereiche
  - dynamische CSS-Klassen abhängig von Rarity / aktivem Zustand
  - SVGs als visuelle Ebene, echte Buttons darüber für Interaktion
  - CSS-Media-Queries für große Desktop-Fenster eingesetzt, statt die gesamte Anwendung proportional zu skalieren
  - Ausgewählte Elemente mit zoom skaliert und ihre größe innerhalb der großen Desktop Ansicht nachjustiert.
  

#### Result
   - Die vier Hauptseiten, Shop und Inventory sind visuell umgesetzt. Die Desktop-Anpassung für QuestBoard V1 ist nach manueller Prüfung auf der normalen Arbeitsansicht und dem großen Monitor abgeschlossen. Die Seitenzustände sowohl als auch die Overlays sind auf Bedienbarkeit und Darstellung geprüft. Smartphone-/Tablet-Layouts sind bewusst nicht Teil von V1.
   Hover-Effekte, Animationen und weitere Interaktionsdetails stehen noch aus.

Aktueller Next Step:
   - Phase 3: Visual Polish & Interactions (Hover,Glow,Transitions,Animationen)


## Phase 3 - Visual Polish & Interactions
Status: Planned

### Goals
Die fertig gestaltete Desktop UI durch Hover-Zustände, visuelle Rückmeldungen, Übergänge und passende Animationen lebendiger machen, ohne das Layout zu verändern.

### Planned
   - Hover-/Acitve-Effekte für Buttons, Navigation, Cards und Shop-/Inventory-Elemente
   - Übergänge für interaktive Zustände und Overlays
   - Animationen wie Float, Glow oder Pulse dort, wo sie zum Design passen.
   - Abschließende visuelle QA auf den unterstützten Desktop-Größen


## Phase 4 - Future Features
Status: Later
   - Soundeffekte und optionale Musik mit Laustärke-/Mute-Steuerung
   - Settings beim Finalisieren ergänzen
   - Spätere zusätzliche Spielmechaniken, z.B. geplantes Getränke-Minigame


## Milestones

### Milestone 1 - Functional Core & Layout Complete
Date: 10.09.2026

#### Completed
- CoreSystem
- grundlegendes Layout
- localStorage-Refactor
- Reload-safe Session
- Edge-Case-Tests


### Milestone 2 - Final Static Visual Design Complete
Date: 25.09.2026

#### Completed
- Figma Design in React/CSS übertragen
- Alle 4 Pages visuell umgesetzt
- SVG-Deko-System integriert
- Shop/Inventory Overlay designed und umgesetzt
- Layering Problems gefixed


### Milestone 3 - Desktop Responsive V1 Complete
Date: 01.10.2026

#### Completed
   - Ursprüngliche Desktop-Ansicht behalten
   - Für große Desktop Ansichten Home, Today's Adventure und Character gezielt angepasst.
   - QuestLog unverändert gelassen
   - Shop-, Inventory- und weitere Character-Overlays bei Bedarf vergrößert und zentriert
   - Hintergrund/Randdekoration weiterhin über die gesamte Browserfläche dargestellt
   - Desktop-Ansichten und relevante Overlay-/Seitenzustände manuell geprüft.

## What I Learned
- HTML
  - Ich habe gelernt mit mehrere Divs zu arbeiten und diese zu verschateln, sodass später im css es einfacher ist das Layout zu entwerfen.
  - Buttons, input, Textarea und viele andere HTML code anwenden gelernt und wozu was gut sein kann.

- React-State
  - ich habe gelernt mehrere States zu verwalten, erstellen und Zustände anzupassen beziehungsweise zu verändern. Dazu kommt noch zusammenhängende States konsistent zu halten.

- Props
  - Ich habe gelernt, dass es einen Parent gibt der etwas verwaltet indem er den eigentlichen State oder Funktion hat und diese an seine Kinder über props weitergibt sodass Elemente wie eine SideBar in App.tsx lebt und dann weiter durch Props an alle weitergibt, der diese Sidebenötigt. 

- useEffect
  - Ich habe hier bei gelernt, wozu man useEffect alles benutzen kann, für Zeitspeicherung, speicherung von localStorage Daten und vielen weitern hilfreichen funktionen.

- Layout / Css 
  - Hier hat ich den meisten spaß dran, da das entwerfen mir besonders liegt und ich hier viele neue Css codes gelernt habe. Zum Beispiel Overlays zu bauen und fixieren. Grids zu erstellen. Header, Main und Footer zu entwerfen sodass diese meiner Figma Vorlage entsprechen. 

- typescript
  - gelernt was Types bei States sind wie number, string und boolean
  - auch Fälle wie Quest | null oder string | null
  - Funktionsparameter zu bauen und korrekt anzuwenden und auch auf Rückgabetypen bei Funktionen zu achten
  - typisierte Arrays zu bauen wie string[], number [] und Quest[]
  - Was besonders hilfreich ist, dass Typescript schon Fehler anzeigt, bevor der Code überhaupt ausgeführt wird.

- Debugging
  - gelernt wie ich selber Fehler finden kann mithilfe von der Console des Webs. 
  - Zudem auch durch localStorage.getItem() und localStorage.setItem() Werte zu manipulieren, um Fehler zu vermeiden und zu finden.
  - Ohne dieses Debugging konnte ich nicht am Ende rausfinden, dass einige Seiten gesperrt werden beziehungweise nicht zugänglich wurden durch fehlenden Code oder falsch laufenden Funktionen oder ein Timer der ins Negative geht und viele weitere Fehler die ich durch Debugging erst fixen konnte.
  - Dazu gehört natürlich auch States zu kontrollieren und dabei die Fehler Schritt für Schritt einzugrenzen.

- Edge Cases
  - Ich habe hier gelernt, dass funktionierender Code nicht direkt bedeutet, das der Code robust und Fehlerfrei läuft. Man sollte immer ungewöhnliche Zustände testen, sodass diese nicht später erst auftauchen.
  - Wie zum Beispiel der Fall mit currentPage, dort wurde nicht genau festgelegt was für Seitennamen erlaubt waren, wodurch bei der Eingabe von "banana" eine weiße Page angezeigt wird, die eigentlich nicht angezeigt werden dürfte. Ein weiterer Fallbeispiel ist das activeQuestId weiterhin existierte, obwohl die Quest schon längst weg war. 

- Design
  - Wie man genau Assets implementiert und sized
  - z-index, sowie position: relative und absolute zu nutzen, um SVGs genau zu positionieren, ohne das wichtige Interaktionen geblockt werden können
  - dynamische CSS-Klassen für unterschiedliche funktionen zu implementieren, wie Rarity Systeme oder aktive Zustände
  - Flexbox und Grid richtig einzusetzen/umzusetzen
  - richtige plaung der jeweiligen Layer

- Desktop-Responsive / Layout-Anpassung
  - Gelernt, dass Responsive nicht zwangsläufig bedeutet, die ganze App mit transform: scale() zu verkleinern oder zu vergrößern.
  - Das Bezugssystem ist entscheideend: Viewport-Dekoration, Flex-Layout und lokale CardDekoration dürfen nicht versehentlich voneinander entkoppelt werden.
  - Media Queries mit min-width und min-height helfen dabei, die ursprüngliche Ansicht zu bewahren und nur große Desktop-Fenstern andere Größen und Positionen zu geben.
  - Mit zoom lassen sich Komponenten samit Inhalt vergrößern, trotzdem müssen Überlappungen und Abstände selbst kontrolliert werden.
  - Nicht jede Seite braucht dieselbe Responsive-Lösung: QuestLog hatte bereits funktioniert,  während Home, Today's Adventure und Character individuelle Anpassungen benötigt haben.
  - Nach Änderungen sollte ich die normale Arbeitsansicht, große Monitore sowie verschiedene Zustände und Overlays erneut prüfen.
