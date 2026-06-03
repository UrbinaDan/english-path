import { Link } from "react-router-dom";
import { getAllDecks } from "../../data/decks/deckRepository";
import "./DashboardPage.css";

export function DashboardPage() {
  const decks = getAllDecks();
  const cefrDecks = decks.filter(d => d.category === "cefr_level");
  const verbDecks = decks.filter(d => d.category === "verb_tense");
  const rwDecks = decks.filter(d => d.category === "real_world");

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Your English Journey</h1>
        <p>Continue your path to mastery.</p>
      </header>

      <section className="deck-section">
        <h2>CEFR Levels</h2>
        <div className="deck-grid">
          {cefrDecks.map(deck => (
            <Link key={deck.id} to={`/learn/${deck.id}`} className="deck-card">
              <h3>{deck.title}</h3>
              <p>{deck.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="deck-section">
        <h2>Verbs & Grammar</h2>
        <div className="deck-grid">
          {verbDecks.map(deck => (
            <Link key={deck.id} to={`/learn/${deck.id}`} className="deck-card">
              <h3>{deck.title}</h3>
              <p>{deck.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="deck-section">
        <h2>Real World Packs</h2>
        <div className="deck-grid">
          {rwDecks.map(deck => (
            <Link key={deck.id} to={`/learn/${deck.id}`} className="deck-card">
              <h3>{deck.title}</h3>
              <p>{deck.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
