import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  startGame,
  flipCard,
  resetMismatchedCards,
  resetToMenu,
} from "./redux/gameSlice";
import "./styles.css";

function App() {
  const dispatch = useDispatch();
  const { level, cards, attempts, isLocked } = useSelector(
    (state) => state.game
  );

  // Flip mismatched cards back after a short delay
  useEffect(() => {
    if (isLocked) {
      const timer = setTimeout(() => {
        dispatch(resetMismatchedCards());
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isLocked, dispatch]);

  const handleLevelChange = (e) => {
    dispatch(startGame(e.target.value));
  };

  const isAllSolved =
    cards.length > 0 && cards.every((card) => card.isMatched);

  return (
    <div className="app-container">
      <h1>Memory Matching Game</h1>

      {/* Difficulty Level Selector */}
      <div className="levels_container">
        <label htmlFor="easy">
          <input
            type="radio"
            id="easy"
            name="difficulty"
            value="easy"
            checked={level === "easy"}
            onChange={handleLevelChange}
          />
          Easy (8 Tiles)
        </label>

        <label htmlFor="normal">
          <input
            type="radio"
            id="normal"
            name="difficulty"
            value="normal"
            checked={level === "normal"}
            onChange={handleLevelChange}
          />
          Normal (16 Tiles)
        </label>

        <label htmlFor="hard">
          <input
            type="radio"
            id="hard"
            name="difficulty"
            value="hard"
            checked={level === "hard"}
            onChange={handleLevelChange}
          />
          Hard (32 Tiles)
        </label>
      </div>

      {/* Game Status & Attempts Counter */}
      {level && (
        <div className="status_bar">
          <p className="attempts">Attempts: {attempts}</p>
          <button
            type="button"
            className="reset_btn"
            onClick={() => dispatch(startGame(level))}
          >
            Restart
          </button>
          <button
            type="button"
            className="menu_btn"
            onClick={() => dispatch(resetToMenu())}
          >
            Change Level
          </button>
        </div>
      )}

      {/* Win Banner */}
      {isAllSolved && (
        <div className="win_message">
          <h2>Congratulations! You matched all pairs in {attempts} attempts!</h2>
        </div>
      )}

      {/* Game Grid */}
      {level && (
        <div className={`cells_container ${level}`}>
          {cards.map((card, index) => {
            const isVisible = card.isFlipped || card.isMatched;
            return (
              <div
                key={card.id}
                className={`cell ${isVisible ? "flipped" : ""} ${
                  card.isMatched ? "matched" : ""
                }`}
                onClick={() => dispatch(flipCard(index))}
              >
                {isVisible ? card.value : "?"}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
