/**
 * Shared narration helpers used by both Astro pages and audio-guide generation scripts.
 * @param {string} text
 * @returns {string}
 */
export function cleanPlainText(text) {
  return String(text ?? '')
    .replace(/\*+/g, '')
    .replace(/_+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize text for natural text-to-speech pronunciation.
 * @param {string} text
 * @returns {string}
 */
export function normalizeForSpeech(text) {
  return cleanPlainText(text)
    .replace(/\b(ca|c)\.\s*/gi, 'circa ')
    .replace(/(\d+)\s*[–-]\s*(\d+)/g, '$1 to $2')
    .replace(/\s+\/\s+/g, ', ');
}

/**
 * Ensure a narration chunk ends cleanly with terminal punctuation so TTS pauses naturally.
 * @param {string} text
 * @returns {string}
 */
export function ensureTerminalPunctuation(text) {
  const trimmed = String(text ?? '').trim();
  if (!trimmed) return '';
  return /[.!?]["'”’)]?$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

/**
 * Extract the first 2–3 complete sentences from a description without breaking abbreviations.
 * @param {string} description
 * @param {number} [maxChars=360]
 * @returns {string[]}
 */
export function extractCompleteSentences(description, maxChars = 360) {
  const cleaned = cleanPlainText(description);
  if (!cleaned) return [];

  const abbrevPattern = /\b(c|ca|Dr|St|No|vs|cf|Fig|Rev|Obv|approx|Mr|Mrs|Prof|vol|p|pp|ed)\./gi;
  const SENTINEL = '\u0000';
  const shielded = cleaned.replace(abbrevPattern, (m) => m.slice(0, -1) + SENTINEL);

  const rawParts = shielded
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replaceAll(SENTINEL, '.').trim())
    .filter(Boolean);

  if (!rawParts.length) return [cleaned];

  const picked = [rawParts[0]];
  let total = rawParts[0].length;
  for (let i = 1; i < rawParts.length && picked.length < 3; i++) {
    const next = rawParts[i];
    if (picked.length >= 2 && total + 1 + next.length > maxChars) break;
    picked.push(next);
    total += 1 + next.length;
  }
  return picked;
}

/**
 * Build spoken narration sentence chunks for a coin stop.
 * @param {{ date_label: string; title: string; mint: string; metal_name: string; description: string }} coin
 * @param {string[]} [sentences]
 * @returns {string[]}
 */
export function buildNarrationChunks(coin, sentences) {
  const chosenSentences = sentences ?? extractCompleteSentences(coin.description, 360);
  const spokenDate = normalizeForSpeech(coin.date_label);
  const metalLower = String(coin.metal_name ?? '').toLowerCase();
  const titleMentionsMint = String(coin.title ?? '')
    .toLowerCase()
    .includes(String(coin.mint ?? '').toLowerCase());
  const intro = titleMentionsMint
    ? `${spokenDate}. ${normalizeForSpeech(coin.title)}, struck in ${metalLower}.`
    : `${spokenDate}. ${normalizeForSpeech(coin.title)}, struck in ${metalLower} at ${coin.mint}.`;

  return [
    ensureTerminalPunctuation(intro),
    ...chosenSentences.map((s) => ensureTerminalPunctuation(normalizeForSpeech(s))),
  ].filter(Boolean);
}
