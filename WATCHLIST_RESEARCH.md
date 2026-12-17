# MARVEL MULTIVERSE — Watchlist-Recherche

**Recherche- und Datenstand:** 17. Dezember 2026  
**Datumsstandard dieser Liste:** erstes US-Kinoveröffentlichungsdatum, sofern ein regulärer US-Kinostart existiert. Streaming-/TV-Premieren werden als solche benannt. Internationale Premieren können abweichen.  
**Katalogziel:** möglichst vollständiger, redaktionell brauchbarer Bestand wichtiger veröffentlichter Marvel-Adaptionen; Filme vollständig für die unten benannten Filmreihen, Serien auf Titel-/Staffelebene. Dieses Archiv behauptet nicht, jede Episode, Kurzanimation, ausländische Serienfassung oder Fanproduktion einzeln zu enthalten.

## 1. Quellen- und Statusmethodik

### Verlässlichkeit

1. **Primärquelle:** Marvel/Disney, Sony, Amazon/MGM+, 20th Century Studios, Produzent/Distributor oder offizieller Film-/TV-Eintrag. Für offizielle Ankündigung und aktuelle Studioabsicht bevorzugen.
2. **Branchenquelle:** AP, Variety, The Hollywood Reporter, Deadline, TheWrap, BFI, AFI, British Board of Film Classification. Geeignet für Kontext, Statusmeldungen und historische Detaildaten; einen Bericht über Entwicklung nicht als Studioankündigung ausgeben.
3. **Datenbank-Kreuzprüfung:** Box Office Mojo oder The Numbers für konsistente US-Kinostartdaten. Marktunterschiede gesondert speichern. Wikipedia/Fan-Watchguides nur als Suchindex, nie als alleinige Begründung eines strittigen Kanonlabels.

### Statuswerte

| Status | Bedeutung im Katalog |
|---|---|
| `released` | Titel ist bis zum Datenstand öffentlich erschienen. Release-Markt und Medium notieren. |
| `announced` | Rechteinhaber/Studio hat Projekt oder Termin selbst bestätigt. Ein Termin kann fehlen. |
| `reported` | Mehrere glaubwürdige Branchenberichte beschreiben ein Projekt; keine gleichwertige offizielle Ankündigung. |
| `rumored` | Unbestätigter Bericht/Leak/Spekulation. Standardmäßig aus dem bestätigten Zukunftsbereich fernhalten. |
| `delayed` | Früherer Termin verstrichen oder Projekt ausdrücklich verschoben; neuen Status und alte Daten dokumentieren. |
| `inactive_uncertain` | Früher angekündigt, zuletzt stark infrage gestellt oder ohne aktive Bestätigung; nicht als sicher bevorstehend darstellen. |
| `cancelled` | Abbruch ausdrücklich von Studio/Rechteinhaber bestätigt. |

Jeder Status bekommt `checkedAt`, `statusSourceIds` und eine knappe Begründung. Ein Datum ohne Primärquelle nicht als „offiziell“ bezeichnen. Gerüchte müssen ein sichtbares Label tragen und dürfen nicht in Fortschrittszähler für veröffentlichte Titel einfließen.

### Kontinuitätsmodell

Universum und Kanon sind nicht dasselbe Feld. Pro Eintrag speichern: `primaryContinuityId`, `franchiseId`, optionale `relatedContinuityIds`, `relationType`, `canonConfidence`, `canonNote`, `storyDate` (oder Spanne/`unknown`) und die Quellen, die diese Aussagen stützen.

| Label | Verwendung |
|---|---|
| `official_mainline` | Marvel Studio/Marvel ordnet Werk der Hauptkontinuität zu. |
| `official_timeline` | Werk steht in Marvels/Disney+s aktueller MCU-Timeline; diesen Status mit Prüftag abbilden. |
| `alternate_continuity` | Eigene Film-/TV-Reihe oder offiziell alternative Welt. |
| `crossover` | Werk führt Varianten/Figuren zusammen; es macht dadurch frühere Reihen nicht pauschal zur Hauptkontinuität. |
| `legacy_unconfirmed` | Frühe Marvel-TV-/Filmwerke, deren heutige Zugehörigkeit nicht offiziell festgeschrieben ist. |
| `uncertain` | Material/Marketing/Retcons geben keine sichere Zuordnung her. |
| `unreleased_or_archive` | Unveröffentlichte Produktion, Pilot, Bonus- oder Archivmaterial; kein normales veröffentlichtes Werk. |

**Wichtige redaktionelle Regel:** Eine Cameo-Szene, ein Easter Egg oder die Nutzung eines Schauspielers in einer anderen Rolle ist kein ausreichender Beleg für gemeinsame Kontinuität. Quellenkonflikte mit Notiz zeigen, nicht „glattziehen“.

## 2. Universumsregister

IDs sind stabile interne Schlüssel, keine Behauptung über eine offizielle Marvel-Erdnummer.

| Interne ID | Anzeige | Einordnung | Vorschlag für Einstieg |
|---|---|---|---|
| `mcu-main` | Marvel Cinematic Universe | Hauptreihe von Marvel Studios; Filme, Marvel-Studios/TV-Produktionen, One-Shots und ausgewählte TV-Serien. | *Iron Man* in Veröffentlichungsreihenfolge; für Chronologie Disney+ verwenden. |
| `fox-xmen` | X-Men / 20th Century Fox | 13 Kinofilme aus der Fox-Reihe bis *The New Mutants*; wechselnde/retconnte Zeitlinien. | *X-Men* (2000), dann Veröffentlichungsreihenfolge. |
| `spidey-raimi` | Spider-Man — Raimi | Drei Tobey-Maguire-Filme, eigenständige Reihe. | *Spider-Man* (2002). |
| `spidey-amazing` | The Amazing Spider-Man | Zwei Andrew-Garfield-Filme, eigenständige Reihe. | *The Amazing Spider-Man* (2012). |
| `spidey-mcu` | Spider-Man — MCU/Sony-Kooperation | MCU-Kontinuität; Filme von Sony Pictures und Marvel Studios. Als Filmreihe und MCU-Verbindung verknüpfen, nicht duplizieren. | *Captain America: Civil War* optional, dann Holland-Filme in Release Order. |
| `spidey-ssu` | Sony’s Spider-Man Universe (SSU) | Früher von Sony als geteiltes Figurenuniversum vermarktet; Filme haben Anschluss-Andeutungen, deren interne Kontinuität teils fragil ist. Spider-Man fehlt als regulärer Protagonist. | *Venom* in Release Order; Verbindungen als unklar markieren. |
| `spider-verse` | Spider-Verse (Animation) | Miles-Morales-Kinotrilogie von Sony Pictures Animation; eigene Animationskontinuität. | *Into the Spider-Verse*. |
| `spider-noir` | Spider-Noir (TV) | Sony Pictures Television/Amazon-Adaption; als eigene TV-Kontinuität führen. Verbindung zu SSU/Animationsfilm nicht als bestätigt annehmen. | Staffel 1. |
| `blade-snipes` | Blade (Wesley Snipes) | Eigenständige Filmtrilogie; frühere MCU-Verbindung durch Cameo/Andeutungen nicht als gemeinsame Kontinuität führen. | *Blade* (1998). |
| `ghost-rider-cage` | Ghost Rider (Nicolas Cage) | Zwei eigenständige Filme, getrennt vom neuen Marvel-Studios-Projekt. | *Ghost Rider* (2007). |
| `punisher-film-*` | Punisher — Filmfassungen | Drei voneinander getrennte Reboots/Interpretationen; keine gemeinsame Story-Reihe. | Filmfassungen einzeln nach Darsteller/Studio beschriften. |
| `defenders-saga` | Marvel Television / Defenders Saga | Netflix-Reihen, später in Disney+ MCU-Timeline saisonweise aufgenommen; Verbindung/Übernahme ist selektiv und kann sich ändern. | *Daredevil* S1, *Jessica Jones* S1, *Daredevil* S2, *Luke Cage* S1, *Iron Fist* S1, *The Defenders*, *The Punisher* usw. in Veröffentlichungsreihenfolge. |
| `fantastic-four-fox05` | Fantastic Four (2005–2007) | Zwei zusammenhängende Fox-Filme. | *Fantastic Four* (2005). |
| `fantastic-four-fox15` | Fantastic Four (2015) | Eigenständiger Reboot, getrennt von den Filmen 2005/2007. | *Fantastic Four* (2015). |
| `fantastic-four-828` | Fantastic Four: First Steps | Retro-futuristische Alternativwelt; nicht als ursprüngliche MCU-Hauptwelt führen. | *The Fantastic Four: First Steps* (2025). |
| `legacy-marvel` | Marvel — frühe/sonstige Adaptionen | Einzelfilme, TV-Filme, Serien und Animation; Kontinuität meistens separat oder nicht bestätigt. | Nach Figur/Medium stöbern. |

## 3. MCU: Filme in Veröffentlichungsreihenfolge

Disney+ führt die MCU-Filme in offizieller Release-Reihenfolge und erklärt Phasen/Sagas. Als Datenbasis verwendet dieses Projekt die US-Kinostartdaten; Disney+/Marvel ist die Primärreferenz für Einordnung und Phase, Box Office Mojo/The Numbers dienen der Datums-Kreuzprüfung. **Stand 17.12.2026:** *Spider-Man: Brand New Day* ist erschienen; *Avengers: Doomsday* steht erst am 18.12.2026 in den US-Kinos an. Es darf an diesem Stichtag nicht als veröffentlicht markiert werden. [Disney+: offizielle MCU-Filmreihenfolge](https://www.disneyplus.com/explore/articles/marvel-movies-in-order) · [Disney+: Doomsday-Datum](https://www.disneyplus.com/explore/articles/avengers-doomsday) · [Box Office Mojo: MCU-Reihe](https://www.boxofficemojo.com/franchise/fr541495045/)

| # | US-Kinostart | Titel | Status am Stichtag |
|---:|---|---|---|
| 1 | 2008-05-02 | Iron Man | released |
| 2 | 2008-06-13 | The Incredible Hulk | released |
| 3 | 2010-05-07 | Iron Man 2 | released |
| 4 | 2011-05-06 | Thor | released |
| 5 | 2011-07-22 | Captain America: The First Avenger | released |
| 6 | 2012-05-04 | The Avengers | released |
| 7 | 2013-05-03 | Iron Man 3 | released |
| 8 | 2013-11-08 | Thor: The Dark World | released |
| 9 | 2014-04-04 | Captain America: The Winter Soldier | released |
| 10 | 2014-08-01 | Guardians of the Galaxy | released |
| 11 | 2015-05-01 | Avengers: Age of Ultron | released |
| 12 | 2015-07-17 | Ant-Man | released |
| 13 | 2016-05-06 | Captain America: Civil War | released |
| 14 | 2016-11-04 | Doctor Strange | released |
| 15 | 2017-05-05 | Guardians of the Galaxy Vol. 2 | released |
| 16 | 2017-07-07 | Spider-Man: Homecoming | released |
| 17 | 2017-11-03 | Thor: Ragnarok | released |
| 18 | 2018-02-16 | Black Panther | released |
| 19 | 2018-04-27 | Avengers: Infinity War | released |
| 20 | 2018-07-06 | Ant-Man and the Wasp | released |
| 21 | 2019-03-08 | Captain Marvel | released |
| 22 | 2019-04-26 | Avengers: Endgame | released |
| 23 | 2019-07-02 | Spider-Man: Far From Home | released |
| 24 | 2021-07-09 | Black Widow | released |
| 25 | 2021-09-03 | Shang-Chi and the Legend of the Ten Rings | released |
| 26 | 2021-11-05 | Eternals | released |
| 27 | 2021-12-17 | Spider-Man: No Way Home | released |
| 28 | 2022-05-06 | Doctor Strange in the Multiverse of Madness | released |
| 29 | 2022-07-08 | Thor: Love and Thunder | released |
| 30 | 2022-11-11 | Black Panther: Wakanda Forever | released |
| 31 | 2023-02-17 | Ant-Man and the Wasp: Quantumania | released |
| 32 | 2023-05-05 | Guardians of the Galaxy Vol. 3 | released |
| 33 | 2023-11-10 | The Marvels | released |
| 34 | 2024-07-26 | Deadpool & Wolverine | released; crossover |
| 35 | 2025-02-14 | Captain America: Brave New World | released |
| 36 | 2025-05-02 | Thunderbolts* | released |
| 37 | 2025-07-25 | The Fantastic Four: First Steps | released; alternate-universe origin |
| 38 | 2026-07-31 | Spider-Man: Brand New Day | released; Sony/Marvel Studios co-production |
| 39 | 2026-12-18 | Avengers: Doomsday | **angekündigt/terminiert; am Stichtag noch nicht erschienen** |
| 40 | 2027-12-17 | Avengers: Secret Wars | announced/scheduled; unreleased |

*Hinweis zu Rangnummern:* Disney+ kann auf älteren/manuell gepflegten Seiten eine abweichende laufende Nummer zeigen. MARVEL MULTIVERSE vergibt eigene IDs; die Tabelle zählt die veröffentlichten MCU-Kinofilme plus bestätigte Zukunftstitel ohne Nummer als kanonische Eigenschaft zu speichern.

### MCU: Chronologie und Serien

- **Empfehlung für den ersten Durchlauf:** Veröffentlichungsreihenfolge der Filme. Sie bewahrt Reveal-, Post-Credit- und Crossover-Wirkung und ist die stabilste Einstiegsliste.
- **Empfehlung für chronologisches Wiedersehen:** Aktuelle Disney+ MCU-Timeline als Primärsortierung verwenden und Datum des Abrufs speichern. Marvel führt dort Filme, Special Presentations, Staffeln sowie ausgewählte Netflix-Staffeln; die Reihenfolge ist versioniert und kann sich ändern. [Disney+: MCU-Sonderformate/Serien im Release-Guide](https://www.disneyplus.com/explore/articles/marvel-movies-in-order) · [Marvel Studios: offizielles Timeline-Buch](https://www.penguin.com.au/articles/4268-finally-an-official-timeline-for-the-marvel-cinematic-universe-is-here)
- **Stabile Filmmeilensteine der Story-Chronologie:** *Captain America: The First Avenger* → *Captain Marvel* → Phase-1-Cluster (*Iron Man*, *Iron Man 2*, *The Incredible Hulk*, *Thor* — teils überlappend) → *The Avengers* → frühe Post-Avengers-Titel → *Guardians of the Galaxy* → *Age of Ultron* → *Ant-Man* → *Civil War* → *Black Widow*/*Black Panther*/*Homecoming*/*Doctor Strange* (überlappende/unscharfe Jahre) → *Ragnarok* und *Ant-Man and the Wasp* → *Infinity War* → *Endgame* → Phase-4- bis Phase-6-Filme nach Disney+ Timeline.
- Die vorstehende Kurzform ist **kein Ersatz** für saison-/episodengenaue MCU-Timeline. *Loki* und *What If…?* sind multiversal/außerhalb einfacher Kalenderchronologie; *Eternals* springt über Jahrtausende; *Ant-Man and the Wasp* besitzt einen Post-Credit-Spoiler zu *Infinity War*. Für diese Titel Story-Zeitpunkte/Spannen und Spoilerbezug modellieren.
- *The Fantastic Four: First Steps* ist in einer retro-futuristischen alternativen Welt angesiedelt. Die 1960er-Anmutung allein setzt den Titel nicht vor *Iron Man* der MCU-Hauptwelt.
- *Deadpool & Wolverine* wird von Marvel Studios als Film veröffentlicht und ist auf offiziellen MCU-Listen enthalten, spielt inhaltlich aber mit TVA/alternativen Kontinuitäten und Fox-Erbe. Mit `crossover` kennzeichnen.

### MCU-Serien, Specials und Kurzfilme: Staffeln statt Einzeltitel speichern

Für die Kernsammlung mindestens folgende Einträge aufnehmen; jedes Serienjahr/Staffelobjekt bekommt eigene Release-Daten, Chronologie-Notiz und Quellen:

- **Marvel Studios / Marvel Television, Live-Action:** *WandaVision*, *The Falcon and the Winter Soldier*, *Loki* S1–S2, *Hawkeye*, *Moon Knight*, *Ms. Marvel*, *She-Hulk: Attorney at Law*, *Secret Invasion*, *Echo*, *Agatha All Along*, *Ironheart*, *Wonder Man*, *VisionQuest*, *Daredevil: Born Again* (pro veröffentlichte Staffel separat).
- **Netflix Defenders Saga:** *Daredevil* S1–S3, *Jessica Jones* S1–S3, *Luke Cage* S1–S2, *Iron Fist* S1–S2, *The Defenders*, *The Punisher* S1–S2. Disney+ hat diese Titel/Staffeln in den MCU-Timeline-Kontext aufgenommen; der Katalog soll genau diesen Plattformstatus mit Prüftag belegen und auch die frühere Unsicherheit sichtbar lassen.
- **MCU-Animation/Multiversum:** *What If…?* S1–S3, *I Am Groot* S1–S2, *Eyes of Wakanda*, *Marvel Zombies*, *Your Friendly Neighborhood Spider-Man*. Nicht alle handeln in derselben Kontinuität: `continuityType` je Titel statt Serienmarke vererben.
- **Special Presentations / Kurzfilme:** *Werewolf by Night*, *The Guardians of the Galaxy Holiday Special*, Marvel One-Shots (*The Consultant*, *A Funny Thing Happened on the Way to Thor’s Hammer*, *Item 47*, *Agent Carter*, *All Hail the King*, *Team Thor* 1–2, *Team Darryl*), *Peter’s To-Do List* und später veröffentlichte Specials. Jeder One-Shot erhält Format `short`/`special` und eigene Laufzeit/Chronologie.
- **Gerade erschienen:** *The Punisher: One Last Kill* ist ein Marvel Television Special Presentation vom 12.05.2026. Laut Disney gehört die Figur weiterhin zu Born Again/MCU-Veröffentlichungen; für Story-Order unmittelbar an offizielle aktuelle Timeline hängen und nicht mit den Kinofilmen *The Punisher* verwechseln. [Disney: Veröffentlichung Mai 2026](https://www.disneyplus.com/explore/articles/new-to-disney-plus-may-2026) · [Disney/Marvel: Special-Presentation-Ankündigung](https://thewaltdisneycompany.com/news/the-punisher-one-last-kill/)

**Legacy-TV mit uneinheitlicher MCU-Zuordnung:** *Agents of S.H.I.E.L.D.* (7 Staffeln), *Agent Carter* (2), *Inhumans*, *Cloak & Dagger* (2), *Runaways* (3). Marvel Television produzierte diese Werke, aber Produktion durch Marvel allein ist kein ausreichender aktueller Hauptkanonbeleg. Nur nach dokumentierter offizieller Aufnahme als MCU-Timeline-Kanon markieren; sonst `legacy_unconfirmed`/`uncertain`.

## 4. X-Men, Wolverine und Deadpool / Fox

### Veröffentlichungsreihenfolge

Die 13 Fox-Filme und der Marvel-Studios-Crossover *Deadpool & Wolverine* bilden die sinnvolle Release-Order. Fox veröffentlichte *X-Men* am 14.07.2000 und *The New Mutants* am 28.08.2020; Datenbank-Quellen für die Zwischenfilme sind unter Referenzen angegeben. [20th Century Studios: X-Men](https://www.20thcenturystudios.com/movies/x-men) · [20th Century Studios: The New Mutants](https://www.20thcenturystudios.com/movies/the-new-mutants) · [The Numbers: X-Men-Reihe](https://www.the-numbers.com/movies/franchise/X-Men)

| # | US-Kinostart | Titel | Zuordnung/Notiz |
|---:|---|---|---|
| 1 | 2000-07-14 | X-Men | Fox-X-Men; Einstieg |
| 2 | 2003-05-02 | X2 | Originaltrilogie |
| 3 | 2006-05-26 | X-Men: The Last Stand | Originaltrilogie |
| 4 | 2009-05-01 | X-Men Origins: Wolverine | Wolverine-Spin-off, widersprüchliche Kontinuitätsdetails |
| 5 | 2011-06-03 | X-Men: First Class | Prequel-Zweig, 1962 |
| 6 | 2013-07-26 | The Wolverine | nach *The Last Stand* angelegt |
| 7 | 2014-05-23 | X-Men: Days of Future Past | 1973-Vergangenheit und 2023-Zukunft; Zeitlinien-Reset |
| 8 | 2016-02-12 | Deadpool | vierte-Wand-Humor; Reihe nutzt/ignoriert Fox-Bezüge flexibel |
| 9 | 2016-05-27 | X-Men: Apocalypse | Prequel-Zweig, 1983 |
| 10 | 2017-03-03 | Logan | weit spätere mögliche Zukunft; 2029 |
| 11 | 2018-05-18 | Deadpool 2 | Deadpool-Reihe; Wolverine-/Fox-Bezüge, Zeitreisegags |
| 12 | 2019-06-07 | Dark Phoenix | Prequel-Zweig, 1992 |
| 13 | 2020-08-28 | The New Mutants | Fox-Mutanten-Spin-off; genauer Anschluss an Hauptreihen unklar |
| 14 | 2024-07-26 | Deadpool & Wolverine | MCU-Veröffentlichung und Fox-Erbe; explizites Crossover, nicht „Fox-Hauptfilm Nr. 14“ |

### Chronologie: zwei Äste und viele nicht sauber auflösbare Übergänge

Als Einstieg **Veröffentlichungsreihenfolge** nutzen. Für eine Timeline Ansichten nebeneinander anbieten:

1. **Früher Prequel-Zweig:** *First Class* (1962) → *X-Men: Days of Future Past* (Zeitreise-Vergangenheit 1973; der Film enthält auch eine alternative Zukunft) → *Apocalypse* (1983) → *Dark Phoenix* (1992).
2. **Ursprüngliche Filmfolge:** *X-Men* (2000) → *X2* → *The Last Stand* → *The Wolverine* (Folgen davon, etwa 2013) → *Days of Future Past* (Zukunft 2023, vor der Veränderung). *Days of Future Past* erzeugt/impliziert eine geänderte Zukunft; die späteren Prequels und die alte Trilogie lassen sich nicht zu einem widerspruchsfreien einzelnen Ast verschmelzen.
3. **Logan-Zukunft:** *Logan* (2029) als eigenständiger, später Zukunftsstrang ausweisen; nicht als zwingender Abschluss jeder anderen Reihe verkaufen.
4. **Origins:** Filmrahmen beginnt 1845, die für die Reihe maßgebliche Logan-Geschichte reicht durch Kriege bis in die späten 1970er. Nicht nur nach einem Einzeljahr einsortieren; Zeitspanne darstellen.
5. **Deadpool:** *Deadpool* (ungefähr 2016) und *Deadpool 2* (ungefähr 2018) haben Handlungsgags, Figurenwechsel und Kontinuitätsbrüche. Eine Datumsposition ist Näherung; bei den Filmen kein „offiziell glattgezogener“ Fox-Kanon suggerieren.
6. **The New Mutants:** Gegenwartsnähe/Entstehungszeit ist kein belastbarer exakter Anschluss. `storyDate=unknown` bis eine Primärquelle konkrete Einordnung stützt.
7. **Deadpool & Wolverine:** Titel verknüpft Marvel Studios/TVA und eine Wade-Wilson-Welt mit früheren Fox-Figuren. Relation `crossover`; Bezug zu früheren Fox-Titeln selektiv und humoristisch. Für Vorbereitung genügt *Deadpool* und *Deadpool 2*; *Logan*/*X-Men* sind emotionale Zusatzbezüge.

## 5. Spider-Man: Live-Action und Spider-Verse

### Live-Action-Filme

| Teilreihe | US-Kinostart | Titel | Kontinuitätsstatus |
|---|---|---|---|
| Raimi | 2002-05-03 | Spider-Man | eigene Filmreihe |
| Raimi | 2004-06-30 | Spider-Man 2 | Fortsetzung |
| Raimi | 2007-05-04 | Spider-Man 3 | Fortsetzung |
| Amazing | 2012-07-03 | The Amazing Spider-Man | eigener Reboot |
| Amazing | 2014-05-02 | The Amazing Spider-Man 2 | Fortsetzung |
| MCU/Sony | 2017-07-07 | Spider-Man: Homecoming | MCU-Hauptreihe; Sony/Marvel-Kooperation |
| MCU/Sony | 2019-07-02 | Spider-Man: Far From Home | MCU-Fortsetzung |
| MCU/Sony | 2021-12-17 | Spider-Man: No Way Home | MCU + Multiversum-Crossover mit früheren Filmvarianten |
| MCU/Sony | 2026-07-31 | Spider-Man: Brand New Day | veröffentlicht; Sony bestätigt US-Termin und erzählerischen Abstand von vier Jahren zu *No Way Home* |
| SSU | 2018-10-05 | Venom | SSU-Marke; Verbindung zur MCU-Hauptwelt nicht gesichert |
| SSU | 2021-10-01 | Venom: Let There Be Carnage | Fortsetzung |
| SSU | 2022-04-01 | Morbius | SSU; Post-Credit-Verbindung ist keine stabile Kanonklärung |
| SSU | 2024-02-14 | Madame Web | SSU; spielt mit frühen 2000er-Jahren/1970er-Rückblicken, nicht am Releasejahr orientieren |
| SSU | 2024-10-25 | Venom: The Last Dance | Abschluss der Tom-Hardy-Venom-Trilogie laut Sony-Werbematerial |
| SSU | 2024-12-13 | Kraven the Hunter | als SSU-veröffentlichter Film taggen; konkrete Fortsetzung nicht bestätigt |

Sony bestätigt *Brand New Day* für den 31.07.2026 (US/Japan) und *Beyond the Spider-Verse* für den 18.06.2027 in US-Kinos. Offizielle Sony-Seiten führen außerdem *Venom*-Titel und beschreiben *The Last Dance* als Abschluss der Trilogie. [Sony: CinemaCon 2026](https://www.sony.com/en/SonyInfo/blog/2026/05/19/) · [Sony Pictures Animation: Beyond the Spider-Verse](https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse) · [Sony: The Numbers-SSU-Datumsübersicht](https://www.the-numbers.com/movies/franchise/Sonys-Marvel-Universe)

### Spider-Verse-Animation und Spider-Noir

| Veröffentlichungsdatum | Titel | Status |
|---|---|---|
| 2018-12-14 (US breit) | Spider-Man: Into the Spider-Verse | veröffentlicht |
| 2023-06-02 | Spider-Man: Across the Spider-Verse | veröffentlicht; setzt unmittelbar narrativ fort |
| 2027-06-18 | Spider-Man: Beyond the Spider-Verse | offiziell angekündigt/terminiert; Sony nennt finales Kapitel |
| 2026-05-27 (Prime Video global; US-MGM+ 25.05) | Spider-Noir, Staffel 1 | veröffentlicht; eigene TV-Adaption, keine bestätigte Einordnung in Raimi/Amazing/SSU/Spider-Verse |

**Empfohlene Reihenfolge:** Raimi 1–3; Amazing 1–2; MCU/Sony-Filme nach Erscheinung (mit *Civil War* als optionalem Vorgänger und *Endgame* vor *Far From Home*); SSU nach Veröffentlichung; Spider-Verse nach Veröffentlichung. *No Way Home* wirkt besser nach zumindest dem Raimi-Trio und beiden *Amazing*-Filmen, doch das ist eine Empfehlung, keine Pflicht des MCU-Kanons. Spider-Noir bleibt separat.

## 6. Weitere Filmreihen mit vollständiger Kernfilmografie

### Blade

| US-Kinostart | Titel | Status |
|---|---|---|
| 1998-08-21 | Blade | veröffentlicht |
| 2002-03-22 | Blade II | veröffentlicht |
| 2004-12-08 | Blade: Trinity | veröffentlicht |

Die drei Filme bilden die Wesley-Snipes-Reihe; *Blade: The Series* (2006, 1 Staffel mit 13 Episoden) separat als ältere TV-Adaption führen. Das 2019 angekündigte Mahershala-Ali-Projekt hat keinen belastbaren neuen Veröffentlichungstermin. Ali sagte 2026, es sei nicht zustande gekommen und er sei weitergezogen; kein offizielles Marvel-Abbruchstatement wurde als Primärquelle gefunden. Status daher `inactive_uncertain`, nicht `upcoming_confirmed`. [Box Office Mojo: Blade-Reihe](https://www.boxofficemojo.com/franchise/fr3729231621/) · [The Guardian: Ali über das nicht realisierte Projekt](https://www.theguardian.com/film/2026/jul/31/mahershala-ali-marvel-blade-reboot)

### Ghost Rider

| US-Kinostart | Titel | Status |
|---|---|---|
| 2007-02-16 | Ghost Rider | veröffentlicht; Nicolas-Cage-Reihe |
| 2012-02-17 | Ghost Rider: Spirit of Vengeance | veröffentlicht; Fortsetzung |

Neuer Marvel-Studios-Film **Ghost Rider** mit Ryan Gosling und Shawn Levy ist für 2028 angekündigt; die Pressemitteilung von Disney bestätigt zunächst das Jahr, während die Branchenpresse den US-Termin 28.07.2028 nennt. Für UI-Fakten die Primärquelle bevorzugen und ein genaues Datum nur mit zusätzlichem offiziellen Terminbeleg übernehmen. Neue und Nicolas-Cage-Reihe getrennt halten. [Disney: SDCC-Ankündigung](https://thewaltdisneycompany.com/news/marvel-studios-comic-con-2026/) · [Los Angeles Times: Terminbericht](https://www.latimes.com/entertainment-arts/movies/story/2026-08-17/marvel-ghost-rider-release-date-ryan-gosling)

### Punisher

| Datum/Markt | Titel | Status/Kontinuität |
|---|---|---|
| 1989; internationaler Kinostart, US-Veröffentlichung nicht regulärer Kinostart | The Punisher | Dolph-Lundgren-Fassung, eigenständig |
| 2004-04-16 (US) | The Punisher | Thomas-Jane-Fassung, eigenständig |
| 2008-12-05 (US) | Punisher: War Zone | Ray-Stevenson-Fassung, eigenständig |
| 2017-11-17 | The Punisher, Staffel 1 | Netflix/Defenders Saga; inzwischen Disney+ MCU-Timeline-Kontext |
| 2019-01-18 | The Punisher, Staffel 2 | Fortsetzung |
| 2026-05-12 | The Punisher: One Last Kill | Marvel Television Special Presentation; veröffentlicht |

Die drei Spielfilme sind voneinander getrennt. Die Jon-Bernthal-Fassung gehört zum Defenders-/MCU-Verknüpfungsstrang. [The Numbers: Punisher-Franchise](https://www.the-numbers.com/movies/franchise/Punisher) · [Disney: One Last Kill](https://thewaltdisneycompany.com/news/the-punisher-one-last-kill/)

### Fantastic Four

| Datum | Titel | Status/Kontinuität |
|---|---|---|
| 1994 (produziert, offiziell unveröffentlicht) | The Fantastic Four | nur Archivhinweis; keine reguläre Veröffentlichung, keine normale Watchlist-Zählung |
| 2005-07-08 (US) | Fantastic Four | Fox-Kontinuität A |
| 2007-06-15 (US) | Fantastic Four: Rise of the Silver Surfer | Fox-Kontinuität A, direkte Fortsetzung |
| 2015-08-07 (US) | Fantastic Four | Fox-Reboot B, getrennt |
| 2025-07-25 (US) | The Fantastic Four: First Steps | Marvel Studios; retro-futuristische Alternativwelt |

Der 1994er-Film wurde hergestellt, aber nicht offiziell veröffentlicht. Er kann im „Archiv/Unveröffentlicht“-Filter erscheinen, darf in gesehenen Filmen/Watch-Fortschritt nicht als normaler Kinostart auftauchen. AP erläutert seine Produktions- und Unveröffentlichungsgeschichte. [The Numbers: Fantastic-Four-Reihe](https://www.the-numbers.com/movies/franchise/Fantastic-Four) · [AP: Filmfassungen inklusive unveröffentlichtem 1994-Film](https://apnews.com/article/fb899c626f0eb2a67dead45e8f90198b) · [Disney+: First Steps](https://www.disneyplus.com/explore/articles/marvel-movies-in-order)

### Eigenständige oder lose verbundene Charakterfilme

| US-/Originaljahr | Titel | Format/Zuordnung |
|---|---|---|
| 1986-08-01 | Howard the Duck | Kinofilm; eigenständig, spätere MCU-Figurencameos ändern den Originalfilm nicht automatisch rückwirkend |
| 2003-06-20 | Hulk | Ang-Lee-Film; eigenständige Kontinuität, nicht *The Incredible Hulk* (2008) |
| 2003-02-14 | Daredevil | Fox-Film; eigenständig |
| 2005-01-14 | Elektra | Daredevil-Filmreihe/Spin-off; eigenständig |
| 2005-04-22 | Man-Thing | TV-/Direct-to-video-Film; weltweit eingeschränkte Kinoauswertung, Region im Datensatz notieren |
| 1990 (US-Homevideo; vorher begrenzte internationale Kinoausswertung) | Captain America | Albert-Pyun-Film; eigenständig |

Für ein komplettes Archiv bei diesen Einträgen auch Darsteller und Markt-/Formatnotiz anzeigen, damit ein Nutzer sie nicht mit MCU-Titeln verwechselt.

### Frühe Marvel-TV-Filme/Serien: Archiv-Erweiterung

Diese Einträge sind veröffentlichte Marvel-Comic-Adaptionen oder lizenzierte Charakterproduktionen, nicht Teile einer gemeinsamen modernen Kontinuität. Release-Tag/Format bei Datenimport pro Quelle noch einmal verifizieren; frühe US-TV-Premieren und internationale Kino-/Videostarts unterscheiden sich.

- **Captain America (1944):** 15-teiliger Republic-Serial; kein Kinofilm in heutiger Spielfilmlänge.
- **The Amazing Spider-Man (1977–1979):** CBS-Serie; Pilot als TV-Film *The Amazing Spider-Man* (1977), danach TV-Filme/*The Incredible Hulk Returns?* nein — nicht mit Hulk-Reihe verwechseln.
- **Spider-Man Strikes Back (1978)** und **Spider-Man: The Dragon’s Challenge (1981):** US-TV-/internationale Spielfilm-Zusammenstellungen aus der TV-Serie; Datumsquelle und Format getrennt.
- **Dr. Strange (1978):** CBS-TV-Film/Pilot.
- **Captain America (1979)** und **Captain America II: Death Too Soon (1979):** TV-Filme.
- **The Incredible Hulk (1977–1982):** TV-Serie; spätere TV-Filme *The Incredible Hulk Returns* (1988), *The Trial of the Incredible Hulk* (1989), *The Death of the Incredible Hulk* (1990).
- **Generation X (1996):** TV-Film/Pilot.
- **Nick Fury: Agent of S.H.I.E.L.D. (1998):** TV-Film.
- **Mutant X (2001–2004):** eigenständige syndizierte Serie, von X-Men inspiriert/aus lizenzrechtlicher Entwicklung; nicht als Fox-X-Men-Kanon.
- **Blade: The Series (2006):** 1 Staffel; andere Besetzung/TV-Kontinuität als Snipes-Trilogie.

Für die Datums-Kreuzprüfung der Archivfilme bietet sich diese stabile Referenzgruppe an: [AFI Catalog: Howard the Duck (01.08.1986)](https://catalog.afi.com/Catalog/moviedetails/67719), [The Numbers: Hulk (2003)](https://www.the-numbers.com/movie/Hulk?movieID=6819), [The Numbers: Daredevil (2003)](https://www.the-numbers.com/movie/Daredevil?pubDate=20250717), [The Numbers: Elektra (2005)](https://www.the-numbers.com/movie/Elektra), [AP: unveröffentlichter Fantastic Four (1994)](https://apnews.com/article/fb899c626f0eb2a67dead45e8f90198b). Bei TV-Filmen die Fernsehpremiere und ggf. spätere Videoveröffentlichung als getrennte Releases ablegen.

### Erweiterte Animation und Serienbibliothek

Die Website soll mindestens Filter für Animation und TV bieten. Für Katalog-Seed/Launch genügen zunächst komplette MCU-Kernreihe und die prominentesten unabhängigen Serien; die Archivphase kann je Staffel/Spielfilm ergänzen. Nicht jede Animation ist für die Live-Action-MCU-Timeline relevant.

- **Spider-Man:** *Spider-Man* (1967), *Japanese Spider-Man* (1978–1979), *Spider-Man and His Amazing Friends* (1981), *Spider-Man* (1994), *Spider-Man Unlimited* (1999), *The Spectacular Spider-Man* (2008), *Ultimate Spider-Man* (2012), *Marvel’s Spider-Man* (2017), *Spidey and His Amazing Friends* (2021), *Your Friendly Neighborhood Spider-Man* (2025–; alternative Kontinuität), zusätzlich *Spider-Man: Into/Across the Spider-Verse* und Kurzfilm *The Spider Within: A Spider-Verse Story* (2023/24).
- **X-Men:** *X-Men: The Animated Series* (1992–1997), *X-Men: Evolution* (2000–2003), *Wolverine and the X-Men* (2009), *Wolverine* Anime (2011), *X-Men* Anime (2011), *X-Men ’97* (2024–; Fortsetzung der TAS-Kontinuität, getrennt vom Fox-Kinokanon).
- **Weitere Team-/Figurenanimation:** *Fantastic Four* (1967; 1978; 1994; 2006), *Iron Man* (1994), *The Incredible Hulk* (1996), *Silver Surfer* (1998), *The Avengers: United They Stand* (1999), *X-Men: Evolution*, *The Avengers: Earth’s Mightiest Heroes* (2010), *Avengers Assemble* (2013), *Hulk and the Agents of S.M.A.S.H.* (2013), *Marvel Rising* (2018), *Moon Girl and Devil Dinosaur* (2023), MCU *What If…?*, *Eyes of Wakanda* und *Marvel Zombies*.
- **Live-Action-Serien weiterer Kontinuitäten:** *Agents of S.H.I.E.L.D.* (2013–2020), *Agent Carter* (2015–2016), *Inhumans* (2017), *Legion* (2017–2019), *The Gifted* (2017–2019), *Cloak & Dagger* (2018–2019), *Runaways* (2017–2019), *Spider-Noir* (2026), sowie *Daredevil/Jessica Jones/Luke Cage/Iron Fist/Defenders/Punisher* aus der Defenders Saga.
- **Animated Direct-to-video-Filme (Marvel Animated Features):** *Ultimate Avengers* (2006), *Ultimate Avengers 2* (2006), *The Invincible Iron Man* (2007), *Doctor Strange: The Sorcerer Supreme* (2007), *Next Avengers: Heroes of Tomorrow* (2008), *Hulk Vs.* (2009; enthält *Hulk vs. Thor* und *Hulk vs. Wolverine*), *Planet Hulk* (2010), *Thor: Tales of Asgard* (2011). Hinzu kommen Anime-Filme *Iron Man: Rise of Technovore* (2013), *Avengers Confidential: Black Widow & Punisher* (2014) und Disney-Animation *Big Hero 6* (2014, Marvel-Comics-Vorlage aber eigene Adaption/Storywelt).

Bei der Erweiterung nicht einfach „Marvel“ als Kanonlabel vererben. Jede Serie/Filmreihe erhält eigene Kontinuitäts-ID; bei einer MCU-Timeline-Aufnahme wird nur das betreffende Werk/die betreffende Staffel aktualisiert.

## 7. Chronologie-Empfehlungen nach Universum

| Universum | Veröffentlichungsreihenfolge | Erzählreihenfolge / Empfehlung | Sicherheit |
|---|---|---|---|
| MCU | Offizielle Disney+-Reihenfolge der Filme; für Serien/One-Shots pro Titel Release-Daten importieren | Disney+ aktuelle Timeline als versionierte Quelle; Erstseher lieber Release Order | hoch für offizielle Liste, mittel für einzelne Storydaten |
| Fox-X-Men | Tabelle in Abschnitt 4 | Zeitlinienzweige aus Abschnitt 4 statt eine einzige scheinbar exakte Liste | niedrig bis mittel |
| Raimi | 2002 → 2004 → 2007 | gleich Veröffentlichungsfolge | hoch |
| Amazing | 2012 → 2014 | gleich Veröffentlichungsfolge | hoch |
| Holland/MCU Spider-Man | *Homecoming* → *Far From Home* → *No Way Home* → *Brand New Day*; *Civil War* und *Endgame* als Vorgänger | dieselbe Reihenfolge; Sony sagt vier Jahre Abstand nach *No Way Home* bis *Brand New Day* | hoch |
| SSU | *Venom* → *Let There Be Carnage* → *Morbius* → *Madame Web* → *Venom: The Last Dance* → *Kraven* | nur vorsichtig sortieren; *Madame Web* spielt früher, genaue Verbindungen nicht als gesichert | mittel/niedrig |
| Spider-Verse | *Into* → *Across* → *Beyond* (wenn veröffentlicht) | dieselbe; *Across* setzt narrativ unmittelbar nach *Into* fort | hoch |
| Blade | *Blade* → *Blade II* → *Trinity*; TV-Serie separat | gleich Release Order | hoch für Trilogie, niedrig für Überleitung TV |
| Ghost Rider | Cage 2007 → Spirit 2012; neues Projekt getrennt | gleich Release Order | hoch innerhalb Cage-Filme |
| Punisher | Filme separat nach Veröffentlichungsjahr; dann Netflix-Serie/Staffeln | Adaption wählen. Bernthal: *Daredevil* S2 → *The Punisher* S1 → *Defenders* (optional) → *The Punisher* S2 → *Daredevil: Born Again* → *One Last Kill* nach offizieller Timeline | hoch für Release, mittel für exakte Staffeleinordnung |
| Fantastic Four | 2005 → 2007; 2015 separat; *First Steps* separat; 1994 Archiv | keine gemeinsame Zeitlinie; *First Steps* eigene 1960er-inspirierte Welt | hoch für Trennung |

## 8. Zukunft: bestätigt, berichtet, unklar

### Offiziell bestätigt/terminiert oder offiziell angekündigt

| Titel/Projekt | Öffentlicher Stand am 17.12.2026 | Katalogstatus |
|---|---|---|
| Avengers: Doomsday | Marvel/Disney: US-Kinostart 18.12.2026; X-Men/Fantastic Four/Wakanda als Teil des angekündigten Ensemble-/Multiversumsevents. Am Stichtag noch nicht öffentlich gestartet. | `announced`, konkretes Datum; ab 18.12 auf tatsächliche Eröffnung prüfen |
| Avengers: Secret Wars | Marvel/Disney bestätigt Dezember 2027; Branchentermine nennen 17.12.2027 US. | `announced`; Datum bis Primärbestätigung auf Monatspräzision setzen |
| Spider-Man: Beyond the Spider-Verse | Sony Pictures Animation nennt 18.06.2027, US-Kinos. | `announced`, genaues Datum |
| Marvel Studios X-Men | Marvel Entertainment hat im August 2026 neue Besetzung/Datum 05.05.2028 veröffentlicht. | `announced`, Termin offiziell |
| Marvel Studios Ghost Rider | Disney/Marvel hat Ryan Gosling, Shawn Levy und Kinostartjahr 2028 bestätigt; LA Times nennt 28.07.2028. | `announced`; Jahr offiziell, Tag separat als Branchenbericht kennzeichnen, bis Studio bestätigt |
| Black Panther 3 / III | Disney bestätigt Ryan Coogler und US-Start 15.12.2028; Disney-Ankündigung nennt David Jonsson als neuen Black Panther. | `announced`, genaues Datum |
| X-Men ’97, Staffel 3 und 4 | Marvel Animation hat weitere Staffeln angekündigt; die 2027/2028-Zieljahre wurden bei der TV-/Animation-Präsentation berichtet, ein exakter Tag fehlt. | `announced`, Datumspräzision Jahr oder `unknown` |
| Your Friendly Neighborhood Spider-Man, Staffel 2 | Disney+ nennt den 13.01.2027; alternative animierte Kontinuität, nicht MCU-Hauptzeitlinie. | `announced`, genaues Datum; `alternate_continuity` |
| Daredevil: Born Again, Staffel 3 | Marvel Television hat die Staffel angekündigt; Disney+-Premiere in 2027, ohne offiziell belegten exakten Tag in den hier geprüften Primärquellen. | `announced`, Jahr 2027; nicht ungeprüft auf März festlegen |
| Marvel Zombies: The Winter Soldier / The Fist of Khonshu / The Last Guardian | Marvel kündigte animierte Specials ab Halloween 2027 an; Folgetitel für 2028 und 2029. Die genaue Plattform-Premiere pro Markt kann abweichen. | `announced`, Jahr/Feiertagsfenster; separate Specials, keine bestätigte zweite Serienstaffel |
| Zodiac | Marvel Entertainment bestätigte die neue Marvel Television-Live-Action-Serie für Disney+ im Jahr 2028. | `announced`, Jahr 2028; MCU-Kanon/Storyzeitpunkt nicht automatisch ableiten |

Quellen: [Disney: SDCC-Marvel-Ankündigungen 2026](https://thewaltdisneycompany.com/news/marvel-studios-comic-con-2026/) · [Disney+: SDCC-Übersicht](https://www.disneyplus.com/explore/articles/san-diego-comic-con-2026-announcements) · [Marvel Entertainment: X-Men-Ankündigung/Trailer](https://www.youtube.com/watch?v=HwAvyIKb5Mk) · [Sony Pictures Animation: Beyond](https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse)

Serienquellen: [Disney+: Your Friendly Neighborhood Spider-Man, Staffel 2 (13.01.2027)](https://www.disneyplus.com/browse/entity-b1417e49-48ad-4827-bfd6-94580ecbecd7) · [Marvel Entertainment: NYCC TV-/Animation-Panel](https://www.youtube.com/watch?v=o0nb24ItHBU) · [Disney France: Marvel-Zombies-Specials und Zukunftsfenster](https://newsroom.disney.fr/actualites/multiplication-d-annonces-marvel-television-et-marvel-animation-pour-de-futures-exclusivites-disney-lors-du-comic-con-de-new-york-a55b0-dc71f.html) · [Marvel Entertainment: Zodiac-Ankündigung](https://www.youtube.com/watch?v=dpWMzXkTNTI) · [GamesRadar: NYCC-Bericht zu X-Men ’97](https://www.gamesradar.com/news/live/marvel-nycc-2026-live-coverage-everything-announced/)

### Frühere Ankündigung, zuletzt unklar

- **Blade (Mahershala Ali):** 2019 offiziell angekündigt, aber kein aktueller Termin. 2026 sagte Ali, Marvel habe den Film nicht zustande gebracht und er sei weitergezogen. Ohne offizielles Marvel-Statement zum formalen Abbruch als `inactive_uncertain` führen; nicht in bestätigten kommenden Titeln.

### Branchenberichte/Entwicklungsberichte — nicht mit Studioankündigung gleichsetzen

- **Nova-Film:** TheWrap meldete im Juli 2026 Entwicklung eines Spielfilms mit Michael Waldron als Autor; später berichtete Esquire über Waldrons Beteiligung. Kein Termin oder Cast aus offizieller Studioveröffentlichung in den Primärquellen dieser Recherche. `reported`, `releaseDate=null`; vor öffentlicher Darstellung erneut gegen Marvel-Quelle prüfen. [TheWrap: Nova-Bericht](https://www.thewrap.com/creative-content/movies/avengers-doomsday-co-writer-michael-waldron-developing-nova-movie/) · [Esquire: Waldron-Interview](https://www.esquire.com/entertainment/movies/a74633258/marvel-nova-michael-waldron/)
- **Animierter Venom-Film:** TheWrap meldete im Februar 2026 Entwicklung bei Sony. Keine offizielle Sony-Ankündigung/kein Datum im überprüften Primärquellenbestand. Status `reported`, keine Katalogkarte „Demnächst“.
- **Weiterer Venom-/SSU-Live-Action-Film, Spider-Man-Spin-off oder Live-Action-Spider-Verse:** Berichte/Interviews zu möglicher Zukunft nicht ausreichend für einen bestätigten Titel ohne Studio-Titel, Produktion oder Termin. Als Monitoring-Eintrag führen, nicht als reale Filmografie.
- **Deadpool 4, Blade-Auftritt in einem anderen Film, Midnight Sons, Secret Wars-Cameos und ähnliche Social-Media-Gerüchte:** Nicht als bestätigt führen, bis Studio oder verlässlicher Branchenbericht den Status konkret belegt.

## 9. Bild-/Markennutzung und Quellenanzeige

- Katalogfakten sind beschreibend; keine offizielle Partnerschaft behaupten.
- Filmplakate und Standbilder sind urheberrechtlich geschützte Assets. Jede Bilddatei bekommt `assetSource`, `licenseStatus`, `credit`, `allowedUse` und `checkedAt`; fehlende Freigabe = eigener abstrakter Platzhalter.
- Quellen direkt an der jeweiligen Status-/Datum-/Kanon-Aussage verlinken; keine Quellenliste, die nur pauschal „alles“ belegen soll.
- „Abrufdatum“ in Datenquelle speichern. Release-Daten mit Datum/Markt (`US`, `DE`, `UK`, `global streaming`) nicht vermischen.
- Update-Rhythmus: vor einer relevanten angekündigten Veröffentlichung, quartalsweise Zukunftsstatus prüfen, Quellenlink-Check vor einem großen Release.

## 10. Quellenverzeichnis (Primärquellen zuerst)

### Offizielle MCU-/Marvel-Quellen

- [Disney+: MCU-Filme nach Veröffentlichungsreihenfolge, Phasen und Serien/Specials](https://www.disneyplus.com/explore/articles/marvel-movies-in-order)
- [Disney+: Avengers: Doomsday — US-Termin 18.12.2026](https://www.disneyplus.com/explore/articles/avengers-doomsday)
- [Walt Disney Company: Marvel-SDCC-Ankündigungen 2026, Ghost Rider und Black Panther 3](https://thewaltdisneycompany.com/news/marvel-studios-comic-con-2026/)
- [Disney+: May 2026, The Punisher: One Last Kill](https://www.disneyplus.com/explore/articles/new-to-disney-plus-may-2026)
- [Marvel Studios: The MCU — An Official Timeline (Verlags-/Marvel-Referenz)](https://www.penguin.com.au/articles/4268-finally-an-official-timeline-for-the-marvel-cinematic-universe-is-here)
- [Marvel Entertainment: X-Men-Ankündigung (2028)](https://www.youtube.com/watch?v=HwAvyIKb5Mk)
- [20th Century Studios: X-Men](https://www.20thcenturystudios.com/movies/x-men)
- [20th Century Studios: The New Mutants](https://www.20thcenturystudios.com/movies/the-new-mutants)

### Sony/Amazon-Quellen

- [Sony Pictures: Spider-Man: Brand New Day, Sony CinemaCon 2026](https://www.sony.com/en/SonyInfo/blog/2026/05/19/)
- [Sony Pictures Animation: Spider-Man: Beyond the Spider-Verse — 18.06.2027](https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse)
- [Prime Video: Spider-Noir — 27.05.2026](https://www.primevideo.com/detail/0TPA7F48GEJVGD8KKM1NC6QQ9Q?tr=pr)
- [Sony Pictures: Venom: Let There Be Carnage](https://www.sonypictures.com/movies/venomlettherebecarnage)
- [Sony Pictures: Venom: The Last Dance](https://www.sonypictures.com/movies/venomthelastdance)
- [Sony Pictures Entertainment: SSU-Datumsübersicht bei The Numbers](https://www.the-numbers.com/movies/franchise/Sonys-Marvel-Universe)

### Datenbanken/Branchenquellen für Veröffentlichungsdaten und Status

- [Box Office Mojo: MCU-Franchise-Daten](https://www.boxofficemojo.com/franchise/fr541495045/)
- [The Numbers: X-Men-Franchise-Daten](https://www.the-numbers.com/movies/franchise/X-Men)
- [Box Office Mojo: Spider-Man-Franchise](https://www.boxofficemojo.com/franchise/fr3662122757/)
- [The Numbers: Fantastic Four](https://www.the-numbers.com/movies/franchise/Fantastic-Four)
- [Box Office Mojo: Blade](https://www.boxofficemojo.com/franchise/fr3729231621/)
- [The Numbers: Punisher](https://www.the-numbers.com/movies/franchise/Punisher)
- [AFI Catalog: Howard the Duck](https://catalog.afi.com/Catalog/moviedetails/67719)
- [The Numbers: Hulk (2003)](https://www.the-numbers.com/movie/Hulk?movieID=6819)
- [The Numbers: Daredevil (2003)](https://www.the-numbers.com/movie/Daredevil?pubDate=20250717)
- [The Numbers: Elektra (2005)](https://www.the-numbers.com/movie/Elektra)
- [AP: Geschichte der Fantastic-Four-Filmfassungen inklusive 1994](https://apnews.com/article/fb899c626f0eb2a67dead45e8f90198b)
- [The Guardian: Mahershala Ali über den gescheiterten Blade-Neustart (2026)](https://www.theguardian.com/film/2026/jul/31/mahershala-ali-marvel-blade-reboot)
- [TheWrap: Bericht über Nova in früher Entwicklung (2026)](https://www.thewrap.com/creative-content/movies/avengers-doomsday-co-writer-michael-waldron-developing-nova-movie/)
- [Los Angeles Times: Ghost-Rider-Terminbericht (2026)](https://www.latimes.com/entertainment-arts/movies/story/2026-08-17/marvel-ghost-rider-release-date-ryan-gosling)
