# MARVEL MULTIVERSE — Übergabe an Google Antigravity

**Zweck:** Verbindliche Arbeitsgrundlage für den Start der Website-Entwicklung.  
**Projektordner:** `C:\Users\julia\Desktop\marvel`  
**Konzeptions-/Recherche-Stichtag der vorhandenen Dokumente:** 17. Dezember 2026  
**Status:** Konzept und Recherche liegen vor; Website-Code und App-Gerüst wurden noch nicht erstellt.

## 1. Projektzusammenfassung

MARVEL MULTIVERSE ist eine redaktionell gepflegte, responsive Marvel-Watchlist. Die Website soll Film- und Serienadaptionen entdecken lassen, getrennte Filmkontinuitäten verständlich darstellen und Veröffentlichungsreihenfolgen von Erzählchronologien unterscheiden. Nutzer können Titel suchen und filtern, ihren Film- und Serienfortschritt markieren, Favoriten verwalten und eine persönliche Watchlist führen.

Die zentrale redaktionelle Regel lautet: **Alle relevanten Marvel-Adaptionen auffindbar machen, ohne eine gemeinsame Kontinuität zu behaupten, wenn die Quellen sie nicht belegen.** Universum, Franchise, Kanonstatus, Crossover-Beziehung und Erzählzeit sind separate Daten. Unsicherheit wird sichtbar erklärt. Veröffentlichte Titel, offizielle Ankündigungen, Branchenberichte und Gerüchte bekommen unterschiedliche Status und dürfen nicht vermischt werden.

Es handelt sich um ein unabhängiges Fanprojekt. Es darf keine offizielle Marvel-, Disney- oder Sony-Zugehörigkeit suggerieren. Für den ersten Release gilt ein lokaler, konto­loser Fortschrittsspeicher; echte geräteübergreifende Synchronisierung ist nicht zugesagt und darf erst nach Einrichtung eines gemeinsamen Speichers angeboten werden.

## 2. Vorhandene Dokumente und ihre Rolle

Diese drei Dateien sind die fachliche Quelle für die Umsetzung. Vor Entscheidungen, die den Umfang oder die Daten verändern, sind sie heranzuziehen:

1. [PROJECT_BRIEF.md](PROJECT_BRIEF.md) — Produkt-, Inhalts- und UX-Anforderungen: Zielgruppen, Informationsarchitektur, Kanonlabels, visuelle Richtung, Desktop- und Smartphone-Funktionen, Accessibility, Datenschutz-/Markenhinweise und Erfolgskriterien.
2. [WATCHLIST_RESEARCH.md](WATCHLIST_RESEARCH.md) — Recherchebestand und redaktionelle Methodik: Universumsregister, Film-/Serienlisten, Release-Daten, Chronologieempfehlungen, Statusbegriffe, Quellen und Hinweise auf unsichere Zuordnungen. Quellenlinks stehen an den jeweiligen Datenbehauptungen und zusätzlich im Quellenverzeichnis.
3. [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) — Technische Leitentscheidungen, geplante Routen und Modulgrenzen, Datenobjekte, Entwicklungsphasen sowie Qualitäts- und mobile Abnahmekriterien.

Dieses Dokument bündelt die Übergabe, ersetzt diese drei Dateien aber nicht. Bei Detailfragen gelten die spezifischen Angaben der Quelldatei; erkennbare Widersprüche sind als Datenvertrags- oder Recherchefrage zu behandeln und nicht stillschweigend zu überschreiben.

## 3. Desktop-Anforderungen

- Desktop ist eine vollständige Oberfläche mit Primärnavigation für **Entdecken**, **Universen**, **Timeline** und **Meine Liste**. Hinzu kommen Quellen/Methodik und Titeldetailseiten.
- Startseite mit eigenständigem Hero, optionalem Intro, Einstieg in Universen, bestätigten Neuigkeiten und persönlichem Fortschritt.
- Katalog mit Karten- und kompakter Listenansicht, globaler Suche (Titel, Figur, Jahr, Studio, Reihe, Alias), Sortierung und kombinierbaren Filtern: Universum/Kontinuität, Franchise, Format, Status, Release-Jahr, Erzählzeit, persönlicher Fortschritt und Kanonsicherheit.
- Filterzustand soll in URL-Parametern wiederherstellbar und teilbar sein. Leere Resultate müssen eine verständliche Rücksetzoption bieten.
- Universumsseiten erklären Kontinuität, Kanonlage, Einstieg und passende Reihen. Titeldetails enthalten Titel/Aliase, Format, Veröffentlichungsdaten mit Markt, Erzählzeit/Spannen, Status, Kanonhinweis, Quellen und optionale Spoilerhinweise.
- Desktop-Timeline als interaktive Zeitachse mit getrennten Universumsspuren, Jahren/Clustern, Zoom und Fokus. Eine semantische Listenansicht muss denselben Inhalt zugänglich machen.
- „Veröffentlichungsreihenfolge“ und „Handlungs-/Erzählchronologie“ sind getrennte Modi. Unbekannte oder strittige Storydaten stehen in einer eigenen Gruppe; fehlende Storydaten nie aus dem Kinostart ableiten.
- Meine Liste zeigt offene, begonnene und gesehene Titel sowie Fortschritt pro Universum/Reihe. Export und Import als versioniertes JSON mit Vorschau und Konfliktbehandlung.
- Bedienung vollständig per Tastatur, sichtbarem Fokus und Screenreader; Kerninhalte funktionieren ohne 3D und bei reduzierter Bewegung.

## 4. Smartphone-Anforderungen

Smartphone ist eine gleichwertige, eigenständige Produktoberfläche und kein komprimiertes Desktoplayout. Mobile-first umsetzen und auf iPhone/Safari sowie Android/Chrome optimieren; Samsung Internet und Tablet zusätzlich berücksichtigen.

- Eine eigene mobile Startseitenkomposition mit cineastischem Intro, deutlich sichtbarem Überspringen und sofort zugänglichem Einstieg in Entdecken/Meine Liste.
- Kompakte untere Navigation für Hauptbereiche sowie ein kurzes, animiertes, modal bedienbares Menü für sekundäre Links. Safe Areas, Systemleisten, Browser-Zurück, virtuelle Tastatur und Hoch-/Querformat beachten.
- Touchfreundliche Steuerelemente (Zielgröße möglichst mindestens 44 × 44 CSS-Pixel), gut lesbare Schrift und keinerlei Hover-exklusive Aktionen.
- Katalog/Watchlist als übersichtliche einspaltige Karten mit klar erreichbaren Aktionen für „gesehen“, Favorit und Serienfortschritt.
- Vertikale Timeline-/Ereignisliste mit direkt erreichbaren Umschaltern für Veröffentlichungs- und Erzählreihenfolge sowie Universumsfilter. Wisch-/Zieh-/Pinch-Gesten nur als Zusatz; sichtbare Schaltflächen/Listenalternative bleibt immer vorhanden.
- Touchbedienbare Suche und Filter: gut erreichbares Suchfeld, Bottom Sheet oder Vollbild-Panel, aktive Filter-Chips sowie sichtbare Aktionen **Anwenden**, **Zurücksetzen** und **Schließen**.
- Sämtliche Desktop-Kernaufgaben müssen mobil verfügbar sein: Filme und Serien entdecken, Chronologie/Reihenfolge vergleichen, Universen auswählen, Filme als gesehen markieren, Watchlist verwalten, Serienfortschritt bis Staffel/Folge speichern und Favoriten pflegen.
- Hoch- und Querformat testen. Startwerte für responsive Layoutprüfungen: schmale Viewports bis 639 px, mittlere Viewports 640–1023 px, Desktop ab 1024 px; nach Inhalt anpassen, nicht Geräte fest codieren. Kein horizontales Seiten-Scrollen.
- Mobile Bildgrößen/-zuschnitte nutzen; große Hintergründe begrenzen. 3D auf Smartphones mit beschränkter Pixeldichte, Bildrate, Partikeln und Texturen darstellen, bei Unsichtbarkeit pausieren und bei schwacher Leistung, Datensparmodus, Reduced Motion oder WebGL-Fehler durch ein statisches Motiv ersetzen.
- Daten im MVP lokal pro Gerät speichern und entsprechend kennzeichnen. Import/Export umfasst Filmstatus, Episodenfortschritt und Favoriten. Synchronisierung zwischen Desktop und Smartphone ist erst eine Funktion, wenn Konto und gemeinsamer Speicher tatsächlich implementiert sind; Konfliktauflösung und Status dann transparent darstellen.

## 5. Empfohlene technische Architektur

- **Next.js App Router** mit **TypeScript**. Vorhandene statische/redaktionelle Inhaltsseiten bevorzugt als Server Components rendern. Suche, Filterzustand, Timeline-Steuerung, Fortschrittsaktionen, Intro und WebGL als gezielte Client Components halten.
- **Tailwind CSS** mit gemeinsamen Tokens für Farben, Typografie, Abstände, Kontrast, Fokus und responsive Layouts; mobile-first Breakpoints. Keine festen Paketversionen aus der Planung übernehmen: bei Scaffold die dann aktuelle stabile Dokumentation/Paketversion prüfen und im Lockfile festhalten.
- **Motion für React** für sparsame Navigation, Seitenübergänge und Zustandsfeedback. `prefers-reduced-motion` respektieren; Animationen dürfen Navigation oder Inhalt nicht voraussetzen.
- **Three.js** ausschließlich als optionale, dynamisch geladene Hero-/Intro-Präsentationsschicht. WebGL nicht auf den initialen Katalogpfad laden. CSS-/Bild-Fallback und Fehlerzustand vorsehen. Kein Canvas als einzige Darstellung von Text, Navigation, Daten oder Timeline.
- **Kuratierter TypeScript-Datenkatalog** mit stabilen IDs und getrennten Daten-/Rendergrenzen. Für jede Aussage zu Datum, Status und Kanon die konkrete Quelle und `checkedAt` referenzieren.
- **URL-Query-Parameter** für teilbare Katalogfilter/Sortierung, soweit sinnvoll. Such- und Filterzustände sollen bei Browser-Zurück nachvollziehbar sein.
- **Lokaler, versionierter Speicheradapter** für WatchState, Episodenfortschritt und Favoriten; versionierter JSON-Export/-Import. Eine Schnittstellengrenze für spätere Cloudspeicherung vorsehen, aber keinen Backend-/Loginumfang für das MVP erfinden.
- Katalogbilder nur mit dokumentierter Rechtebasis. Bis Rechte vorliegen abstrakte, selbst gestaltete Motive und neutrale Platzhalter einsetzen; keine fremden Poster per Hotlink laden.

### Vorgeschlagene Routen

`/` Startseite · `/universes` Übersicht · `/universes/[universeSlug]` Universumsseite · `/watchlist` Katalog · `/timeline` Timeline · `/titles/[slug]` Titelansicht · `/my-list` persönliche Liste · `/sources` Quellen/Methodik.

## 6. Vorgeschlagene Ordner- und Dateistruktur

Das Projektverzeichnis enthält bei Übergabe nur die drei Planungsdokumente; ein Next.js-Scaffold ist noch nicht vorhanden. Vorhandene Dateien und lokale Projektregeln trotzdem vor dem Scaffold prüfen. Die folgende Struktur ist ein Startvorschlag aus dem Entwicklungsplan und kann an ein tatsächlich erzeugtes Next.js-Grundgerüst angepasst werden:

```text
app/
  layout.tsx
  page.tsx
  universes/
    page.tsx
    [universeSlug]/page.tsx
  watchlist/page.tsx
  timeline/page.tsx
  titles/[slug]/page.tsx
  my-list/page.tsx
  sources/page.tsx
components/
  shell/                 # responsive Navigation, Footer, Seitenrahmen
  catalog/               # TitleCard, SearchBox, FilterPanel
  timeline/              # Desktop-Zeitachse, mobile Listenansicht
  progress/               # Statusaktionen, Serienfortschritt, Import/Export
  visual/                 # Intro, Three-Szene, statischer Fallback
data/
  titles.ts
  universes.ts
  orders.ts
  sources.ts
lib/
  catalog.ts
  chronology.ts
  progress-storage.ts
  search.ts
```

Vor Komponentenbau den Datenvertrag ergänzen und validierbar halten. Kernobjekte: `Universe`, `Title`, `Source`, `WatchState`, `SeriesProgress`, `Favorites`, `WatchOrder` und später erweiterbarer `StorageAdapter`. Für Mehrfachveröffentlichungen `releases[]`, für Zeitsprünge `storySegments[]` verwenden. Trenne stabile Katalogdaten von Nutzerfortschritt.

## 7. Marvel-Katalog und Kontinuitätsregeln

Die detaillierten Titel-/Datumslisten samt Belegen stehen in `WATCHLIST_RESEARCH.md`; sie hier nicht durch unbelegte Ergänzungen ersetzen. Zu Beginn als kuratierten Seed übernehmen, Quellen und Marktangaben prüfen und zeitkritische Statusdaten aktualisieren.

### Universen und Reihen im Scope

- **MCU:** MCU-Filme und Marvel-Studios-/TV-Titel, Specials und ausgewählte Staffeln; offizielle Disney+-Timeline als versionierte Quelle. Die Defenders-Titel nur mit ihrem jeweiligen Plattform-/Timeline-Status einordnen.
- **Fox X-Men/Wolverine/Deadpool:** getrennte Prequel- und Originalzweige, Zeitlinien-Reset und Unklarheiten zeigen. *Deadpool & Wolverine* ist Crossover, nicht ein zusätzlicher Fox-Hauptfilm. *Logan*, *Origins* und *The New Mutants* nicht in eine scheinbar exakte Chronologie pressen.
- **Spider-Man Live Action:** Raimi, Amazing und MCU/Sony-Kooperation separat modellieren; Holland-Titel zugleich an MCU-Kontinuität verknüpfen, aber nicht duplizieren.
- **Sony’s Spider-Man Universe (SSU):** Venom, Morbius, Madame Web, Kraven u. a.; Verbindungen und Kontinuität nicht aus Post-Credit-Szenen ableiten, wenn die Quellen sie nicht sichern.
- **Spider-Verse:** Animationskontinuität eigenständig; veröffentlichte Filme von angekündigten Fortsetzungen trennen.
- **Spider-Noir:** eigene TV-Kontinuität, nicht ohne Beleg mit SSU oder Animation verbinden.
- **Blade:** Wesley-Snipes-Trilogie und TV-Serie separat; angekündigtes neues Marvel-Studios-Projekt getrennt halten und seinen Status gemäß Research-Stand prüfen.
- **Ghost Rider:** Nicolas-Cage-Filme als eigene Reihe; angekündigtes Marvel-Studios-Projekt als getrennten Eintrag führen.
- **Punisher:** drei eigenständige Filmfassungen; Jon-Bernthal-/Defenders-/MCU-Verknüpfungsstrang davon trennen.
- **Fantastic Four:** Fox-Filme 2005/2007, Reboot 2015 und *The Fantastic Four: First Steps* als getrennte Kontinuitäten. Der hergestellte, aber unveröffentlichte Film von 1994 ist Archivmaterial und keine reguläre Watchlist-Veröffentlichung.
- **Weitere Adaptionen/Archiv:** Howard the Duck, Hulk (2003), Daredevil/Elektra, Man-Thing, frühe TV-Filme und -Serien, Animationsserien und Direct-to-video-Filme in eigenen Reihen/Universen. Keine gemeinsame „Marvel-Kontinuität“ vererben.

### Daten- und Quellenregeln

- `primaryContinuityId`, `franchiseId`, optionale `relatedContinuityIds`, `relationType`, Kanonsicherheit/-notiz und Erzählzeit als getrennte Felder speichern.
- Veröffentlichungsdatum/-markt/-medium und Erzählzeit sind getrennt. US-Kinostart ist der Standard der bestehenden Recherche, sofern keine reguläre US-Kinopremiere existiert; TV-/Streaming-Premieren und internationale Daten als solche kennzeichnen.
- Status **released**, **announced**, **reported**, **rumored**, **delayed**, **inactive_uncertain** und **cancelled** nicht vermengen. Nur Rechteinhaber-/Studioquelle belegt eine offizielle Ankündigung; Branchenberichte bleiben `reported`. Gerüchte nicht als „Demnächst“ anzeigen und nicht in Fortschrittszähler aufnehmen.
- Quellen pro Behauptung verlinken; Veröffentlichungsdatum, Kanon und Projektstatus können unterschiedliche Quellen brauchen. `checkedAt` aktuell halten.
- Empfehlungen und Chronologien mit eigener Sicherheit versehen. Veröffentlichungsreihenfolge ist meist der stabile Einstieg. Erzählreihenfolgen können verzweigt, ungefähre Spannen oder unbekannt sein.
- Unveröffentlichte, angekündigte und bloß berichtete Titel sind keine „gesehenen“ Releases.

## 8. Design, Intro, Animation und 3D

- Grundpalette: Dunkelrot, tiefes Schwarz, Graphit, kontrollierte gebürstete Metalleffekte und warmweiße Schrift. Status darf nicht nur durch Farbe signalisiert werden.
- Filmischer Eindruck über eigene Lichtkanten, dezente Körnung, Vignette, Reflexe und räumliche Tiefe. Keine direkte Übernahme von Marvel-Studios-Logo, Filmtitellogos, Trailern, Musik oder Filmstills.
- Eigenes, optionales Intro von ungefähr 5–7 Sekunden: dunkle Fläche, rote Lichtlinie/Glut, langsam rotierende metallische Ebenen/Ringe setzen sich zum Wortzeichen **MARVEL MULTIVERSE** zusammen, dann Übergang auf Start. Kein Audio-Autoplay; Überspringen sofort sichtbar. Intro nur nach gewählter Sitzungs-/Erstbesuchsregel oder auf Nutzerwunsch.
- `prefers-reduced-motion`, Datensparmodus, schwaches Gerät oder fehlendes WebGL führen zu einer statischen/kurzen Variante. Der Katalog darf nie auf das Intro warten.
- Drei.js-Objekt nur als dekorativer Hero (z. B. Ringe oder Fragmentkugel), langsam und begrenzt; keine Partikelflut, keine Bedienungsabhängigkeit vom Canvas. Bei verborgenem Tab/unsichtbarem Hero Renderloop pausieren.
- Motion sparsam auf Übergänge und Feedback beschränken. Hover-Effekte durch Touch-/Fokuszustände ergänzen. Bewegung darf Scrollen, Lesen und Fokus nicht stören.
- Hintergrundbilder und Kartenbilder mobil zuschneiden/auflösen; bis zur dokumentierten Freigabe eigens gestaltete abstrakte Assets oder Platzhalter verwenden.

## 9. Wichtigste Entwicklungsprioritäten und Reihenfolge

In dieser Reihenfolge entwickeln. Erst wenn die jeweilige Abnahme erfüllt ist, zur nächsten Schicht gehen; keine Zeit in 3D investieren, bevor die Kernnavigation und Daten funktionieren.

### Schritt 0 — Projektbestand und Startkonfiguration

Lokale Projekt-/Agentenregeln und Ordnerzustand prüfen. Aktuelle stabile Versionen für Next.js, React, TypeScript, Tailwind, Motion und Three.js recherchieren, Paketmanager/Lockfile einrichten und Grundgerüst anlegen. Bestehende Konzeptdokumente erhalten.

### Schritt 1 — Datenvertrag und Startkatalog

Status-, Format-, Universums-, Relations- und Sicherheitstypen definieren; die unten genannten Abweichungen zwischen Dokumenten vor dem Enum-Festlegen klären (siehe offene Punkte). Stabile IDs, Quellenobjekte und `checkedAt` vorsehen. Zuerst MCU-Kernfilme und die priorisierten vollständigen Filmreihen seed-en; dann Serien/Staffeln und Archiv ausbauen. Datums-/Statusbelege am Implementierungsstart auffrischen.

### Schritt 2 — Tokens, Seitenrahmen und responsive Navigation

Farb-/Typo-/Spacing-/Fokustokens, globales Layout, Desktop-Navigation, Smartphone-Untermenü und unteren Hauptnav-Bereich aufbauen. Startseite mit statischem abstraktem Hero zuerst. Safe Areas, Querformat, Escape und Browser-Zurück beachten. Noch ohne aufwendige Three-Szene.

### Schritt 3 — Universen, Katalog, Suche und Detailseiten

Universumsübersicht/-seiten, responsive Titelkarten, Katalogsuche, Sortierung, Filter, URL-Parameter und Titeldetails umsetzen. Status-/Kanonlabels mit verständlicher Erklärung und direkt zugeordneten Quellen ausspielen. Touchfilter als Sheet/Vollbildansicht bereitstellen.

### Schritt 4 — Timeline und Reihenfolgen

Getrennte Release- und Story-Daten integrieren. Desktop-Zeitachse mit Universumsspuren und Listenalternative erstellen; mobile vertikale Timeline danach. Zeitspannen, Branches, `unknown` und Unsicherheitsmarker explizit abbilden. Nicht belegte Reihenfolgen nicht automatisch sortieren.

### Schritt 5 — Watchlist, Episodenfortschritt, Favoriten und Persistenz

Lokale Speicherung, sichtbare Gerätespeicher-Erklärung, Filmstatus, Serienfolgen-/Staffelstatus, Favoriten, Fortschrittsübersicht und versionierten Import/Export implementieren. Konflikte beim Import verständlich behandeln; Nutzerdaten nicht still überschreiben.

### Schritt 6 — Intro, Motion und optionale 3D-Szene

Erst nach stabiler Kernbedienung das 5–7-Sekunden-Intro und leichte Motion ergänzen. Three.js dynamisch laden, WebGL-/Performance-Fallbacks einbauen und mobile Qualität begrenzen.

### Schritt 7 — Qualitätssicherung und Launch-Vorbereitung

Desktop-/Mobilprüfung nach Abschnitt 10 durchführen, Quellen/Status und Bildrechte prüfen, Fanprojekt-Hinweis sowie noch erforderliche Datenschutz-/Impressumsinhalte vor öffentlichem Launch ergänzen. Fehler aus allen Testläufen beheben, bevor zusätzliche Archivbereiche erweitert werden.

## 10. Testkriterien für Desktop und Smartphone

### Desktop

- Alle vorgesehenen Routen öffnen; lange deutsche/englische Titel, fehlende Bilder, leere Treffer und schmale/breite Viewports prüfen.
- Suche, kombinierte Filter, URL-Wiederherstellung, Sortierung und Rücksetzoption funktionieren.
- Timeline-Modi, Universe-Spuren, Liste, Fokus/Zoom, Zeitspannen, unbekannte Positionen und Crossover ohne doppelte Fortschrittsobjekte prüfen.
- Watchlist-Status, Episodenfortschritt, Favoriten, Reload, JSON-Export/-Import und Konfliktmeldungen prüfen.
- Tastatur-only, sichtbarer Fokus, Screenreader-Namen, Kontrast, Zoom und Reduced Motion prüfen.
- WebGL aus/fail simulieren: statischer Fallback vorhanden und alle Funktionen bedienbar.

### Smartphone / Tablet

Auf einem aktuellen iPhone mit Safari und einem aktuellen Android-Gerät mit Chrome die Kernflows in Hoch- und Querformat durchführen; zusätzlich Samsung Internet und Tabletansicht berücksichtigen. Emulatoren sind als zusätzliche Abdeckung geeignet, ersetzen aber keine reale Geräteprüfung, falls Geräte verfügbar sind.

1. Intro starten und überspringen, untere Navigation und sekundäres Menü bedienen; Escape/Zurück schließt zunächst das offene Menü/Sheet.
2. Katalogsuche mit virtueller Tastatur nutzen, Touchfilter anwenden/zurücksetzen, Detailansicht öffnen.
3. Universum und Timeline-Reihenfolge wechseln; vertikale Liste ohne horizontales Scrollen bedienen.
4. Titel als gesehen markieren, Favorit setzen, Serien-/Folgenfortschritt ändern und nach Reload prüfen.
5. Watchlist exportieren/importieren; Daten auf Konflikte prüfen und sicherstellen, dass ohne Cloud keine Synchronisierung behauptet wird.
6. Safe Areas, dynamische Browserleisten, Bildschirmzoom, größere Schrift, Screenreader, Touchzielgrößen, Reduced Motion und WebGL-/Low-performance-Fallback prüfen.
7. Sicherstellen, dass 3D-/Hintergrundanimation weder Scrollen noch Navigation, Suche oder Lesbarkeit blockiert.

**Abnahme:** kein horizontales Seiten-Scrollen; alle Kernfunktionen per Touch verfügbar; Buttons/Text bei üblichen Smartphone-Größen lesbar und bedienbar; Desktop- und Smartphone-Datenmodell/-Funktionen konsistent.

## 11. Bekannte Einschränkungen und offene Entscheidungen

- **Recherche ist zeitabhängig:** Die vorhandene Watchlist wurde mit Stichtag 17.12.2026 dokumentiert. Bei der Entwicklung müssen insbesondere Zukunftsstatus und angekündigte Termine erneut gegen Primärquellen geprüft werden. Der Stichtagseintrag für *Avengers: Doomsday* nennt den 18.12.2026 als bevorstehenden US-Start und fordert ausdrücklich eine Prüfung ab diesem Datum. Diese Übergabe behauptet nicht, dass die recherchierten Zukunftsstände danach noch aktuell sind.
- **Kein vollständiges Marvel-Enzyklopädiearchiv im MVP:** Die vorhandene Forschungsdatei beschreibt vollständige Kernfilmografien der priorisierten Filmreihen, MCU-Kernfilme und wichtige Serien/Staffeln sowie eine spätere Erweiterung für ältere TV-/Animationswerke. Den MVP-Umfang festhalten und Archiv in klaren Ausbaustufen erweitern.
- **Enum-Abgleich erforderlich:** `PROJECT_BRIEF.md` und `WATCHLIST_RESEARCH.md` verwenden teilweise unterschiedliche Statusbegriffe (`unknown` gegenüber `inactive_uncertain`) und Kanonbegriffe (`officially-listed`/`confirmed` gegenüber `official_timeline`/`official_mainline`/`alternate_continuity` usw.). Vor dem Schema die Konzepte zu einem dokumentierten Datenvertrag vereinheitlichen, ohne fachliche Unterschiede zu verlieren.
- **Chronologie ist oft nicht exakt:** Besonders Fox-X-Men/Deadpool, Zeitreisen, *Madame Web*, SSU-Verbindungen, frühe TV-Releases und einzelne Staffelpositionen können nur als Branches, grobe Zeiträume oder unbekannt dargestellt werden. Wo eine zuverlässige Quelle fehlt, keine Reihenfolge erfinden.
- **Kanon-/Plattformzuordnung kann sich ändern:** Disney+-Timeline-Aufnahmen und Verknüpfungen sind zeitabhängig. `official_timeline` muss mit Quelle und Prüftag gespeichert werden und macht nicht automatisch eine ganze Franchise kanonisch.
- **Storage-/Sync-Entscheidung:** MVP bleibt local-first und ohne Konto. Backend, Authentifizierung, Hosting, Cloudanbieter und tatsächliche Gerätesynchronisierung sind nicht beschlossen; Sync ist außerhalb des MVP, bis diese Entscheidungen getroffen sind.
- **Design-/Assetrechte:** Es liegen keine bestätigten Bild-/Poster-/Musiklizenzen vor. Mit abstrakten eigenen Assets starten. Logo, Filmmaterial, Filmtitellogos oder Fanfare nicht nachbilden.
- **Intro-Einstellung:** Festlegen, ob es pro Sitzung einmal oder nur nach explizitem Wunsch läuft. Beide Varianten müssen überspringbar sein; eine Präferenz zum erneuten Abspielen ist sinnvoll.
- **Paket-/Browsermatrix:** Konkrete Versionsnummern und Mindestbrowser sind noch nicht festgelegt. Bei Implementierungsbeginn aktuelle stabile Versionen und ein praktikables Supportziel festlegen und dokumentieren.
- **Keine Implementierung erfolgt:** Der Ordner enthält zum Übergabezeitpunkt die Konzept-/Recherchedateien, jedoch noch kein App-Gerüst oder Website-Code. Antigravity kann mit Schritt 0 beginnen.

## Startanweisung für Google Antigravity

**Beginne jetzt mit Schritt 0 aus Abschnitt 9: Prüfe die vorhandenen Projektregeln und Dateien, richte ein aktuelles Next.js-/TypeScript-/Tailwind-Grundgerüst ein und erhalte alle vier Markdown-Dokumente. Lies anschließend Abschnitt 11 und vereinheitliche zuerst den Status-/Kanon-Datenvertrag; danach implementiere strikt in der Reihenfolge aus Abschnitt 9. Verwende `WATCHLIST_RESEARCH.md` als quellengebundene Ausgangsbasis, aktualisiere zeitkritische Tatsachen anhand der dort priorisierten Primärquellen und kennzeichne jeden unbestätigten oder unsicheren Eintrag sichtbar. Setze zuerst eine funktionsfähige responsive Kernwebsite um; Intro, Motion und Three.js kommen erst nach den Katalog-, Timeline- und Fortschrittsfunktionen. Frage nicht erneut nach dem bereits festgelegten Produktkonzept; dokumentiere nur Entscheidungen, die durch die offenen Punkte tatsächlich erforderlich sind.**
