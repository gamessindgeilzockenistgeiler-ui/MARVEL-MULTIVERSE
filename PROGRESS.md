# MARVEL MULTIVERSE — Entwicklungsfortschritt

**Stand:** 17. Dezember 2026  
**Projektordner:** `C:\Users\julia\Desktop\marvel`  
**Status:** Release-Assets und HTTPS-Ziele verifiziert; Website-Downloadkonfiguration aktualisiert. Vercel-Deployment sowie finale Geräte-/App-Abnahme bleiben umgebungsabhängig.

## Kurzüberblick

Das vorhandene Next.js-Projekt wurde weiterentwickelt statt neu aufgesetzt. Die zuvor leere Next.js-Startseite ist jetzt eine eigenständige MARVEL-MULTIVERSE-Landingpage. Motion ist für Übergänge und Intro eingebunden; die dekorative, clientseitig geladene 3D-Szene nutzt Three.js und React Three Fiber. Watchlist, Episodenstände, Favoriten und JSON-Sicherung wurden im Browser bedient und geprüft. Fehler in der mobilen Filter- und Overlay-Navigation sowie Hinweise auf dynamischen Next.js-Detailrouten wurden behoben.

## Bestandsaufnahme

- Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4, Motion 15 und Three.js waren vorhanden.
- React Three Fiber 9.8.2 wurde für React 19 ergänzt.
- Vor der Fortsetzung lag die Startseite noch auf dem Next.js-Standardscreen. Der Produktionsbuild scheiterte außerdem am Download von `next/font/google`; ESLint meldete vier `set-state-in-effect`-Fehler.
- Das Projekt enthält getrennte Datendateien für MCU-, Serien- und weitere Marvel-Titel, Universen, redaktionelle Reihenfolgen und Quellen. Die Rechercheunterlagen und Antigravity-Übergabedatei blieben erhalten.
- `PROGRESS.md` war zuvor nicht vorhanden und wurde neu angelegt.

## Umgesetzte Änderungen

- `app/page.tsx`, `components/home/HomeHero.tsx` und `app/globals.css`: individuelle Startseite mit responsiver Hero-Fläche, Universumseinstiegen, Katalog-/Timeline-Aufrufen und abstrakten Motiven.
- `components/visual/MultiverseScene.tsx` und `components/visual/IntroController.tsx`: dynamisch geladene Three.js-/React-Three-Fiber-Szene, Motion-Intro, Skip-/Escape-Steuerung, reduzierter Bewegungsmodus und statische Geräte-Fallbacks.
- `app/layout.tsx`: entfernte Google-Font-Ladepflicht, lokale Schriftstapel und Next.js-konforme Kennzeichnung des weichen Scrollverhaltens. Dadurch benötigt der Build zur Schriftauflösung keine externe Verbindung.
- `components/progress/WatchlistProvider.tsx`, `lib/progress-storage.ts`, `components/progress/WatchStateControls.tsx` und `components/progress/ExportImportPanel.tsx`: robustere lokale Speicherung, Eingabeprüfung, Importvorschau und Konfliktauflösung, sichere Episodennummern, aussagekräftige Speicherfehler und sichtbarer manueller Kopierfallback, falls der Browser den Zwischenablagezugriff blockiert.
- `lib/use-back-to-close.ts`: schließt Menü-/Filter-History-Marker ohne eine gerade ausgeführte Route oder Filteränderung durch ein zusätzliches `history.back()` rückgängig zu machen.
- `components/catalog/CatalogExplorer.tsx`, `components/shell/MobileBottomNav.tsx` und `components/timeline/TimelineExplorer.tsx`: URL-getriebene Filter-/Timeline-Zustände ohne die zuvor gemeldeten React-Status-Synchronisationsfehler.
- `app/titles/[slug]/page.tsx` und `app/universes/[universeSlug]/page.tsx`: URL-Parameter werden unter einer `Suspense`-Grenze gelesen; responsive Skelett-Fallbacks erhalten während des Ladens die Seitenstruktur.

## Geprüfte Abläufe

| Bereich | Ergebnis |
|---|---|
| Startseite, Katalog, Timeline, Universumsübersicht, Fox-X-Men-Detail, Quellen und persönliche Liste | Direktaufrufe und Hauptinhalte im Browser geprüft |
| Titel- und Universumsdetailseiten | Rendern mit ihren URL-Parametern; nach der Suspense-Änderung keine neuen Next.js-URL-Datenfehler in der Browserkonsole |
| Katalogsuche | `Venom` lieferte passende Titel; Eingabe und Trefferzahl reagierten |
| Universumsfilter mobil | SSU-Auswahl wurde angewendet, in der URL bewahrt und lieferte sechs passende Einträge |
| Mobile Navigation und Menü | Haupt-Tab und Schnellzugriff `Fox X-Men` navigierten korrekt und schlossen das Menü |
| Episoden/Favoriten/Status | Folge markieren und abwählen, Favorit setzen/entfernen und Watchstatus geprüft |
| Import | Gültige JSON-Vorschau, Übernahme von Status, Episodenstand und Favorit geprüft |
| Importkonflikte | Lokalen Status behalten und Folgenstände zusammenführen geprüft; der zusammengeführte Stand zeigte 3 von 13 Folgen |
| Export | JSON-Download erzeugt; Kopierfunktion zeigte Erfolg. Der sichtbare manuelle Fallback ist eingebaut, wurde in dieser Laufzeit nicht erzwungen, weil die Zwischenablage beim Abschlusstest verfügbar war. |
| Testdaten | Die eigens für UI-Tests importierten lokalen Daten wurden über die Speicheroberfläche zurückgesetzt; danach wurden 0 Markierungen und 0 Favoriten angezeigt. |
| Smartphone-Layout | 390 × 844 px sowie 844 × 390 px geprüft; kein horizontales Überlaufen auf Katalog, Timeline, Universums-/Titeldetail und persönlicher Liste |
| Desktop-Layout | 1440 × 900 px; Start, Katalog, Timeline, Universen, Detail, Quellen und persönliche Liste laden ohne horizontales Überlaufen |

## Technische Prüfungen

- `npx tsc --noEmit` — bestanden.
- `npm run lint` — bestanden, keine verbleibenden ESLint-Warnungen.
- `npm run build` — bestanden. Next.js erzeugte 197 statische Seiten; die Titel- und Universumsrouten erscheinen zusätzlich als dynamische, serverseitig gestreamte Routen.
- `npm ls --depth=0` — alle angegebenen Projektabhängigkeiten vorhanden. npm meldet daneben drei physisch vorhandene, nicht direkt referenzierte Pakete (`@emnapi/runtime`, `@img/sharp-wasm32`, `tslib`) als `extraneous`; sie verhindern weder TypeScript noch Lint oder Build.
- Im `package.json` ist kein eigenständiges automatisiertes Testskript definiert. Die Funktionsprüfung erfolgte deshalb direkt über die laufende Anwendung.
- Der Projektordner wird aktuell nicht als Git-Arbeitsverzeichnis erkannt; es gibt hier daher keinen verlässlichen Commit-/Diff-Verlauf für diese Fortsetzung.

## Bekannte Einschränkungen und offene Arbeit

1. **Smartphonegeräte:** Responsive Ansichten wurden im Browser über passende iPhone-/Android-nahe Viewports geprüft. Physische Geräte sowie echtes iOS Safari und Android Chrome waren in dieser Umgebung nicht verfügbar. Vor Veröffentlichung mindestens je ein aktuelles iPhone und Android-Gerät durchtesten.
2. **Synchronisierung:** Watchlist, Episodenstand und Favoriten liegen gemäß MVP-Entscheidung im lokalen Speicher des jeweiligen Browsers. Zwischen Geräten erfolgt der Transfer per JSON-Export/-Import; automatische Cloud-Synchronisierung gibt es nicht.
3. **Datenredaktion:** `WATCHLIST_RESEARCH.md` und die nach Quellen gegliederten Katalogdaten wurden beibehalten. Diese Entwicklungsfortsetzung hat nicht jede einzelne Release-, Ankündigungs- und Kanon-Aussage der gesamten Sammlung erneut recherchiert. Vor Veröffentlichung künftige Termine, Gerüchte, Rücknahmen und strittige Kontinuitäten anhand der vorhandenen Primärquellen neu prüfen.
4. **3D-Laufzeit:** Die Browserkonsole meldet eine Deprecation zu `THREE.Clock` aus der installierten Three.js-/React-Three-Fiber-Laufzeit. Die Szene funktioniert und blockiert Build oder Interaktion nicht; bei einem späteren Paketupgrade erneut prüfen.
5. **Performance und Accessibility:** Keine echte FPS-/Speicherprofilierung auf Einsteigergeräten und kein umfassender Screenreader-/Tastatur-Audit in physischen Browsern durchgeführt. Statische Fallbacks und `prefers-reduced-motion` sind implementiert; diese Fälle vor Release zusätzlich gezielt prüfen.
6. **Katalogpflege:** Die Sammlung trennt bestätigte, berichtete, gerüchteweise, archivierte und kanonisch unsichere Einträge. Neue Daten nur mit belastbarer Quelle, Prüftag und passendem Status ergänzen; bestehende Statuslabels nicht allein aus Marketingtext ableiten.

## Empfohlene nächste Schritte

1. Entwicklungsserver mit `npm run dev` starten und die Änderungen in Desktop- und Smartphoneansicht weiterführen.
2. In `WATCHLIST_RESEARCH.md` die zuerst auslaufenden und spekulativen Einträge priorisieren; Veröffentlichungsdatum, Markt, Primärkontinuität und Quellenbeleg je Aussage gegenprüfen.
3. Physische iOS-/Android-Tests samt Querformat, Safe Areas, reduzierter Bewegung, Tastatur/Fokus, Speicher-Neuladen und Importdatei durchführen.
4. 3D-Szene auf realen Geräten profilieren; bei Bedarf Canvas-Framerate, DPR, Sichtbarkeit und Low-End-Fallback feinjustieren.
5. Danach Barrierefreiheit, Bibliotheks-/Abhängigkeitswarnungen und mögliche spätere geräteübergreifende Speicherung priorisieren.

## Startpunkt für die nächste Entwicklungssitzung

```text
npm run dev
npx tsc --noEmit
npm run lint
npm run build
```

Als Einstieg in die Produktanforderungen `PROJECT_BRIEF.md` lesen, für die Katalogpflege `WATCHLIST_RESEARCH.md`, für Architektur und Umsetzungsreihenfolge `DEVELOPMENT_PLAN.md` und für die vollständige Übergabe `HANDOFF_TO_ANTIGRAVITY.md`.

## Ergänzung: Windows-App und Release-QA — 17. Dezember 2026

### Architektur und Dateien

- **Electron mit electron-builder** ergänzt. Die Weboberfläche bleibt Next.js; eine eigene, getrennte statische Next.js-Ausgabe unter `.next-desktop` wird im Paket über das abgesicherte `marvel://multiverse/`-Protokoll geladen. Die Desktop-App startet keinen lokalen HTTP-Server.
- Electron-Fenster verwenden `contextIsolation`, deaktiviertes `nodeIntegration`, Renderer-Sandbox und externe HTTPS-/HTTP-Links nur über den Systembrowser. Ein Einzelfenster-Lock, sichtbarer Wiederholungs-/Fehlerdialog und Wiederherstellung sinnvoller Fenstergrenzen sind vorhanden.
- `electron/main.cjs`, `electron/package.json`, `electron-builder.base.cjs`, die getrennten NSIS-/Portable-Konfigurationen sowie die Skripte `scripts/build-desktop.mjs`, `scripts/package-windows.mjs` und `scripts/create-app-icon.mjs` bilden die Desktop-Buildkette.
- `README.md` beschreibt Webstart, Desktop-Architektur, Build, Installation, Portable-Start, lokale Speicherung und Einschränkungen.

### Erzeugte Windows-Ausgaben

| Datei | Größe | Status |
|---|---:|---|
| `releases/windows/MARVEL-MULTIVERSE-Setup.exe` | 128.490.894 Bytes | Per-User-NSIS-Installer, erzeugt und installiert/gestartet |
| `releases/windows/MARVEL-MULTIVERSE.exe` | 409.405.050 Bytes | Einzelne Portable-EXE, entpackt und gestartet |

Der Installer-QA-Lauf wurde danach wieder deinstalliert. Die temporären Testprofile, die portable Entpackung und Build-Zwischendateien wurden entfernt; in `releases/windows/` verbleiben die beiden angeforderten Ausgaben.

### Neue Verifikationen

- `npm run desktop:build` — bestanden; Next.js exportierte 195 Seiten.
- `npm run desktop:package:win` — bestanden; beide Windows-Artefakte wurden erzeugt.
- Installationsdatei: erfolgreiche Installation in ein temporäres Projektverzeichnis, eigenes App-Fenster geöffnet, Fenstertitel „Getrennte Welten. Eine Watchlist.“ angezeigt. Installation anschließend mit dem erzeugten Uninstaller entfernt.
- Portable-Datei: erster Start entpackte die Laufzeit aus dem Einzelpaket; die gestartete App zeigte dasselbe eigenständige Fenster. QA-Prozess und temporäre App-Entpackung beendet/entfernt.
- Isoliertes Electron-Testprofil über mehrere vollständige App-Prozesse: Intro beim Start und Reload sichtbar; interne Navigation zu `/watchlist` behielt den zuvor geschlossenen Zustand bei; „Überspringen“ blendete das Intro nach der Motion-Ausblendung aus.
- In diesem isolierten Profil wurden ein Watchstatus, zwei gesehene Episoden und ein Favorit in `localStorage` gehalten. Alle drei Werte waren nach vollständigem Reload und nach Schließen/Neustart der Electron-App noch vorhanden. Das Testprofil lag separat von realen Browser-/App-Daten und wurde anschließend entfernt.
- Normaler Website-Produktionsbuild (197 Seiten), TypeScript und ESLint bestanden bereits im vorangegangenen QA-Lauf; die oben ergänzte Desktop-QA verwendet denselben aktuellen Projektstand.

### Verbleibende Grenzen

1. **Smartphone-QA:** Vorherige Browseransichten bei 390 × 844 und 844 × 390 Pixeln waren ohne horizontalen Überlauf. Es gab keinen physischen iPhone-/Android-Test und keinen echten Safari-/Chrome-Gerätetest.
2. **Geräteübergreifende Speicherung:** Es gibt weiterhin keinen Cloud-/Login-Dienst. Website-Browser und Windows-App haben getrennte Profile; JSON-Import/-Export ist der vorgesehene Transferweg.
3. **Intro/Audio:** Start, interne Navigation, Reload, Neustart und Überspringen wurden in der gepackten Electron-App über ein isoliertes Testprofil geprüft. Ton bleibt aus, bis die Schaltfläche für den selbst synthetisierten Introton aktiv angeklickt wird. Es wird kein mitgelieferter Filmclip verwendet.
4. **3D-Laufzeit:** Die Electron-Konsole zeigt eine `THREE.Clock`-Deprecation aus der installierten Three.js-/React-Three-Fiber-Kombination. Die gerenderte Szene und der App-Start funktionieren; das Upgrade auf `THREE.Timer` sollte mit einem kompatiblen R3F-Release geprüft werden.
5. **Unsignierte Releases:** Für das Projekt liegt kein Windows-Code-Signaturzertifikat vor. Die Setup-Datei und Portable-EXE sind daher unsigniert; Windows kann beim Download/Start eine Herausgeberwarnung zeigen.
6. **Architekturgrenze:** Desktop- und Website-Version teilen Komponenten und Daten, bauen aber getrennte Laufzeitziele (Next.js-Serverbetrieb und statischer Desktop-Export). Cache Components/Partial Prefetching bleiben deshalb für den Webbuild an und für den Desktop-Export aus.
7. **Abhängigkeitsprüfung:** Die frühere npm-Installationsausgabe meldete 13 Audit-Treffer (12 moderate, 1 high). Der direkte npm-Audit-Aufruf konnte in dieser Laufzeit den Registry-Endpunkt nicht erreichen. Die Einträge wurden nicht blind per Versionssprung verändert; vor öffentlicher Verteilung Audit mit Registry-Zugang durchführen und konkrete transitive Pakete bewerten.

### Start und Release-Verifikation

```powershell
npm run dev
npx tsc --noEmit
npm run lint
npm run build
npm run desktop:build
npm run desktop:package:win
```

Release-Dateien anschließend unter `releases/windows/` prüfen. Für eine Veröffentlichung zusätzlich auf echten iPhone-/Android-Geräten testen und einen Windows-Code-Signaturprozess einrichten.

## Ergänzung: Website-Downloadbereich — 17. Dezember 2026

### Bestandsaufnahme und Hostingentscheidung

- `releases/windows/MARVEL-MULTIVERSE-Setup.exe` existiert und hat **128.490.894 Bytes** (128,5 MB dezimal / ca. 122,54 MiB).
- `releases/windows/MARVEL-MULTIVERSE.exe` existiert und hat **409.405.050 Bytes** (409,4 MB dezimal / ca. 390,44 MiB).
- Beide Dateien überschreiten das aktuelle Vercel-Hobbylimit für hochgeladene Quelldateien von 100 MB pro Datei. Vercel dokumentiert für Pro 1 GB. Da Tarif und Vercel-Projekt dieses Checkouts nicht angebunden sind, werden die EXEs nicht in `public/` aufgenommen. Die Website-Binaries sollen über einen öffentlichen externen HTTPS-Dateihost kommen. Quelle: [Vercel Deployment Limits](https://vercel.com/docs/limits).
- Es lag keine echte Download-URL, Release-Repository oder Blob-Konfiguration vor. Daher wurden weder URL noch Veröffentlichungsziel erfunden und keine EXE extern veröffentlicht.

### Umsetzung

- Neue Startseiten-Sektion „Your Marvel Universe. Now on Desktop.“ mit tiefroter/schwarzer Gestaltung, metallischer Laptop-Illustration, Motion-Einblendung und zwei deutlich unterscheidbaren Windows-Downloadkarten.
- Die Größenangaben basieren auf den echten Dateien. Bei gültigen Ziel-URLs öffnen die CTA-Links die jeweilige externe Datei; leere, lokale, nicht-HTTPS-, localhost- und `.local`-Ziele werden abgelehnt.
- Zentrale Konfiguration in `lib/desktop-downloads.ts` über `NEXT_PUBLIC_WINDOWS_INSTALLER_URL` und `NEXT_PUBLIC_WINDOWS_PORTABLE_URL`.
- `.env.example` ergänzt und in `.gitignore` freigegeben. README enthält Vercel-Setup, Buildzeit-Verhalten von `NEXT_PUBLIC_` und notwendige Attachment-Header.
- Wenn kein echtes HTTPS-Ziel eingetragen ist, erscheinen beide Karten sichtbar, aber mit deaktivierten Downloadbuttons und dem Status „Die Windows-Downloads werden derzeit vorbereitet.“ Kein lokaler Pfad wird eingesetzt.
- Homepage und Footer verlinken den Downloadbereich; Watchlist, Desktop-App, Daten und bestehende Navigationsfunktionen bleiben unverändert.

### Prüfung und offene Schritte

- Zuletzt ausgeführte Größen-/Integritätsprüfung: beide EXEs vorhanden, Dateigrößen wie oben dokumentiert; SHA-256 wurde geprüft.
- Nach Ergänzung des Website-Bereichs wurden `npx tsc --noEmit`, `npm run lint` und `npm run build` erfolgreich ausgeführt. Eine visuelle Desktop-/Smartphone-Viewportprüfung war wegen des nicht verfügbaren Browserzugriffs in dieser Sitzung nicht möglich.
- Ohne öffentliche HTTPS-Asset-URLs sind echte Downloadantworten, Header und ein veröffentlichtes Vercel-Deployment nicht testbar. Vor Release zwei echte URLs in den Vercel-Environment-Variablen für Production hinterlegen und danach Installer sowie Portable-Download mit HTTP-Status, `Content-Type` und `Content-Disposition` prüfen.
- `NEXT_PUBLIC_`-Werte werden in den Client-Build übernommen; nach jeder URL-Änderung ist ein neuer Vercel-Build erforderlich. Referenz: [Next.js Environment Variables](https://nextjs.org/docs/app/guides/environment-variables#bundling-environment-variables-for-the-browser).

## Ergänzung: Marvel Master Timeline — 17. Dezember 2026

### Änderungen

- Die frühere Aufteilung der Desktop-Timeline in Universumsspuren und die Auswahl eines einzelnen Universums wurden aus `components/timeline/TimelineExplorer.tsx` entfernt.
- Desktop und Smartphone verwenden jetzt denselben durchgehenden vertikalen Zeitstrahl mit einer roten Verbindungslinie. Universen erscheinen nur noch als kompakte Kennzeichnung auf jedem Eintrag.
- Die Inhaltsauswahl besteht aus **ALLE**, **NUR FILME** und **NUR SERIEN**. Das unabhängige Sortierfeld bleibt zur Erhaltung des bisherigen Funktionsumfangs: Handlungszeit (Standard) oder Veröffentlichungsdatum. Es gibt keinen Universumsfilter.
- Einträge bleiben nach der gepflegten Handlungsposition sortiert. Filme, Specials und Kurzfilme gelten als Filmformate; Staffeln, Serien und Serials gelten als Serienformate. Specials/Kurzfilme sind keine episodischen Datensätze.
- Bekannte Zeitlinienzweige mit Storyjahr bleiben beim entsprechenden Storyjahr und erhalten ein Zweig-Badge. Multiversale Zeit, unbekannte Storydaten, Zeitspannen, Näherungen und Ankündigungen behalten gesonderte Kennzeichnungen. Rumors, gemeldete Projekte, abgebrochene/inaktive Projekte und reine unveröffentlichte Archivdaten erscheinen nicht in der Hauptzeitlinie.
- Serien sortieren auf Ebene der in den vorhandenen Daten gepflegten Serie/Staffel. Es gibt keine getrennten Daten für die einzelnen Folgen; diese Einschränkung wird direkt an der Timeline erklärt.
- `lib/chronology.ts` erzeugt nun eine global sortierte Liste und Datumsabschnitte ohne Universumsspuren. `app/timeline/page.tsx` beschreibt die neue Master Timeline.

### Tests

- Testlauf gegen den tatsächlichen Katalog: beide Sortiermodi mit allen drei Inhaltstypen, exklusive Partition der 165 Einträge (**107 Filmformate + 58 episodische Titel**), nur passende Formate in jedem Filter, mehrere Kontinuitäten in der Gesamtliste, keine doppelt gelisteten Titel, keine Universe-Lanes und monoton sortierte Schlüssel. Storypositionen ohne gemeinsame lineare Zeit bleiben am Ende markiert.
- `npx tsc --noEmit` — bestanden.
- `npm run lint` — bestanden, keine verbleibenden Warnungen.
- `npm run build` — bestanden; Next.js hat 197 Seiten generiert.
- `GET /timeline` aus dem Produktionsserver — HTTP 200; neuer Titel, Beschreibung und Timeline-Hülle vorhanden.
- Die Computer-Use-Umgebung meldete `Local browser access is unavailable for this chat`; es sind keine Browser verfügbar. Deshalb konnten die tatsächlichen Klicks auf die Filter sowie Pixel-/Überlaufprüfungen in Desktop-, Smartphone-Hoch- und Querformat nicht per Browser abgenommen werden. Die drei Viewports verwenden dieselbe responsiv begrenzte vertikale Listenstruktur; die physische Browserprüfung bleibt offen.

### Geänderte Dateien

- `lib/chronology.ts`
- `components/timeline/TimelineExplorer.tsx`
- `app/timeline/page.tsx`

## Abschlussprüfung und Paket-QA — 17. Dezember 2026

### Erneut ausgeführte Prüfungen

- `npx tsc --noEmit` — bestanden.
- `npm run lint` — bestanden mit ESLint 10.17.0; npm meldet weiterhin Peer-Range-Hinweise, weil die in `eslint-config-next@16.5.3` eingebundenen Import-, React- und A11y-Plugins ESLint 10 noch nicht ausdrücklich deklarieren. Der tatsächliche Lintlauf meldet keine Fehler.
- `npm run build` — bestanden; Next.js hat 197 Seiten erzeugt.
- `npm run desktop:build` und der Build-Schritt von `npm run desktop:package:win` — bestanden; statischer Electron-Export mit 195 Seiten.
- `GET /`, `/watchlist`, `/timeline`, `/universes`, `/universes/fox-xmen`, `/titles/iron-man-2008`, `/my-list` und `/sources` — jeweils HTTP 200 aus dem lokalen Produktionsserver.
- Direkter Datenlauf auf dem tatsächlichen Katalog für Story- und Veröffentlichungszeit: beide Filterläufe bestanden; je Lauf 165 Gesamt-/107 Film-/58 Serien-Einträge, eindeutige IDs, monotone Sortierschlüssel, gemischte Kontinuitäten, passende Medienfilter und Ausschluss von Gerüchten, abgebrochenen Titeln und reinen Archivdatensätzen.
- Download-Konfiguration: sechs Laufzeitfälle geprüft — unset, öffentliches HTTPS, HTTP, `file:`, `localhost` und IPv4-Loopback. Gültiges HTTPS wird akzeptiert, die anderen Ziele werden abgewiesen. Die Startseite liefert ohne Konfiguration die deaktivierten Downloadkarten; es wird kein lokaler Pfad ausgegeben.
- `npm audit --omit=dev` — 0 bekannte Schwachstellen in Produktionsabhängigkeiten.

### Aktualisierte Windows-Ausgaben

| Datei | Größe | SHA-256 | Integrität / Signatur |
|---|---:|---|---|
| `releases/windows/MARVEL-MULTIVERSE-Setup.exe` | 128.523.704 Bytes | `27D1CFEFED47DF4559423F78AE76C6F32E85C04AC062DA1426427DC9C1343849` | 7-Zip-Payloadtest bestanden; unsigniert |
| `releases/windows/MARVEL-MULTIVERSE.exe` | 409.572.425 Bytes | `9B47CE35092A12F329C039BCA56A2B0AE0A990A77161CA001F9616FD50EB0DD0` | 7-Zip-Payloadtest bestanden; unsigniert |

- Beide Dateien wurden mit `electron-builder@26.18.1` und dem aktuellen Master-Timeline-Desktop-Export neu erstellt. Die Startseiten-Metadaten lauten im Web- und Desktop-HTML jetzt exakt `MARVEL MULTIVERSE`, passend zum App-Namen. Der 7-Zip-Test meldet für beide `Everything is Ok`; die Warnung über Daten nach dem Archivende entsteht durch den vorangestellten/angehängten selbstextrahierenden Windows-PE-Stub. Keine Code-Signatur wurde gefunden.
- Die Installations- und Portable-EXE wurden in diesem Abschlusstest nicht erneut gestartet. Ein bereits installiertes MARVEL-MULTIVERSE-Fenster war aktiv; die Computer-Use-Freigabe für diese App wurde verweigert. Deshalb wurde die laufende Anwendung nicht berührt und kein Start in ein potentiell geteiltes Nutzerprofil erzwungen. Frühere Installer-/Portable-Start-, Intro-, Fortschrittsspeicher- und Neustarttests stehen weiter in der vorherigen Paket-QA oben.
- Der erfolgreiche Paketlauf hinterlässt `releases/windows/win-unpacked/`, `builder-debug.yml` und `MARVEL-MULTIVERSE-Setup.exe.blockmap` als generierte Zwischenstände neben den beiden EXEs. Zwei isolierte Stagingordner der Paketläufe liegen außerdem noch im temporären Windows-Verzeichnis. Die automatische Sicherheitsprüfung hat das rekursive Entfernen des generierten Buildordners abgewiesen; daher wurden diese Zwischenstände nicht entfernt.

### Abhängigkeiten und Sicherheitsbefund

- Die Registry-Prüfung `npm audit` ist jetzt erreichbar. `npm audit fix` aktualisierte den Builder-Patchstand; `electron-builder` liegt nun bei 26.18.1. Tailwind und dessen Turbopack-Integration wurden auf 4.3.5 aktualisiert. Der Lockfile wurde synchronisiert.
- Der vollständige Audit meldet weiterhin **13 Treffer ausschließlich in Entwicklungs-/Packaging-Abhängigkeiten** (12 moderate, 1 high; betroffene Kette umfasst `electron-builder`, `app-builder-lib`, `@electron/asar`, `glob`, `minimatch` und `tar`). Das automatische Force-Fix schlägt einen Downgrade auf `electron-builder@24.13.3` vor und wurde daher nicht ausgeführt. Die aktuelle stabile Builder-Kette ist auf `tar@7.5.24` festgelegt; die geprüfte Upstream-Diskussion beschreibt den Wechsel auf die korrigierte Tar-8-Linie als von weiteren Upstream-Releases und API-Anpassungen abhängig: [electron-builder issue #10683](https://github.com/electron-userland/electron-builder/issues/10683), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp).
- `npm ls --depth=0` zeigt alle direkten Abhängigkeiten vorhanden; zwei bereits installierte optionale Pakete (`@emnapi/runtime`, `@img/sharp-wasm32`) bleiben als `extraneous` markiert. `npm prune` änderte daran nichts.
- Statische Prüfung des Electron-Hauptprozesses bestätigt `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, abgelehnte Berechtigungsanfragen und externe HTTP-/HTTPS-Links nur über den Systembrowser.

### Nicht erneut verifizierbar / verbleibende Punkte

1. **Visuelle QA:** Der lokale Browserzugriff ist in dieser Sitzung nicht verfügbar; Computer Use hat zudem den Zugriff auf die laufende MARVEL-MULTIVERSE-App verweigert. Daher keine neue Sichtprüfung der aktuellen Desktopansicht, Smartphoneansicht Hoch-/Querformat, Klickpfade, Animationen oder Touchbedienung. Frühere Viewportprüfungen (1440 × 900, 390 × 844 und 844 × 390) sind in den vorherigen Abschnitten dokumentiert, aber nicht Teil dieses aktuellen Laufs.
2. **Interaktive Funktionsprüfung:** Die Produktionsrouten und Timeline-/Downloadlogik wurden direkt geprüft. Suche, Navigation, persönliche Speicherzustände, Episoden, Favoriten, Import/Export und Intro konnten in dieser Sitzung nicht neu per UI bedient werden; frühere UI-/Electron-Tests sind oben dokumentiert. Keine echten iOS-/Android-Geräte und kein aktuelles Safari-/Chrome-Gerät verfügbar.
3. **Öffentliche Downloads:** `NEXT_PUBLIC_WINDOWS_INSTALLER_URL` und `NEXT_PUBLIC_WINDOWS_PORTABLE_URL` sind nicht konfiguriert. Die zwei echten, direkten HTTPS-Downloadziele, HTTP-Header und das öffentliche Vercel-Deployment können ohne angebundenen öffentlichen Datei-Host/Release-Repository nicht getestet werden. Die EXEs überschreiten mit 128,5 MB bzw. 409,6 MB das Vercel-Hobbylimit von 100 MB pro Datei; nach Vercel-Dokumentation gilt 1 GB für Pro. Vor Veröffentlichung echte Asset-URLs in Vercel-Production eintragen und dort Downloadstatus sowie Attachment-Header testen: [Vercel Deployment Limits](https://vercel.com/docs/limits).
4. **Release-Sicherheit:** Beide EXEs sind unsigniert; Windows kann deshalb SmartScreen-/Herausgeberwarnungen anzeigen. Vor öffentlicher Verteilung Zertifikat/Signingprozess einrichten und EXE-Hashes zusammen mit dem Release veröffentlichen.
5. **3D/Leistung:** Der bestehende Three.js-Deprecation-Hinweis und Profilierung auf physischen Geräten der unteren Leistungsklasse bleiben offen. Reduced-Motion- und statische Fallbacks existieren; sie wurden hier nicht erneut visuell vermessen.

### Geänderte Dateien in diesem Abschlusstest

- `PROGRESS.md`
- `package.json`
- `package-lock.json`
- `app/page.tsx` (Startseiten-Metadatentitel auf App-Namen vereinheitlicht)
- `releases/windows/MARVEL-MULTIVERSE-Setup.exe`
- `releases/windows/MARVEL-MULTIVERSE.exe`

## GitHub-Downloadprüfung und Dependency-Follow-up — 17. Dezember 2026

### Repository, Authentifizierung und Hosting

- Im Projektordner existiert kein `.git`-Verzeichnis; `git remote` liefert keine Remotes. Es ist also kein Repository direkt mit diesem Checkout verbunden.
- `gh` (GitHub CLI) ist nicht installiert; der Git-Credential-Manager ist systemweit als offizieller Git-Helper konfiguriert. Im Windows Credential Manager liegt ein GitHub-Eintrag. Ein lesender Aufruf der offiziellen GitHub-API war damit erfolgreich; der gespeicherte OAuth-Zugriff meldet die Scopes `gist`, `repo`, `workflow`. Das Token wurde weder ausgegeben noch verändert.
- Die für den angemeldeten Account sichtbare Repositoryliste wurde lesend geprüft. Danach wurde `https://github.com/tommyyyyyyyyyyyyyyyyyyyyyyyyyy/MARVEL.git` als Ziel genannt. Das Repository ist öffentlich, aber leer (0 KB, keine Branches, Tags oder Releases); das gespeicherte Konto ist nicht der Besitzer und hat `push=false`/`admin=false`. Es eignet sich damit nicht als verbundene Website-/Vercel-Quelle und das vorhandene Konto kann dort keine Release-Assets veröffentlichen.
- GitHub Releases ist für die beiden vorhandenen Dateien technisch geeignet: GitHub erlaubt pro Release-Asset Dateien unter 2 GiB und dokumentiert keine Gesamtspeicher- oder Bandbreitenobergrenze. Beide EXEs liegen unter dieser Einzeldateigrenze. Das bestätigt nur die Hosting-Eignung, nicht eine Freigabe oder Veröffentlichung: [GitHub — About Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases).
- Im Checkout fehlen `.vercel`, die Vercel-CLI, `VERCEL_TOKEN` sowie beide `NEXT_PUBLIC_WINDOWS_*_URL`-Werte. Es konnte keine Vercel-Deploymentkonfiguration oder Production-Umgebungsvariable geändert werden.
- Es wurden keine Dateien veröffentlicht. Die Downloadbuttons bleiben korrekt deaktiviert, bis echte, öffentliche HTTPS-Asset-URLs in der bestehenden Websitekonfiguration eingetragen und die Website neu deployed wurde. Es gibt derzeit **keine echten Downloadlinks**.

### Sicherheitsprüfung und sichere Korrektur

- Der aktuelle vollständige `npm audit` meldete anfangs 13 Befunde (12 moderate, 1 high); `npm audit --omit=dev` meldete 0. Die 13 Befunde saßen in der Electron-Build-/Packaging-Kette.
- Ein gezielter Override aktualisiert ausschließlich das von `app-builder-lib@26.18.1` verwendete `semver` von der eingeschränkten 7.7.x-Auflösung auf die gepatchte `7.8.6`-Version innerhalb derselben Major-Linie: `package.json` und `package-lock.json`. Der offizielle Advisory-Fix ist ab `7.8.6` verfügbar: [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6).
- Nach der Änderung: `npm audit` **12 Befunde** (11 moderate, 1 high); `npm audit --omit=dev` weiterhin **0**. Der aufgelöste Builder bleibt `electron-builder@26.18.1`; `npx electron-builder --version` meldet 26.18.1.
- Der gepatchte semver-Aufruf bestand einen Funktionstest mit den vom Builder verwendeten Version-/Range-APIs und einer 64.000 Zeichen langen Eingabe (11 ms in diesem Lauf). Die vorhandenen EXEs wurden nicht neu gebaut oder verändert.

### Noch offene Packaging-Advisories

- Der hohe `tar`-Befund bleibt bei `tar@7.5.24` im `app-builder-lib@26.18.1`-Zweig. Die gepatchte Version liegt in `tar@8.0.2+`; Upstream weist auf API-Änderungen und abhängige Updates von `node-gyp`/`@electron/rebuild` hin. Ein Override auf Tar 8 könnte den Windows-Package-Build beschädigen und wurde deshalb nicht vorgenommen: [electron-builder issue #10683](https://github.com/electron-userland/electron-builder/issues/10683), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp).
- Die verbleibenden 11 moderaten Befunde umfassen alte/verletzliche `@electron/asar`, `glob`, `minimatch`, `rimraf`, `temp`- und Packaging-Abhängigkeiten. Die sichere Korrektur ist an neue `@electron/asar`-/Minimatch-/Tar-Releases und die Electron-Rebuild-Kette gebunden. `electron-builder@27.0.0-alpha.17` ist in der geprüften Upstream-Diskussion noch Alpha; ein Major-/Prerelease-Wechsel wurde für den produktiven Windows-Build nicht übernommen.
- `npm audit fix --force` wurde nicht ausgeführt; der von npm vorgeschlagene Wechsel auf `electron-builder@24.13.3` wäre ein Downgrade. Es wurden weder Windows-Artefakte noch die installierte App neu gebaut, installiert oder gestartet.

### Änderungen in diesem Follow-up

- `package.json`: gezielter `app-builder-lib`-Override auf `semver@7.8.6`.
- `package-lock.json`: aktualisierte transitive Auflösung.
- `PROGRESS.md`: Hosting-, Berechtigungs- und Auditstatus ergänzt.
- Website-Downloads und Windows-Dateien: nicht verändert; die Website verwendet weiter ihre HTTPS-only-URL-Konfiguration und hält beide Buttons ohne echte URLs deaktiviert.

### Voraussetzung für die Veröffentlichung

Die ausdrückliche Zustimmung, beide vorhandenen EXEs öffentlich als Release-Assets bereitzustellen, wurde im Chat erteilt. Das genannte Repository ist leer und für das gespeicherte GitHub-Konto nicht beschreibbar. Für den Abschluss wird daher das vorhandene Repository benötigt, das die Website/Vercel-Deploymentquelle enthält und dem korrekt angemeldeten Konto Schreibrecht gibt. Zusätzlich ist kein Vercel-Projektzugang in diesem Checkout eingerichtet (`.vercel`, CLI und `VERCEL_TOKEN` fehlen). Die Veröffentlichung wurde nicht begonnen. GitHub-Anmeldung über den offiziellen Git Credential Manager ist verfügbar; für ein anderes Konto den offiziellen GitHub Device Flow verwenden. Passwörter oder Zugriffstoken dürfen nicht in den Chat geschrieben werden.

## GitHub-Release gefunden und Website-Downloads verbunden — 17. Dezember 2026

Dieser Abschnitt aktualisiert die vorherigen Hinweise „keine echten Downloadlinks“ und „Repository leer“: Nach der späteren Bereitstellung des Nutzers enthält das öffentliche Repository nun ein Release mit beiden Dateien.

### Öffentliches Release und geprüfte Dateien

- Repository: [gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE).
- Neueste Release-Seite: [MARVEL MULTIVERSE v1.0.0 (Tag `marvel`)](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/tag/marvel), veröffentlicht am 17. Dezember 2026.
- Installer: [MARVEL-MULTIVERSE-Setup.exe](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE-Setup.exe) — 128.523.704 Bytes (128,5 MB), SHA-256 `27d1cfefed47df4559423f78ae76c6f32e85c04ac062da1426427dc9c1343849`.
- Portable: [MARVEL-MULTIVERSE.exe](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE.exe) — 409.572.425 Bytes (409,6 MB), SHA-256 `9b47ce35092a12f329c039bca56a2b0ae0a990a77161ca001f9616fd50eb0dd0`.
- Die GitHub-Release-Digests und Größen stimmen jeweils exakt mit den vorhandenen Dateien in `releases/windows/` überein. Es wurden keine EXEs geändert oder neu gebaut.
- Beide direkten HTTPS-URLs wurden am 17. Dezember 2026 mit `curl -I -L` geprüft: GitHub leitet zunächst um (302), das jeweilige Asset endet mit **200 OK**, passendem `Content-Length`, `Content-Type: application/octet-stream` und `Content-Disposition: attachment` mit dem zugehörigen Dateinamen.

### Website-Konfiguration und Ergebnis

- `lib/desktop-downloads.ts` verwendet die beiden oben geprüften Release-URLs als Standardziele. Damit sind Installer- und Portable-Button beim nächsten Build der aktualisierten Website aktiv, auch wenn keine Variablen in Vercel gesetzt werden.
- Die bestehenden `NEXT_PUBLIC_WINDOWS_INSTALLER_URL`- und `NEXT_PUBLIC_WINDOWS_PORTABLE_URL`-Variablen bleiben optionale Überschreibungen. Leere Werte verwenden die geprüften Standard-URLs; ungültige, nicht öffentliche oder nicht per HTTPS erreichbare Overrides halten nur den betroffenen Button deaktiviert.
- `README.md` dokumentiert Links, Dateigrößen, HTTPS-Overrides und den erforderlichen Neu-Deploy nach Änderungen an `NEXT_PUBLIC_`-Werten. `.env.example` erklärt, dass leere Werte die verifizierten Release-URLs verwenden.
- Buttonstatus in diesem Quellstand: **beide verfügbar und mit dem jeweils passenden Asset verknüpft**. Die Links führen zu GitHub Releases und lösen den Datei-Download aus.
- Es wurde kein Vercel-Deploy ausgelöst: Dieses Projektverzeichnis besitzt weiterhin kein `.git`-Verzeichnis/Remote und keine Vercel-Projektverbindung. Die HTTP-Prüfung bestätigt die GitHub-Assets, aber nicht einen Vercel-Live-Deploy. Damit die geänderten Buttons auf der öffentlichen Website erscheinen, muss der aktualisierte Website-Quellstand über das verbundene Vercel-Quellrepository neu gebaut und veröffentlicht werden. Es sind keine zusätzlichen Vercel-URL-Variablen erforderlich, solange die geprüften Standard-URLs verwendet werden.

### Gezielte Prüfung dieses Updates

- `npx tsc --noEmit` — bestanden.
- `npm run lint` — bestanden, keine Meldungen.
- `npm run build` — bestanden; Next.js hat 197 Seiten erzeugt.
- Die erzeugte `.next/server/app/index.html` enthält beide exakten öffentlichen Release-URLs als `href` der Downloadlinks.
- Isolierte Download-Konfigurationsprüfung — bestanden: Standardziele, gültige HTTPS-Overrides und Ablehnung von HTTP-Overrides geprüft.
- Keine allgemeine visuelle/App-Abnahme und kein Windows-Paketlauf durchgeführt. Die installierte App und alle Windows-Artefakte blieben unangetastet.
- Dependency-/Auditstatus wurde in diesem Download-Follow-up nicht verändert; die zuvor dokumentierten Packaging-Befunde und die sichere semver-Korrektur bleiben maßgeblich (siehe Abschnitt „GitHub-Downloadprüfung und Dependency-Follow-up“).

### Geänderte Dateien in diesem Follow-up

- `lib/desktop-downloads.ts`
- `README.md`
- `.env.example`
- `PROGRESS.md`

## Website-Quellcode auf GitHub veröffentlicht — Vercel wartet auf Verbindung — 17. Dezember 2026

### GitHub-Quellstand

- Das Repository [gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE) enthielt zuvor nur eine kurze Release-Beschreibung. Der lokale Website-/Projektquellstand wurde als Commit `4b83c9422168953270457f1f99e17cb0b3579755` auf `main` veröffentlicht (**74 Dateien**, einschließlich Next.js-Anwendung, Daten, UI-Komponenten, Konfiguration, Lockfile und Projektdokumentation).
- Vor dem Push wurde der Bestand auf häufige Credential-Muster geprüft; keine Treffer. `.env.example` bleibt enthalten, tatsächliche `.env`-Dateien, Abhängigkeiten und Build-Ausgaben bleiben ausgeschlossen.
- `/releases/windows/` ist jetzt in `.gitignore` ausgeschlossen. Dadurch werden die lokalen EXEs und `win-unpacked` nicht als Quellcode hochgeladen; sie bleiben auf dem Rechner erhalten. Im Commit ist keine `.exe` enthalten.
- Vor dem Push zeigte `main` auf `6a2cf47a2cc617654c5921abdfa07a59ae5ca26d`. Nach dem Push zeigt ausschließlich `main` auf den neuen Quellcode-Commit. Der vorhandene Tag `marvel` zeigt weiterhin auf `6a2cf47a2cc617654c5921abdfa07a59ae5ca26d`; es wurden keine Tags gepusht oder Releases/Assets verändert oder gelöscht.
- Das kurze bestehende Repository-README wurde in das umfassendere lokale README überführt; Release-Downloadlinks und Nutzungs-/Entwicklungsanleitung sind enthalten.

### Vercel-Status

- Der Quellstand ist auf GitHub, aber am 17. Dezember 2026 wurde für dieses Repository **kein Vercel-Deployment** gefunden (`/deployments` lieferte 0 Einträge). Es gibt im lokalen Projekt keine `.vercel`-Verknüpfung, keine Vercel-CLI und keine gespeicherte Vercel-CLI-Anmeldung.
- Der lokale Browserzugriff ist in dieser Chat-Sitzung nicht verfügbar. Für die offizielle Vercel-Anmeldung/Verknüpfung wurde deshalb die Vercel-Verbindung zur Autorisierung angeboten. Sie ist noch nicht bestätigt.
- Bis zur Autorisierung wurden weder ein Vercel-Projekt angelegt/verbunden noch ein Produktions-Deploy gestartet. Es gibt noch keine geprüfte Live-URL; die Website wird daher hier nicht als veröffentlicht bezeichnet.
- Nach der Vercel-Verbindung: Repository importieren bzw. Projekt verknüpfen, Root Directory `/` und Next.js-Standardbuild prüfen, `main` als Produktionsbranch verwenden, Produktionsdeploy auslösen und Live-Seite/Downloadbuttons abnehmen. Die GitHub-Downloadziele sind im Website-Code als verifizierte Standardwerte vorhanden; dafür sind keine Vercel-Environment-Variablen nötig.

### Prüfungen und Fortsetzung

- GitHub-Push lief als Fast-Forward auf `main`; Vorab-`--dry-run` zeigte denselben Zielbranch. Danach wurden Remote-`main` und der unveränderte Remote-Tag `marvel` erneut gelesen.
- TypeScript, ESLint und Next.js-Produktionsbuild waren im vorherigen Quellstand erfolgreich. Für den GitHub-Upload wurden nur README und `.gitignore` geändert; Anwendungsquellcode blieb unverändert.
- Offen: Vercel-Verbindung autorisieren, Vercel-Produktionsprojekt anlegen/verbinden, Deploymentstatus und Domain prüfen, Live-Startseite und beide Downloadlinks per HTTP testen und dieses Protokoll mit dem Ergebnis aktualisieren.

## Vercel-Konto verbunden; GitHub-Repository-Zugriff noch freizugeben — 17. Dezember 2026

- Die Vercel-Verbindung ist jetzt autorisiert. Lesend wurden das angemeldete Vercel-Konto, dessen einziges zugängliches Team und die vorhandenen Projekte geprüft; es existiert noch kein Projekt `marvel-multiverse`.
- Das Anlegen/Verbinden des Projekts mit `gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE` wurde mit dem ausgewählten Team versucht. Vercel antwortete `400 repo_not_found` und meldete, dass das GitHub-Repository nicht gefunden wird oder für die Vercel-GitHub-Integration nicht zugänglich ist. Daher wurde kein Vercel-Projekt angelegt und kein Deploy gestartet.
- Nächster erforderlicher Schritt des Repository-Eigentümers: der offiziellen Vercel-GitHub-App Zugriff auf genau dieses Repository geben (GitHub **Settings → Applications → Installed GitHub Apps → Vercel → Configure → Repository access → MARVEL-MULTIVERSE hinzufügen → Save**). Die offizielle [Vercel-Anleitung für fehlenden GitHub-Repository-Zugriff](https://vercel.com/docs/git/vercel-for-github#grant-the-vercel-github-app-access-to-the-repository) beschreibt denselben Freigabeschritt.
- Danach Projekt `marvel-multiverse` im ausgewählten Vercel-Team mit GitHub-Repository verbinden, Next.js-Standardbuild und `main`-Produktionsbranch prüfen, Deploy auslösen und Live-Seite/Downloads testen. Bis dahin gibt es keine Vercel-Live-URL und keine bestätigte Veröffentlichung.

## Produktionswebsite auf Vercel veröffentlicht — 17. Dezember 2026

Dieser Abschnitt aktualisiert die vorherigen Vercel-Statusnotizen: Das Vercel-Projekt wurde erstellt und die Website ist über einen direkten Produktions-Deploy erreichbar. Die automatische GitHub-Verknüpfung bleibt separat offen.

### Projekt und Deployment

- Vercel-Projekt `marvel-multiverse`, Framework **Next.js**, Root Directory `.`; Vercel erkannte `npm run build`, den Next.js-Standard-Output und den Paketmanager-Lockfile automatisch.
- Das lokale Projekt wurde mit dem Vercel-Projekt verknüpft. Die offizielle Vercel-CLI `69.4.0` wurde zur direkten Produktionseinspielung verwendet; die CLI-Anmeldung erfolgte über die offizielle Gerätefreigabe. Lokal angelegte Vercel-Metadaten und `.env.local` sind ignoriert und wurden nicht mit hochgeladen.
- Erster CLI-Upload wurde vor Veröffentlichung wegen einer Quellpaketgröße von mehr als 100 MB abgewiesen. Das Dry-Run-Manifest zeigte **982.268.062 Bytes / 2.160 Dateien**, überwiegend `/releases/` (947.126.162 Bytes) und `.next-desktop/` (33.751.365 Bytes). Es wurde dabei keine Website veröffentlicht.
- `.vercelignore` schließt jetzt `/releases/`, `/.next-desktop/`, `/.vercel/`, `/.env*` und `tsconfig.tsbuildinfo` aus. Der erneute Dry-Run enthielt **76 Dateien / 1,13 MiB**; weder `.exe` noch `win-unpacked`, lokale Umgebungsdateien oder Desktop-Export waren im Uploadmanifest.
- Produktionsdeploy **READY**: [https://marvel-multiverse-nine.vercel.app](https://marvel-multiverse-nine.vercel.app). Deployment-ID `dpl_5F2QuDQhhPVC6sUJbtAs2x3WdfGt`; Buildphase laut CLI 34,5 Sekunden. Vercel hat den Produktionsalias zugewiesen.
- Der Website-Code enthält bereits die verifizierten GitHub-Release-URLs als Standardwerte. Zusätzliche Vercel-Environment-Variablen sind für die Downloads nicht erforderlich.

### Live-Prüfung

- Öffentliche HTTPS-GETs: Startseite `/`, `/timeline`, `/watchlist` und `/my-list` antworteten jeweils mit **200**.
- Die ausgelieferte Startseiten-HTML enthält beide exakten öffentlichen Release-URLs in den `href`-Attributen der Downloadkarten.
- Beide Links wurden erneut mit HEAD über die GitHub-Weiterleitung geprüft: jeweils **302 → 200**, korrekte Dateigröße, `application/octet-stream` und `Content-Disposition: attachment` mit dem zugehörigen Dateinamen.
  - Installer: 128.523.704 Bytes, `MARVEL-MULTIVERSE-Setup.exe`.
  - Portable: 409.572.425 Bytes, `MARVEL-MULTIVERSE.exe`.
- Die öffentliche Vercel-Domain antwortet ohne Vercel-Anmeldung. Die Release-Binaries wurden nicht nach Vercel kopiert, nicht neu gebaut und nicht verändert.

### Noch offene GitHub-Automatik

- Das Vercel-Projekt ist live, aber noch nicht mit dem GitHub-Repository als Git-Deploymentquelle verbunden. Nach der vom Nutzer bestätigten Repository-Freigabe lieferten sowohl Vercel-API (`create_git_project`) als auch `vercel git connect` weiterhin `repo_not_found`/fehlenden Repository-Zugriff.
- Der Produktions-Deploy wurde deshalb aus dem lokalen, gepushten Projektstand ausgeführt. Spätere Pushes nach `main` starten derzeit **keinen automatischen Vercel-Deploy**. Die manuelle Produktionsveröffentlichung ist abgeschlossen; für Auto-Deploy muss in der Vercel-Git-Integration das richtige GitHub-Konto bzw. die Repository-Installation sichtbar sein und `gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE` ausgewählt werden. Die [Vercel-Anleitung zur GitHub-Integration](https://vercel.com/docs/git/vercel-for-github) beschreibt die Kontowahl und Repository-Zugriffsprüfung.
- Die Release-Dateien und der Tag `marvel` wurden nicht angefasst. Die jüngste Quellcode-Ergänzung für das Deployment (`.vercelignore`) wurde auf `main` veröffentlicht; der bestehende Tag bleibt weiterhin auf dem ursprünglichen Release-Commit.
