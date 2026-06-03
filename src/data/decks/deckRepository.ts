import type { Deck, EnglishItem, VerbItem } from "../../types/models";
import { STARTER_DECKS } from "../content/starterDecks";

export function getAllDecks(): Deck[] {
  return STARTER_DECKS;
}

export function getDeckById(deckId: string): Deck | undefined {
  return STARTER_DECKS.find(d => d.id === deckId);
}

export function getItemsForDeck(deckId: string): (EnglishItem | VerbItem)[] {
  const deck = getDeckById(deckId);
  return deck ? deck.items : [];
}

export function getItemById(itemId: string): EnglishItem | VerbItem | undefined {
  for (const deck of STARTER_DECKS) {
    const item = deck.items.find(i => i.id === itemId);
    if (item) return item;
  }
  return undefined;
}
