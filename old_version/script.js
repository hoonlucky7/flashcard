const flashcards = [
    {
        id: 1,
        word: "Apple",
        definition: "사과",
        example: "\"I eat an apple every morning.\""
    },
    {
        id: 2,
        word: "Banana",
        definition: "바나나",
        example: "\"Monkeys love bananas.\""
    },
    {
        id: 3,
        word: "Cat",
        definition: "고양이",
        example: "\"The cat is sleeping on the sofa.\""
    },
    {
        id: 4,
        word: "Dog",
        definition: "개 / 강아지",
        example: "\"My dog loves to play fetch.\""
    },
    {
        id: 5,
        word: "Elephant",
        definition: "코끼리",
        example: "\"The elephant has a long trunk.\""
    },
    {
        id: 6,
        word: "Flower",
        definition: "꽃",
        example: "\"She gave me a beautiful flower.\""
    },
    {
        id: 7,
        word: "Guitar",
        definition: "기타",
        example: "\"He plays the guitar very well.\""
    },
    {
        id: 8,
        word: "House",
        definition: "집",
        example: "\"We live in a big house.\""
    },
    {
        id: 9,
        word: "Ice Cream",
        definition: "아이스크림",
        example: "\"Chocolate ice cream is my favorite.\""
    },
    {
        id: 10,
        word: "Juice",
        definition: "주스",
        example: "\"I drink orange juice for breakfast.\""
    }
];

class FlashcardApp {
    constructor() {
        this.cards = [...flashcards];
        this.currentIndex = 0;
        this.isFlipped = false;

        // DOM Elements
        this.cardContainer = document.getElementById('cardContainer');
        this.card = document.getElementById('flashcard');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.progressIndicator = document.getElementById('progressIndicator');

        // Content Elements
        this.wordEl = document.getElementById('cardWord');
        this.definitionEl = document.getElementById('cardDefinition');
        this.exampleEl = document.getElementById('cardExample');

        // Modal Elements
        this.addCardBtn = document.getElementById('addCardBtn');
        this.modal = document.getElementById('addCardModal');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.addCardForm = document.getElementById('addCardForm');
        this.inputs = {
            word: document.getElementById('inputWord'),
            definition: document.getElementById('inputDefinition'),
            example: document.getElementById('inputExample')
        };

        this.init();
    }

    init() {
        this.renderCard();
        this.addEventListeners();
        this.updateButtons();
    }

    addEventListeners() {
        // Flip Card
        this.cardContainer.addEventListener('click', () => this.flipCard());

        // Navigation
        this.prevBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card flip
            this.prevCard();
        });

        this.nextBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card flip
            this.nextCard();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                this.nextCard();
            } else if (e.key === 'ArrowLeft') {
                this.prevCard();
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                this.flipCard();
            }
        });

        this.shuffleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.shuffleCards();
        });

        // Modal Event Listeners
        this.addCardBtn.addEventListener('click', () => this.openModal());
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.cancelBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        this.addCardForm.addEventListener('submit', (e) => this.handleAddNewCard(e));
    }

    flipCard() {
        this.isFlipped = !this.isFlipped;
        if (this.isFlipped) {
            this.card.classList.add('flipped');
        } else {
            this.card.classList.remove('flipped');
        }
    }

    resetFlip() {
        this.isFlipped = false;
        this.card.classList.remove('flipped');
    }

    renderCard() {
        const currentCard = this.cards[this.currentIndex];

        // Slight delay to allow flip animation reset if moving quickly
        if (this.isFlipped) {
            this.resetFlip();
            setTimeout(() => {
                this.updateContent(currentCard);
            }, 300); // Wait for flip back
        } else {
            this.updateContent(currentCard);
        }

        this.progressIndicator.textContent = `${this.currentIndex + 1} / ${this.cards.length}`;
        this.updateButtons();
    }

    updateContent(cardData) {
        // Add fade-in effect
        this.card.style.opacity = '0.8'; // Slight fade to smooth transition

        setTimeout(() => {
            this.wordEl.textContent = cardData.word;
            this.definitionEl.textContent = cardData.definition;
            this.exampleEl.textContent = cardData.example;

            this.card.style.opacity = '1';
        }, 150);
    }

    nextCard() {
        if (this.currentIndex < this.cards.length - 1) {
            this.currentIndex++;
            this.renderCard();
        } else {
            // Loop functionality (optional) or shake animation for end
            this.currentIndex = 0;
            this.renderCard();
        }
    }

    prevCard() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.renderCard();
        }
    }

    shuffleCards() {
        // Fisher-Yates shuffle
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
        this.currentIndex = 0;
        this.resetFlip();
        // Force update without waiting for flip since we are resetting the deck
        this.updateContent(this.cards[0]);
        this.progressIndicator.textContent = `${this.currentIndex + 1} / ${this.cards.length}`;
        this.updateButtons();

        // Add a small visual feedback for shuffle
        this.card.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(0.95)' },
            { transform: 'scale(1)' }
        ], {
            duration: 300,
            easing: 'ease-in-out'
        });
    }

    updateButtons() {
        this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.5' : '1';
        this.prevBtn.style.pointerEvents = this.currentIndex === 0 ? 'none' : 'auto';
    }

    openModal() {
        this.modal.classList.add('active');
        this.inputs.word.focus();
    }

    closeModal() {
        this.modal.classList.remove('active');
        this.addCardForm.reset();
    }

    handleAddNewCard(e) {
        e.preventDefault();

        const newCard = {
            id: this.cards.length + 1,
            word: this.inputs.word.value,
            definition: this.inputs.definition.value,
            example: `"${this.inputs.example.value}"`
        };

        this.cards.push(newCard);

        // Go to the new card
        this.currentIndex = this.cards.length - 1;
        this.resetFlip();
        this.renderCard();

        this.closeModal();
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    new FlashcardApp();
});
