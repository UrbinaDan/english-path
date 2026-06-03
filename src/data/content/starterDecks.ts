import type { Deck, VerbItem } from "../../types/models";

export const STARTER_DECKS: Deck[] = [
  {
    id: "deck_a1_core",
    title: "A1 Core Words",
    description: "Essential vocabulary for absolute beginners.",
    category: "cefr_level",
    level: "A1",
    items: [
      {
        id: "item_hello",
        word: "hello",
        spanishMeaning: "hola",
        level: "A1",
        partOfSpeech: "interjection",
        pronunciation: { ipa: "/həˈləʊ/", simple: "heh-loh", spanishApproximation: "jelou" },
        exampleSentence: "Hello, how are you?",
        exampleSpanishTranslation: "Hola, ¿cómo estás?"
      },
      {
        id: "item_water",
        word: "water",
        spanishMeaning: "agua",
        level: "A1",
        partOfSpeech: "noun",
        pronunciation: { ipa: "/ˈwɔːtə/", simple: "wa-ter", spanishApproximation: "guáter" },
        exampleSentence: "I need some water.",
        exampleSpanishTranslation: "Necesito un poco de agua."
      }
    ]
  },
  {
    id: "deck_a1_verbs",
    title: "A1 Daily Life Verbs",
    description: "Common verbs used every day.",
    category: "verb_tense",
    level: "A1",
    items: [
      {
        id: "item_verb_go",
        word: "go",
        spanishMeaning: "ir",
        level: "A1",
        partOfSpeech: "verb",
        forms: {
          base: "go",
          present: "goes",
          past: "went",
          pastParticiple: "gone"
        },
        exampleSentence: "I go to school every day.",
        exampleSpanishTranslation: "Voy a la escuela todos los días."
      } as VerbItem,
      {
        id: "item_verb_eat",
        word: "eat",
        spanishMeaning: "comer",
        level: "A1",
        partOfSpeech: "verb",
        forms: {
          base: "eat",
          present: "eats",
          past: "ate",
          pastParticiple: "eaten"
        },
        exampleSentence: "We eat dinner at 7 PM.",
        exampleSpanishTranslation: "Cenamos a las 7 PM."
      } as VerbItem
    ]
  },
  {
    id: "deck_a2_irregular",
    title: "A2 Important Irregular Verbs",
    description: "Crucial irregular verbs to know.",
    category: "verb_tense",
    level: "A2",
    items: [
      {
        id: "item_verb_buy",
        word: "buy",
        spanishMeaning: "comprar",
        level: "A2",
        partOfSpeech: "verb",
        forms: {
          base: "buy",
          present: "buys",
          past: "bought",
          pastParticiple: "bought"
        },
        exampleSentence: "I bought a new car yesterday.",
        exampleSpanishTranslation: "Compré un carro nuevo ayer.",
        commonMistakeForSpanishSpeakers: "Pronouncing 'bought' like 'bogt'. It sounds like 'bot'."
      } as VerbItem
    ]
  },
  {
    id: "deck_b1_useful",
    title: "B1 Useful Verbs",
    description: "Expand your vocabulary with B1 verbs.",
    category: "verb_tense",
    level: "B1",
    items: [
      {
        id: "item_verb_achieve",
        word: "achieve",
        spanishMeaning: "lograr",
        level: "B1",
        partOfSpeech: "verb",
        forms: {
          base: "achieve",
          present: "achieves",
          past: "achieved",
          pastParticiple: "achieved"
        },
        exampleSentence: "She achieved her goals.",
        exampleSpanishTranslation: "Ella logró sus metas."
      } as VerbItem
    ]
  },
  {
    id: "deck_rw_airport",
    title: "Airport English",
    description: "Navigate the airport with confidence.",
    category: "real_world",
    level: "A2",
    items: [
      {
        id: "item_boarding_pass",
        word: "boarding pass",
        spanishMeaning: "pase de abordar",
        level: "A2",
        partOfSpeech: "noun",
        exampleSentence: "Please show your boarding pass.",
        exampleSpanishTranslation: "Por favor muestre su pase de abordar."
      },
      {
        id: "item_gate",
        word: "gate",
        spanishMeaning: "puerta (de embarque)",
        level: "A1",
        partOfSpeech: "noun",
        exampleSentence: "Our flight leaves from gate 4.",
        exampleSpanishTranslation: "Nuestro vuelo sale de la puerta 4."
      }
    ]
  }
];
