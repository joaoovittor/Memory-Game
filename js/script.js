import { icons } from "./data.js";

//selection of elements
const btnStart = document.querySelector(".btnStart");
const btnRestart = document.querySelector(".game-info-restart");
const pairsCount = document.querySelector(".pairs-count");
const attemptsCount = document.querySelector(".attempts-count");
const time = document.querySelector(".game-timer-value");
const boardContainer = document.querySelector(".game-board");
const statusMessage = document.querySelector(".game-intro p");
const startMessage = document.querySelector(".startNotice");
const victoryMessage = document.querySelector(".congratulationsNotice");
const timeMessage = document.querySelector(".timeNotice");

//creation of the cards
function creatModel({ text, classe, ariaLabel, type }) {
  const element = document.createElement("button");

  if (classe) element.className = classe;
  if (ariaLabel) element.setAttribute("aria-label", ariaLabel);
  if (type) element.setAttribute("type", type);

  if (text) {
    element.insertAdjacentHTML("beforeend", text);
  }

  return element;
}

const deck = [...icons, ...icons];
function createBoard() {
  boardContainer.innerHTML = "";
  deck.sort(() => Math.random() - 0.5);

  deck.forEach((icon) => {
    const card = creatModel({
      text: `<img src="${icon}" alt="card icon" draggable="false"> `,
      ariaLabel: "Virar carta",
      type: "button",
    });
    boardContainer.appendChild(card);
    card.addEventListener("click", () => {
      if (isPreviewing) return;
      if (!gameStarted || timeLeft <= 0) {
        startMessage.classList.add("active");
        clearTimeout(warningTimeout);
        warningTimeout = setTimeout(() => {
          startMessage.classList.remove("active");
        }, 2000);
        return;
      }
      if (
        !gameStarted ||
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
      )
        return;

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
            btnStart.disabled = false;
            const timeSpent = 120 - timeLeft;
            const minutes = String(Math.floor(timeSpent / 60)).padStart(2, "0");
            const seconds = String(timeSpent % 60).padStart(2, "0");
            victoryMessage.textContent = `Congratulations on finding all the pairs, you took ${minutes}:${seconds}`;
            victoryMessage.classList.add("active");
            clearTimeout(endNoticeTimeout);
            endNoticeTimeout = setTimeout(() => {
              victoryMessage.classList.remove("active");
            }, 4000);
            statusMessage.textContent = "Congratulations! You found all pairs!";
            clearInterval(timerInterval);
            gameStarted = false;
          }
        } else {
          timeLeft -= 15;
          updateTimerDisplay();
          setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
            lockBoard = false;
          }, 1000);
        }
      }
    });
  });
}

createBoard();

//game start button
let gameStarted = false;
let isPreviewing = false;
let timeLeft = 120;
let timerInterval;
let previewTimeout;
let warningTimeout;
let endNoticeTimeout;
let flippedCards = [];
let lockBoard = false;
let pairs = 0;
let attempts = 0;

function updateTimerDisplay() {
  if (timeLeft <= 0) {
    btnStart.disabled = false;
    statusMessage.textContent = "Time's up! You didn't find all pairs.";
    timeLeft = 0;
    clearInterval(timerInterval);
    gameStarted = false;

    timeMessage.classList.add("active");
    clearTimeout(endNoticeTimeout);
    endNoticeTimeout = setTimeout(() => {
      timeMessage.classList.remove("active");
    }, 4000);
  }
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  time.textContent = `${minutes}:${seconds}`;
}

btnStart.addEventListener("click", () => {
  isPreviewing = true;
  clearTimeout(endNoticeTimeout);
  victoryMessage.classList.remove("active");
  timeMessage.classList.remove("active");
  clearTimeout(warningTimeout);
  startMessage.classList.remove("active");
  timeLeft = 120;
  flippedCards = [];
  lockBoard = false;
  pairs = 0;
  attempts = 0;
  pairsCount.textContent = 0;
  attemptsCount.textContent = 0;
  updateTimerDisplay();
  statusMessage.textContent = "Find the matching pairs of cards!";
  createBoard();
  btnStart.disabled = true;

  const allCards = boardContainer.querySelectorAll("button");
  allCards.forEach((card) => card.classList.add("flipped"));

  previewTimeout = setTimeout(() => {
    isPreviewing = false;
    allCards.forEach((card) => card.classList.remove("flipped"));
    gameStarted = true;

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();
    }, 1000);
  }, 2000);
});

//Restart Button
btnRestart.addEventListener("click", () => {
  clearTimeout(endNoticeTimeout);
  victoryMessage.classList.remove("active");
  timeMessage.classList.remove("active");
  clearInterval(timerInterval);
  clearTimeout(previewTimeout);

  gameStarted = false;
  isPreviewing = false;
  timeLeft = 120;
  flippedCards = [];
  lockBoard = false;
  pairs = 0;
  attempts = 0;

  pairsCount.textContent = 0;
  attemptsCount.textContent = 0;
  statusMessage.textContent = "Find the matching pairs of cards!";
  updateTimerDisplay();

  btnStart.disabled = false;
  createBoard();
});
