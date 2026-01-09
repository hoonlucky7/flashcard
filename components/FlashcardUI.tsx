'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, X, Sparkles } from 'lucide-react'
import { recommendSentence } from '@/app/actions'

// Flashcard Component
export const Flashcard = ({ card, isFlipped, onFlip }: any) => {
    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'en-US'
        window.speechSynthesis.speak(utterance)
    }

    return (
        <div className="card-area" onClick={onFlip}>
            <motion.div
                className="card"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            >
                {/* Front Face */}
                <div className="card-face card-front">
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
                    style={{ transform: 'rotateY(180deg)' }}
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
    )
}

// Controls Component
import { RefreshCw, CheckCircle, Brain, Target } from 'lucide-react'

export const Controls = ({ isFlipped, onResolve }: any) => {
    if (!isFlipped) return (
        <div className="controls-hint">
            Tap the card to reveal the answer
        </div>
    )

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
    )
}

// AddCardModal Component
export const AddCardModal = ({ isOpen, onClose, onAdd }: any) => {
    const [formData, setFormData] = useState({
        word: '',
        meaning: '',
        example: ''
    })
    const [recommendations, setRecommendations] = useState<string[]>([])
    const [isRecommending, setIsRecommending] = useState(false)

    const fetchRecommendations = async () => {
        if (!formData.word) return
        setIsRecommending(true)
        try {
            const data = await recommendSentence(formData.word)
            setRecommendations(data.sentences || [])
        } catch (error) {
            console.error('Failed to fetch recommendations:', error)
        } finally {
            setIsRecommending(false)
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onAdd(formData)
        setFormData({ word: '', meaning: '', example: '' })
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal-content"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h2>Add New Card</h2>
                            <button className="btn-close" onClick={onClose}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="add-card-form">
                            <div className="form-group">
                                <label>English Word</label>
                                <div className="input-with-action">
                                    <input
                                        type="text"
                                        value={formData.word}
                                        onChange={(e) => setFormData({ ...formData, word: e.target.value })}
                                        placeholder="e.g. Serendipity"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="btn-recommend"
                                        onClick={fetchRecommendations}
                                        disabled={isRecommending || !formData.word}
                                    >
                                        <Sparkles size={16} className={isRecommending ? 'animate-pulse' : ''} />
                                    </button>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Korean Meaning</label>
                                <input
                                    type="text"
                                    value={formData.meaning}
                                    onChange={(e) => setFormData({ ...formData, meaning: e.target.value })}
                                    placeholder="e.g. 뜻밖의 행운"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Example Sentence</label>
                                <textarea
                                    value={formData.example}
                                    onChange={(e) => setFormData({ ...formData, example: e.target.value })}
                                    placeholder="Use it in a sentence..."
                                    rows={3}
                                />
                                {isRecommending && (
                                    <div className="recommendations-container">
                                        <span className="recommendations-label">Fetching suggestions...</span>
                                        <div className="recommendations-list">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="recommendation-skeleton" />
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {recommendations.length > 0 && !isRecommending && (
                                    <div className="recommendations-container">
                                        <span className="recommendations-label">Recommended Sentences:</span>
                                        <div className="recommendations-list">
                                            {recommendations.map((sentence, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    className="recommendation-item"
                                                    onClick={() => {
                                                        setFormData({ ...formData, example: sentence })
                                                        setRecommendations([])
                                                    }}
                                                >
                                                    {sentence}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            <button type="submit" className="btn-primary full-width">Save Card</button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
