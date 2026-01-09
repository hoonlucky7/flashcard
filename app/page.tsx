import prisma from '../lib/prisma'
import { addFlashcard, updateFlashcardSRS, resetAllProgress } from './actions'
import FlashcardClient from '../components/FlashcardClient'

export default async function Page() {
    const allCards = await prisma.flashcard.findMany({
        orderBy: { createdAt: 'desc' },
    })

    // Basic review queue logic: new cards or cards due for review
    const now = BigInt(Date.now())
    const reviewQueue = allCards
        .filter((card: any) =>
            card.status === 'new' || (card.nextReview && card.nextReview <= now)
        )
        .map((card: any) => ({
            ...card,
            nextReview: card.nextReview ? Number(card.nextReview) : null
        }))

    return (
        <div className="app-wrapper">
            <div className="background-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <FlashcardClient
                initialQueue={reviewQueue}
                addCardAction={addFlashcard}
                updateSRSAction={updateFlashcardSRS}
                resetAction={resetAllProgress}
            />
        </div>
    )
}
