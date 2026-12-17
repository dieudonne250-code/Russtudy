/**
 * Verb reference data. Keys are the unstressed infinitive (used by vocabulary entries via `verb`).
 *
 * Conjugated forms (with stress) were taken from English Wiktionary's conjugation tables
 * (https://en.wiktionary.org, CC BY-SA 4.0) on 2026-12-12 by scripts that read the tables directly,
 * so no form was typed by hand. Stress marks are omitted on one-syllable forms.
 * Example sentences: `examples` are original RusStudy sentences; `tatoeba` lists ids of attributed
 * Tatoeba sentences (see tatoeba.js).
 *
 * Rules encoded here:
 *  - Imperfective verbs have a present tense; their future is compound (буду + infinitive),
 *    which is generated in code, not stored.
 *  - Perfective verbs have NO present tense. Their personal forms express the simple future
 *    and are stored in `future`.
 *  - быть is the exception: its future (бу́ду, бу́дешь…) is stored.
 *  - group: 'I' (first conjugation: -ешь/-ёшь, -ут/-ют), 'II' (second: -ишь, -ат/-ят), 'mixed' or 'irregular'.
 * Person order: я, ты, он/она/оно, мы, вы, они.
 */

export const PERSONS = ['я', 'ты', 'он / она / оно', 'мы', 'вы', 'они'];
export const BUDU = ['буду', 'будешь', 'будет', 'будем', 'будете', 'будут'];

export const VERB_SOURCE = { name: 'Wiktionary', url: 'https://en.wiktionary.org/wiki/', license: 'CC BY-SA 4.0' };

const verbs = {
  лететь: {
    infinitive: "лете́ть",
    en: "to fly (in one direction, now)",
    aspect: "imperfective",
    group: "II",
    pair: {
      infinitive: "полете́ть",
      aspect: "perfective"
    },
    present: [
      "лечу́",
      "лети́шь",
      "лети́т",
      "лети́м",
      "лети́те",
      "летя́т"
    ],
    past: {
      m: "лете́л",
      f: "лете́ла",
      n: "лете́ло",
      pl: "лете́ли"
    },
    imperative: [
      "лети́",
      "лети́те"
    ],
    note: "Verb of motion, one direction (unidirectional). The multidirectional partner is лета́ть.",
    examples: [
      {
        ru: "Завтра я лечу домой.",
        en: "Tomorrow I’m flying home."
      }
    ]
  },
  ехать: {
    infinitive: "е́хать",
    en: "to go, travel (by vehicle, in one direction)",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "пое́хать",
      aspect: "perfective"
    },
    present: [
      "е́ду",
      "е́дешь",
      "е́дет",
      "е́дем",
      "е́дете",
      "е́дут"
    ],
    past: {
      m: "е́хал",
      f: "е́хала",
      n: "е́хало",
      pl: "е́хали"
    },
    imperative: [
      "поезжа́й",
      "поезжа́йте"
    ],
    note: "Verb of motion (unidirectional). The imperative is formed from поезжа́ть.",
    examples: [
      {
        ru: "Мы едем на вокзал.",
        en: "We’re going to the station."
      }
    ]
  },
  идти: {
    infinitive: "идти́",
    en: "to go, walk (on foot, in one direction)",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "пойти́",
      aspect: "perfective"
    },
    present: [
      "иду́",
      "идёшь",
      "идёт",
      "идём",
      "идёте",
      "иду́т"
    ],
    past: {
      m: "шёл",
      f: "шла",
      n: "шло",
      pl: "шли"
    },
    imperative: [
      "иди́",
      "иди́те"
    ],
    note: "Verb of motion (unidirectional) with an irregular past tense. Also used for transport on a route: автобус идёт.",
    examples: [
      {
        ru: "Куда ты идёшь?",
        en: "Where are you going?"
      }
    ]
  },
  есть: {
    infinitive: "есть",
    en: "to eat",
    aspect: "imperfective",
    group: "irregular",
    pair: {
      infinitive: "съесть",
      aspect: "perfective"
    },
    present: [
      "ем",
      "ешь",
      "ест",
      "еди́м",
      "еди́те",
      "едя́т"
    ],
    past: {
      m: "ел",
      f: "е́ла",
      n: "е́ло",
      pl: "е́ли"
    },
    imperative: [
      "ешь",
      "е́шьте"
    ],
    note: "Irregular conjugation.",
    examples: [
      {
        ru: "Я не ем мясо.",
        en: "I don’t eat meat."
      }
    ]
  },
  пить: {
    infinitive: "пить",
    en: "to drink",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "вы́пить",
      aspect: "perfective"
    },
    present: [
      "пью",
      "пьёшь",
      "пьёт",
      "пьём",
      "пьёте",
      "пьют"
    ],
    past: {
      m: "пил",
      f: "пила́",
      n: "пи́ло",
      pl: "пи́ли"
    },
    imperative: [
      "пей",
      "пе́йте"
    ],
    examples: [
      {
        ru: "Что вы будете пить?",
        en: "What would you like to drink?"
      }
    ]
  },
  заказать: {
    infinitive: "заказа́ть",
    en: "to order (food, a taxi, a ticket)",
    aspect: "perfective",
    group: "I",
    pair: {
      infinitive: "зака́зывать",
      aspect: "imperfective"
    },
    future: [
      "закажу́",
      "зака́жешь",
      "зака́жет",
      "зака́жем",
      "зака́жете",
      "зака́жут"
    ],
    past: {
      m: "заказа́л",
      f: "заказа́ла",
      n: "заказа́ло",
      pl: "заказа́ли"
    },
    imperative: [
      "закажи́",
      "закажи́те"
    ],
    examples: [
      {
        ru: "Я закажу такси.",
        en: "I’ll order a taxi."
      }
    ]
  },
  жить: {
    infinitive: "жить",
    en: "to live; to stay",
    aspect: "imperfective",
    group: "I",
    pair: null,
    present: [
      "живу́",
      "живёшь",
      "живёт",
      "живём",
      "живёте",
      "живу́т"
    ],
    past: {
      m: "жил",
      f: "жила́",
      n: "жи́ло",
      pl: "жи́ли"
    },
    imperative: [
      "живи́",
      "живи́те"
    ],
    examples: [
      {
        ru: "Где вы живёте?",
        en: "Where do you live?"
      }
    ]
  },
  говорить: {
    infinitive: "говори́ть",
    en: "to speak, to talk",
    aspect: "imperfective",
    group: "II",
    pair: {
      infinitive: "сказа́ть",
      aspect: "perfective",
      note: "in the sense “to say”"
    },
    present: [
      "говорю́",
      "говори́шь",
      "говори́т",
      "говори́м",
      "говори́те",
      "говоря́т"
    ],
    past: {
      m: "говори́л",
      f: "говори́ла",
      n: "говори́ло",
      pl: "говори́ли"
    },
    imperative: [
      "говори́",
      "говори́те"
    ],
    examples: [
      {
        ru: "Вы говорите по-английски?",
        en: "Do you speak English?"
      }
    ]
  },
  понимать: {
    infinitive: "понима́ть",
    en: "to understand",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "поня́ть",
      aspect: "perfective"
    },
    present: [
      "понима́ю",
      "понима́ешь",
      "понима́ет",
      "понима́ем",
      "понима́ете",
      "понима́ют"
    ],
    past: {
      m: "понима́л",
      f: "понима́ла",
      n: "понима́ло",
      pl: "понима́ли"
    },
    imperative: [
      "понима́й",
      "понима́йте"
    ],
    examples: [
      {
        ru: "Я не понимаю.",
        en: "I don’t understand."
      }
    ]
  },
  знать: {
    infinitive: "знать",
    en: "to know",
    aspect: "imperfective",
    group: "I",
    pair: null,
    present: [
      "зна́ю",
      "зна́ешь",
      "зна́ет",
      "зна́ем",
      "зна́ете",
      "зна́ют"
    ],
    past: {
      m: "знал",
      f: "зна́ла",
      n: "зна́ло",
      pl: "зна́ли"
    },
    imperative: [
      "знай",
      "зна́йте"
    ],
    note: "No direct perfective partner; узна́ть (perfective) means “to find out”.",
    examples: [
      {
        ru: "Вы не знаете, где здесь аптека?",
        en: "Do you happen to know where the pharmacy is?"
      }
    ]
  },
  помочь: {
    infinitive: "помо́чь",
    en: "to help",
    aspect: "perfective",
    group: "I",
    pair: {
      infinitive: "помога́ть",
      aspect: "imperfective"
    },
    future: [
      "помогу́",
      "помо́жешь",
      "помо́жет",
      "помо́жем",
      "помо́жете",
      "помо́гут"
    ],
    past: {
      m: "помо́г",
      f: "помогла́",
      n: "помогло́",
      pl: "помогли́"
    },
    imperative: [
      "помоги́",
      "помоги́те"
    ],
    note: "Takes the dative case: помочь мне, помочь вам.",
    examples: [
      {
        ru: "Вы можете мне помочь?",
        en: "Can you help me?"
      }
    ]
  },
  хотеть: {
    infinitive: "хоте́ть",
    en: "to want",
    aspect: "imperfective",
    group: "mixed",
    pair: {
      infinitive: "захоте́ть",
      aspect: "perfective"
    },
    present: [
      "хочу́",
      "хо́чешь",
      "хо́чет",
      "хоти́м",
      "хоти́те",
      "хотя́т"
    ],
    past: {
      m: "хоте́л",
      f: "хоте́ла",
      n: "хоте́ло",
      pl: "хоте́ли"
    },
    imperative: null,
    note: "Mixed conjugation: singular like -е- verbs, plural like -и- verbs. No imperative in normal use.",
    examples: [
      {
        ru: "Я хочу чай.",
        en: "I want some tea."
      }
    ]
  },
  купить: {
    infinitive: "купи́ть",
    en: "to buy",
    aspect: "perfective",
    group: "II",
    pair: {
      infinitive: "покупа́ть",
      aspect: "imperfective"
    },
    future: [
      "куплю́",
      "ку́пишь",
      "ку́пит",
      "ку́пим",
      "ку́пите",
      "ку́пят"
    ],
    past: {
      m: "купи́л",
      f: "купи́ла",
      n: "купи́ло",
      pl: "купи́ли"
    },
    imperative: [
      "купи́",
      "купи́те"
    ],
    examples: [
      {
        ru: "Я куплю билеты.",
        en: "I’ll buy the tickets."
      }
    ]
  },
  искать: {
    infinitive: "иска́ть",
    en: "to look for, search",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "найти́",
      aspect: "perfective",
      note: "means “to find”"
    },
    present: [
      "ищу́",
      "и́щешь",
      "и́щет",
      "и́щем",
      "и́щете",
      "и́щут"
    ],
    past: {
      m: "иска́л",
      f: "иска́ла",
      n: "иска́ло",
      pl: "иска́ли"
    },
    imperative: [
      "ищи́",
      "ищи́те"
    ],
    examples: [
      {
        ru: "Я ищу гостиницу.",
        en: "I’m looking for a hotel."
      }
    ]
  },
  читать: {
    infinitive: "чита́ть",
    en: "to read",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "прочита́ть",
      aspect: "perfective"
    },
    present: [
      "чита́ю",
      "чита́ешь",
      "чита́ет",
      "чита́ем",
      "чита́ете",
      "чита́ют"
    ],
    past: {
      m: "чита́л",
      f: "чита́ла",
      n: "чита́ло",
      pl: "чита́ли"
    },
    imperative: [
      "чита́й",
      "чита́йте"
    ],
    tatoeba: [
      13983275
    ]
  },
  прочитать: {
    infinitive: "прочита́ть",
    en: "to read (through), to finish reading",
    aspect: "perfective",
    group: "I",
    pair: {
      infinitive: "чита́ть",
      aspect: "imperfective"
    },
    future: [
      "прочита́ю",
      "прочита́ешь",
      "прочита́ет",
      "прочита́ем",
      "прочита́ете",
      "прочита́ют"
    ],
    past: {
      m: "прочита́л",
      f: "прочита́ла",
      n: "прочита́ло",
      pl: "прочита́ли"
    },
    imperative: [
      "прочита́й",
      "прочита́йте"
    ],
    tatoeba: [
      6023050
    ]
  },
  делать: {
    infinitive: "де́лать",
    en: "to do, to make",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "сде́лать",
      aspect: "perfective"
    },
    present: [
      "де́лаю",
      "де́лаешь",
      "де́лает",
      "де́лаем",
      "де́лаете",
      "де́лают"
    ],
    past: {
      m: "де́лал",
      f: "де́лала",
      n: "де́лало",
      pl: "де́лали"
    },
    imperative: [
      "де́лай",
      "де́лайте"
    ],
    tatoeba: [
      5411
    ]
  },
  сделать: {
    infinitive: "сде́лать",
    en: "to do, to make (and finish)",
    aspect: "perfective",
    group: "I",
    pair: {
      infinitive: "де́лать",
      aspect: "imperfective"
    },
    future: [
      "сде́лаю",
      "сде́лаешь",
      "сде́лает",
      "сде́лаем",
      "сде́лаете",
      "сде́лают"
    ],
    past: {
      m: "сде́лал",
      f: "сде́лала",
      n: "сде́лало",
      pl: "сде́лали"
    },
    imperative: [
      "сде́лай",
      "сде́лайте"
    ],
    tatoeba: [
      10450239
    ]
  },
  работать: {
    infinitive: "рабо́тать",
    en: "to work",
    aspect: "imperfective",
    group: "I",
    pair: null,
    present: [
      "рабо́таю",
      "рабо́таешь",
      "рабо́тает",
      "рабо́таем",
      "рабо́таете",
      "рабо́тают"
    ],
    past: {
      m: "рабо́тал",
      f: "рабо́тала",
      n: "рабо́тало",
      pl: "рабо́тали"
    },
    imperative: [
      "рабо́тай",
      "рабо́тайте"
    ],
    tatoeba: [
      13884901
    ]
  },
  писать: {
    infinitive: "писа́ть",
    en: "to write",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "написа́ть",
      aspect: "perfective"
    },
    present: [
      "пишу́",
      "пи́шешь",
      "пи́шет",
      "пи́шем",
      "пи́шете",
      "пи́шут"
    ],
    past: {
      m: "писа́л",
      f: "писа́ла",
      n: "писа́ло",
      pl: "писа́ли"
    },
    imperative: [
      "пиши́",
      "пиши́те"
    ],
    note: "Consonant change с → ш in every present-tense form: пишу́, пи́шешь… The stress moves after я.",
    tatoeba: [
      424297
    ]
  },
  написать: {
    infinitive: "написа́ть",
    en: "to write (and finish)",
    aspect: "perfective",
    group: "I",
    pair: {
      infinitive: "писа́ть",
      aspect: "imperfective"
    },
    future: [
      "напишу́",
      "напи́шешь",
      "напи́шет",
      "напи́шем",
      "напи́шете",
      "напи́шут"
    ],
    past: {
      m: "написа́л",
      f: "написа́ла",
      n: "написа́ло",
      pl: "написа́ли"
    },
    imperative: [
      "напиши́",
      "напиши́те"
    ],
    tatoeba: [
      13039598
    ]
  },
  любить: {
    infinitive: "люби́ть",
    en: "to love, to like",
    aspect: "imperfective",
    group: "II",
    pair: null,
    present: [
      "люблю́",
      "лю́бишь",
      "лю́бит",
      "лю́бим",
      "лю́бите",
      "лю́бят"
    ],
    past: {
      m: "люби́л",
      f: "люби́ла",
      n: "люби́ло",
      pl: "люби́ли"
    },
    imperative: [
      "люби́",
      "люби́те"
    ],
    note: "Second conjugation with an inserted л in the я form only: люблю́, but лю́бишь.",
    tatoeba: [
      2185664
    ]
  },
  смотреть: {
    infinitive: "смотре́ть",
    en: "to watch, to look",
    aspect: "imperfective",
    group: "II",
    pair: {
      infinitive: "посмотре́ть",
      aspect: "perfective"
    },
    present: [
      "смотрю́",
      "смо́тришь",
      "смо́трит",
      "смо́трим",
      "смо́трите",
      "смо́трят"
    ],
    past: {
      m: "смотре́л",
      f: "смотре́ла",
      n: "смотре́ло",
      pl: "смотре́ли"
    },
    imperative: [
      "смотри́",
      "смотри́те"
    ],
    tatoeba: [
      828983
    ]
  },
  посмотреть: {
    infinitive: "посмотре́ть",
    en: "to watch, to have a look",
    aspect: "perfective",
    group: "II",
    pair: {
      infinitive: "смотре́ть",
      aspect: "imperfective"
    },
    future: [
      "посмотрю́",
      "посмо́тришь",
      "посмо́трит",
      "посмо́трим",
      "посмо́трите",
      "посмо́трят"
    ],
    past: {
      m: "посмотре́л",
      f: "посмотре́ла",
      n: "посмотре́ло",
      pl: "посмотре́ли"
    },
    imperative: [
      "посмотри́",
      "посмотри́те"
    ],
    tatoeba: [
      2236070
    ]
  },
  изучать: {
    infinitive: "изуча́ть",
    en: "to study (a subject)",
    aspect: "imperfective",
    group: "I",
    pair: {
      infinitive: "изучи́ть",
      aspect: "perfective"
    },
    present: [
      "изуча́ю",
      "изуча́ешь",
      "изуча́ет",
      "изуча́ем",
      "изуча́ете",
      "изуча́ют"
    ],
    past: {
      m: "изуча́л",
      f: "изуча́ла",
      n: "изуча́ло",
      pl: "изуча́ли"
    },
    imperative: [
      "изуча́й",
      "изуча́йте"
    ],
    tatoeba: [
      5781696
    ]
  },
  выучить: {
    infinitive: "вы́учить",
    en: "to learn (thoroughly), to memorise",
    aspect: "perfective",
    group: "II",
    pair: {
      infinitive: "учи́ть",
      aspect: "imperfective"
    },
    future: [
      "вы́учу",
      "вы́учишь",
      "вы́учит",
      "вы́учим",
      "вы́учите",
      "вы́учат"
    ],
    past: {
      m: "вы́учил",
      f: "вы́учила",
      n: "вы́учило",
      pl: "вы́учили"
    },
    imperative: [
      "вы́учи",
      "вы́учите"
    ],
    note: "The prefix вы́- always takes the stress in perfective verbs: вы́учу, вы́учишь…",
    tatoeba: [
      12551131
    ]
  },
  быть: {
    infinitive: "быть",
    en: "to be",
    aspect: "imperfective",
    group: "irregular",
    pair: null,
    present: [
      "есть",
      "есть",
      "есть",
      "есть",
      "есть",
      "есть"
    ],
    future: [
      "бу́ду",
      "бу́дешь",
      "бу́дет",
      "бу́дем",
      "бу́дете",
      "бу́дут"
    ],
    past: {
      m: "был",
      f: "была́",
      n: "бы́ло",
      pl: "бы́ли"
    },
    imperative: [
      "будь",
      "бу́дьте"
    ],
    note: "In the present tense “to be” is normally left out: Я студент. The form есть means “there is / there are” and is used in “У меня есть…” (I have…).",
    tatoeba: [
      4053644
    ]
  }
};

/** Future-tense forms for any verb: simple future (perfective), stored forms (быть) or буду + infinitive. */
export function futureForms(verb) {
  if (verb.future) return verb.future;
  const inf = verb.infinitive.replace(/́/g, '');
  return BUDU.map((b) => `${b} ${inf}`);
}

export function wiktionaryUrl(verb) {
  return VERB_SOURCE.url + encodeURIComponent(verb.infinitive.replace(/́/g, '')) + '#Russian';
}

export default verbs;
