/**
 * The 33 letters of the Russian alphabet.
 * - name: the letter's Russian name; translit: the app's Latin transliteration (lib/transliterate.js).
 * - sound: an English approximation; ipa: the main IPA value (as in Wiktionary's Russian pronunciation notes).
 * - example: one common word starting with (or, for ъ, ы, ь, containing) the letter. Every example
 *   headword, its stress and its meaning were checked against English Wiktionary (CC BY-SA 4.0)
 *   on 2026-12-12 (see scripts/run-tests.mjs for the data checks).
 * type: 'vowel' (hard-series vowel), 'soft-vowel' (iotated / softening vowel), 'consonant', 'sign'.
 * lookalike: looks like a Latin letter but sounds different ("false friends").
 */

const L = (upper, lower, name, translit, type, ipa, sound, example, extra = {}) => ({
  upper, lower, name, translit, type, ipa, sound, example: { stressed: example[0], en: example[1] }, ...extra,
});

export const ALPHABET = [
  L('А', 'а', 'а', 'a', 'vowel', 'a', '“a” as in father', ['а́дрес', 'address'], { tip: 'Unstressed о is also pronounced close to this sound.' }),
  L('Б', 'б', 'бэ', 'b', 'consonant', 'b', '“b” as in bat', ['банк', 'bank'], { tip: 'At the end of a word it sounds like “p”.' }),
  L('В', 'в', 'вэ', 'v', 'consonant', 'v', '“v” as in van', ['вода́', 'water'], { lookalike: 'B', tip: 'Looks like Latin B but sounds like “v”. At the end of a word it sounds like “f”.' }),
  L('Г', 'г', 'гэ', 'g', 'consonant', 'ɡ', '“g” as in go', ['го́род', 'city, town'], { tip: 'At the end of a word it sounds like “k”.' }),
  L('Д', 'д', 'дэ', 'd', 'consonant', 'd', '“d” as in dog', ['дом', 'house'], { tip: 'At the end of a word it sounds like “t”.' }),
  L('Е', 'е', 'е', 'ye / e', 'soft-vowel', 'je', '“ye” as in yes', ['е́хать', 'to go (by vehicle)'], { tip: 'At the start of a word or after a vowel it is “ye”; after a consonant it softens the consonant and sounds like “e”.' }),
  L('Ё', 'ё', 'ё', 'yo', 'soft-vowel', 'jo', '“yo” as in yonder', ['ёлка', 'spruce tree'], { tip: 'Always stressed. Often printed as е; the two dots are added in learner texts.' }),
  L('Ж', 'ж', 'жэ', 'zh', 'consonant', 'ʐ', '“s” in pleasure', ['журна́л', 'magazine'], { tip: 'Always hard. At the end of a word it sounds like “sh”.' }),
  L('З', 'з', 'зэ', 'z', 'consonant', 'z', '“z” as in zoo', ['за́втра', 'tomorrow'], { lookalike: '3', tip: 'Looks like the number 3.' }),
  L('И', 'и', 'и', 'i', 'soft-vowel', 'i', '“ee” as in meet', ['и́мя', 'name'], { tip: 'Softens the consonant before it.' }),
  L('Й', 'й', 'и кра́ткое', 'y', 'consonant', 'j', '“y” as in boy', ['йо́гурт', 'yoghurt'], { tip: 'Name means “short i”. A semivowel: it never forms a syllable on its own.' }),
  L('К', 'к', 'ка', 'k', 'consonant', 'k', '“k” as in kite', ['ко́фе', 'coffee']),
  L('Л', 'л', 'эль', 'l', 'consonant', 'ɫ', '“l” as in full', ['ла́мпа', 'lamp'], { tip: 'Hard л is a dark “l”; before е, ё, и, ю, я, ь it is soft, as in “million”.' }),
  L('М', 'м', 'эм', 'm', 'consonant', 'm', '“m” as in map', ['метро́', 'metro, subway']),
  L('Н', 'н', 'эн', 'n', 'consonant', 'n', '“n” as in no', ['нет', 'no'], { lookalike: 'H', tip: 'Looks like Latin H but sounds like “n”.' }),
  L('О', 'о', 'о', 'o', 'vowel', 'o', '“o” as in more (when stressed)', ['окно́', 'window'], { tip: 'Only stressed о sounds like “o”. Unstressed, it sounds like “a”: окно́ ≈ “akno”.' }),
  L('П', 'п', 'пэ', 'p', 'consonant', 'p', '“p” as in pen', ['па́спорт', 'passport']),
  L('Р', 'р', 'эр', 'r', 'consonant', 'r', 'rolled “r”', ['рабо́та', 'work, job'], { lookalike: 'P', tip: 'Looks like Latin P but is a rolled “r”.' }),
  L('С', 'с', 'эс', 's', 'consonant', 's', '“s” as in sun', ['сок', 'juice'], { lookalike: 'C', tip: 'Looks like Latin C but always sounds like “s”.' }),
  L('Т', 'т', 'тэ', 't', 'consonant', 't', '“t” as in top', ['такси́', 'taxi']),
  L('У', 'у', 'у', 'u', 'vowel', 'u', '“oo” as in food', ['у́тро', 'morning'], { lookalike: 'y', tip: 'Looks like Latin y but sounds like “oo”.' }),
  L('Ф', 'ф', 'эф', 'f', 'consonant', 'f', '“f” as in fan', ['фо́то', 'photo']),
  L('Х', 'х', 'ха', 'kh', 'consonant', 'x', '“ch” as in Scottish loch', ['хлеб', 'bread'], { lookalike: 'X', tip: 'Looks like Latin X but is a breathy “kh”.' }),
  L('Ц', 'ц', 'цэ', 'ts', 'consonant', 't͡s', '“ts” as in cats', ['центр', 'centre'], { tip: 'Always hard.' }),
  L('Ч', 'ч', 'че', 'ch', 'consonant', 't͡ɕ', '“ch” as in chair', ['чай', 'tea'], { tip: 'Always soft.' }),
  L('Ш', 'ш', 'ша', 'sh', 'consonant', 'ʂ', '“sh” as in shop', ['шко́ла', 'school'], { tip: 'Always hard: a deeper “sh”.' }),
  L('Щ', 'щ', 'ща', 'shch', 'consonant', 'ɕː', 'long soft “sh”, as in fresh sheets', ['щи', 'shchi (cabbage soup)'], { tip: 'Always soft and longer than ш.' }),
  L('Ъ', 'ъ', 'твёрдый знак', '—', 'sign', '—', 'no sound of its own (hard sign)', ['подъе́зд', 'entrance (of a building)'], { tip: 'Separates a consonant from a following е, ё, ю or я, so the “y” sound is heard: подъе́зд = pod-yezd. Never starts a word.' }),
  L('Ы', 'ы', 'ы', 'y', 'vowel', 'ɨ', 'like “i” in “bit”, said with the tongue pulled back', ['сыр', 'cheese'], { tip: 'No English equivalent. Russian words do not begin with ы.' }),
  L('Ь', 'ь', 'мя́гкий знак', '—', 'sign', 'ʲ', 'no sound of its own (soft sign)', ['соль', 'salt'], { tip: 'Makes the consonant before it soft: compare сол- with соль. Never starts a word.' }),
  L('Э', 'э', 'э', 'e', 'vowel', 'e', '“e” as in met', ['э́то', 'this, that, it']),
  L('Ю', 'ю', 'ю', 'yu', 'soft-vowel', 'ju', '“yu” as in you', ['ю́бка', 'skirt']),
  L('Я', 'я', 'я', 'ya', 'soft-vowel', 'ja', '“ya” as in yard', ['я́блоко', 'apple'], { tip: 'Also the word я, “I”.' }),
];

export const LETTER_TYPES = {
  vowel: { label: 'Vowel', description: 'Hard-series vowels: а, о, у, ы, э. They leave the consonant before them hard.' },
  'soft-vowel': { label: 'Soft vowel', description: 'я, ё, ю, е, и soften the consonant before them; at the start of a word, я, ё, ю, е begin with a “y” sound.' },
  consonant: { label: 'Consonant', description: 'Most consonants come in hard and soft versions; voiced consonants (б, в, г, д, ж, з) sound voiceless at the end of a word.' },
  sign: { label: 'Sign', description: 'ъ and ь have no sound of their own. They change how the letters around them are pronounced.' },
};
