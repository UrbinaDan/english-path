import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDeckById, getItemsForDeck } from "../../data/decks/deckRepository";
import { playPronunciation } from "../../logic/audio/speechService";
import { updateSrsRecord, getSrsRecord } from "../../data/storage/srsStorage";
import type { EnglishItem, VerbItem } from "../../types/models";
import { Volume2, ArrowRight, CheckCircle2 } from "lucide-react";
import "./LearnPage.css";

export function LearnPage() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState<(EnglishItem | VerbItem)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (deckId) {
      const deckItems = getItemsForDeck(deckId);
      const newItems = deckItems.filter(item => !getSrsRecord(item.id, "meaning"));
      setItems(newItems);
    }
  }, [deckId]);

  if (!deckId || !getDeckById(deckId)) {
    return <div>Deck not found.</div>;
  }

  if (items.length === 0) {
    return (
      <div className="learn-completed">
        <CheckCircle2 size={48} className="success-icon" />
        <h2>All items in this deck have been introduced!</h2>
        <button onClick={() => navigate("/review")} className="btn btn-primary">
          Go to Reviews
        </button>
      </div>
    );
  }

  const currentItem = items[currentIndex];
  const isVerb = currentItem.partOfSpeech === "verb";
  const verbItem = isVerb ? (currentItem as VerbItem) : null;

  const handleNext = () => {
    const now = Date.now();
    const skills: ("meaning" | "wordRecall" | "pronunciation" | "verbForms")[] = ["meaning", "wordRecall", "pronunciation"];
    if (isVerb) skills.push("verbForms");

    skills.forEach(skill => {
      updateSrsRecord({
        itemId: currentItem.id,
        skill,
        stage: 0,
        dueAt: now,
        learningSource: "guided",
        introducedAt: now
      });
    });

    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setItems([]);
    }
  };

  return (
    <div className="learn-page">
      <header className="learn-header">
        <span className="progress-text">{currentIndex + 1} / {items.length}</span>
      </header>
      
      <div className="learning-card">
        <div className="card-top">
          <h1 className="item-word">{currentItem.word}</h1>
          <button 
            className="audio-btn" 
            onClick={() => playPronunciation(currentItem.word)}
            aria-label="Play pronunciation"
          >
            <Volume2 size={24} />
          </button>
        </div>

        {currentItem.pronunciation && (
          <div className="pronunciation-guide">
            {currentItem.pronunciation.ipa && <span className="ipa">[{currentItem.pronunciation.ipa}]</span>}
            {currentItem.pronunciation.spanishApproximation && <span className="approx">≈ {currentItem.pronunciation.spanishApproximation}</span>}
          </div>
        )}

        <div className="meaning-section">
          <h2>{currentItem.spanishMeaning}</h2>
          {currentItem.simpleEnglishDefinition && (
            <p className="en-definition">{currentItem.simpleEnglishDefinition}</p>
          )}
        </div>

        {isVerb && verbItem?.forms && (
          <div className="verb-forms-section">
            <h3>Verb Forms</h3>
            <div className="forms-grid">
              <div><small>Base</small> <span>{verbItem.forms.base}</span></div>
              <div><small>Present</small> <span>{verbItem.forms.present}</span></div>
              <div><small>Past</small> <span>{verbItem.forms.past}</span></div>
              <div><small>Past Part.</small> <span>{verbItem.forms.pastParticiple}</span></div>
            </div>
          </div>
        )}

        {currentItem.exampleSentence && (
          <div className="example-section">
            <p className="en-example">"{currentItem.exampleSentence}"</p>
            <p className="es-example">"{currentItem.exampleSpanishTranslation}"</p>
          </div>
        )}

        {currentItem.commonMistakeForSpanishSpeakers && (
          <div className="tip-section">
            <p><strong>💡 Tip:</strong> {currentItem.commonMistakeForSpanishSpeakers}</p>
          </div>
        )}

      </div>

      <div className="action-bar">
        <button onClick={handleNext} className="btn btn-primary btn-large">
          Continue <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
