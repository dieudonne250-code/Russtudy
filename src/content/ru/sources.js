/**
 * Provenance and verification metadata for the Russian dataset.
 * Be honest here: nothing is labelled "verified" unless a reviewer has actually
 * checked it against a named reference.
 */

export const REFERENCES = [
  { id: 'openrussian', name: 'OpenRussian', url: 'https://en.openrussian.org', license: 'CC BY-SA 4.0', use: 'Translations, stress, word forms, declensions and conjugations' },
  { id: 'wiktionary', name: 'Wiktionary', url: 'https://en.wiktionary.org', license: 'CC BY-SA 4.0', use: 'Conjugation and declension tables (imported with stress), alphabet example words and reading-gloss dictionary forms (checked). Data derived from Wiktionary is shared under CC BY-SA 4.0' },
  { id: 'tatoeba', name: 'Tatoeba', url: 'https://tatoeba.org', license: 'CC BY 2.0 FR (per sentence)', use: 'Example sentences in the grammar, verb and reading sections, quoted exactly, with sentence id and contributor shown for each' },
  { id: 'cambridge', name: 'University of Cambridge Russian open courseware', url: 'https://www.mml.cam.ac.uk/slavonic', license: 'Varies', use: 'Structured beginner vocabulary' },
  { id: 'uchicago', name: 'University of Chicago CEERES Russian language resources', url: 'https://ceeres.uchicago.edu/russian-language-resources', license: 'Links to external resources (varies)', use: 'Reference list used to plan the grammar and pronunciation topics' },
];

export const VERIFICATION_STATUSES = {
  verified: {
    label: 'Verified',
    description: 'Checked by a reviewer against a named reference (see “checked against”).',
  },
  'self-checked': {
    label: 'Self-checked',
    description: 'Written for RusStudy and checked by the content author for meaning, grammar, stress and naturalness. Not yet confirmed line by line against an external dictionary by an independent reviewer.',
  },
  'needs-review': {
    label: 'Needs review',
    description: 'Flagged because some detail (spelling variant, register or usage) is uncertain. Use with care.',
  },
};

export const DEFAULT_PROVENANCE = {
  origin: 'original',
  description: 'Original RusStudy content. Example sentences were written for this app (not copied from Tatoeba or other datasets), so no third-party licence applies. Headword meanings, gender and stress follow standard dictionary forms; scheduled for cross-checking against OpenRussian and Wiktionary.',
  license: 'RusStudy project content',
  plannedReferences: ['openrussian', 'wiktionary'],
};

export const AUDIO_POLICY = 'Audio is generated on the device by the browser’s speech synthesis (ru-RU). No third-party audio recordings are bundled.';
