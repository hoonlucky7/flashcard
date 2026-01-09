import { useState, useEffect } from 'react';
import { initialDeck } from '../data/initialDeck';
import { FlashcardData, CardDifficulty } from '../types';

const STORAGE_KEY = 'linguist_flashcards_v2';

export const useFlashcards = () => {
    const [deck, setDeck] = useState<FlashcardData[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialDeck;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(deck));
    }, [deck]);

    const addCard = (card: Pick<FlashcardData, 'word' | 'meaning' | 'example'>) => {
        const newCard: FlashcardData = {
            ...card,
            id: Date.now(),
            status: 'new',
            difficulty: 'medium',
            nextReview: Date.now(),
        };
        setDeck([...deck, newCard]);
    };

    const updateCard = (id: number, difficultyLevel: CardDifficulty) => {
        const now = Date.now();
        let interval = 0;
        let newStatus: FlashcardData['status'] = 'learning';

        switch (difficultyLevel) {
            case 'again':
                interval = 0;
                break;
            case 'hard':
                interval = 1 * 24 * 60 * 60 * 1000;
                break;
            case 'good':
                interval = 3 * 24 * 60 * 60 * 1000;
                break;
            case 'easy':
                interval = 7 * 24 * 60 * 60 * 1000;
                newStatus = 'mastered';
                break;
            default:
                break;
        }

        setDeck(prevDeck => prevDeck.map(card => {
            if (card.id === id) {
                return {
                    ...card,
                    status: newStatus,
                    nextReview: now + interval,
                    difficulty: difficultyLevel === 'again' ? card.difficulty : (difficultyLevel as FlashcardData['difficulty'])
                };
            }
            return card;
        }));
    };

    const resetProgress = () => {
        setDeck(initialDeck);
    };

    const getReviewQueue = () => {
        const now = Date.now();
        return deck.filter(card => card.nextReview <= now && card.status !== 'mastered');
    };

    return { deck, addCard, updateCard, resetProgress, getReviewQueue };
};
