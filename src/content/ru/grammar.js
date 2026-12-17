/**
 * Grammar lessons: short explanations, tables and multiple-choice exercises.
 *
 * Sources:
 *  - Example sentences are Tatoeba sentences (ids into tatoeba.js), quoted exactly, CC BY 2.0 FR.
 *  - Noun/adjective forms in tables and answer options come from declensions.js (Wiktionary, CC BY-SA 4.0).
 *  - Personal pronoun forms were checked against Wiktionary's pronoun declension tables.
 *  - Explanations are written for RusStudy (self-checked) and summarise the standard rules described in
 *    Wiktionary's Russian grammar appendices and the University of Chicago CEERES Russian resources.
 * Exercise format: { ru, hint?, options: [correct, ...wrong], explain, source? } (options are shuffled at runtime).
 */
import { nouns, adjectives } from './declensions.js';

const N = (word, c, number = 'singular') => nouns[word][number][c];
const A = (word, gender, c) => adjectives[word][gender][c].split(' / ')[0];

export const CASES = [
  { id: 'nom', name: 'Nominative', ru: 'имени́тельный', questions: 'кто? что?', short: 'subject' },
  { id: 'gen', name: 'Genitive', ru: 'роди́тельный', questions: 'кого́? чего́?', short: 'of, absence, after у / без' },
  { id: 'dat', name: 'Dative', ru: 'да́тельный', questions: 'кому́? чему́?', short: 'to / for someone' },
  { id: 'acc', name: 'Accusative', ru: 'вини́тельный', questions: 'кого́? что? куда́?', short: 'direct object, direction' },
  { id: 'ins', name: 'Instrumental', ru: 'твори́тельный', questions: 'кем? чем?', short: 'with, by means of' },
  { id: 'pre', name: 'Prepositional', ru: 'предло́жный', questions: 'о ком? о чём? где?', short: 'location, about' },
];

export const PRONOUNS = {
  head: ['Case', 'я', 'ты', 'он', 'она́', 'мы', 'вы', 'они́'],
  rows: [
    ['Nominative', 'я', 'ты', 'он', 'она́', 'мы', 'вы', 'они́'],
    ['Genitive', 'меня́', 'тебя́', 'его́', 'её', 'нас', 'вас', 'их'],
    ['Dative', 'мне', 'тебе́', 'ему́', 'ей', 'нам', 'вам', 'им'],
    ['Accusative', 'меня́', 'тебя́', 'его́', 'её', 'нас', 'вас', 'их'],
    ['Instrumental', 'мной', 'тобо́й', 'им', 'ей', 'на́ми', 'ва́ми', 'и́ми'],
    ['Prepositional', 'мне', 'тебе́', 'нём', 'ней', 'нас', 'вас', 'них'],
  ],
};

/** Singular/plural table for model nouns, built from Wiktionary forms. */
function nounTable(words, number = 'singular') {
  return {
    head: ['Case', ...words.map((w) => nouns[w].lemma)],
    rows: CASES.map((c) => [c.name, ...words.map((w) => nouns[w][number]?.[c.id] || '—')]),
  };
}

function caseRow(caseId, words) {
  return {
    head: ['Noun', 'Nominative', CASES.find((c) => c.id === caseId).name],
    rows: words.map((w) => [`${nouns[w].lemma} (${nouns[w].gender})`, N(w, 'nom'), N(w, caseId)]),
  };
}

const GENDER_LABEL = { m: 'masculine', f: 'feminine', n: 'neuter' };

/* --------------------------------------------------------------------------------------------- */

export const GRAMMAR_LESSONS = [
  {
    id: 'sentences',
    title: 'Building simple sentences',
    titleRu: 'Простое предложение',
    level: 'A1',
    summary: 'No “to be” in the present, flexible word order, questions and negation.',
    sections: [
      {
        heading: 'No “to be” in the present tense',
        body: [
          'In the present tense Russian normally leaves out “am / is / are”. Two words side by side make a full sentence.',
          'In writing, a dash (—) often stands where English has “is” between two nouns or a noun and an infinitive.',
        ],
        examples: [2568210, 13950851, 12940642, 11808531],
      },
      {
        heading: 'Word order',
        body: [
          'The basic order is the same as in English: subject – verb – object. Because case endings show who does what, the order is flexible; new or important information tends to come at the end.',
        ],
        examples: [6202276, 3304341, 11120162, 5112730],
      },
      {
        heading: 'Questions',
        body: [
          'A yes/no question uses the same words as a statement. In speech the voice rises on the key word; in writing you add “?”.',
          'Question words such as где (where), что (what) and ско́лько (how much) usually start the question.',
        ],
        examples: [13044183, 5365864, 12471862, 861993],
      },
      {
        heading: 'Negation with не',
        body: ['Put не directly before the word you negate, usually the verb.'],
        examples: [5271706, 2094506],
      },
    ],
    exercises: [
      { prompt: 'How do you say “I am a student”?', options: ['Я студент.', 'Я есть студент.', 'Я быть студент.', 'Студент я быть.'], explain: 'In the present tense “to be” is left out: Я студент.', source: 2568210 },
      { prompt: 'How do you say “I don’t speak Russian”?', options: ['Я не говорю по-русски.', 'Я говорю по-русски не.', 'Я нет говорю по-русски.', 'Не говорю я по-русски нет.'], explain: 'не goes directly before the verb it negates.', source: 5271706 },
      { prompt: 'Choose the question word.', ru: 'Извините, ___ метро?', hint: 'where', options: ['где', 'что', 'сколько', 'кто'], explain: 'где = where (location).', source: 5365864 },
      { prompt: 'In speech, what turns “Вы знаете, где вокзал.” into a question?', options: ['Rising intonation (and “?” in writing)', 'Adding есть before the verb', 'Putting the verb in the past tense', 'Adding не before the verb'], explain: 'Yes/no questions keep the same words; only the intonation changes.', source: 13044183 },
      { prompt: 'Which sentence means “What will you be doing at the weekend?”', options: ['Что делаете в выходные?', 'Где вокзал?', 'Сколько стоит?', 'В выходные я дома.'], explain: 'что = what, делаете = you do (вы form), в выходные = at the weekend.', source: 12471862 },
    ],
  },

  {
    id: 'nouns',
    title: 'Nouns: gender and plural',
    titleRu: 'Существительное: род и число',
    level: 'A1',
    summary: 'Every noun is masculine, feminine or neuter, and you can usually tell from its ending.',
    sections: [
      {
        heading: 'Three genders',
        body: [
          'Look at the last letter of the dictionary form (nominative singular):',
          'Masculine: a consonant or -й — биле́т, брат, по́езд, авто́бус, язы́к.',
          'Feminine: -а or -я — кни́га, ма́ма, пое́здка, компа́ния, Москва́.',
          'Neuter: -о or -е — мо́ре, молоко́; also the few nouns in -мя, such as вре́мя (time).',
          'Nouns ending in -ь can be masculine or feminine (соль, salt, is feminine): learn the gender with the word.',
        ],
        examples: [13950851, 12940642],
      },
      {
        heading: 'Making the plural',
        body: [
          'Masculine and feminine nouns usually take -ы: биле́т → биле́ты, авто́бус → авто́бусы.',
          'After г, к, х, ж, ш, ч, щ and after soft consonants write -и: кни́га → кни́ги, пое́здка → пое́здки, компа́ния → компа́нии.',
          'Neuter nouns take -а / -я: мо́ре → моря́. Some masculine nouns take a stressed -а: по́езд → поезда́. Watch for irregular plurals such as брат → бра́тья and вре́мя → времена́.',
        ],
        table: {
          head: ['Singular', 'Plural', 'Gender'],
          rows: ['билет', 'автобус', 'книга', 'поездка', 'компания', 'море', 'поезд', 'брат', 'время'].map((w) => [N(w, 'nom'), N(w, 'nom', 'plural'), GENDER_LABEL[nouns[w].gender]]),
        },
        examples: [1400885],
      },
    ],
    exercises: [
      ...['книга', 'билет', 'море', 'время', 'поездка', 'автобус'].map((w) => ({
        prompt: 'What gender is this noun?',
        ru: nouns[w].lemma,
        options: [GENDER_LABEL[nouns[w].gender], ...Object.values(GENDER_LABEL).filter((g) => g !== GENDER_LABEL[nouns[w].gender])],
        explain: w === 'время' ? 'Nouns in -мя are neuter.' : `Ending ${nouns[w].lemma.slice(-1)} → ${GENDER_LABEL[nouns[w].gender]}.`,
      })),
      ...['билет', 'книга', 'компания', 'поезд'].map((w) => ({
        prompt: 'Choose the plural (nominative).',
        ru: nouns[w].lemma,
        options: [N(w, 'nom', 'plural'), N(w, 'gen', 'plural'), N(w, 'pre', 'plural'), N(w, 'gen')].filter((v, i, arr) => arr.indexOf(v) === i),
        explain: `${nouns[w].lemma} → ${N(w, 'nom', 'plural')}.`,
      })),
    ],
  },

  {
    id: 'pronouns',
    title: 'Pronouns',
    titleRu: 'Местоимения',
    level: 'A1',
    summary: 'я, ты, вы… change their form by case, and мой agrees with its noun.',
    sections: [
      {
        heading: 'Personal pronouns',
        body: [
          'я (I), ты (you, informal), он (he), она́ (she), оно́ (it), мы (we), вы (you: plural or polite), они́ (they).',
          'Use ты with friends, family and children; use вы with strangers, older people and in shops.',
        ],
        examples: [5411, 13044183],
      },
      {
        heading: 'Pronouns change by case',
        body: [
          'Like nouns, pronouns have six case forms. After a preposition, его́, её, их and the other он / она / они forms gain н-: у него́, у неё, у них.',
        ],
        table: PRONOUNS,
        examples: [13993978, 13715429, 9131166],
      },
      {
        heading: 'Possessive мой (my)',
        body: ['мой agrees with the noun it describes: мой брат (m), моя́ ма́ма (f), моё (n), мои́ (plural). твой (your) and наш (our) work the same way.'],
        table: {
          head: ['', 'Masculine', 'Feminine', 'Neuter', 'Plural'],
          rows: [['Nominative', A('мой', 'm', 'nom'), A('мой', 'f', 'nom'), A('мой', 'n', 'nom'), A('мой', 'pl', 'nom')]],
        },
        examples: [13950851, 12940642, 13208385],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct pronoun (я).', ru: '___ зовут Адам.', options: ['Меня', 'Мне', 'Я', 'Мной'], explain: 'Меня зовут… literally “(they) call me…”: меня is accusative.', source: 13993978 },
      { prompt: 'Choose the correct pronoun (я).', ru: 'У ___ есть рюкзак.', options: ['меня', 'мне', 'я', 'мной'], explain: 'у takes the genitive: у меня есть… = I have…', source: 13715429 },
      { prompt: 'Choose the correct pronoun (я).', ru: '___ нравится читать книги.', options: ['Мне', 'Меня', 'Я', 'Мной'], explain: 'With нравиться the person who likes something is in the dative: мне.', source: 1400885 },
      { prompt: 'Choose the correct form of мой.', ru: '___ мама здесь.', options: [A('мой', 'f', 'nom'), A('мой', 'm', 'nom'), A('мой', 'n', 'nom'), A('мой', 'pl', 'nom')], explain: 'ма́ма is feminine, so моя́.', source: 12940642 },
      { prompt: 'Choose the correct form of мой.', ru: '___ брат дома.', options: [A('мой', 'm', 'nom'), A('мой', 'f', 'nom'), A('мой', 'n', 'nom'), A('мой', 'pl', 'nom')], explain: 'брат is masculine, so мой.', source: 13950851 },
    ],
  },

  {
    id: 'adjectives',
    title: 'Adjectives',
    titleRu: 'Прилагательные',
    level: 'A2',
    summary: 'Adjectives agree with their noun in gender, number and case.',
    sections: [
      {
        heading: 'Agreement',
        body: [
          'An adjective takes the gender, number and case of its noun. In the nominative: -ый / -ий / -ой (m), -ая / -яя (f), -ое / -ее (n), -ые / -ие (plural).',
          'Spelling rule: after г, к, х, ж, ш, ч, щ write и, not ы: ру́сский, ру́сские. If the ending is stressed, the masculine ends in -о́й: молодо́й, небольшо́й.',
        ],
        table: {
          head: ['', 'Masculine', 'Feminine', 'Neuter', 'Plural'],
          rows: ['иностранный', 'русский', 'молодой'].map((w) => [adjectives[w].lemma, A(w, 'm', 'nom'), A(w, 'f', 'nom'), A(w, 'n', 'nom'), A(w, 'pl', 'nom')]),
        },
        examples: [5781696, 6554664],
      },
      {
        heading: 'Agreement in every case',
        body: ['The adjective changes together with the noun: в небольшо́й компа́нии (prepositional, feminine), ка́ждый день (accusative, masculine), был молоды́м (instrumental).'],
        examples: [13884901, 13983275, 4053644],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of ру́сский.', ru: 'Я изучаю ___ язык.', options: ['ру́сский', 'ру́сская', 'ру́сское', 'ру́сские'], explain: 'язы́к is masculine; inanimate accusative = nominative: ру́сский язы́к.', source: 5781696 },
      { prompt: 'Choose the correct form of небольшо́й.', ru: 'Я работаю в ___ компании.', options: [A('небольшой', 'f', 'pre'), A('небольшой', 'm', 'pre'), A('небольшой', 'm', 'gen'), A('небольшой', 'f', 'nom')], explain: 'компа́ния is feminine and в (location) takes the prepositional: в небольшо́й компа́нии.', source: 13884901 },
      { prompt: 'Choose the correct form of ка́ждый.', ru: 'Я читаю ___ день.', options: [A('каждый', 'm', 'acc'), A('каждый', 'f', 'nom'), A('каждый', 'n', 'nom'), A('каждый', 'pl', 'nom')], explain: 'день is masculine: ка́ждый день (accusative of time).', source: 13983275 },
      { prompt: 'Choose the correct form of иностра́нный.', ru: 'Важно, чтобы вы выучили ___ язык.', options: [A('иностранный', 'm', 'acc'), A('иностранный', 'f', 'acc'), A('иностранный', 'n', 'acc'), A('иностранный', 'pl', 'nom')], explain: 'Masculine inanimate accusative = nominative: иностра́нный язы́к.', source: 6554664 },
      { prompt: 'Choose the correct form of молодо́й.', ru: 'Он изучал русский, когда был ___.', options: [A('молодой', 'm', 'ins'), A('молодой', 'm', 'gen'), A('молодой', 'm', 'dat'), A('молодой', 'pl', 'gen')], explain: 'After был (was) the description is often in the instrumental: молоды́м.', source: 4053644 },
    ],
  },

  {
    id: 'case-nom',
    title: 'Nominative case',
    titleRu: 'Именительный падеж',
    level: 'A1',
    caseId: 'nom',
    summary: 'The dictionary form: the subject of the sentence.',
    sections: [
      {
        heading: 'Questions: кто? что? (who? what?)',
        body: [
          'The nominative is the form you find in the dictionary. It marks the subject: the person or thing that does the action or is described.',
          'It is also used after э́то (this is): Э́то мой дом.',
        ],
        examples: [13950851, 12551131, 13208385],
      },
    ],
    exercises: [
      { prompt: 'Which word is in the nominative case (the subject)?', ru: 'Я пью чай.', options: ['Я', 'пью', 'чай'],explain: 'Я is the subject. чай is the direct object (accusative, which looks the same as the nominative for this noun).', source: 6202276 },
      { prompt: 'Which noun is the subject?', ru: 'Чтобы выучить язык, нужно время.', options: ['время', 'язык', 'выучить', 'нужно'], explain: 'Literally “time is needed”: вре́мя is the subject (nominative).', source: 12551131 },
      { prompt: 'Choose the correct form of ма́ма.', ru: 'Моя ___ здесь.', options: [N('мама', 'nom'), N('мама', 'acc'), N('мама', 'dat'), N('мама', 'ins')], explain: 'ма́ма is the subject, so it stays in the nominative.', source: 12940642 },
      { prompt: 'Choose the correct form of брат.', ru: 'Мой ___ дома.', options: [N('брат', 'nom'), N('брат', 'gen'), N('брат', 'dat'), N('брат', 'ins')], explain: 'брат is the subject: nominative.', source: 13950851 },
    ],
  },

  {
    id: 'case-gen',
    title: 'Genitive case',
    titleRu: 'Родительный падеж',
    level: 'A2',
    caseId: 'gen',
    summary: '“Of”, possession with у, absence with нет, and after без.',
    sections: [
      {
        heading: 'Questions: кого́? чего́?',
        body: [
          'Main uses: “of” (possession, part of something), after у in “у меня есть” (I have), after нет (there is no), after без (without) and after quantity words such as ско́лько.',
          'Typical singular endings: masculine and neuter -а / -я (биле́та, мо́ря), feminine -ы / -и (ма́мы, кни́ги).',
        ],
        table: caseRow('gen', ['билет', 'море', 'книга', 'молоко', 'время']),
        examples: [13715429, 1431177, 1585975],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of вре́мя.', ru: 'У меня нет ___.', options: [N('время', 'gen'), N('время', 'nom'), N('время', 'ins'), N('время', 'gen', 'plural')], explain: 'нет (there is no) takes the genitive: нет вре́мени.', source: 1431177 },
      { prompt: 'Choose the correct form of молоко́.', ru: 'Он пьёт чай без ___.', options: [N('молоко', 'gen'), N('молоко', 'nom'), N('молоко', 'ins'), N('молоко', 'pre')], explain: 'без (without) takes the genitive: без молока́.', source: 1585975 },
      { prompt: 'Choose the correct pronoun (я).', ru: 'У ___ есть рюкзак.', options: ['меня', 'мне', 'я', 'мной'], explain: 'у takes the genitive: у меня.', source: 13715429 },
      { prompt: 'Which case follows the preposition у?', options: ['Genitive', 'Dative', 'Instrumental', 'Prepositional'], explain: 'у + genitive: у меня, у бра́та.' },
    ],
  },

  {
    id: 'case-dat',
    title: 'Dative case',
    titleRu: 'Дательный падеж',
    level: 'A2',
    caseId: 'dat',
    summary: 'To or for someone; the person who likes something.',
    sections: [
      {
        heading: 'Questions: кому́? чему́?',
        body: [
          'The dative marks the person something is given, written or said to (the indirect object). It is also used for the person who likes something (мне нра́вится…) and who needs something (мне ну́жно…).',
          'Typical singular endings: masculine and neuter -у / -ю (бра́ту, мо́рю), feminine -е (ма́ме, кни́ге).',
        ],
        table: caseRow('dat', ['брат', 'море', 'мама', 'книга']),
        examples: [13717727, 9131166, 1400885],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of ма́ма.', ru: 'Я пишу письмо ___.', options: [N('мама', 'dat'), N('мама', 'acc'), N('мама', 'gen'), N('мама', 'ins')], explain: 'To whom? кому́? → dative: ма́ме.', source: 13717727 },
      { prompt: 'Choose the correct pronoun (я).', ru: '___ нравится изучать русский язык.', options: ['Мне', 'Меня', 'Я', 'Мной'], explain: 'The person who likes something is in the dative: мне нра́вится.', source: 9131166 },
      { prompt: 'In “Мне нравится читать книги”, what does мне show?', options: ['the person who likes something', 'the thing that is liked', 'the place', 'the time'], explain: 'Literally “reading books is pleasing to me”.', source: 1400885 },
    ],
  },

  {
    id: 'case-acc',
    title: 'Accusative case',
    titleRu: 'Винительный падеж',
    level: 'A1',
    caseId: 'acc',
    summary: 'The direct object, and direction after в / на.',
    sections: [
      {
        heading: 'Questions: кого́? что? куда́? (whom? what? where to?)',
        body: [
          'The accusative marks the direct object: the thing you buy, read, watch.',
          'Feminine -а / -я becomes -у / -ю (кни́га → кни́гу). Inanimate masculine and neuter nouns do not change (биле́т, мо́ре). Animate masculine nouns look like the genitive (бра́та).',
          'After в and на it shows direction (where to?): Мы е́дем на мо́ре. It is also used for time expressions such as ка́ждый день.',
        ],
        table: caseRow('acc', ['книга', 'мама', 'билет', 'брат', 'море']),
        examples: [3304341, 6023050, 6592315, 13661975],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of кни́га.', ru: 'Я прочитал эту ___.', options: [N('книга', 'acc'), N('книга', 'nom'), N('книга', 'pre'), N('книга', 'ins')], explain: 'Direct object, feminine: кни́га → кни́гу.', source: 6023050 },
      { prompt: 'Choose the correct form of биле́т.', ru: 'Я купил ___.', options: [N('билет', 'acc'), N('билет', 'gen'), N('билет', 'pre'), N('билет', 'ins')], explain: 'Inanimate masculine: the accusative looks like the nominative.', source: 3304341 },
      { prompt: 'Choose the correct form of по́езд.', ru: 'Мы опоздали на ___.', options: [N('поезд', 'acc'), N('поезд', 'gen'), N('поезд', 'pre'), N('поезд', 'ins')], explain: 'опозда́ть на + accusative: опозда́ли на по́езд (missed the train).', source: 13922103 },
      { prompt: 'Choose the correct form of мо́ре.', ru: 'Мы едем на ___.', options: [N('море', 'acc'), N('море', 'gen'), N('море', 'dat'), N('море', 'ins')], explain: 'Direction (where to?) after на → accusative.', source: 6592315 },
    ],
  },

  {
    id: 'case-ins',
    title: 'Instrumental case',
    titleRu: 'Творительный падеж',
    level: 'A2',
    caseId: 'ins',
    summary: '“With”, “by means of”, and jobs or states after быть and рабо́тать.',
    sections: [
      {
        heading: 'Questions: кем? чем? (by whom? with what?)',
        body: [
          'Main uses: after с meaning “with” (кофе с молоко́м, с бра́том); the tool or means; the job after рабо́тать (рабо́таю по́варом); a description after был / бу́ду (был молоды́м).',
          'Typical singular endings: masculine and neuter -ом / -ем (бра́том, мо́рем, молоко́м), feminine -ой / -ей (ма́мой, компа́нией).',
        ],
        table: caseRow('ins', ['брат', 'молоко', 'море', 'мама', 'компания']),
        examples: [1881211, 12632316, 13443233, 4053644],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of молоко́.', ru: 'Два кофе с ___, пожалуйста.', options: [N('молоко', 'ins'), N('молоко', 'nom'), N('молоко', 'gen'), N('молоко', 'pre')], explain: 'с (with) takes the instrumental: с молоко́м.', source: 1881211 },
      { prompt: 'Choose the correct form of брат.', ru: 'Я пришёл с ___.', options: [N('брат', 'ins'), N('брат', 'nom'), N('брат', 'gen'), N('брат', 'dat')], explain: 'с (together with) + instrumental: с бра́том.', source: 12632316 },
      { prompt: 'Why is it молоды́м in “когда был молодым”?', options: ['After был a description is often instrumental', 'It follows the preposition с', 'It is the subject', 'It shows direction'], explain: 'A state in the past or future after быть is often in the instrumental.', source: 4053644 },
    ],
  },

  {
    id: 'case-pre',
    title: 'Prepositional case',
    titleRu: 'Предложный падеж',
    level: 'A1',
    caseId: 'pre',
    summary: 'Where something is (в / на), and what you talk or think about (о / об).',
    sections: [
      {
        heading: 'Questions: где? о ком? о чём? (where? about whom? about what?)',
        body: [
          'The prepositional case is always used after a preposition: в or на for location (where?), о / об for “about”, and на for transport (на авто́бусе, на по́езде).',
          'Most nouns end in -е (в Ло́ндоне, на авто́бусе, в Москве́). Feminine nouns in -ия and neuter nouns in -мя end in -и (в компа́нии, о вре́мени).',
          'о becomes об before a vowel sound: об э́той пое́здке.',
        ],
        table: caseRow('pre', ['автобус', 'поезд', 'Москва', 'поездка', 'компания', 'время']),
        examples: [13143024, 13482541, 3625871, 3253059, 11808531],
      },
    ],
    exercises: [
      { prompt: 'Choose the correct form of Москва́.', ru: 'Моя мечта — изучать русский в ___.', options: [N('Москва', 'pre'), N('Москва', 'nom'), N('Москва', 'acc'), N('Москва', 'gen')], explain: 'Location (where?) after в → prepositional: в Москве́.', source: 11808531 },
      { prompt: 'Choose the correct form of авто́бус.', ru: 'Мы поехали на ___.', options: [N('автобус', 'pre'), N('автобус', 'nom'), N('автобус', 'gen'), N('автобус', 'ins')], explain: 'Means of transport after на → prepositional: на авто́бусе.', source: 13482541 },
      { prompt: 'Choose the correct form of по́езд.', ru: 'На ___ дешевле.', options: [N('поезд', 'pre'), N('поезд', 'nom'), N('поезд', 'gen'), N('поезд', 'ins')], explain: 'на + prepositional for transport: на по́езде.', source: 3625871 },
      { prompt: 'Choose the correct form of пое́здка.', ru: 'Я давно мечтаю об этой ___.', options: [N('поездка', 'pre'), N('поездка', 'acc'), N('поездка', 'gen'), N('поездка', 'ins')], explain: 'об (about) + prepositional: об э́той пое́здке.', source: 3253059 },
      { prompt: 'Choose the correct form of компа́ния.', ru: 'Я работаю в небольшой ___.', options: [N('компания', 'pre'), N('компания', 'acc'), N('компания', 'nom'), N('компания', 'ins')], explain: 'Nouns in -ия end in -ии in the prepositional: в компа́нии.', source: 13884901 },
    ],
  },

  {
    id: 'prepositions',
    title: 'Prepositions and cases',
    titleRu: 'Предлоги',
    level: 'A2',
    summary: 'Each preposition takes a particular case. в and на take two, depending on meaning.',
    sections: [
      {
        heading: 'Which case after which preposition?',
        body: [
          'в / на + prepositional = location (where?): в Ло́ндоне, на по́езде. в / на + accusative = direction (where to?): в Каза́нь, на мо́ре.',
          'у + genitive = at someone’s, and “to have”: у меня есть. без + genitive = without.',
          'с + instrumental = with (together with). о / об + prepositional = about.',
        ],
        table: {
          head: ['Preposition', 'Meaning', 'Case', 'Example'],
          rows: [
            ['в', 'in (location)', 'Prepositional', 'в Лондоне'],
            ['в', 'into, to (direction)', 'Accusative', 'в Казань'],
            ['на', 'on, at; by (transport)', 'Prepositional', 'на автобусе'],
            ['на', 'onto, to (direction)', 'Accusative', 'на море'],
            ['у', 'at, by; “have”', 'Genitive', 'у меня'],
            ['без', 'without', 'Genitive', 'без молока'],
            ['с', 'with', 'Instrumental', 'с молоком'],
            ['о / об', 'about', 'Prepositional', 'об этой поездке'],
          ],
        },
        examples: [13143024, 13661975, 13715429, 1585975, 1881211, 3253059],
      },
    ],
    exercises: [
      { prompt: 'Choose the preposition.', ru: 'Я живу ___ Лондоне.', hint: 'in', options: ['в', 'на', 'у', 'с'], explain: 'в + prepositional = in (a city): в Ло́ндоне.', source: 13143024 },
      { prompt: 'Choose the preposition.', ru: 'Два кофе ___ молоком, пожалуйста.', hint: 'with', options: ['с', 'в', 'у', 'о'], explain: 'с + instrumental = with.', source: 1881211 },
      { prompt: 'Choose the preposition.', ru: '___ меня есть рюкзак.', hint: 'I have', options: ['У', 'В', 'С', 'О'], explain: 'у + genitive: у меня есть… = I have…', source: 13715429 },
      { prompt: 'Choose the preposition.', ru: 'Я давно мечтаю ___ этой поездке.', hint: 'about', options: ['об', 'у', 'с', 'без'], explain: 'о / об + prepositional = about; об before a vowel.', source: 3253059 },
      { prompt: 'Which case follows в when it means “into / to” (direction)?', options: ['Accusative', 'Prepositional', 'Genitive', 'Dative'], explain: 'Direction → accusative: Мы пое́хали в Каза́нь.', source: 13661975 },
    ],
  },
];

export const GRAMMAR_REFERENCES = [
  { name: 'Wiktionary: Russian declension and pronoun tables', url: 'https://en.wiktionary.org/wiki/Category:Russian_nouns', license: 'CC BY-SA 4.0' },
  { name: 'University of Chicago CEERES: Russian language resources', url: 'https://ceeres.uchicago.edu/russian-language-resources', license: 'Links to external resources' },
  { name: 'Tatoeba (example sentences)', url: 'https://tatoeba.org', license: 'CC BY 2.0 FR' },
];

export { nounTable };
