'use server'

import prisma from '../lib/prisma'
import { revalidatePath } from 'next/cache'

export async function addFlashcard(data: { word: string; meaning: string; example: string }) {
    await prisma.flashcard.create({
        data: {
            word: data.word,
            meaning: data.meaning,
            example: data.example || '',
        },
    })
    revalidatePath('/')
}

export async function updateFlashcardSRS(id: number, difficulty: string) {
    // Simple SRS logic for the example
    const intervals: Record<string, number> = {
        again: 0,
        hard: 1 * 24 * 60 * 60 * 1000,
        good: 3 * 24 * 60 * 60 * 1000,
        easy: 7 * 24 * 60 * 60 * 1000,
    }

    const nextReviewTime = Date.now() + (intervals[difficulty] || 0)

    await prisma.flashcard.update({
        where: { id },
        data: {
            difficulty,
            nextReview: nextReviewTime,
            status: difficulty === 'again' ? 'learning' : 'mastered',
        },
    })
    revalidatePath('/')
}

export async function resetAllProgress() {
    await prisma.flashcard.updateMany({
        data: {
            status: 'new',
            difficulty: null,
            nextReview: null,
        },
    })
    revalidatePath('/')
}

export async function recommendSentence(word: string) {
    try {
        const response = await fetch('http://127.0.0.1:8000/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ word }),
            cache: 'no-store'
        })
        if (!response.ok) {
            throw new Error(`API responded with ${response.status}`)
        }
        return await response.json()
    } catch (error) {
        console.error('Failed to proxy recommendation request:', error)
        throw error
    }
}
