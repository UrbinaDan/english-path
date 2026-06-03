import { useState, useEffect } from "react";
import { getSrsRecordsToReview, updateSrsRecord } from "../../data/storage/srsStorage";
import { loadProgressData, addMissedItem, removeMissedItem } from "../../data/storage/progressStorage";
import { getItemById } from "../../data/decks/deckRepository";
import { calculateNextReview } from "../../logic/review/scheduler";
import type { SrsRecord, ReviewRating } from "../../logic/review/types";
import type { EnglishItem, VerbItem } from "../../types/models";
import { playPronunciation } from "../../logic/audio/speechService";
import { Volume2, CheckCircle2 } from "lucide-react";
import "./ReviewPage.css";

type ReviewTask = {
  type: "srs" | "practice";
  record: SrsRecord;
  item: EnglishItem | VerbItem;
};

export function ReviewPage() {
  const [queue, setQueue] = useState<ReviewTask[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState("");

  useEffect(() => {
    const now = Date.now();
    const srsRecords = getSrsRecordsToReview(now);
    const progress = loadProgressData();
    
    const tasks: ReviewTask[] = [];

    srsRecords.forEach(r => {
      const item = getItemById(r.itemId);
      if (item) {
        tasks.push({ type: "srs", record: r, item });
      }
    });

    progress.missedItems.forEach(itemId => {
      const item = getItemById(itemId);
      if (item && !tasks.find(t => t.item.id === itemId)) {
        tasks.push({
          type: "practice",
          record: {
            itemId,
            skill: "meaning",
            stage: 0,
            dueAt: 0,
          },
          item
        });
      }
    });

    setQueue(tasks.sort(() => Math.random() - 0.5));
  }, []);

  if (queue.length === 0) {
    return (
      <div className="review-completed">
        <CheckCircle2 size={48} className="success-icon" />
        <h2>You're all caught up!</h2>
        <p>No reviews or practice items right now.</p>
      </div>
    );
  }

  if (currentIndex >= queue.length) {
    return (
      <div className="review-completed">
        <CheckCircle2 size={48} className="success-icon" />
        <h2>Session Complete</h2>
        <p>Great job! You finished your queue.</p>
      </div>
    );
  }

  const currentTask = queue[currentIndex];
  const { record, item, type } = currentTask;
  const isVerb = item.partOfSpeech === "verb";
  const verbItem = isVerb ? (item as VerbItem) : null;

  const handleRate = (rating: ReviewRating) => {
    if (rating === "again") {
      addMissedItem(item.id);
    } else {
      removeMissedItem(item.id);
    }

    if (type === "srs") {
      const { nextStage, nextDueAt } = calculateNextReview(record.stage, rating);
      updateSrsRecord({
        ...record,
        stage: nextStage,
        dueAt: nextDueAt,
        lastRating: rating,
        lastReviewedAt: Date.now(),
        correctStreak: rating === "again" ? 0 : (record.correctStreak || 0) + 1
      });
    }

    setShowAnswer(false);
    setTypedAnswer("");
    setCurrentIndex(prev => prev + 1);
  };

  const renderFront = () => {
    switch (record.skill) {
      case "meaning":
        return (
          <div className="front-card">
            <span className="skill-badge">Meaning</span>
            <h1>{item.word}</h1>
          </div>
        );
      case "wordRecall":
        return (
          <div className="front-card">
            <span className="skill-badge">Word Recall</span>
            <h2>{item.spanishMeaning}</h2>
            <p className="hint">How do you say this in English?</p>
            <input 
              type="text" 
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              placeholder="Type English word..."
              className="typing-input"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") setShowAnswer(true);
              }}
            />
          </div>
        );
      case "pronunciation":
        return (
          <div className="front-card">
            <span className="skill-badge">Pronunciation</span>
            <h1>{item.word}</h1>
            <p className="hint">Say this aloud, then check your pronunciation.</p>
          </div>
        );
      case "verbForms":
        return (
          <div className="front-card">
            <span className="skill-badge">Verb Forms</span>
            <h2>{item.spanishMeaning}</h2>
            <p className="hint">Recall: base, present, past, past participle</p>
          </div>
        );
      default:
        return null;
    }
  };

  const renderBack = () => {
    return (
      <div className="back-card">
        <div className="back-top">
          <h1>{item.word}</h1>
          <button className="audio-btn" onClick={() => playPronunciation(item.word)}>
            <Volume2 size={24} />
          </button>
        </div>
        
        <h2>{item.spanishMeaning}</h2>
        
        {record.skill === "wordRecall" && typedAnswer && (
          <div className={`typed-feedback ${typedAnswer.toLowerCase() === item.word.toLowerCase() ? 'correct' : 'incorrect'}`}>
            Your answer: <strong>{typedAnswer}</strong>
          </div>
        )}

        {isVerb && verbItem?.forms && (
          <div className="verb-forms-section">
            <div className="forms-grid">
              <div><small>Base</small> <span>{verbItem.forms.base}</span></div>
              <div><small>Present</small> <span>{verbItem.forms.present}</span></div>
              <div><small>Past</small> <span>{verbItem.forms.past}</span></div>
              <div><small>Past Part.</small> <span>{verbItem.forms.pastParticiple}</span></div>
            </div>
          </div>
        )}

        <div className="rating-buttons">
          <button className="btn rating-again" onClick={() => handleRate("again")}>
            Again (1m)
          </button>
          <button className="btn rating-good" onClick={() => handleRate("good")}>
            Good (1d)
          </button>
          <button className="btn rating-easy" onClick={() => handleRate("easy")}>
            Easy (4d)
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="review-page">
      <header className="review-header">
        {type === "practice" && <span className="practice-badge">Practice Again</span>}
        <span className="progress-text">{currentIndex + 1} / {queue.length}</span>
      </header>

      <div className="review-card">
        {!showAnswer ? renderFront() : renderBack()}
      </div>

      {!showAnswer && (
        <div className="action-bar">
          <button className="btn btn-primary btn-large" onClick={() => setShowAnswer(true)}>
            Show Answer
          </button>
        </div>
      )}
    </div>
  );
}
