export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type PartOfSpeech = "noun" | "verb" | "adjective" | "adverb" | "pronoun" | "preposition" | "conjunction" | "interjection" | "phrase";

export interface Pronunciation {
  ipa?: string;
  simple?: string;
  spanishApproximation?: string;
}

export interface EnglishItem {
  id: string;
  word: string;
  spanishMeaning: string;
  simpleEnglishDefinition?: string;
  level: CEFRLevel | "RealWorld";
  partOfSpeech: PartOfSpeech;
  pronunciation?: Pronunciation;
  exampleSentence?: string;
  exampleSpanishTranslation?: string;
  commonContext?: string;
  commonMistakeForSpanishSpeakers?: string;
  relatedWords?: string[];
  tags?: string[];
}

export interface VerbForms {
  base: string;
  present: string;
  past: string;
  pastParticiple: string;
}

export interface VerbItem extends EnglishItem {
  partOfSpeech: "verb";
  forms?: VerbForms;
  pronunciationPerForm?: Partial<Record<keyof VerbForms, Pronunciation>>;
  examplesPerForm?: Partial<Record<keyof VerbForms, { example: string; translation: string }>>;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  category: "cefr_level" | "verb_tense" | "real_world";
  level?: CEFRLevel;
  items: (EnglishItem | VerbItem)[];
}
