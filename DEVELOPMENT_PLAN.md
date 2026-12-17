# MARVEL MULTIVERSE — Entwicklungsplan

**Arbeitsgrundlage:** `PROJECT_BRIEF.md` und `WATCHLIST_RESEARCH.md`  
**Technologie:** Next.js App Router, TypeScript, Tailwind CSS, Motion für React, Three.js  
**Status:** umsetzungsfertiger Plan, kein Quellcode in diesem Schritt

## 1. Technische Leitentscheidungen

1. **Next.js App Router und Server Components als Standard.** Katalogseiten, Universumsseiten und Titeltexte sind primär lesbare Inhalte. Nur Suche, Timeline-Steuerung, Fortschritt, Intro und WebGL-Ansicht als Client-Komponenten ausführen. Next.js beschreibt Server Components als Standard und Client Components für Interaktion/Browser-APIs. [Next.js: App Router](https://nextjs.org/docs/app) · [Next.js: Server und Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
2. **TypeScript-Datenkatalog zuerst.** Kuratierte Titel und Universen werden als statische Daten mit stabilen IDs gepflegt. Kein Backend/Anmeldezwang im MVP. Quellen und `checkedAt` sind Daten, keine lose redaktionelle Notiz.
3. **Tailwind CSS mobile-first.** Ein gemeinsames Designsystem aus Tokens für Farbwerte, Textgrößen, Abstände, Fokus und Breakpoints verwenden. Tailwind unterstützt mobile-first responsive Varianten. [Tailwind: Responsive Design](https://tailwindcss.com/docs/responsive-design)
4. **Motion gezielt einsetzen.** Motion für React bei kleinen Übergängen und Feedback verwenden; `prefers-reduced-motion` beachten. Interaktive Inhalte sollen ohne Animation vollständig nutzbar bleiben. [Motion für React](https://motion.dev/docs/react-motion-component) · [Motion: Reduced Motion](https://motion.dev/docs/react-use-reduced-motion)
5. **Three.js als optionale Präsentationsschicht.** Ein Client-only Hero/Intro, dynamisch nachgeladen und mit statischem Fallback. Kein Canvas als einzige Quelle für Text/Navigation. Three.js WebGLRenderer setzt WebGL 2 voraus, daher Geräte-/Browser-Fallback einplanen. [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)
6. **Technische Versionsnummern bei Implementierungsbeginn aktualisieren.** Recherche dokumentiert am 17.12.2026 keine festen Paketversionen. Vor dem Setup aktuelle stabile Next.js-, React-, Tailwind-, Motion- und Three.js-Dokumentation prüfen und im Lockfile festhalten.
7. **Smartphone als gleichwertige Oberfläche bauen.** Mobile-first Breakpoints und eine eigenständige Smartphone-Navigation/Startseite verwenden. Alle Kernfunktionen müssen mobil verfügbar sein. Als anfängliche Layout-Prüfpunkte gelten bis 639 px, 640–1023 px und ab 1024 px; Übergänge nach tatsächlichem Platzbedarf festlegen.
8. **Speicherung ehrlich und erweiterbar modellieren.** Watchlist, Episodenfortschritt und Favoriten im MVP lokal und versioniert speichern. Eine `StorageAdapter`-Grenze erlaubt spätere gemeinsame Speicherung; Sync-UI erst implementieren, wenn Konto/Cloudspeicher existiert. Keine Geräte-Synchronisierung im lokalen MVP versprechen.

## 2. Vorgeschlagene Seiten und Routen

- `/` — Startseite und Zugang zum Katalog.
- `/universes` — Universumskacheln und Unsicherheitslegende.
- `/universes/[universeSlug]` — Zusammenfassung, Kanonlage, Reihen, empfohlener Einstieg.
- `/watchlist` — Katalog mit Suchparametern und Filtern.
- `/timeline` — Umschalter Release/Story, separate Spuren, Listenalternative.
- `/titles/[slug]` — Titeldetail inkl. Quellen, Story-Zeit, Vorgänger und Fortschritt.
- `/my-list` — lokal gespeicherter persönlicher Fortschritt, Export/Import.
- `/sources` — Methodik, Statusbegriffe, Datenstand und Korrekturhinweise.

Eine einzelne dynamische Detailroute soll Film, Staffel, Special und unveröffentlichte Archivobjekte darstellen können, aber Format, Status und Datenfelder klar auseinanderhalten.

Alle Routen müssen die Smartphone-Navigation und Bedienung unterstützen. Die mobile Startseite erhält eine eigene Hero-Komposition. Browser-Zurück schließt zunächst ein offenes Menü, Sheet oder Dialog, bevor die Seite verlassen wird.

## 3. Modul-/Dateigrenzen als Orientierung

Noch nicht erstellen, sondern bei der Implementierung als sinnvolle Grenzen prüfen:

```text
app/
  layout.tsx
  page.tsx
  universes/[universeSlug]/page.tsx
  watchlist/page.tsx
  timeline/page.tsx
  titles/[slug]/page.tsx
  my-list/page.tsx
  sources/page.tsx
components/
  shell/ navigation/ footer/
  catalog/ title-card/ filter-panel/ search-box/
  timeline/ timeline-list/ timeline-canvas/
  progress/ watch-state-button/ export-import/
  visual/ intro/ multiverse-scene/ static-scene-fallback/
data/
  titles.ts universes.ts orders.ts sources.ts
lib/
  catalog.ts chronology.ts progress-storage.ts search.ts
```

Die endgültige Struktur soll nach dem vorhandenen Next.js-Scaffold ausgerichtet werden. Datenmodell und Rendering-Logik voneinander trennen, damit eine spätere Datenbank die UI nicht neu schreiben muss.

## 4. Datenmodell vor Komponentenbau festlegen

Folgende Kernobjekte vor Implementierung spezifizieren:

- `Universe`: ID, Slug, Name, Kurztext, Status/Zeitleiste, verbundene IDs, Cover-/Fallback-Asset.
- `Title`: ID, Slug, Titel/Alias, Format, Veröffentlichungsstatus, Release-Datum und Markt, storyDate/spans, Primärkontinuität, Franchise-IDs, Kanonrelation/Sicherheit, empfohlene Reihenfolge, Laufzeit/Staffelnummern, Spoiler-/Content-Metadaten, Quellen-IDs, Bildrechte.
- `Source`: URL, Herausgeber, Titel, Quellentyp, Veröffentlichungs-/Abrufdatum, welche Felder sie belegt.
- `WatchState`: `titleId`, Status, optional `updatedAt`, optional private Notiz. Kein PII-Feld.
- `SeriesProgress`: stabile Serien-/Staffel-ID, gesehene Episoden-IDs (bevorzugt) oder validierter Folgenstand, `updatedAt`; Staffeln und Spezialepisoden dürfen nicht zu einem undurchsichtigen Gesamtstatus verschmelzen.
- `Favorites`: Liste stabiler `titleId`s und Aktualisierungszeit; Favorit ist unabhängig vom Gesehen-Status.
- `StorageAdapter`: definierte Lese-/Schreib-/Export-/Import-Schnittstelle für lokale Speicherung und eine spätere optionale Cloud-Implementierung. Versionierte Daten enthalten WatchState, SeriesProgress und Favorites; beim Merge nach stabilen IDs und Zeitstempeln vorgehen und Konflikte verständlich auflösen.
- `WatchOrder`: ID, Name, Universum(e), Sortierart (`release`, `story`, `recommended`), Items mit optionalen Erklärungen und Unsicherheitsmarker.

Die lokale Variante kennzeichnet Daten als „auf diesem Gerät gespeichert“. Geräteübergreifende Synchronisierung erhält einen sichtbaren Status erst nach Einrichtung eines gemeinsamen Speichers und einer Authentifizierung.

Bei mehr als einem Release-Datum nach Markt eine Liste `releases[]` verwenden statt ein Datum zu überschreiben. Bei Film-internen Zeitsprüngen `storySegments[]` unterstützen. Quellenreferenz je Behauptung hinterlegen (z. B. Datum, Kanon, Status getrennt).

## 5. Implementierungsphasen

### Phase 0 — Scaffold und Datenvertrag

- Vorhandene Repo-/App-Struktur und lokale Regeln prüfen.
- Next.js mit App Router, TypeScript und Tailwind einrichten/angleichen.
- Grundtypen, Universums-IDs, Status-Enums, Quellenreferenzen und Datenvalidierung festlegen.
- Seed-Katalog aus `WATCHLIST_RESEARCH.md` importieren, beginnend mit Hauptfilmen und angekündigten Titeln.
- Weiterarbeiten, ohne vorhandene Projektdateien ungeprüft zu ersetzen.

**Abnahme:** Jeder Release-Titel hat eindeutige ID, Datumstyp/Markt, Universum und Status; strittige Werte haben eine Notiz/Quelle.

### Phase 1 — Navigation, Marke und responsive Startseite

- Typografiesystem und Farb-/Oberflächentokens definieren.
- Navigationsleiste, Startseite, Universe-Karten, Titelkarten und Footer erstellen.
- Eigenes abstraktes Hero-Bild/Metallmotiv statt nicht lizenzierter Filmplakate.
- Smartphone-Startseite mit eigenem Hero-/Intro-Ablauf, sofort sichtbarem Überspringen und direktem Einstieg entwerfen.
- Untere Hauptnavigation und animiertes sekundäres Menü für Touch umsetzen; Safe Areas, Querformat, Escape und Browser-Zurück berücksichtigen.
- Responsive Layouts ab schmalem Mobilviewport sowie mit dynamischen Browserleisten und virtueller Tastatur entwerfen.

**Abnahme:** Besucher erreichen Katalog und Universen per Touch, Tastatur und Screenreader; Smartphone fühlt sich wie eine vollständige App-Oberfläche an und Seite bleibt auch ohne Animation lesbar.

### Phase 2 — Universen, Suche, Filter und Detailseite

- Katalogseiten serverseitig aus Datenrendern.
- Suche nach Titel/Alias sowie Filter nach Universum, Format, Status, Jahr und persönlichem Zustand ergänzen.
- Filter in URL-Query-Parametern halten.
- Mobil Suchfeld gut erreichbar platzieren; Filter als Bottom Sheet oder Vollbild-Panel mit großen Touch-Zielen, aktiven Filter-Chips, Anwenden, Zurücksetzen und Schließen anbieten.
- Titelansicht zeigt Kontinuitätslabel und direkt zugehörige Quellen.

**Abnahme:** Filterkombinationen sind teilbar; bei „unsicher“ gibt es eine Erklärung, keine leere oder irreführende Badge.

### Phase 3 — Timeline und Reihenfolgen

- Release-Reihenfolge und Story-Reihenfolge als getrennte, versionierte Daten.
- Desktop-Timeline mit Universumsspuren, Zoom/Fokus und Karten; Mobilansicht als vertikale Liste.
- Mobil Reihenfolge (Veröffentlichung/Erzählchronologie) und Universum bequem per Touch wechseln. Gesten optional ergänzen, aber immer sichtbare alternative Schaltflächen/Listensteuerung anbieten.
- Für *Days of Future Past*, Zeitreisen, MCU-Multiversum und nicht datierte Titel Spannen/Branchenelemente und Unsicherheitsnotizen darstellen.
- Timeline als Listenansicht zugänglich halten; Tastatursteuerung für Zoom, Auswahl und Filter.

**Abnahme:** Ein Crossover erzeugt keine doppelten Fortschrittsobjekte. Storydatum `unknown` darf nicht stillschweigend mit Kinostartjahr gefüllt werden.

### Phase 4 — Persönliche Watchlist

- Fortschritt lokal speichern: später, begonnen, gesehen, erneut ansehen.
- Favoriten sowie Serienfortschritt bis zur einzelnen Episode/Staffel speichern; Filmstatus, Episodenstatus und Favorit unabhängig bedienen.
- Fortschritt pro Universum/Reihe aus Katalogdaten ableiten.
- Versionierter JSON-Export/-Import für WatchState, SeriesProgress und Favorites mit Schema-/Versionsprüfung und verständlichem Konfliktdialog.
- UI zeigt im lokalen MVP verständlich, dass der Stand auf diesem Gerät liegt. Gemeinsamen Cloudspeicher und geräteübergreifenden Sync erst später als eigene Funktion ergänzen; dabei Konflikte nach stabiler ID/`updatedAt` behandeln und Status transparent darstellen.

**Abnahme:** Filmstatus, Folgenfortschritt und Favoriten bleiben nach Neuladen erhalten und sind exportierbar; Import kann Konflikte erklären; lokaler Speicher behauptet keine Gerätesynchronisierung.

### Phase 5 — Intro, Motion und Three.js

- Intro erst nach stabiler Kernnavigation integrieren.
- Motion für leichte Seiten-/Kartenanimationen einsetzen; reduzierte Bewegung respektieren.
- Three.js dynamisch laden, nicht in den initialen Katalogpfad; Renderer bei Tab-Verlust pausieren.
- Auf mobilen Geräten Pixelratio, Bildrate, Partikel, Geometrie und Texturen begrenzen; Renderloop stoppen, wenn Hero unsichtbar ist. Mobile Bildzuschnitte und responsive Bildgrößen vorbereiten.
- Bei fehlendem WebGL, Mobilgerät, `prefers-reduced-motion` oder Fehler statisches Motiv anzeigen; Intro jederzeit überspringbar.

**Abnahme:** Kernfunktionen bleiben auch mit blockiertem WebGL und deaktivierter Bewegung verfügbar; Animationen überlagern keine Suche/Bedienung und 3D belastet die mobile Kernnavigation nicht.

### Phase 6 — Redaktionelle Aktualisierung und Veröffentlichung

- Quellen- und Bildrechte-Inventar vervollständigen; neue Filme/Serienstaffeln je Markt aktuell nachpflegen.
- Status der „reported/rumored“-Einträge überprüfen und bei ausbleibender Primärquelle klar so belassen.
- Metadaten, Open Graph, passende Titel-/Universums-URLs und Share-Ansichten ergänzen.
- Datenschutz-/Impressums-/Fanprojekt-Hinweis vor öffentlichem Launch ergänzen.

**Abnahme:** Stand-Datum sichtbar; alle Zukunftsankündigungen verlinken auf Beleg; keine undokumentierte Poster-/Standbilddatei wird ausgeliefert.

## 6. Qualitäts- und Bedienungscheckliste

- **Daten:** IDs stabil; Originaltitel bewahrt; Länder- und Plattformtermine unterschieden; released/announced/reported/rumored getrennt; Kanonnotiz mit Quellen belegt.
- **Bedienung:** Suche und Filter per Tastatur; leere Ergebnisse mit Rücksetzoption; mobile Filterbedienung; Statusänderung verständlich; Export-/Import-Fehler ohne Datenverlust melden.
- **Mobile Bedienung:** iPhone Safari und Android Chrome auf echten Geräten oder repräsentativen Browserumgebungen prüfen; zusätzlich Samsung Internet und ein Tablet berücksichtigen. Hoch- und Querformat, Systemleisten/Safe Areas, virtuelle Tastatur, Zurück-Verhalten, Touch-Zielgrößen und Orientierung testen.
- **Mobile Funktionsparität:** Entdecken, Veröffentlichungs- und Erzählreihenfolge, Universumsfilter, Gesehen-Status, Watchlist, Episodenfortschritt und Favoriten jeweils mobil durchspielen. Suche/Filter/Timeline/Menü auch mit Screenreader und Zoom kontrollieren.
- **A11y:** Fokus sichtbar, semantische Struktur, sinnvolle Alt-Texte, Kontrast, Screenreader-Namen, Reduced Motion, Canvas-Alternative.
- **Darstellung:** Keine abgeschnittenen Titel oder horizontale Seitenüberläufe; lange deutsche und englische Namen getestet; schmale, breite, Hoch- und Querformat-Layouts; leere Bilder und fehlgeschlagene WebGL-Kontexte.
- **Performance:** Große Katalogbilder optimiert/lazy-loaded; mobile Bildvarianten und Zuschnitte; 3D dynamisch und erst bei Sichtbarkeit; Animation/Renderloop stoppt, wenn nicht sichtbar; statischer Fallback bei reduzierter Bewegung, schwachem Gerät oder fehlendem WebGL.
- **Speicher:** Lokaler Speicher zeigt den Geräteumfang korrekt an; Import/Export umfasst Filmstatus, Episodenfortschritt und Favoriten. Sync-Verhalten und Konfliktauflösung erst prüfen, wenn ein gemeinsamer Speicher eingerichtet wird.
- **Redaktion:** Jede eingebaute Kanonaussage nachvollziehbar; Unsicherheitsbadge in Liste und Detail konsistent; letzte Prüfdatum sichtbar.

## 7. Mobile Release-Abnahme

Vor Freigabe müssen die zentralen Flows auf einem aktuellen iPhone mit Safari und einem aktuellen Android-Gerät mit Chrome geprüft werden. Samsung Internet und Tablet sind zusätzliche Abdeckungen. Für jedes Gerät Hoch- und Querformat testen.

1. Startseite/Intro öffnen, Intro überspringen, untere Navigation und sekundäres Menü bedienen.
2. Katalog durchsuchen, Touch-Filter anwenden/zurücksetzen und Titeldetail öffnen; Bildschirmtastatur darf keine Aktionen verdecken.
3. Universum auswählen und Timeline zwischen Veröffentlichung und Handlung umschalten; vertikale Liste ohne horizontales Seiten-Scrollen nutzen.
4. Titel als gesehen markieren, Favorit setzen, Serie/Staffel-Folgenfortschritt pflegen und Seite neu laden.
5. Watchlist exportieren/importieren; Oberfläche darf ohne eingerichteten Cloudspeicher keine Geräte-Synchronisierung anzeigen.
6. Reduced Motion und WebGL-Fehler/Fallback prüfen; 3D darf Navigation, Suche oder Scrollen nicht blockieren.

Abnahmekriterium: Die Nutzeraufgaben sind vollständig per Touch verfügbar, Text und Schaltflächen bleiben bei üblichen Smartphone-Größen lesbar/bedienbar und keine Seite verlangt horizontales Scrollen. Wenn der Test nur in Emulatoren erfolgt, das als Einschränkung dokumentieren.

## 8. Erste Daten-MVP-Empfehlung

1. Alle 38 bis zum Stichtag veröffentlichten MCU-Kinofilme, *Doomsday* und *Secret Wars* als zukünftige Einträge.
2. Vollständige Fox-X-Men/Deadpool-Filmliste, Raimi/Amazing/Holland Spider-Man, SSU, Spider-Verse, Blade, Ghost Rider, Punisher und Fantastic Four.
3. Marvel Television/Disney+-Staffeln und Specials, die direkt im Marvel/Disney-Kernkatalog geführt werden; Defenders-Saga einzeln.
4. Ältere TV-Filme und große Animationsreihen als erweiterte Archivfilter.
5. Sonstige Werke und Entwicklungsberichte nicht aus der ersten Release-Order herauslassen, sondern in getrennte Status-/Archivbereiche stellen.

Diese Reihenfolge liefert zuerst eine funktionierende Watchlist für die im Projektbrief genannten Filmreihen und ergänzt danach das breite Archiv, ohne Rechercheunsicherheit als bestätigte Kontinuität zu codieren.
