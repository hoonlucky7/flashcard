import React, { useState, useEffect } from 'react';
import { useFlashcards } from './hooks/useFlashcards';
import Flashcard from './components/Flashcard';
import Controls from './components/Controls';
import AddCardModal from './components/AddCardModal';
import { Plus, RotateCcw } from 'lucide-react';
import './App.css';
import { FlashcardData, CardDifficulty } from './types';

function App() {
  const { deck, addCard, updateCard, resetProgress, getReviewQueue } = useFlashcards();
  const [sessionQueue, setSessionQueue] = useState<FlashcardData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSessionFinished, setIsSessionFinished] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initialize session
  useEffect(() => {
    const queue = getReviewQueue();
    setSessionQueue(queue);
    setCurrentIndex(0);
    setIsSessionFinished(queue.length === 0);
  }, [deck]);

  const currentCard = sessionQueue[currentIndex];

  const handleResolve = (difficulty: CardDifficulty) => {
    if (!currentCard) return;

    updateCard(currentCard.id, difficulty);

    if (currentIndex < sessionQueue.length - 1) {
      setIsFlipped(false);
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsSessionFinished(true);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleFlip();
      } else if (isFlipped) {
        if (e.key === '1') handleResolve('again');
        if (e.key === '2') handleResolve('hard');
        if (e.key === '3') handleResolve('good');
        if (e.key === '4') handleResolve('easy');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, currentCard]);

  const progressPercent = sessionQueue.length
    ? ((currentIndex + (isSessionFinished ? 1 : 0)) / sessionQueue.length) * 100
    : 0;

  return (
    <div className="app-wrapper">
      <div className="background-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <main className="app-container">
        <header className="app-header">
          <div className="header-top">
            <h1>Linguist</h1>
            <button className="btn-icon" onClick={resetProgress} title="Reset Progress">
              <RotateCcw size={18} />
            </button>
          </div>
          <div className="progress-info">
            {isSessionFinished ? 'Session Complete' : `Card ${currentIndex + 1} of ${sessionQueue.length}`}
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </header>

        <div className="content-area">
          {!isSessionFinished && currentCard ? (
            <>
              <Flashcard
                card={currentCard}
                isFlipped={isFlipped}
                onFlip={handleFlip}
              />
              <Controls
                isFlipped={isFlipped}
                onResolve={handleResolve}
              />
            </>
          ) : (
            <div className="empty-state">
              <div className="celebration-icon">🎉</div>
              <h2>Great Job!</h2>
              <p>You've finished all your cards for now.</p>
              <button className="btn-primary" onClick={() => window.location.reload()}>
                Check for New Reviews
              </button>
            </div>
          )}
        </div>

        <button className="fab-add" title="Add New Card" onClick={() => setIsModalOpen(true)}>
          <Plus size={24} />
        </button>
      </main>

      <AddCardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addCard}
      />
    </div>
  );
}

export default App;
