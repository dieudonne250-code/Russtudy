/**
 * Reading practice (A1, A2, B1).
 *
 * Each passage is a short themed set of Tatoeba sentences (CC BY 2.0 FR, attributed per sentence in
 * tatoeba.js), quoted exactly; the English lines are the linked Tatoeba translations.
 * Word glosses (dictionary form, meaning in context, part of speech, grammatical role) were written
 * for RusStudy; every dictionary form and its stress was checked against English Wiktionary
 * (CC BY-SA 4.0) on 2026-12-12. Status: self-checked.
 *
 * Gloss lookup for a word in sentence S: GLOSSARY["word#S"] → GLOSSARY["word"] (lowercase, no punctuation).
 */

const g = (lemma, en, pos, form) => ({ lemma, en, pos, form });

export const GLOSSARY = {
  я: g('я', 'I', 'pronoun', 'Nominative: the subject.'),
  меня: g('я', 'me', 'pronoun', 'Accusative of я. Меня зовут… = literally “(they) call me…”.'),
  'меня#13715429': g('я', 'me', 'pronoun', 'Genitive of я after у: у меня есть… = I have…'),
  мне: g('я', 'to me', 'pronoun', 'Dative of я: the person who likes something (мне нравится = I like).'),
  мы: g('мы', 'we', 'pronoun', 'Nominative: the subject.'),
  вы: g('вы', 'you', 'pronoun', 'Polite or plural “you”. Nominative.'),
  он: g('он', 'he', 'pronoun', 'Nominative: the subject.'),
  зовут: g('звать', '(they) call', 'verb', '3rd person plural, present tense. Меня зовут… = My name is…'),
  адам: g('Ада́м', 'Adam (a name)', 'proper noun', 'Nominative.'),
  студент: g('студе́нт', 'student', 'noun, masculine', 'Nominative singular. No “am” is needed in the present tense.'),
  живу: g('жить', '(I) live', 'verb, imperfective', '1st person singular (я), present tense.'),
  в: g('в', 'in; into, to', 'preposition', 'With the prepositional case = in (location); with the accusative = into, to (direction).'),
  лондоне: g('Ло́ндон', 'London', 'proper noun, masculine', 'Prepositional singular after в (where?).'),
  немного: g('немно́го', 'a little', 'adverb', 'Does not change its form.'),
  говорю: g('говори́ть', '(I) speak', 'verb, imperfective', '1st person singular (я), present tense. Second conjugation.'),
  'по-русски': g('по-ру́сски', 'in Russian', 'adverb', 'Used with говорить, писать, читать: говорю по-русски.'),
  моя: g('мой', 'my', 'possessive pronoun', 'Feminine nominative singular: agrees with a feminine noun.'),
  мой: g('мой', 'my', 'possessive pronoun', 'Masculine nominative singular: agrees with брат.'),
  мама: g('ма́ма', 'mum, mom', 'noun, feminine', 'Nominative singular: the subject.'),
  здесь: g('здесь', 'here', 'adverb', 'Location: where?'),
  брат: g('брат', 'brother', 'noun, masculine', 'Nominative singular: the subject.'),
  дома: g('до́ма', 'at home', 'adverb', 'An adverb of place (где? — до́ма). Not the plural of дом here.'),
  у: g('у', 'at, by; “have”', 'preposition', 'Takes the genitive. у меня есть… = I have…'),
  есть: g('быть', 'there is', 'verb', 'Present-tense form of быть, used in у меня есть… (I have…).'),
  рюкзак: g('рюкза́к', 'backpack', 'noun, masculine', 'Nominative singular: in “у меня есть…” the thing you have is the grammatical subject.'),
  извините: g('извини́ть', 'excuse me; sorry', 'verb, perfective', 'Imperative, polite / plural (вы) form.'),
  где: g('где', 'where', 'question word', 'Asks about location (where?), not direction.'),
  метро: g('метро́', 'metro, subway', 'noun, neuter', 'Indeclinable: its ending never changes.'),
  вокзал: g('вокза́л', 'railway station', 'noun, masculine', 'Nominative singular.'),
  знаете: g('знать', '(you) know', 'verb, imperfective', '2nd person plural / polite (вы), present tense.'),
  сегодня: g('сего́дня', 'today', 'adverb', 'Pronunciation: the г is said like в (“sevodnya”).'),
  холодно: g('хо́лодно', '(it is) cold', 'predicative adverb', 'An impersonal sentence: there is no subject and no “it is”.'),
  пью: g('пить', '(I) drink', 'verb, imperfective', '1st person singular (я), present tense.'),
  чай: g('чай', 'tea', 'noun, masculine', 'Accusative singular: the direct object (looks like the nominative).'),
  два: g('два', 'two', 'numeral', 'Masculine / neuter form, because ко́фе is masculine (feminine: две).'),
  кофе: g('ко́фе', 'coffee', 'noun, masculine', 'Indeclinable: its ending never changes.'),
  с: g('с', 'with', 'preposition', 'Takes the instrumental when it means “with”.'),
  молоком: g('молоко́', 'milk', 'noun, neuter', 'Instrumental singular after с (with).'),
  пожалуйста: g('пожа́луйста', 'please', 'particle', 'Also “you’re welcome” and “here you are”.'),
  сколько: g('ско́лько', 'how much, how many', 'question word', 'Сколько стоит? = How much is it?'),
  стоит: g('сто́ить', 'costs', 'verb, imperfective', '3rd person singular, present tense.'),
  обычно: g('обы́чно', 'usually', 'adverb', 'Does not change its form.'),
  рано: g('ра́но', 'early', 'adverb', 'Does not change its form.'),
  встаю: g('встава́ть', '(I) get up', 'verb, imperfective', '1st person singular, present tense. The -ва- of the infinitive drops: встаю́, встаёшь…'),
  потом: g('пото́м', 'then, afterwards', 'adverb', 'Shows the order of events.'),
  одеваюсь: g('одева́ться', '(I) get dressed', 'verb, imperfective, reflexive', '1st person singular, present tense. The ending -сь means “oneself”.'),
  читаю: g('чита́ть', '(I) read', 'verb, imperfective', '1st person singular (я), present tense.'),
  каждый: g('ка́ждый', 'every', 'adjective (determiner)', 'Masculine accusative singular, agreeing with день. ка́ждый день = every day.'),
  день: g('день', 'day', 'noun, masculine', 'Accusative singular in a time expression (how often?).'),
  работаю: g('рабо́тать', '(I) work', 'verb, imperfective', '1st person singular (я), present tense.'),
  небольшой: g('небольшо́й', 'small', 'adjective', 'Feminine prepositional singular, agreeing with компа́нии.'),
  компании: g('компа́ния', 'company', 'noun, feminine', 'Prepositional singular after в (where?). Nouns in -ия end in -ии.'),
  выходные: g('выходны́е', 'the weekend, days off', 'noun, plural (declined like an adjective)', 'Accusative plural after в in a time expression: в выходные = at the weekend.'),
  что: g('что', 'what', 'pronoun', 'Accusative: the object of the verb (what do you do?).'),
  'что#7245064': g('что', 'that', 'conjunction', 'Part of потому́ что (because).'),
  'что#8755093': g('что', 'that', 'conjunction', 'Part of потому́ что (because).'),
  делаете: g('де́лать', '(you) do', 'verb, imperfective', '2nd person plural / polite (вы), present tense.'),
  едем: g('е́хать', '(we) are going (by vehicle)', 'verb, imperfective', '1st person plural, present tense. A verb of motion in one direction.'),
  на: g('на', 'on, to; by', 'preposition', 'With the accusative = to (direction); with the prepositional = at, on, or by (transport).'),
  море: g('мо́ре', 'sea, seaside', 'noun, neuter', 'Accusative singular after на (where to?).'),
  поехали: g('пое́хать', '(we) went, set off', 'verb, perfective', 'Past tense, plural. Perfective: a completed action.'),
  казань: g('Каза́нь', 'Kazan (a city)', 'proper noun, feminine', 'Accusative singular after в (where to?): looks like the nominative.'),
  купил: g('купи́ть', 'bought', 'verb, perfective', 'Past tense, masculine singular: the speaker is a man.'),
  билет: g('биле́т', 'ticket', 'noun, masculine', 'Accusative singular: the direct object (looks like the nominative).'),
  поезде: g('по́езд', 'train', 'noun, masculine', 'Prepositional singular after на: на по́езде = by train.'),
  дешевле: g('дешёвый', 'cheaper', 'adjective, comparative', 'Comparative of дешёвый (cheap). It does not change its form.'),
  опоздали: g('опозда́ть', '(we) were late; missed', 'verb, perfective', 'Past tense, plural. опозда́ть на + accusative = to miss (a train, a bus).'),
  поезд: g('по́езд', 'train', 'noun, masculine', 'Accusative singular after на (looks like the nominative).'),
  автобусе: g('авто́бус', 'bus', 'noun, masculine', 'Prepositional singular after на: на авто́бусе = by bus.'),
  изучаю: g('изуча́ть', '(I) study', 'verb, imperfective', '1st person singular (я), present tense.'),
  русский: g('ру́сский', 'Russian', 'adjective', 'Masculine accusative singular, agreeing with язы́к.'),
  'русский#11808531': g('ру́сский', 'Russian (the language)', 'adjective used as a noun', 'Accusative: short for ру́сский язы́к.'),
  язык: g('язы́к', 'language; tongue', 'noun, masculine', 'Accusative singular: the direct object (looks like the nominative).'),
  'язык#12551131': g('язы́к', 'language; tongue', 'noun, masculine', 'Accusative singular: the object of вы́учить.'),
  нравится: g('нра́виться', 'is pleasing; (I) like', 'verb, imperfective, reflexive', '3rd person singular, present tense. Мне нравится… = literally “…is pleasing to me”.'),
  изучать: g('изуча́ть', 'to study', 'verb, imperfective', 'Infinitive.'),
  чтобы: g('что́бы', 'in order to; that', 'conjunction', 'With an infinitive = in order to. With a past-tense verb = that (a wish or requirement).'),
  выучить: g('вы́учить', 'to learn (thoroughly)', 'verb, perfective', 'Infinitive. Perfective: learning to the end, with a result.'),
  нужно: g('ну́жно', '(it is) necessary, needed', 'predicative', 'Used without “is”: нужно время = time is needed.'),
  время: g('вре́мя', 'time', 'noun, neuter', 'Nominative singular: the subject. A neuter noun in -мя.'),
  важно: g('ва́жно', '(it is) important', 'predicative', 'Used without “it is”.'),
  выучили: g('вы́учить', 'learn', 'verb, perfective', 'Past tense, plural. After что́бы the past form expresses what someone wants or requires.'),
  иностранный: g('иностра́нный', 'foreign', 'adjective', 'Masculine accusative singular, agreeing with язы́к.'),
  мечта: g('мечта́', 'dream', 'noun, feminine', 'Nominative singular: the subject. The dash replaces “is”.'),
  москве: g('Москва́', 'Moscow', 'proper noun, feminine', 'Prepositional singular after в (where?).'),
  читать: g('чита́ть', 'to read', 'verb, imperfective', 'Infinitive: what the speaker likes doing.'),
  книги: g('кни́га', 'book', 'noun, feminine', 'Accusative plural: the direct object.'),
  давно: g('давно́', 'for a long time; long ago', 'adverb', 'With a present-tense verb it means “have been …ing for a long time”.'),
  мечтаю: g('мечта́ть', '(I) dream', 'verb, imperfective', '1st person singular, present tense. мечта́ть о + prepositional = to dream about.'),
  об: g('о', 'about', 'preposition', 'The form об is used before a vowel sound. Takes the prepositional.'),
  этой: g('э́тот', 'this', 'determiner', 'Feminine prepositional singular, agreeing with пое́здке.'),
  поездке: g('пое́здка', 'trip', 'noun, feminine', 'Prepositional singular after об (about).'),
  если: g('е́сли', 'if', 'conjunction', 'Introduces a condition.'),
  будет: g('быть', 'will be', 'verb', '3rd person singular, future tense. Если будет время = if there is time.'),
  зайду: g('зайти́', '(I) will drop by', 'verb, perfective', '1st person singular. Perfective present forms express the future.'),
  опоздал: g('опозда́ть', 'was late', 'verb, perfective', 'Past tense, masculine singular.'),
  потому: g('потому́', 'because (with что)', 'adverb', 'потому́ что = because.'),
  проспал: g('проспа́ть', 'overslept', 'verb, perfective', 'Past tense, masculine singular.'),
  пришёл: g('прийти́', 'came, arrived (on foot)', 'verb, perfective', 'Past tense, masculine singular. Irregular past: пришёл, пришла́, пришли́.'),
  хотел: g('хоте́ть', 'wanted', 'verb, imperfective', 'Past tense, masculine singular.'),
  'хотел#13259244': g('хоте́ть', 'would like (with бы)', 'verb, imperfective', 'Past tense, masculine + бы = conditional: хоте́л бы = I would like.'),
  изучал: g('изуча́ть', 'studied', 'verb, imperfective', 'Past tense, masculine singular. Imperfective: an activity over a period of time.'),
  когда: g('когда́', 'when', 'conjunction', 'Introduces a time clause.'),
  был: g('быть', 'was', 'verb', 'Past tense, masculine singular.'),
  молодым: g('молодо́й', 'young', 'adjective', 'Instrumental masculine singular after был.'),
  бы: g('бы', 'would', 'particle', 'With a past-tense verb it forms the conditional: хоте́л бы = would like.'),
  учиться: g('учи́ться', 'to study, to learn', 'verb, imperfective, reflexive', 'Infinitive.'),
};

const q = (question, options, explain) => ({ question, options, explain });

export const READING_PASSAGES = [
  {
    id: 'a1-about-me',
    level: 'A1',
    title: 'About me',
    titleRu: 'Обо мне',
    intro: 'Someone introduces themselves: name, home, language and family.',
    sentenceIds: [13993978, 2568210, 13143024, 3892861, 12940642, 13950851, 13715429],
    vocab: ['зовут', 'живу', 'по-русски', 'дома', 'есть'],
    questions: [
      q('Where does the speaker live?', ['In London', 'In Moscow', 'In Kazan', 'In Canada'], 'Я живу в Лондоне.'),
      q('How well does the speaker speak Russian?', ['A little', 'Fluently', 'Not at all', 'Very badly'], 'Я немного говорю по-русски: немного = a little.'),
      q('Where is the speaker’s brother?', ['At home', 'At work', 'In London', 'At school'], 'Мой брат дома.'),
      q('What does the speaker have?', ['A backpack', 'A ticket', 'A book', 'A car'], 'У меня есть рюкзак.'),
    ],
  },
  {
    id: 'a1-city',
    level: 'A1',
    title: 'In the city',
    titleRu: 'В городе',
    intro: 'Asking the way, the weather, and ordering a drink.',
    sentenceIds: [5365864, 7697949, 13044183, 2753108, 6202276, 1881211, 861993],
    vocab: ['извините', 'где', 'знаете', 'холодно', 'сколько'],
    questions: [
      q('Which two places does the speaker ask about?', ['The metro and the train station', 'The bank and the hotel', 'The airport and the bus stop', 'The shop and the café'], 'метро = metro, вокзал = railway station.'),
      q('What is the weather like today?', ['Cold', 'Hot', 'Rainy', 'Windy'], 'Сегодня холодно.'),
      q('What is ordered?', ['Two coffees with milk', 'Two teas', 'One coffee without milk', 'Tea with lemon'], 'Два кофе с молоком, пожалуйста.'),
      q('What does “Сколько стоит?” ask?', ['How much it costs', 'Where it is', 'What time it is', 'Who it is'], 'сто́ить = to cost.'),
    ],
  },
  {
    id: 'a2-day',
    level: 'A2',
    title: 'My day',
    titleRu: 'Мой день',
    intro: 'A daily routine: getting up, coffee, reading, work and the weekend.',
    sentenceIds: [11120162, 8785184, 5112730, 13983275, 13884901, 6405243, 12471862],
    vocab: ['обычно', 'встаю', 'одеваюсь', 'каждый', 'выходные'],
    questions: [
      q('When does the speaker usually get up?', ['Early', 'Late', 'At noon', 'At night'], 'Я обычно рано встаю: рано = early.'),
      q('What does the speaker usually drink?', ['Coffee with milk', 'Tea', 'Juice', 'Water'], 'Обычно я пью кофе с молоком.'),
      q('Where does the speaker work?', ['In a small company', 'In a large company', 'At home', 'In a school'], 'в небольшой компании = in a small company.'),
      q('Where is the speaker at the weekend?', ['At home', 'At the seaside', 'At work', 'In Moscow'], 'В выходные я дома.'),
    ],
  },
  {
    id: 'a2-trip',
    level: 'A2',
    title: 'A trip',
    titleRu: 'Поездка',
    intro: 'Travelling: destinations, tickets and transport, mostly in the past tense.',
    sentenceIds: [6592315, 13661975, 3304341, 3625871, 13922103, 13482541],
    vocab: ['едем', 'поехали', 'купил', 'дешевле', 'опоздали'],
    questions: [
      q('Which city did they go to?', ['Kazan', 'Moscow', 'London', 'Sochi'], 'Мы поехали в Казань.'),
      q('What did the speaker buy?', ['A ticket', 'A backpack', 'A coffee', 'A book'], 'Я купил билет.'),
      q('What is cheaper?', ['Going by train', 'Going by bus', 'Flying', 'Going by car'], 'На поезде дешевле.'),
      q('What happened with the train?', ['They missed it', 'It was late', 'It was cheap', 'It was full'], 'Мы опоздали на поезд = We missed our train.'),
    ],
  },
  {
    id: 'b1-language',
    level: 'B1',
    title: 'Learning a language',
    titleRu: 'Изучение языка',
    intro: 'Why and how people learn Russian, with нравиться, чтобы and impersonal sentences.',
    sentenceIds: [5781696, 9131166, 12551131, 6554664, 11808531, 1400885],
    vocab: ['нравится', 'чтобы', 'нужно', 'важно', 'мечта'],
    questions: [
      q('What does it take to learn a language?', ['Time', 'Money', 'A teacher', 'A trip to Russia'], 'Чтобы выучить язык, нужно время.'),
      q('Where does the speaker dream of studying Russian?', ['In Moscow', 'In London', 'In Kazan', 'At home'], 'Моя мечта — изучать русский в Москве.'),
      q('What else does the speaker like doing?', ['Reading books', 'Watching TV', 'Travelling', 'Writing letters'], 'Мне нравится читать книги.'),
      q('In “Мне нравится изучать русский язык”, who likes studying?', ['The speaker (мне)', 'The language', 'Someone else', 'Everyone'], 'мне (dative) = to me: the speaker likes it.'),
    ],
  },
  {
    id: 'b1-plans',
    level: 'B1',
    title: 'Plans and reasons',
    titleRu: 'Планы и причины',
    intro: 'Conditions, reasons and wishes: если, потому что, когда and хотел бы.',
    sentenceIds: [3253059, 11443039, 7245064, 8755093, 4053644, 13259244],
    vocab: ['давно', 'если', 'потому', 'когда', 'бы'],
    questions: [
      q('Why was the speaker late?', ['He overslept', 'He missed the bus', 'He was ill', 'He forgot'], 'Я опоздал, потому что проспал: проспа́ть = to oversleep.'),
      q('What will the speaker do if there is time?', ['Drop by', 'Go home', 'Read a book', 'Study'], 'Если будет время, зайду: зайти́ = to drop by.'),
      q('When did he learn Russian?', ['When he was young', 'Last year', 'At university', 'In Moscow'], 'когда был молодым = when he was young.'),
      q('What has the speaker been dreaming about for a long time?', ['This trip', 'A new job', 'Learning Russian', 'A house'], 'Я давно мечтаю об этой поездке.'),
    ],
  },
];

export const READING_LEVELS = [
  { id: 'A1', label: 'A1 · Beginner', description: 'Short present-tense sentences about yourself and the city.' },
  { id: 'A2', label: 'A2 · Elementary', description: 'Daily routines and trips, with the past tense and more cases.' },
  { id: 'B1', label: 'B1 · Intermediate', description: 'Opinions, reasons, conditions and wishes.' },
];

/** Splits a sentence into word and non-word tokens; words get a lowercase lookup key. */
export function tokenize(text) {
  const parts = text.match(/[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)*|[^А-Яа-яЁё]+/g) || [];
  return parts.map((t) => (/[А-Яа-яЁё]/.test(t) ? { word: true, text: t, key: t.toLowerCase() } : { word: false, text: t }));
}

export function glossFor(key, sentenceId) {
  return GLOSSARY[`${key}#${sentenceId}`] || GLOSSARY[key] || null;
}
