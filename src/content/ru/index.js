import { transliterate, stripStress } from '../../lib/transliterate.js';
import { DEFAULT_PROVENANCE, VERIFICATION_STATUSES, REFERENCES, AUDIO_POLICY } from './sources.js';
import verbs from './verbs.js';
import conversationsRaw from './conversations.js';
import listening from './listening.js';
import { ALPHABET, LETTER_TYPES } from './alphabet.js';
import { GRAMMAR_LESSONS, CASES, PRONOUNS, GRAMMAR_REFERENCES } from './grammar.js';
import { READING_PASSAGES, READING_LEVELS, GLOSSARY } from './reading.js';
import { SENTENCES, sentencesById } from './tatoeba.js';
import { nouns, adjectives } from './declensions.js';
import airport from './vocabulary/airport.js';
import transport from './vocabulary/transport.js';
import food from './vocabulary/food.js';
import hotel from './vocabulary/hotel.js';
import social from './vocabulary/social.js';
import essentials from './vocabulary/essentials.js';

const CATEGORY_DEFS = [
  { id: 'airport', title: 'Airport and Travel', icon: 'plane', description: 'Flights, check-in, passport control and customs.', lessons: airport },
  { id: 'transport', title: 'Transportation', icon: 'train', description: 'Metro, buses, trains, taxis and directions.', lessons: transport },
  { id: 'food', title: 'Food and Restaurants', icon: 'utensils', description: 'Ordering, preferences, allergies and paying.', lessons: food },
  { id: 'hotel', title: 'Accommodation', icon: 'bed', description: 'Booking, checking in, your room and requests.', lessons: hotel },
  { id: 'social', title: 'Social Communication', icon: 'users', description: 'Greetings, politeness, introductions and language help.', lessons: social },
  { id: 'essentials', title: 'Essential Situations', icon: 'life-buoy', description: 'Questions, numbers, money, time and emergencies.', lessons: essentials },
];

/** Suggested path for a complete beginner: interleaves the most useful lessons first. */
const RECOMMENDED_ORDER = [
  'social-greetings', 'social-politeness', 'essentials-questions', 'airport-arriving',
  'essentials-numbers', 'transport-city', 'food-cafe', 'hotel-stay', 'social-introductions',
  'transport-directions', 'airport-boarding', 'food-ordering', 'hotel-check-in', 'essentials-shopping',
];

const DIFFICULTY_LABELS = { 1: 'Beginner', 2: 'Elementary' };

function slugify(text) {
  return transliterate(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildDataset() {
  const vocabulary = [];
  const lessons = [];
  const ids = new Set();

  const categories = CATEGORY_DEFS.map(({ lessons: lessonDefs, ...category }) => {
    const lessonIds = lessonDefs.map((def, index) => {
      const lessonId = `${category.id}-${def.slug}`;
      const wordIds = def.words.map((entry) => {
        let id = `${category.id}.${slugify(entry.stressed)}`;
        while (ids.has(id)) id += '-2';
        ids.add(id);
        const ru = stripStress(entry.stressed);
        vocabulary.push({
          ...entry,
          id,
          ru,
          translit: transliterate(ru),
          category: category.id,
          lessonId,
          difficulty: def.level,
          difficultyLabel: DIFFICULTY_LABELS[def.level],
          example: { ...entry.example, translit: transliterate(entry.example.ru) },
          provenance: DEFAULT_PROVENANCE,
          verification: {
            status: entry.status || 'self-checked',
            checkedAgainst: [],
            note: entry.reviewNote || null,
          },
        });
        return id;
      });
      lessons.push({
        id: lessonId,
        slug: def.slug,
        category: category.id,
        order: index + 1,
        title: def.title,
        description: def.description,
        difficulty: def.level,
        difficultyLabel: DIFFICULTY_LABELS[def.level],
        wordIds,
        estimatedMinutes: Math.max(3, Math.round(wordIds.length * 0.5)),
      });
      return lessonId;
    });
    return { ...category, lessonIds };
  });

  const recommended = [
    ...RECOMMENDED_ORDER,
    ...lessons.map((l) => l.id).filter((id) => !RECOMMENDED_ORDER.includes(id)),
  ];

  const conversations = conversationsRaw.map((c) => ({
    ...c,
    steps: c.steps.map((step) => (step.speaker === 'npc'
      ? { ...step, translit: transliterate(step.ru) }
      : { ...step, options: step.options.map((o) => ({ ...o, translit: transliterate(o.ru) })) })),
  }));

  return {
    language: { code: 'ru', name: 'Russian', nativeName: 'Русский', speechLang: 'ru-RU' },
    categories,
    lessons,
    vocabulary,
    verbs,
    conversations,
    listening: listening.map((item) => ({ ...item, translit: transliterate(item.ru) })),
    alphabet: ALPHABET.map((l) => ({ ...l, id: l.lower })),
    letterTypes: LETTER_TYPES,
    grammar: {
      lessons: GRAMMAR_LESSONS.map((l) => ({ ...l, estimatedMinutes: Math.max(3, Math.round(l.exercises.length * 0.6 + l.sections.length)) })),
      cases: CASES,
      pronouns: PRONOUNS,
      references: GRAMMAR_REFERENCES,
    },
    declensions: { nouns, adjectives },
    reading: {
      levels: READING_LEVELS,
      passages: READING_PASSAGES.map((p) => ({ ...p, estimatedMinutes: Math.max(3, Math.round(p.sentenceIds.length * 0.5 + p.questions.length * 0.4)) })),
      glossary: GLOSSARY,
    },
    sentences: SENTENCES,
    sentencesById,
    recommendedLessonOrder: recommended,
    meta: { references: REFERENCES, statuses: VERIFICATION_STATUSES, audioPolicy: AUDIO_POLICY },
  };
}

const russian = buildDataset();
export default russian;
