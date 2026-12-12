//selection of elements
const btnStart = document.querySelector(".btnStart");
const btnRestart = document.querySelector(".game-info-restart");
const pairsCount = document.querySelector(".pairs-count");
const attemptsCount = document.querySelector(".attempts-count");
const time = document.querySelector(".game-timer-value");
const boardContainer = document.querySelector(".game-board");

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
const icons = [
  "./icon/alien.png",
  "./icon/diamond.png",
  "./icon/joystick.png",
  "./icon/king.png",
  "./icon/rocket.png",
  "./icon/ray.png",
  "./icon/heart.png",
  "./icon/planet.png",
];
const deck = [...icons, ...icons];
function createBoard() {
  boardContainer.innerHTML = "";
  deck.sort(() => Math.random() - 0.5);

  deck.forEach((icon) => {
    const card = creatModel({
      text: `<img src="${icon}" alt="card icon">`,
      ariaLabel: "Virar carta",
      type: "button",
    });
    boardContainer.appendChild(card);
    card.addEventListener("click", () => {
      if (!gameStarted) return;
      card.classList.add("flipped");
    });
  });
}

createBoard();

//game start button
let gameStarted = false;
let timeLeft = 120;
let timerInterval;

btnStart.addEventListener("click", () => {
  createBoard();
  btnStart.disabled = true;

  const allCards = boardContainer.querySelectorAll("button");
  allCards.forEach((card) => card.classList.add("flipped"));

  setTimeout(() => {
    allCards.forEach((card) => card.classList.remove("flipped"));
    gameStarted = true;

    timerInterval = setInterval(() => {
      timeLeft--;
      const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
      const seconds = String(timeLeft % 60).padStart(2, "0");
      time.textContent = `${minutes}:${seconds}`;

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        gameStarted = false;
      }
    }, 1000);
  }, 2000);
});
