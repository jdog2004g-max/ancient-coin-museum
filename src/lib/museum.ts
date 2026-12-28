import rawData from '../data/coins.json';

export interface ProvenanceEntry {
  title: string;
  date?: string;
  lot?: string;
  notes?: string;
  link?: string;
}

export interface CoinImages {
  merged: string | null;
  obverse: string;
  reverse: string;
  supplemental: Array<{ web_url: string; hires_url: string }>;
  hires: {
    merged?: string;
    obverse?: string;
    reverse?: string;
  };
}

export interface Coin {
  id: number;
  slug: string;
  title: string;
  rulers: string[];
  denomination: string;
  mint: string;
  region: string;
  modern_location: string;
  lat: number;
  lon: number;
  start_year: number;
  end_year: number;
  mid_year: number;
  date_label: string;
  era: string;
  period: string;
  state: string;
  metal: 'AR' | 'AE' | 'BI' | 'AV' | string;
  metal_name: string;
  grade: string;
  weight_g: number | null;
  diameter_mm: number | null;
  die_axis_h: number | null;
  references: string;
  description: string;
  obverse: string;
  reverse: string;
  provenance: ProvenanceEntry[];
  exhibitions: string[];
  images: CoinImages;
  numisvault_share_url: string;
}

export interface MintSummary {
  name: string;
  region: string;
  modern_location: string;
  lat: number;
  lon: number;
  coin_count: number;
}

export interface MuseumDataset {
  museum: {
    title: string;
    generated_at: string;
    coin_count: number;
    mint_count: number;
    year_range: { start: number; end: number; label: string };
    eras: string[];
    metals: string[];
    exhibitions: string[];
  };
  mints: MintSummary[];
  coins: Coin[];
}

export interface CuratedExhibition {
  slug: string;
  roomNumber: string;
  title: string;
  subtitle: string;
  dateSpan: string;
  curatorialEssay: string[];
  featuredCoinId: number;
  filter: (coin: Coin) => boolean;
}

export const dataset = rawData as MuseumDataset;
export const allCoins: Coin[] = dataset.coins;
export const allMints: MintSummary[] = dataset.mints;

export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${clean}` : clean;
}

export const MARQUEE_IDS = [3, 48, 38, 69, 67, 57, 19];

export const ERA_ORDER = [
  'Greek',
  'Magna Graecia',
  'Roman Republic',
  'Roman Empire',
  'Egyptian',
  'Pontic',
  'Persian',
  'Byzantine',
] as const;

export const CURATED_EXHIBITIONS: CuratedExhibition[] = [
  {
    slug: 'five-good-emperors',
    roomNumber: 'Gallery I',
    title: 'The Five Good Emperors',
    subtitle: 'Nerva through Marcus Aurelius · AD 96–180',
    dateSpan: 'AD 97–180',
    featuredCoinId: 67,
    curatorialEssay: [
      'Edward Gibbon famously called the eighty-four years from Nerva’s accession to the death of Marcus Aurelius the period in human history during which the condition of the human race was most happy and prosperous. Rather than relying on biological succession, each emperor adopted an experienced successor—producing a century of civic stability, monumental architecture, and cosmopolitan coinage.',
      'This gallery follows that arc from Rome’s imperial mint to the desert frontier of Bostra in Arabia Petraea: Trajan’s camel drachm celebrating the annexation of the Nabataean kingdom, Hadrian’s grand provincial travels immortalized in his rare aegis-bust sestertius and reclining Nilus denarius, Antoninus Pius’s dynastic portrait pairing with a young Marcus Aurelius, and the solemn Consecratio funerary pyres honoring the deified emperors.'
    ],
    filter: (c) => c.exhibitions.includes('Five Good Emperors'),
  },
  {
    slug: 'menagerie-of-antiquity',
    roomNumber: 'Gallery II',
    title: 'Menagerie of Antiquity',
    subtitle: 'Mythic Beasts, Civic Emblems & Sacred Fauna',
    dateSpan: '525 BC – AD 333',
    featuredCoinId: 3,
    curatorialEssay: [
      'Before portraits of living rulers ever appeared on coinage, animals spoke for the cities, gods, and empires of the ancient Mediterranean. An Athenian owl instantly announced the purity of Laurion silver from Sicily to Persia; a leaping Pegasus identified Corinth’s famous "colts"; a roaring lion forepart guaranteed the trade currency of Archaic Miletos.',
      'Across thirty artifacts, this exhibition traces eleven centuries of ancient zoology and myth: Ionian eagles and boars, Sicyon’s fire-breathing Chimaera, Campania’s man-faced river bull Achelous, Caesar’s trampling elephant, the chained crocodile of Nemausus symbolizing Augustus’s conquest of Egypt, Arados’s Ephesian-style bee and Phoenician stag, Trajan’s Bactrian camel, Gallienus’s protective centaur, and the she-wolf suckling Romulus and Remus beneath Constantinian stars.'
    ],
    filter: (c) => c.exhibitions.includes('Animals'),
  },
  {
    slug: 'itty-bitties',
    roomNumber: 'Gallery III',
    title: 'Itty Bitties: Archaic Fractional Silver',
    subtitle: 'Miniature Masterpieces of Early Trade (7–12 mm)',
    dateSpan: '525–301 BC',
    featuredCoinId: 23,
    curatorialEssay: [
      'Large tetradrachms paid armies and financed temples, yet daily commerce in the ancient Greek marketplace depended on astonishingly tiny silver fractions—diobols, obols, and hemiobols measuring just seven to ten millimeters across and weighing less than half a gram. Citizens famously carried them tucked inside their cheeks so they would not be lost.',
      'Despite working on dies smaller than a shirt button, Archaic and Classical engravers along the Anatolian littoral—at Phokaia, Miletos, Kyme, Mylasa, Cyzicus, and later Laranda and Thessalian Larissa—achieved jewel-like precision: roaring lions, eagle heads, tunny fish, boars, wolves, and crisp incuse squares punched deep into pure silver.'
    ],
    filter: (c) => c.exhibitions.includes('Itty Bitties'),
  },
  {
    slug: 'fall-of-the-republic',
    roomNumber: 'Gallery IV',
    title: 'The Fall of the Republic',
    subtitle: 'From Hannibal’s Invasion to Actium · 225–31 BC',
    dateSpan: '225–31 BC',
    featuredCoinId: 38,
    curatorialEssay: [
      'The silver coinage of the Roman Republic chronicles the transformation of an Italian city-state into a Mediterranean superpower—and its violent descent into autocracy. The gallery opens with an iconic Hannibalic-era silver quadrigatus (ex Dr. Busso Peus Nachf., 1975), struck as Rome fought Carthage for survival.',
      'A century later, moneyers during the Social War (90–85 BC) turned denarii into miniature billboards of aristocratic ancestry before warlords seized the mints altogether: Julius Caesar’s mobile military mint issued his celebrated elephant denarius as he crossed the Rubicon in 49 BC, followed by Lucius Plautius Plancus’s haunting facing Medusa and Mark Antony’s legionary warship struck for the Eighth Legion on the eve of Actium.'
    ],
    filter: (c) => c.era === 'Roman Republic',
  },
  {
    slug: 'crisis-and-transformation',
    roomNumber: 'Gallery V',
    title: 'Crisis & Transformation',
    subtitle: 'Soldier Emperors, New Rome & Sasanian Rivals · AD 235–641',
    dateSpan: 'AD 235–641',
    featuredCoinId: 57,
    curatorialEssay: [
      'With the murder of Severus Alexander in AD 235, the Roman world plunged into half a century of civil war, barbarian invasions, and runaway debasement. Nowhere is the drama sharper than in AD 238—the Year of the Six Emperors—represented here by both senatorial co-emperors Pupienus (silver denarius) and Balbinus (heavy bronze sestertius), whose joint reign lasted just ninety-nine days.',
      'From Gordian III’s countermarked Cappadocian bronze and Philip the Arab’s millennium-of-Rome antoniniani, through Ulpia Severina’s rare interregnum coinage and Constantine’s twin commemoratives for Rome and Constantinople, the exhibition concludes at the sunset of antiquity: two sworn enemies struck simultaneously in the seventh century—the silver drachm of Sasanian King Khusru II and the gleaming gold tremissis of Byzantine Emperor Heraclius.'
    ],
    filter: (c) => c.start_year >= 235,
  },
  {
    slug: 'twelve-caesars',
    roomNumber: 'Gallery VI',
    title: 'The Twelve Caesars & Year of the Four Emperors',
    subtitle: 'Julius Caesar through Titus · 49 BC – AD 81',
    dateSpan: '49 BC – AD 81',
    featuredCoinId: 69,
    curatorialEssay: [
      'Suetonius’s celebrated biographies of the Twelve Caesars chronicle the dramatic birth of imperial Rome—from Julius Caesar’s decisive Rubicon civil war and Augustus’s hard-won imperial settlement, through Tiberius’s somber dynastic succession, to the firestorm of AD 69 when four emperors claimed the purple in a single year.',
      'This gallery anchors that turbulent century with six landmark coins: Caesar’s mobile-mint elephant denarius (49–48 BC), the Nemausus crocodile dupondius of Augustus and Agrippa, Tiberius’s bronze as for Drusus, the scarce AD 69 denarius of Otho struck during his ninety-day reign, Vespasian’s Judaea denarius marking Flavian restoration, and a monumental sestertius of Titus.'
    ],
    filter: (c) =>
      [38, 10, 27, 26, 11].includes(c.id) ||
      c.rulers.includes('Otho') ||
      /\bOtho\b/i.test(c.title),
  },
];

export function getExhibitionCoins(ex: CuratedExhibition): Coin[] {
  return allCoins.filter(ex.filter);
}

export function getMarqueeCoins(): Coin[] {
  return MARQUEE_IDS.map((id) => allCoins.find((c) => c.id === id)).filter(
    (c): c is Coin => Boolean(c)
  );
}

export function formatYear(y: number): string {
  return y < 0 ? `${Math.abs(Math.round(y))} BC` : `AD ${Math.round(y)}`;
}

/**
 * Safely renders simple scholarly inline markdown (**bold**, *italic*) and paragraphs
 * from verified local coins.json descriptions without allowing arbitrary raw HTML.
 */
export function renderStoryParagraphs(raw: string): string[] {
  if (!raw) return [];
  // Strip duplicated Numista title headers if present on line 1 (e.g. "Hemiobol \(1/2 Obol...\)")
  const cleaned = raw
    .replace(/\\([()|,\-])/g, '$1')
    .replace(/\r\n/g, '\n')
    .trim();

  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatInline = (s: string) =>
    escapeHtml(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[var(--ink)]">$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');

  return cleaned
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => formatInline(p.replace(/\n/g, ' ')));
}

/**
 * Splits classical Greek/Latin legend prefixes (all-caps or Greek inscription before comma/dash)
 * so the museum plaque can style inscriptions with classical typography.
 */
export function splitLegend(text: string): { legend: string | null; rest: string } {
  if (!text) return { legend: null, rest: '—' };
  const t = text.trim();
  // Match leading uppercase Latin/Greek legend separated by ", " or " - " or " — "
  const m = t.match(/^([A-ZΑ-ΩϹ·\.\s\-\(\)ΙΠΤΣΛΔΘΜΝΞΟΡΥΦΧΨΩμζ]{3,72})(?:,\s+|\s+[–—-]\s+)(.+)$/s);
  if (m && /[A-ZΑ-ΩϹ]{2,}/.test(m[1]) && !/^(Head|Bust|Laureate|Helmeted|Draped|Forepart|Standing|Seated|Two|Owl|Eagle|Victory|Nike|Jupiter|Roma|Apollo|Athena|Pegasus|Chimaera|Horse|Crown|Crowned|Diademed|Horned|Veiled|Stylised)/i.test(m[1].trim())) {
    return { legend: m[1].trim(), rest: m[2].trim() };
  }
  return { legend: null, rest: t };
}

export function getRelatedCoins(coin: Coin, limit = 4): Array<{ coin: Coin; reason: string }> {
  const candidates: Array<{ coin: Coin; score: number; reason: string }> = [];
  for (const other of allCoins) {
    if (other.id === coin.id) continue;
    let score = 0;
    let reason = '';

    const sharedRuler = coin.rulers.find((r) => other.rulers.includes(r));
    if (sharedRuler) {
      score += 50;
      reason = `Same ruler · ${sharedRuler.replace(/\s*\(.*?\)/, '')}`;
    } else if (other.mint === coin.mint && coin.mint !== 'Rome') {
      score += 45;
      reason = `Same mint · ${coin.mint}`;
    } else if (Math.abs(other.mid_year - coin.mid_year) <= 20) {
      score += 32;
      reason = `Contemporary · ${other.date_label}`;
    } else if (other.era === coin.era && other.region === coin.region) {
      score += 24;
      reason = `${other.era} · ${other.region}`;
    } else if (other.mint === coin.mint) {
      score += 18;
      reason = `Same mint · ${coin.mint}`;
    } else {
      const sharedEx = coin.exhibitions.find(
        (e) => e !== 'Main Tray' && other.exhibitions.includes(e)
      );
      if (sharedEx) {
        score += 15;
        reason = `Exhibition · ${sharedEx}`;
      }
    }

    if (score > 0) {
      // Slightly prefer closer dates as tie-breaker
      score += Math.max(0, 10 - Math.abs(other.mid_year - coin.mid_year) / 40);
      candidates.push({ coin: other, score, reason });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates.slice(0, limit).map(({ coin: c, reason }) => ({ coin: c, reason }));
}

export function getChronologicalNeighbors(coin: Coin): { prev: Coin; next: Coin } {
  const idx = allCoins.findIndex((c) => c.id === coin.id);
  const prev = allCoins[(idx - 1 + allCoins.length) % allCoins.length];
  const next = allCoins[(idx + 1) % allCoins.length];
  return { prev, next };
}
