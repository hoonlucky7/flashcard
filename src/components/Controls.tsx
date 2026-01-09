import React from 'react';
import { RefreshCw, CheckCircle, Brain, Target } from 'lucide-react';
import { CardDifficulty } from '../types';

interface ControlsProps {
    isFlipped: boolean;
    onResolve: (difficulty: CardDifficulty) => void;
}

const Controls: React.FC<ControlsProps> = ({ isFlipped, onResolve }) => {
    if (!isFlipped) return (
        <div className="controls-hint">
            Tap the card to reveal the answer
        </div>
    );

    return (
        <div className="srs-controls">
            <button className="btn-srs again" onClick={() => onResolve('again')}>
                <RefreshCw size={18} />
                <span className="srs-label">Again</span>
                <span className="srs-time">Soon</span>
            </button>
            <button className="btn-srs hard" onClick={() => onResolve('hard')}>
                <Brain size={18} />
                <span className="srs-label">Hard</span>
                <span className="srs-time">1d</span>
            </button>
            <button className="btn-srs good" onClick={() => onResolve('good')}>
                <Target size={18} />
                <span className="srs-label">Good</span>
                <span className="srs-time">3d</span>
            </button>
            <button className="btn-srs easy" onClick={() => onResolve('easy')}>
                <CheckCircle size={18} />
                <span className="srs-label">Easy</span>
                <span className="srs-time">7d</span>
            </button>
        </div>
    );
};

export default Controls;
