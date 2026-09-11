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

### Phase 2 – Final Visual Implementation
Status: In Progress

#### Goal

#### Implemented

#### Technical Challenges

#### Solutions

#### Result


## Phase 3 - Future Features


## Milestones

### Milestone 1 - Functional Core & Layout Complete
Date: 10.09.2026

#### Completed
- CoreSystem
- grundlegendes Layout
- localStorage-Refactor
- Reload-safe Session
- Edge-Case-Tests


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


