import React from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { FlashcardData } from '../types';

interface FlashcardProps {
    card: FlashcardData;
    isFlipped: boolean;
    onFlip: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ card, isFlipped, onFlip }) => {
    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="card-area" onClick={onFlip}>
            <motion.div
                className="card"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Face */}
                <div
                    className="card-face card-front"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <div className="card-header">
                        <span className="card-label">Word</span>
                        <button
                            className="btn-tts"
                            onClick={(e) => { e.stopPropagation(); speak(card.word); }}
                        >
                            <Volume2 size={20} />
                        </button>
                    </div>
                    <h2 className="word">{card.word}</h2>
                    <div className="instruction-hint">Tap to flip</div>
                </div>

                {/* Back Face */}
                <div
                    className="card-face card-back"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                >
                    <span className="card-label">Meaning</span>
                    <h3 className="definition">{card.meaning}</h3>

                    <div className="example-box">
                        <div className="example-header">
                            <span className="example-label">Example</span>
                            <button
                                className="btn-tts-small"
                                onClick={(e) => { e.stopPropagation(); speak(card.example); }}
                            >
                                <Volume2 size={16} />
                            </button>
                        </div>
                        <p className="example">{card.example}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Flashcard;
