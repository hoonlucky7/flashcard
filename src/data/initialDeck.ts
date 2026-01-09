import { FlashcardData } from "../types";

export const initialDeck: FlashcardData[] = [
    {
        id: 1,
        word: "Apple",
        meaning: "사과",
        example: "I eat an apple every morning.",
        status: "new",
        difficulty: "medium",
        nextReview: Date.now(),
    },
    {
        id: 2,
        word: "Banana",
        meaning: "바나나",
        example: "Monkeys love to eat bananas.",
        status: "new",
        difficulty: "medium",
        nextReview: Date.now(),
    },
    {
        id: 3,
        word: "Cloud",
        meaning: "구름",
        example: "The sun is hidden behind the clouds.",
        status: "new",
        difficulty: "medium",
        nextReview: Date.now(),
    },
    {
        id: 4,
        word: "Dream",
        meaning: "꿈",
        example: "I had a very strange dream last night.",
        status: "new",
        difficulty: "medium",
        nextReview: Date.now(),
    },
    {
        id: 5,
        word: "Entry",
        meaning: "입구 / 입장",
        example: "The entry to the museum is free.",
        status: "new",
        difficulty: "medium",
        nextReview: Date.now(),
    }
];
