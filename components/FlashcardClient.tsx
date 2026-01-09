'use client'

import React, { useState, useEffect } from 'react'
import { Plus, RotateCcw } from 'lucide-react'
import { Flashcard, Controls, AddCardModal } from './FlashcardUI'

interface FlashcardClientProps {
    initialQueue: any[]
    addCardAction: (data: any) => Promise<void>
    updateSRSAction: (id: number, difficulty: string) => Promise<void>
    resetAction: () => Promise<void>
}

export default function FlashcardClient({ initialQueue, addCardAction, updateSRSAction, resetAction }: FlashcardClientProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSessionFinished, setIsSessionFinished] = useState(initialQueue.length === 0)

    useEffect(() => {
        setIsSessionFinished(initialQueue.length === 0)
        setCurrentIndex(0)
    }, [initialQueue])

    const currentCard = initialQueue[currentIndex]

    const handleResolve = async (difficulty: string) => {
        if (!currentCard) return

        await updateSRSAction(currentCard.id, difficulty)

        if (currentIndex < initialQueue.length - 1) {
            setIsFlipped(false)
            setCurrentIndex(prev => prev + 1)
        } else {
            setIsSessionFinished(true)
        }
    }

    const handleFlip = () => {
        setIsFlipped(!isFlipped)
    }

    const progressPercent = initialQueue.length
        ? ((currentIndex + (isSessionFinished ? 1 : 0)) / initialQueue.length) * 100
        : 0

    return (
        <main className="app-container">
            <header className="app-header">
                <div className="header-top">
                    <h1>Linguist</h1>
                    <button className="btn-icon" onClick={() => resetAction()} title="Reset Progress">
                        <RotateCcw size={18} />
                    </button>
                </div>
                <div className="progress-info">
                    {isSessionFinished ? 'Session Complete' : `Card ${currentIndex + 1} of ${initialQueue.length}`}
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

            <AddCardModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={addCardAction}
            />
        </main>
    )
}
