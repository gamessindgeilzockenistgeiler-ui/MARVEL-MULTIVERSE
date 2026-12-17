# MARVEL MULTIVERSE — Projektbrief

**Stand der Recherche:** 17. Dezember 2026 (Europe/Berlin)  
**Dokumentstatus:** Produkt- und UX-Spezifikation; ausdrücklich kein Website-Code  
**Projektordner:** `C:\Users\julia\Desktop\marvel`

## 1. Produktidee

MARVEL MULTIVERSE ist eine redaktionell gepflegte, visuell eigenständige Watchlist für Marvel-Adaptionen. Sie hilft Fans, Titel nach Reihe und Kontinuität zu entdecken, Veröffentlichungs- und Erzählreihenfolgen zu vergleichen und den eigenen Fortschritt zu speichern. Die Anwendung zeigt MCU, X-Men/Fox, Spider-Man-Reihen von Sony, Spider-Verse, Blade, Ghost Rider, Punisher, Fantastic Four und weitere Film- und Serienadaptionen in getrennten, nachvollziehbaren Universen.

Die Leitidee lautet: **Alle Marvel-Adaptionen auffindbar machen, ohne eine gemeinsame Kontinuität zu behaupten, wo sie nicht belegt ist.** Kanon ist eine redaktionelle Aussage und muss wie eine solche markiert und belegt werden. Trennungen, Crossover und Unsicherheiten sind Teil der Navigation, keine Fußnote.

## 2. Zielgruppen und Nutzung

- Fans, die eine einzelne Reihe erneut ansehen möchten.
- Neueinsteiger, die einen klaren, spoilerarmen Einstieg suchen.
- Komplettisten, die ältere Kinofilme, TV-Filme, Specials, Kurzfilme und ausgewählte Animation ergänzen möchten.
- Nutzer, die eine persönliche Liste führen möchten, ohne ein Konto anzulegen.
- Smartphone-Nutzer, die Katalog, Timeline und Fortschritt unterwegs mit denselben Funktionen wie am Desktop bedienen möchten.

Typische Aufgaben:

1. „Zeige mir alle Fox-X-Men-Filme in Veröffentlichungsreihenfolge.“
2. „Welche Spider-Man-Reihen sind eigenständige Kontinuitäten?“
3. „Was muss ich vor einem Crossover wirklich gesehen haben?“
4. „Markiere einen Film als gesehen und finde meine offenen Titel wieder.“
5. „Was ist angekündigt, was ist schon erschienen und was beruht nur auf Berichten?“

## 3. Informationsarchitektur

### Hauptbereiche

- **Startseite:** markantes Intro, Einstieg in Universen, aktuelle bestätigte Veröffentlichungen und persönlicher Fortschritt.
- **Universen:** eigenständige Übersichtsseiten mit Kurzbeschreibung, Kanonhinweisen, Reihen und vorgeschlagenem Einstieg.
- **Watchlist/Katalog:** durchsuchbare Sammlung mit Filtern, Sortierung und Ansichten für Karten oder kompakte Liste.
- **Timeline:** Umschalter zwischen Veröffentlichungs- und erzählter Reihenfolge; getrennte Universumsspuren und klare Kennzeichnung unsicherer Platzierungen.
- **Titelansicht:** Synopsis in eigener Formulierung, Jahr/Datum, Format, Reihe, Kontinuität, Status, empfohlene Vorgänger, Quellen und gegebenenfalls Spoilerhinweis.
- **Meine Liste:** offene, begonnene und gesehene Titel; Fortschritt je Reihe; Import/Export der eigenen Daten.
- **Quellen & Methodik:** Erklärung, wie Veröffentlichungsdaten, Status und Kanon-Zuordnungen belegt und aktualisiert werden.

### Navigation und Suche

- Primärnavigation: **Entdecken**, **Universen**, **Timeline**, **Meine Liste**.
- Smartphone-Navigation als eigene kompakte Oberfläche entwerfen: dauerhaft erreichbare untere Navigation für die Hauptbereiche plus ein animiertes, modal bedienbares Menü für sekundäre Links. Navigation ist für Touch ausgelegt, berücksichtigt Safe-Area-Ränder und bleibt auch im Querformat bedienbar.
- Globale Suche nach Titel, Figur, Jahr, Studio, Reihe und Aliasnamen; Tastaturfokus direkt erreichbar.
- Filter: Kontinuität/Universum, Franchise, Film/Serie/Staffel/Special/Kurzfilm, Veröffentlichungsstatus, Veröffentlichungsjahr, Erzählzeitraum, gesehen/offen und Kanon-Sicherheit.
- Smartphone-Suche erhält ein gut erreichbares Suchfeld/eine Suchansicht; Filter öffnen sich als Touch-freundliches Bottom Sheet oder Vollbild-Panel mit sichtbaren aktiven Filtern, **Anwenden**, **Zurücksetzen** und **Schließen**.
- Filterzustand soll sich in URL-Parametern abbilden lassen, damit Ansichten teilbar und wiederherstellbar sind.
- Sortierung: Veröffentlichung neu/alt, Erzählchronologie (nur wo redaktionell belastbar), Titel A–Z und persönliche Reihenfolge.
- Ein Eintrag kann mehreren Themenlisten angehören, wird im Katalog aber nur einmal gezählt. Beispiele: *Deadpool & Wolverine* ist MCU-veröffentlicht, gehört inhaltlich zum X-Men/Deadpool-Crossover und sollte nicht als zwei Filme gezählt werden.

## 4. Inhaltsmodell und redaktionelle Regeln

Jeder Katalogeintrag braucht mindestens:

- dauerhafte ID und Slug, Originaltitel, lokalisierter Titel, Aliasnamen;
- Format (`film`, `series`, `season`, `special`, `short`, `tv_movie`, `serial`), Jahr und Veröffentlichungsdatum samt Markt/Datumstyp;
- Primäruniversum, Franchise, verbundene Universen und Beziehungsart;
- Erzählzeitraum als konkreter Wert, Spanne oder `unknown`, getrennt vom Kinostart;
- Veröffentlichungsstatus (`released`, `announced`, `reported`, `rumored`, `delayed`, `cancelled`, `unknown`), jeweils mit Prüftag und Quellen;
- Kanon-Aussage (`confirmed`, `officially-listed`, `cross-universe`, `legacy`, `uncertain`, `not-applicable`) plus erläuternde Notiz;
- Quellen je Aussage, Inhaltswarnungen/Spoilerstufe, optional Poster-/Hintergrundbild mit Rechtehinweis.

**Begriffe nicht vermischen:** Ein Film kann offiziell veröffentlicht sein, aber nur lose mit einer anderen Reihe verbunden sein. Ein Filmprojekt kann offiziell angekündigt sein, ohne Termin. Ein Medienbericht kann auf Entwicklung hindeuten, ohne eine Studioankündigung zu sein. Gerüchte bekommen keinen normalen „Demnächst“-Kartenstatus.

**Kanon-Labels im UI:**

- **Bestätigt:** Primärquelle ordnet den Titel explizit einer Kontinuität zu.
- **Offizielle Timeline:** von Marvel/Disney in eine offizielle MCU-Timeline aufgenommen.
- **Crossover:** ein Werk verbindet Figuren oder Universen, ohne alle Vorgänger nachträglich zu einem gemeinsamen Kanon zu erklären.
- **Eigenständige Reihe:** getrennte Filmkontinuität ohne belegte Hauptuniversum-Zugehörigkeit.
- **Unklar:** widersprüchliche Aussagen, Retcons oder nur lose Bezüge.
- **Außerhalb des Erzählkanons:** Fan-/Parodie-/unveröffentlichte Titel; nur im erweiterten Archiv anzeigen.

## 5. Visuelle Richtung

### Marke

- Dunkelrot, tiefes Schwarz und Graphit als Grundpalette; kontrollierte silberne/gebürstete Metalleffekte.
- Warmweiße Hauptschrift, zurückhaltendes Rot für Interaktionen und Zustände; Farben allein übermitteln nie den Kanonstatus.
- Hochwertiger, filmischer Eindruck durch Lichtkanten, Körnung, Vignette, Reflexe und räumliche Tiefe. Keine direkte Übernahme des Marvel-Studios-Logos, geschützter Filmtitel-Logos oder Trailer-Materials als eigene Markenidentität.
- Typografie: klare moderne Grotesk für Oberfläche, optional markante Display-Schrift für Hero; Lesbarkeit vor dekorativen Effekten.
- Hintergrundbilder nur mit dokumentierter Lizenz/Freigabe oder zulässiger Nutzung. Bis dahin mit eigens gestalteten abstrakten Multiversum-Motiven und neutralen Platzhaltern arbeiten; keine fremden Poster per Hotlink laden.

### Eigenes Intro — Konzept, noch nicht implementiert

Ein kurzes, optional überspringbares Logo-Intro (ca. 5–7 Sekunden): dunkle Fläche, rote Lichtlinie/Glutpartikel, mehrere metallische Ebenen oder Ringe drehen sich langsam und setzen sich zum Wortzeichen **MARVEL MULTIVERSE** zusammen; danach Übergang in die Startseite. Kein Filmmaterial, keine Marvel-Fanfare und keine automatische Audio-Wiedergabe. Intro nur beim ersten Besuch pro Sitzung oder auf Wunsch abspielen. „Überspringen“ sofort sichtbar. Bei `prefers-reduced-motion`, Datensparmodus, schwachem Gerät oder fehlender WebGL-Unterstützung statische Variante ohne Bewegungszwang zeigen.

### Interaktion und 3D

- Three.js für ein einzelnes dekoratives 3D-Hero-Objekt (z. B. metallische Multiversum-Ringe/Fragmentkugel) und gegebenenfalls leichte Tiefenparallaxe; keine Abhängigkeit der Navigation oder Timeline vom Canvas.
- Bewegung bleibt langsam, per Maus/Touch nicht im Weg; Interaktion darf nicht Schwindel auslösen. Keine unbegrenzte Partikelflut.
- Fallback in CSS/Posterbild; dynamisch und erst bei sichtbarem Hero laden; Rendern bei verstecktem Tab pausieren; Grafikqualität nach Geräteleistung und Nutzerpräferenz begrenzen.
- Motion für Seitenübergänge, Karten und Zustandsfeedback sparsam einsetzen. Inhalte dürfen bei deaktiviertem JavaScript/Animation sichtbar bleiben.

## 6. Kernfunktionen

### Timeline

- Zwei unabhängige Modi: **Veröffentlichung** und **Handlung/Erzählzeit**.
- Desktop: zoombare Zeitachse mit Universumsspuren, Jahren, Clustern und zugänglicher Listenalternative.
- Mobil: vertikale Jahr-/Ereignisliste statt unbedienbarer Miniatur-Zeitachse.
- Mehrteilige/wechselnde Zeitlinien (z. B. *Days of Future Past*) dürfen an mehreren relevanten Punkten oder als Spannenelement auftauchen, aber nur einen Fortschrittsdatensatz besitzen.
- „Unbekannt/strittig“ als eigene Gruppe statt erfundener Jahreszahl.
- Filter, Suchergebnis, Tooltip und Titelkarte bleiben auch per Tastatur bedienbar.

### Persönliche Watchlist

- Zustände: **Später ansehen**, **Begonnen**, **Gesehen**, optional **Erneut ansehen**; ein optionales Datum/Notiz bleibt privat im Gerät.
- Speicherung im MVP lokal im Browser. Export/Import als versioniertes JSON; Import zeigt Zusammenfassung und lässt Nutzer Konflikte auflösen.
- Kein Login erforderlich. Eine spätere Cloud-Synchronisation wäre ein eigener Produktentscheid und braucht getrennte Datenschutz-/Sicherheitsplanung.
- Auswertung: Fortschritt pro Universum/Reihe und Gesamtfortschritt; keine irreführende Prozentzahl für Einträge, deren Veröffentlichungsstatus noch offen ist.

### Such-/Katalogkarten

- Titel, Jahr, Format, Kontinuität, Status-Chip und persönliche Fortschrittsmarkierung.
- Schnellaktion „Zur Liste“/„Gesehen“, ohne dass die Karte ihren Inhalt nur über Hover preisgibt.
- Detailansicht mit Quellen und verständlichem Satz zur Kanonlage.
- Platzhalter bei fehlendem Bild und sinnvoller `alt`-Text; dekorative Hintergründe leeres Alt-Attribut.

### Smartphone-Version: eigene, vollständige Oberfläche

Die Smartphone-Version ist eine eigenständige Produktoberfläche und keine verkleinerte Desktop-Ansicht. Sie ist mobile-first geplant und wird auf aktuellen iPhones (Safari) und Android-Geräten (Chrome, zusätzlich Samsung Internet) optimiert. Desktop- und Mobilansicht verwenden denselben Katalog, dieselben Kanonhinweise und dieselben persönlichen Daten.

- Alle Kernaufgaben müssen mobil verfügbar sein: Filme und Serien entdecken, Erzählchronologie und Veröffentlichungsreihenfolge vergleichen, Universen auswählen, Filme als gesehen markieren, die persönliche Watchlist verwalten, Serienfortschritt pro Staffel/Folge speichern und Favoriten pflegen.
- Die mobile Startseite erhält eine eigene Hero-Komposition mit dem optionalen cineastischen Intro, gut sichtbarem Überspringen und einem direkten Einstieg in Entdecken/Meine Liste. Das Intro darf den Zugriff auf Inhalte nicht erzwingen oder verzögern.
- Navigation: kompakte untere Hauptnavigation und animiertes Menü für weitere Bereiche; Animation ist kurz, zugänglich, mit `prefers-reduced-motion` vereinbar und per Zurück/Escape schließbar. Safe Areas, dynamische Browserleisten und virtuelle Tastatur berücksichtigen.
- Katalog und Watchlist werden auf schmalen Displays als übersichtliche einspaltige Karten dargestellt. Gesehene-, Favoriten- und Serienfortschrittsaktionen müssen ohne Hover erreichbar sein. Touch-Ziele sind nach Möglichkeit mindestens 44 × 44 CSS-Pixel groß; Text bleibt auch bei Systemvergrößerung lesbar.
- Die Timeline wird mobil zur vertikalen Jahr-/Ereignisliste mit klaren Kontinuitätsabschnitten. Umschalter für Veröffentlichungs-/Erzählreihenfolge und Universumsfilter bleiben direkt erreichbar. Wischen, Ziehen oder Pinch-Zoom sind optionale Ergänzungen und haben stets eine sichtbare Schaltflächen-/Listenalternative; versehentliche Gesten dürfen keinen Zustand ändern.
- Such- und Filteransichten sind für Touch optimiert: Suchfeld in Reichweite, Filter als Bottom Sheet oder Vollbildansicht, große Auswahlflächen, aktive Filter-Chips sowie klare Anwenden-, Zurücksetzen- und Schließen-Aktionen.
- Hoch- und Querformat werden unterstützt. Als Startpunkte für Layout-Prüfungen gelten schmale Smartphones bis 639 px, mittlere Viewports von 640 bis 1023 px und Desktop ab 1024 px; die endgültigen Übergänge richten sich nach dem Inhalt. Kein Seitenbereich darf horizontales Scrollen erfordern.
- Hintergründe und Titelbilder erhalten mobile Zuschnitte und passende Auflösungen. Große Vollbildbilder vermeiden, sofern sie nicht nötig sind. 3D auf Smartphones mit begrenzter Pixeldichte, Bildrate, Partikelzahl und Texturauflösung rendern und pausieren, wenn das Element nicht sichtbar ist. Bei schwacher Leistung, Datensparmodus, reduzierter Bewegung oder fehlendem WebGL eine statische Variante anbieten.
- Orientierung, Gesten und Bewegung sind niemals die einzige Informations- oder Bedienmethode. Interaktive Bereiche müssen zudem per Tastatur, Screenreader und Zoom nutzbar bleiben.

### Geräteübergreifender Fortschritt

Im MVP werden Watchlist, Episodenfortschritt und Favoriten lokal auf dem jeweiligen Gerät gespeichert. Das ist keine geräteübergreifende Synchronisierung; die Oberfläche muss den lokalen Speicherumfang ehrlich benennen und Datenexport/-import anbieten. Synchronisierung zwischen Desktop und Smartphone ist erst verfügbar, wenn ein gemeinsamer Konto-/Cloudspeicher tatsächlich eingerichtet wurde. Dann sind ein versioniertes Datenformat, stabile Titel-/Folgen-IDs, Konfliktauflösung und ein verständlicher Synchronisierungsstatus erforderlich. Es darf keine Synchronisierung suggeriert werden, die nicht stattfindet.

## 7. Responsive- und Accessibility-Anforderungen

- Mobile-first; kleine Viewports ohne horizontales Seiten-Scrollen. Smartphone-Navigation, Filter-Panel und Dialoge haben klare Schließen-Aktionen, Fokusverwaltung und sichere Abstände zu Systemleisten. Hoch- und Querformat, Bildschirmtastatur und dynamische Browserleisten prüfen.
- WCAG 2.2 AA als Ziel: ausreichender Kontrast, sichtbare Fokusmarkierung, semantische Überschriften, Tastaturbedienung, Screenreader-Namen, reduzierte Bewegung und 44px-nahe Touch-Flächen.
- Timeline benötigt eine Text-/Listenalternative zum Canvas. Status darf nicht nur durch Rot/Grün oder Metallfarbe erkennbar sein.
- Fokus darf bei Dialogen, Filtern und Intro nicht verloren gehen. Escape schließt Dialoge/Drawer. Animationen respektieren Systempräferenz.
- Gesten ergänzen die zugänglichen Schaltflächen; es gibt keine gestenexklusive Kernfunktion. Touch-Bedienung und Screenreader-Benennung für Fortschritt, Favoriten und Folgensteuerung prüfen.
- Lesbare Textbreiten, überspringbarer Intro, keine automatisch startenden Videos/Tonspuren.

## 8. Erfolgskriterien

- Ein neuer Fan findet innerhalb weniger Klicks einen empfohlenen Einstieg und erkennt getrennte Universen.
- Alle veröffentlichten Kernfilme besitzen ein belegtes Datum und eine Kontinuitätszuordnung mit Unsicherheitsgrad.
- Angekündigte Projekte sind von Veröffentlichungen und Medienberichten unterscheidbar.
- Filter, Suche und Timeline erklären dieselben Datenbegriffe konsistent.
- Fortschritt bleibt nach Neuladen erhalten und kann exportiert/importiert werden.
- Auf dem Smartphone stehen dieselben Kernfunktionen bereit; Filmstatus, Serienfolgenfortschritt und Favoriten sind ohne horizontales Scrollen bedienbar.
- Hoch- und Querformat sowie aktuelle iPhone-/Android-Browser sind für Navigation, Suche, Filter, Timeline und Meine Liste abgenommen.
- Geräteübergreifende Synchronisierung wird nur als verfügbar bezeichnet, wenn ein gemeinsamer Speicher eingerichtet ist; lokaler MVP-Speicher ist klar als gerätegebunden erkennbar.
- Der Katalog funktioniert vollständig ohne 3D und bei reduzierter Bewegung.
- Die Quellenpflege ist je Titel nachvollziehbar und besitzt einen sichtbaren letzten Prüfstand.

## 9. Recht und Markenhinweis

Das Projekt ist ein unabhängiges Fanprojekt und darf keine offizielle Marvel-/Disney-/Sony-Zugehörigkeit suggerieren. Namen und Fakten können beschreibend verwendet werden; Logos, Standbilder, Poster, Schriften, Musik und Videoclips brauchen eine einzeln geprüfte Rechtebasis. Nutzungsbedingungen, Datenschutztext und Bildquellen müssen vor einer öffentlichen Veröffentlichung ergänzt werden.

## 10. Projektentscheidungen für den Implementierungsstart

1. Diese Projektbeschreibung und die Datenmethodik aus `WATCHLIST_RESEARCH.md` als Inhaltsquelle verwenden.
2. In der ersten Umsetzung lokale Watchlist ohne Konto vorsehen.
3. Smartphone und Desktop als gleichwertige Oberflächen mit Funktionsparität behandeln; Synchronisierung nur bei eingerichteter gemeinsamer Speicherung versprechen.
4. Timeline und Suche auch ohne 3D, Motion und Bildmaterial nutzbar halten.
5. Kanon/Universum als redaktionelle Datenfelder und nicht als automatisch erratene Eigenschaft modellieren.
6. Vor Launch Datenstand und Bildrechte prüfen; angekündigte Projekte regelmäßig aktualisieren.
