# RusStudy

Practical travel Russian in five-minute sessions. React + Vite frontend MVP; progress is stored in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # logic + content validation tests (no extra dependencies)
npm run build    # production build in dist/
```

## What's inside

| Page | What it does |
|---|---|
| Dashboard | Greeting, level, daily goal, streak, words learned, weekly chart, recommended lesson, recent activity, five-minute session card |
| Learn | 6 categories, 27 progressive lessons. Each lesson has flashcards and a 5-question quiz; 3/5 completes it |
| Alphabet | All 33 letters: name, sound, IPA, tips, “false friends”, a real example word with audio. Four practice modes (letter → sound, sound → letter, reading real words, false friends) |
| Grammar | 11 short lessons: simple sentences, nouns (gender, plural), pronouns, adjectives, prepositions and each of the six cases, with tables, Tatoeba examples and a quiz (60% completes a lesson) |
| Verbs | Infinitives, the two conjugation groups, present / past / future, aspect pairs; searchable tables for 27 verbs; five practice modes |
| Reading | Six texts (A1, A2, B1) built from Tatoeba sentences: tap any word for its dictionary form, meaning and grammatical role; translation toggle; key vocabulary; comprehension quiz |
| Vocabulary | 247 items. Flip cards, audio, previous/next, “I know it” / “Needs revision”, search (Cyrillic, Latin or English), category and status filters, list view with full details and verb conjugation |
| Conversations | 6 interactive travel dialogues with reply choices and an explanation for every choice |
| Listening | Comprehension exercises and word recognition with speech synthesis (ru-RU), repeat, slow play and speed control |
| Progress | Real statistics: words learned and mastered, lessons, quiz and listening accuracy, streaks, weekly activity, category progress, session history |
| Settings | Name, daily goal, transliteration, voice and speed, correct-answer sound on/off, export/import/reset, content sources and verification |
| Session | The five-minute session: review → learn 5 → listen → 5-question quiz → results, with a timer that survives navigation |

## Project structure

```
src/
  content/            language data, kept apart from the UI
    index.js          language registry (add new languages here)
    helpers.js        compact builders for data files
    ru/
      vocabulary/*.js one file per category, grouped into lessons
      verbs.js        conjugation tables (from Wiktionary), groups and aspect
      alphabet.js, grammar.js, declensions.js, reading.js, tatoeba.js
      conversations.js, listening.js
      sources.js      references, licences, verification statuses
      index.js        assembles the dataset (ids, transliteration, provenance)
  lib/                pure, tested logic (no React)
    srs.js            spaced repetition (Leitner boxes)
    progress.js       progress state, statistics, streaks
    session.js        five-minute session planning and timing
    exercises.js      question builders for alphabet, grammar, verbs, reading
    quiz.js, dates.js, transliterate.js, random.js, activity.js
  services/
    storage.js            safe localStorage
    progressRepository.js persistence boundary: swap for the Django API here
    speech.js             speech synthesis that degrades gracefully
    sound.js              correct-answer chime (Web Audio, no files)
  context/ProgressContext.jsx   app state + actions
  hooks/              useSpeech, useNow
  components/         ui/, layout/, learning/, session/, charts/
  pages/              one file per route
scripts/run-tests.mjs
```

## Learning model

- **Viewing is not learning.** A word counts as *learned* only after a correct recall (quiz, review or an honest “I know it”).
- **Spacing is enforced.** A word moves up a box only when it is due (10 min → 1 → 3 → 7 → 16 → 35 days). It is *mastered* at box 5, which takes about two weeks of successful reviews.
- **Struggling words come back more often.** Forgetting sends a word back to box 1 and records a lapse. Lapses raise the word's weight in reviews, quizzes and listening.
- **Streak:** consecutive days with real activity. Today still counts until midnight.
- **Session timer:** computed from timestamps, so it never resets. It pauses automatically when you leave the page or close the tab, and resumes when you return.

## Sound effects

A short chime plays when an answer is correct, in every quiz and exercise (lessons, five-minute session, listening, conversations, alphabet, grammar, verbs, reading). It is generated with the Web Audio API (`services/sound.js`), so there is no audio file to download. Turn it off in Settings → Audio.

## Content sources (alphabet, grammar, verbs, reading)

- **Tatoeba** (CC BY 2.0 FR): 55 Russian sentences and their English translations are quoted exactly in `content/ru/tatoeba.js`, each with its sentence id and contributor and the translation's id and contributor. The app shows the credit under every sentence.
- **Wiktionary** (CC BY-SA 4.0): verb conjugations (`verbs.js`) and noun/adjective declensions (`declensions.js`) were read from Wiktionary's tables by script, with stress, not typed by hand. The alphabet example words, the reading glosses' dictionary forms and the pronoun table were checked against Wiktionary. Data derived from Wiktionary is shared under CC BY-SA 4.0.
- **OpenRussian** and the **UChicago CEERES** resource list are listed as references. No OpenRussian data is bundled.
- Grammar explanations, word notes and comprehension questions were written for RusStudy (self-checked). Grammar-exercise answers are tested against the Tatoeba sentence each exercise is based on.

## Content accuracy

- All 247 entries carry stress marks, transliteration (generated by code), word type, gender for nouns, an example sentence with translation, literal-vs-natural notes where they differ, provenance and a verification status.
- Vocabulary example sentences (the 247 entries, conversations, listening) were written for RusStudy. Third-party text is limited to the attributed Tatoeba sentences and the Wiktionary-derived tables described above. No third-party audio is bundled.
- **Verification status is honest.** Entries are *self-checked* (written and checked by the content author) and not yet confirmed line by line against OpenRussian or Wiktionary by an independent reviewer. One entry (ресепшен) is flagged *needs review* because of spelling variants. Nothing is marked *verified* (the tests enforce that “verified” requires a named reference).
- Perfective verbs have no present tense in the data; the tests enforce this.
- Audio comes from the browser's speech synthesis. If no Russian voice is installed, the app says so and relies on transliteration. Windows: Settings → Time & language → Speech → add Russian.

## Needs backend integration (next milestone)

- User accounts and authentication; sync progress across devices (`services/progressRepository.js` is the single swap point).
- Server-side content models (Category, Lesson, Word, Verb, Conversation, ListeningItem, Source) with an editorial review workflow, to move entries from *self-checked* to *verified*.
- Storage for sessions, answers and spaced-repetition state per user (shapes match `lib/progress.js`).
- Recorded native-speaker audio with per-file licence metadata (optional).
