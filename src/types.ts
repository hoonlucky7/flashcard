export type CardStatus = 'new' | 'learning' | 'mastered';
export type CardDifficulty = 'easy' | 'medium' | 'hard' | 'again' | 'good';

export interface FlashcardData {
    id: number;
    word: string;
    meaning: string;
    example: string;
    status: CardStatus;
    difficulty: CardDifficulty;
    nextReview: number;
}
