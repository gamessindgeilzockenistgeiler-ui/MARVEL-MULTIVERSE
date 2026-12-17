import type { Universe, UniverseId } from '@/lib/types';
import { RESEARCH_CHECKED_AT } from './sources';

export const UNIVERSES: Universe[] = [
  {
    id: 'mcu-main',
    slug: 'marvel-cinematic-universe',
    name: 'Marvel Cinematic Universe',
    shortName: 'MCU',
    studioLabel: 'Marvel Studios / Marvel Television',
    eraLabel: '2008 – heute',
    summary:
      'Die Hauptkontinuität von Marvel Studios umfasst bislang 38 veröffentlichte Kinofilme (bis Spider-Man: Brand New Day), Disney+-Serien, Special Presentations sowie One-Shots – mit Avengers: Doomsday und Avengers: Secret Wars als offiziell terminierten kommenden Meilensteinen.',
    canonSummary:
      'Offizielle Hauptkontinuität laut Marvel/Disney. Während Kinofilme und Marvel-Studios-Serien fest verankert sind, ist die Disney+-Timeline bei Legacy-Serien und Multiversum-Ablegern selektiv und versioniert.',
    recommendedEntry: 'Iron Man (2008) in Veröffentlichungsreihenfolge; für chronologisches Wiedersehen die aktuelle Disney+ MCU-Timeline.',
    canonBadge: 'official_mainline',
    relatedUniverseIds: ['spidey-mcu', 'defenders-saga', 'fox-xmen', 'fantastic-four-828'],
    accentHex: '#b91c1c',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['disney-mcu-order', 'marvel-official-timeline-book', 'disney-doomsday', 'bom-mcu'],
  },
  {
    id: 'fox-xmen',
    slug: 'fox-xmen',
    name: 'X-Men / 20th Century Fox',
    shortName: 'Fox X-Men',
    studioLabel: '20th Century Fox',
    eraLabel: '2000 – 2020 (+ Crossover 2024)',
    summary:
      'Dreizehn Kinofilme von X-Men (2000) bis The New Mutants (2020), inklusive Originaltrilogie, Prequel-Quadralogie, Wolverine-Solos und den ersten beiden Deadpool-Filmen. Deadpool & Wolverine (2024) verknüpft dieses Erbe als MCU-Crossover.',
    canonSummary:
      'Eigenständige Fox-Kontinuität mit bewusst verzweigten und teils widersprüchlichen Zeitlinien (Original-Zweig, Prequel-Reset durch Days of Future Past, späte Logan-Zukunft, vierte-Wand-Gags in Deadpool).',
    recommendedEntry: 'X-Men (2000) in Veröffentlichungsreihenfolge; Prequel- und Original-Zweig erst beim Rewatch getrennt betrachten.',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['mcu-main', 'legacy-marvel'],
    accentHex: '#d97706',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['fox-xmen-official', 'fox-new-mutants-official', 'numbers-xmen'],
  },
  {
    id: 'spidey-mcu',
    slug: 'spider-man-mcu',
    name: 'Spider-Man — MCU / Sony-Kooperation',
    shortName: 'Spider-Man (MCU)',
    studioLabel: 'Sony Pictures & Marvel Studios',
    eraLabel: '2017 – 2026',
    summary:
      'Die Peter-Parker-Filmreihe mit Tom Holland entsteht in Kooperation von Sony Pictures und Marvel Studios innerhalb der MCU-Kontinuität – von Homecoming über das Multiversum-Crossover No Way Home bis Brand New Day (2026).',
    canonSummary:
      'Im Katalog nicht dupliziert: Jeder Titel existiert einmalig mit Verknüpfung zur MCU-Hauptreihe und dieser Spider-Man-Reihe.',
    recommendedEntry: 'Captain America: Civil War (optional), danach Spider-Man: Homecoming → Far From Home → No Way Home → Brand New Day.',
    canonBadge: 'official_mainline',
    relatedUniverseIds: ['mcu-main', 'spidey-raimi', 'spidey-amazing'],
    accentHex: '#dc2626',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['sony-cinemacon-2026', 'disney-mcu-order', 'bom-spiderman'],
  },
  {
    id: 'spidey-raimi',
    slug: 'spider-man-raimi',
    name: 'Spider-Man — Raimi-Trilogie',
    shortName: 'Raimi Spider-Man',
    studioLabel: 'Sony Pictures / Columbia',
    eraLabel: '2002 – 2007',
    summary:
      'Sam Raimis klassische Trilogie mit Tobey Maguire als Peter Parker. Eine abgeschlossene, eigenständige Kinokontinuität mit multiversaler Rückkehr in Spider-Man: No Way Home.',
    canonSummary:
      'Eigenständige Filmreihe; No Way Home greift Figuren daraus als Multiversum-Besuch auf, ändert die Ursprungsreihe aber nicht rückwirkend zur MCU-Hauptwelt.',
    recommendedEntry: 'Spider-Man (2002) → Spider-Man 2 (2004) → Spider-Man 3 (2007).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['spidey-mcu', 'spidey-amazing'],
    accentHex: '#991b1b',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['bom-spiderman'],
  },
  {
    id: 'spidey-amazing',
    slug: 'the-amazing-spider-man',
    name: 'The Amazing Spider-Man',
    shortName: 'Amazing Spider-Man',
    studioLabel: 'Sony Pictures / Columbia',
    eraLabel: '2012 – 2014',
    summary:
      'Marc Webbs zweiteilige Neuinterpretation mit Andrew Garfield und Emma Stone. Eigenständiger Reboot zwischen der Raimi-Trilogie und der MCU-Kooperation.',
    canonSummary:
      'Eigenständige Alternativkontinuität ohne direkte Verbindung zu Raimi- oder SSU-Filmen; multiversale Gastrolle in No Way Home.',
    recommendedEntry: 'The Amazing Spider-Man (2012) → The Amazing Spider-Man 2 (2014).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['spidey-mcu', 'spidey-raimi'],
    accentHex: '#0284c7',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['bom-spiderman'],
  },
  {
    id: 'spidey-ssu',
    slug: 'sonys-spider-man-universe',
    name: 'Sony’s Spider-Man Universe (SSU)',
    shortName: 'Sony SSU',
    studioLabel: 'Sony Pictures',
    eraLabel: '2018 – 2024',
    summary:
      'Sonys Figurenuniversum rund um Venom, Morbius, Madame Web und Kraven the Hunter – überwiegend ohne Spider-Man als regulären Protagonisten.',
    canonSummary:
      'Die interne Kontinuität und vereinzelte Post-Credit-Andeutungen (z. B. in Morbius oder Venom: Let There Be Carnage) sind redaktionell fragil und belegen keine stabile MCU-Zugehörigkeit.',
    recommendedEntry: 'Venom (2018) in Veröffentlichungsreihenfolge; Madame Web spielt zeitlich früher, jedoch ohne gesicherte Querverbindung.',
    canonBadge: 'uncertain',
    relatedUniverseIds: ['spidey-mcu'],
    accentHex: '#475569',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['sony-venom-carnage', 'sony-venom-last-dance', 'numbers-ssu'],
  },
  {
    id: 'spider-verse',
    slug: 'spider-verse',
    name: 'Spider-Verse (Animation)',
    shortName: 'Spider-Verse',
    studioLabel: 'Sony Pictures Animation',
    eraLabel: '2018 – 2027',
    summary:
      'Die preisgekrönte Animations-Trilogie um Miles Morales (Into, Across und Beyond the Spider-Verse) sowie der begleitende Kurzfilm The Spider Within.',
    canonSummary:
      'Eigenständige Animationskontinuität mit explizitem Multiversum-Konzept; visuelle Zitate früherer Spider-Man-Filme machen jene nicht zu derselben Produktionsreihe.',
    recommendedEntry: 'Spider-Man: Into the Spider-Verse (2018) → Across the Spider-Verse (2023) → Beyond the Spider-Verse (18.06.2027).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['spidey-raimi', 'spidey-amazing', 'spidey-mcu'],
    accentHex: '#e11d48',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['sony-beyond-spiderverse', 'bom-spiderman'],
  },
  {
    id: 'spider-noir',
    slug: 'spider-noir',
    name: 'Spider-Noir (TV)',
    shortName: 'Spider-Noir',
    studioLabel: 'Sony Pictures TV / MGM+ / Prime Video',
    eraLabel: '2026',
    summary:
      'Live-Action-Detektivserie aus dem Jahr 2026 rund um eine gealterte Noir-Variante des Netzschwingers im New York der 1930er Jahre.',
    canonSummary:
      'Eigenständige TV-Kontinuität; trotz des Namensbezugs nicht ohne Primärbeleg mit den SSU-Filmen oder dem animierten Spider-Verse gleichzusetzen.',
    recommendedEntry: 'Spider-Noir, Staffel 1 (erschienen Mai 2026).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['spider-verse', 'spidey-ssu'],
    accentHex: '#71717a',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['prime-spider-noir'],
  },
  {
    id: 'defenders-saga',
    slug: 'defenders-saga',
    name: 'Marvel Television / Defenders Saga',
    shortName: 'Defenders Saga',
    studioLabel: 'Marvel Television / Netflix → Disney+',
    eraLabel: '2015 – 2019',
    summary:
      'Die ursprünglich für Netflix produzierten Street-Level-Serien Daredevil, Jessica Jones, Luke Cage, Iron Fist, The Defenders und The Punisher.',
    canonSummary:
      'Von Disney+ saisonweise in die offizielle MCU-Timeline aufgenommen (mit Verknüpfung zu Daredevil: Born Again und The Punisher: One Last Kill). Frühere Unsicherheiten bleiben als redaktioneller Hinweis dokumentiert.',
    recommendedEntry: 'Daredevil S1 → Jessica Jones S1 → Daredevil S2 → Luke Cage S1 → Iron Fist S1 → The Defenders → The Punisher S1.',
    canonBadge: 'official_timeline',
    relatedUniverseIds: ['mcu-main', 'punisher-films'],
    accentHex: '#9f1239',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['disney-mcu-order', 'disney-one-last-kill'],
  },
  {
    id: 'blade-snipes',
    slug: 'blade-snipes',
    name: 'Blade (Wesley Snipes)',
    shortName: 'Blade',
    studioLabel: 'New Line Cinema',
    eraLabel: '1998 – 2004',
    summary:
      'Die dreiteilige Kino-Trilogie mit Wesley Snipes als Daywalker Eric Brooks. Die spätere TV-Serie (2006) und das unklare Marvel-Studios-Reboot-Projekt mit Mahershala Ali werden getrennt geführt.',
    canonSummary:
      'Eigenständige Kinoreihe; ein Multiversum-Cameo in Deadpool & Wolverine überführt die Trilogie nicht rückwirkend in die MCU-Hauptkontinuität.',
    recommendedEntry: 'Blade (1998) → Blade II (2002) → Blade: Trinity (2004).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['mcu-main', 'legacy-marvel'],
    accentHex: '#a16207',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['bom-blade', 'guardian-blade-ali'],
  },
  {
    id: 'ghost-rider-cage',
    slug: 'ghost-rider-cage',
    name: 'Ghost Rider (Nicolas Cage)',
    shortName: 'Ghost Rider',
    studioLabel: 'Sony Pictures / Columbia',
    eraLabel: '2007 – 2012',
    summary:
      'Zwei eigenständige Kinofilme mit Nicolas Cage als Johnny Blaze. Das für 2028 angekündigte Marvel-Studios-Projekt mit Ryan Gosling entsteht als separates Werk.',
    canonSummary:
      'Getrennte Filmreihe ohne bestätigte MCU- oder Defenders-Verbindung.',
    recommendedEntry: 'Ghost Rider (2007) → Ghost Rider: Spirit of Vengeance (2012).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['mcu-main'],
    accentHex: '#ea580c',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['disney-sdcc-2026', 'latimes-ghost-rider'],
  },
  {
    id: 'punisher-films',
    slug: 'punisher-films',
    name: 'Punisher — Eigenständige Filmfassungen',
    shortName: 'Punisher (Filme)',
    studioLabel: 'New World / Lionsgate',
    eraLabel: '1989 · 2004 · 2008',
    summary:
      'Drei voneinander unabhängige Spielfilm-Adaptionen mit Dolph Lundgren (1989), Thomas Jane (2004) und Ray Stevenson (2008). Die Jon-Bernthal-Version gehört zur Defenders Saga / zum MCU.',
    canonSummary:
      'Keine gemeinsame Story-Kontinuität zwischen den drei Filmen – jeder Titel steht für sich.',
    recommendedEntry: 'Frei wählbar nach Darsteller; für moderne MCU-Kontinuität stattdessen Defenders Saga / One Last Kill nutzen.',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['defenders-saga', 'mcu-main'],
    accentHex: '#52525b',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['numbers-punisher', 'disney-one-last-kill'],
  },
  {
    id: 'fantastic-four-fox05',
    slug: 'fantastic-four-fox-2005',
    name: 'Fantastic Four (2005–2007)',
    shortName: 'FF (2005–2007)',
    studioLabel: '20th Century Fox',
    eraLabel: '2005 – 2007',
    summary:
      'Zwei zusammenhängende Kinofilme von Tim Story mit Ioan Gruffudd, Jessica Alba, Chris Evans und Michael Chiklis.',
    canonSummary:
      'Eigenständige Zweiteiler-Kontinuität, getrennt vom 2015er Reboot und von The Fantastic Four: First Steps.',
    recommendedEntry: 'Fantastic Four (2005) → Fantastic Four: Rise of the Silver Surfer (2007).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['fantastic-four-fox15', 'fantastic-four-828'],
    accentHex: '#2563eb',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['numbers-ff'],
  },
  {
    id: 'fantastic-four-fox15',
    slug: 'fantastic-four-fox-2015',
    name: 'Fantastic Four (2015)',
    shortName: 'FF (2015)',
    studioLabel: '20th Century Fox',
    eraLabel: '2015',
    summary:
      'Eigenständiger Sci-Fi-Reboot von Josh Trank mit Miles Teller, Michael B. Jordan, Kate Mara und Jamie Bell.',
    canonSummary:
      'Einzelstehende Fox-Kontinuität ohne Fortsetzung oder offizielle Verbindung zu den 2005er Filmen.',
    recommendedEntry: 'Fantastic Four (2015) als Einzelfilm.',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['fantastic-four-fox05', 'fantastic-four-828'],
    accentHex: '#1d4ed8',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['numbers-ff'],
  },
  {
    id: 'fantastic-four-828',
    slug: 'fantastic-four-first-steps',
    name: 'Fantastic Four: First Steps (Retro-Welt)',
    shortName: 'FF: First Steps',
    studioLabel: 'Marvel Studios',
    eraLabel: '2025 –',
    summary:
      'Marvel Studios’ eigenständige retro-futuristische Alternativwelt der 1960er-Anmutung, eingeführt in The Fantastic Four: First Steps (2025) vor der Multiversum-Begegnung in Avengers: Doomsday.',
    canonSummary:
      'Offizielle Marvel-Studios-Produktion, aber ausdrücklich als eigene Alternativwelt angelegt – ihr 1960er-Setting liegt nicht chronologisch vor Iron Man (2008) der Hauptwelt.',
    recommendedEntry: 'The Fantastic Four: First Steps (2025), anschließend Avengers: Doomsday (ab 18.12.2026).',
    canonBadge: 'alternate_continuity',
    relatedUniverseIds: ['mcu-main', 'fantastic-four-fox05', 'fantastic-four-fox15'],
    accentHex: '#0ea5e9',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: ['disney-mcu-order', 'disney-doomsday', 'bom-mcu'],
  },
  {
    id: 'legacy-marvel',
    slug: 'legacy-and-archive',
    name: 'Marvel — Frühe, sonstige & Animations-Welten',
    shortName: 'Legacy & Archiv',
    studioLabel: 'Diverse Studios & TV-Sender',
    eraLabel: '1944 – heute',
    summary:
      'Einzelne Charakterfilme (Howard the Duck, Hulk 2003, Daredevil 2003, Elektra, Man-Thing), Legacy-TV (Agents of S.H.I.E.L.D., Agent Carter, Legion), Klassiker-Animation (X-Men ’97, EMH) sowie unveröffentlichte Archivobjekte (Fantastic Four 1994).',
    canonSummary:
      'Keine gemeinsame Kontinuität! Jeder Eintrag behält seinen individuellen Produktions- und Kanonhinweis, anstatt pauschal einem Universum zugeschlagen zu werden.',
    recommendedEntry: 'Nach Figur, Dekade oder Medium (Live-Action, Animation, TV-Archiv) im Katalog stöbern.',
    canonBadge: 'legacy_unconfirmed',
    relatedUniverseIds: ['mcu-main', 'fox-xmen'],
    accentHex: '#78716c',
    checkedAt: RESEARCH_CHECKED_AT,
    sourceIds: [
      'afi-howard-the-duck',
      'numbers-hulk-2003',
      'numbers-daredevil-2003',
      'numbers-elektra-2005',
      'ap-ff-1994',
    ],
  },
];

export const UNIVERSES_BY_ID: Record<UniverseId, Universe> = Object.fromEntries(
  UNIVERSES.map((u) => [u.id, u])
) as Record<UniverseId, Universe>;

export function getUniverseBySlug(slug: string): Universe | undefined {
  return UNIVERSES.find((u) => u.slug === slug);
}
