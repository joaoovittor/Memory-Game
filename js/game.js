import { icons } from "./data.js";
import {
  btnStart,
  btnRestart,
  pairsCount,
  attemptsCount,
  boardContainer,
  statusMessage,
  creatModel,
} from "./dom.js";
import {
  showStartNotice,
  showVictoryNotice,
  showTimeUpNotice,
  hideAllNotices,
} from "./notices.js";
import {
  getTimeLeft,
  getTimeSpentFormatted,
  stopTimer,
  resetTimer,
  penalizeTime,
  startTimer,
} from "./timer.js";

export default function initGame() {
  let gameStarted = false;
  let gameEnded = false;
  let isPreviewing = false;
  let previewTimeout;
  let mismatchTimeout;
  let flippedCards = [];
  let lockBoard = false;
  let pairs = 0;
  let attempts = 0;

  const deck = [...icons, ...icons];

  function handleTimeUp() {
    btnStart.disabled = false;
    gameEnded = true;
    statusMessage.textContent = "Time's up! You didn't find all pairs.";
    gameStarted = false;
    showTimeUpNotice();
  }

  function resetMatchState() {
    clearTimeout(previewTimeout);
    clearTimeout(mismatchTimeout);
    hideAllNotices();
    resetTimer();

    gameStarted = false;
    gameEnded = false;
    isPreviewing = false;
    flippedCards = [];
    lockBoard = false;
    pairs = 0;
    attempts = 0;

    pairsCount.textContent = 0;
    attemptsCount.textContent = 0;
    statusMessage.textContent = "Find the matching pairs of cards!";
  }

  function createBoard() {
    boardContainer.innerHTML = "";
    for (let index = deck.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
    }

    deck.forEach((icon) => {
      const card = creatModel({
        text: `<img src="${icon}" alt="card icon" draggable="false">`,
        ariaLabel: "Virar carta",
        type: "button",
      });

      boardContainer.appendChild(card);

      card.addEventListener("click", () => {
        if (isPreviewing) return;

        if (!gameStarted) {
          if (!gameEnded) showStartNotice();
          return;
        }

        if (
          lockBoard ||
          card.classList.contains("flipped") ||
          card.classList.contains("matched")
        ) {
          return;
        }

        card.classList.add("flipped");
        flippedCards.push(card);

        if (flippedCards.length === 2) {
          lockBoard = true;
          const [card1, card2] = flippedCards;
          attempts++;
          attemptsCount.textContent = attempts;

          if (card1.innerHTML === card2.innerHTML) {
            card1.classList.add("matched");
            card2.classList.add("matched");
            pairs++;
            pairsCount.textContent = pairs;
            flippedCards = [];
            lockBoard = false;

            if (pairs === icons.length) {
              clearTimeout(mismatchTimeout);
              gameEnded = true;
              btnStart.disabled = false;
              stopTimer();
              gameStarted = false;
              statusMessage.textContent =
                "Congratulations! You found all pairs!";
              showVictoryNotice(getTimeSpentFormatted());
            }
          } else {
            penalizeTime(15, handleTimeUp);
            clearTimeout(mismatchTimeout);
            if (getTimeLeft() > 0) {
              mismatchTimeout = setTimeout(() => {
                card1.classList.remove("flipped");
                card2.classList.remove("flipped");
                flippedCards = [];
                lockBoard = false;
              }, 1000);
            } else {
              flippedCards = [];
              lockBoard = false;
              card1.classList.remove("flipped");
              card2.classList.remove("flipped");
            }
          }
        }
      });
    });
  }

  btnStart.addEventListener("click", () => {
    resetMatchState();
    isPreviewing = true;
    createBoard();
    btnStart.disabled = true;

    const allCards = boardContainer.querySelectorAll("button");
    allCards.forEach((card) => card.classList.add("flipped"));

    previewTimeout = setTimeout(() => {
      isPreviewing = false;
      allCards.forEach((card) => card.classList.remove("flipped"));
      gameStarted = true;
      startTimer(handleTimeUp);
    }, 2000);
  });

  btnRestart.addEventListener("click", () => {
    resetMatchState();
    btnStart.disabled = false;
    createBoard();
  });

  createBoard();
}
