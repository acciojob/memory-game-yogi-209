import { createSlice } from "@reduxjs/toolkit";
const LEVEL_PAIRS = {
  easy: 4,     
  normal: 8,   
  hard: 16,    
};
const generateCards = (level) => {
  const pairCount = LEVEL_PAIRS[level] || 4;
  const numbers = [];
  for (let i = 1; i <= pairCount; i++) {
    numbers.push(i, i);
  }
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  return numbers.map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }));
};
const initialState = {
  level: null,         
  cards: [],
  flippedIndices: [],  
  attempts: 0,
  isLocked: false,     
};
const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    startGame: (state, action) => {
      const selectedLevel = action.payload;
      state.level = selectedLevel;
      state.cards = generateCards(selectedLevel);
      state.flippedIndices = [];
      state.attempts = 0;
      state.isLocked = false;
    },
    flipCard: (state, action) => {
      const index = action.payload;
      const card = state.cards[index];
      if (
        state.isLocked ||
        !card ||
        card.isFlipped ||
        card.isMatched ||
        state.flippedIndices.includes(index)
      ) {
        return;
      }
      card.isFlipped = true;
      state.flippedIndices.push(index);
      if (state.flippedIndices.length === 2) {
        state.attempts += 1;
        const [firstIdx, secondIdx] = state.flippedIndices;
        const firstCard = state.cards[firstIdx];
        const secondCard = state.cards[secondIdx];
        if (firstCard.value === secondCard.value) {
          firstCard.isMatched = true;
          secondCard.isMatched = true;
          state.flippedIndices = [];
        } else {
          state.isLocked = true;
        }
      }
    },
    resetMismatchedCards: (state) => {
      state.flippedIndices.forEach((idx) => {
        if (state.cards[idx] && !state.cards[idx].isMatched) {
          state.cards[idx].isFlipped = false;
        }
      });
      state.flippedIndices = [];
      state.isLocked = false;
    },
    resetToMenu: (state) => {
      state.level = null;
      state.cards = [];
      state.flippedIndices = [];
      state.attempts = 0;
      state.isLocked = false;
    },
  },
});
export const { startGame, flipCard, resetMismatchedCards, resetToMenu } =
  gameSlice.actions;
export default gameSlice.reducer;
