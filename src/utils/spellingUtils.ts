export const MAX_SPELLING_WORDS = 16;
export const MAX_WORD_LENGTH = 24;
export const FLASHCARDS_PER_PAGE = 8;

export const DEFAULT_SPELLING_WORDS: string[] = [
  'garden',
  'planet',
  'blanket',
  'whisper',
  'journey',
  'compass',
  'dolphin',
  'orchard',
  'lantern',
  'feather',
  'harvest',
  'bridge',
];

export const DEFAULT_WORDS_TEXT = DEFAULT_SPELLING_WORDS.join('\n');

export interface ParsedWordList {
  words: string[];
  totalNonEmpty: number;
  overflowCount: number;
}

/**
 * Parse newline-separated spelling words, trimming whitespace, dropping blank lines,
 * capping individual word length for clean print geometry, and limiting to 16 words.
 */
export function parseWordList(rawText: string): ParsedWordList {
  const cleanedLines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\s+/g, ' '))
    .filter((line) => line.length > 0)
    .map((line) => line.slice(0, MAX_WORD_LENGTH));

  const words = cleanedLines.slice(0, MAX_SPELLING_WORDS);
  const overflowCount = Math.max(0, cleanedLines.length - MAX_SPELLING_WORDS);

  return {
    words,
    totalNonEmpty: cleanedLines.length,
    overflowCount,
  };
}

/**
 * Deterministic 32-bit FNV-1a string hash for stable letter shuffling.
 */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Mulberry32 deterministic PRNG seeded from an unsigned 32-bit integer.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministically shuffle a single token so it never matches the original
 * whenever at least two distinct characters exist.
 */
function scrambleSingleToken(token: string, seedBase: number): string {
  const chars = Array.from(token);
  if (chars.length <= 1) {
    return token;
  }

  const normalizedOriginal = token.toLowerCase();
  const distinctLower = new Set(chars.map((ch) => ch.toLowerCase()));
  if (distinctLower.size <= 1) {
    return token;
  }

  // Try deterministic Fisher-Yates passes with incrementing seeds
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const next = [...chars];
    const rand = createSeededRandom((seedBase + attempt * 2654435761) >>> 0);
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
    }
    const candidate = next.join('');
    if (candidate.toLowerCase() !== normalizedOriginal) {
      return candidate;
    }
  }

  // Deterministic rotation fallback
  for (let shift = 1; shift < chars.length; shift += 1) {
    const rotated = [...chars.slice(shift), ...chars.slice(0, shift)].join('');
    if (rotated.toLowerCase() !== normalizedOriginal) {
      return rotated;
    }
  }

  // Guaranteed adjacent swap fallback for 2+ distinct characters
  const swapped = [...chars];
  for (let i = 0; i < swapped.length - 1; i += 1) {
    if (swapped[i].toLowerCase() !== swapped[i + 1].toLowerCase()) {
      const tmp = swapped[i];
      swapped[i] = swapped[i + 1];
      swapped[i + 1] = tmp;
      break;
    }
  }
  return swapped.join('');
}

/**
 * Deterministically scramble a spelling word (preserving spaces/hyphens in multi-part terms)
 * so the output is repeatable across renders and never matches the original word.
 */
export function scrambleSpellingWord(word: string, index: number): string {
  const parts = word.split(/([\s-]+)/);
  const seedBase = hashString(`${word.toLowerCase()}#${index}`);

  const scrambledParts = parts.map((part, partIdx) => {
    if (/^[\s-]+$/.test(part) || part.length === 0) {
      return part;
    }
    return scrambleSingleToken(part, (seedBase + partIdx * 1013904223) >>> 0);
  });

  const combined = scrambledParts.join('');
  if (combined.toLowerCase() === word.toLowerCase()) {
    return scrambleSingleToken(word, (seedBase + 99991) >>> 0);
  }
  return combined;
}

/**
 * Split words into fixed-size flashcard pages (8 cards per page for 2x4 grid).
 */
export function paginateFlashcards(words: string[]): string[][] {
  if (words.length === 0) {
    return [[]];
  }
  const pages: string[][] = [];
  for (let i = 0; i < words.length; i += FLASHCARDS_PER_PAGE) {
    pages.push(words.slice(i, i + FLASHCARDS_PER_PAGE));
  }
  return pages;
}

/**
 * Compute an appropriate SVG font size so long words fit cleanly inside a given point width.
 */
export function fitWordFontSize(
  text: string,
  maxWidthPt: number,
  maxFontSizePt: number,
  minFontSizePt: number,
  avgCharWidthFactor = 0.56,
  extraLetterSpacingPt = 0
): number {
  const length = Math.max(1, text.length);
  const estimatedAtMax =
    length * maxFontSizePt * avgCharWidthFactor +
    Math.max(0, length - 1) * extraLetterSpacingPt;
  if (estimatedAtMax <= maxWidthPt) {
    return maxFontSizePt;
  }
  const availableForGlyphs = Math.max(
    12,
    maxWidthPt - Math.max(0, length - 1) * extraLetterSpacingPt
  );
  const fitted = availableForGlyphs / (length * avgCharWidthFactor);
  return Math.max(minFontSizePt, Math.min(maxFontSizePt, Math.floor(fitted * 10) / 10));
}
