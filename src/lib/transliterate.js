/**
 * Russian → Latin transliteration for English-speaking learners.
 * A simple, readable scheme (close to common travel-guide usage):
 *   Здравствуйте → Zdravstvuyte, Пожалуйста → Pozhaluysta, Сколько → Skolko
 * The soft and hard signs are dropped; е is written "ye" at the start of a word
 * or after a vowel/sign (as it is pronounced there).
 */
const MAP = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh',
  щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};
const VOWELS_AND_SIGNS = new Set('аеёиоуыэюяъь'.split(''));

export const STRESS_MARK = '́';

export function stripStress(text = '') {
  return text.replace(/́/g, '');
}

export function transliterate(input = '') {
  const text = stripStress(input);
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const lower = ch.toLowerCase();
    if (!(lower in MAP)) {
      out += ch;
      continue;
    }
    let latin = MAP[lower];
    if (lower === 'е') {
      const prev = text[i - 1]?.toLowerCase();
      const wordStart = !prev || !/[а-яё]/.test(prev);
      if (wordStart || VOWELS_AND_SIGNS.has(prev)) latin = 'ye';
    }
    if (ch !== lower && latin) {
      // Uppercase source letter: capitalise the first Latin letter only.
      latin = latin[0].toUpperCase() + latin.slice(1);
    }
    out += latin;
  }
  return out;
}

/** Text suitable for speech synthesis: no stress marks, no gender hints like "(а)", no ellipses. */
export function speechText(text = '') {
  return stripStress(text)
    .replace(/\((а|а\.)\)/g, '')
    .replace(/…/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
