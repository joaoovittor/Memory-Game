//selection of elements
const btnStart = document.querySelector(".btnStart");
const btnRestart = document.querySelector(".game-info-restart");
const pairsCount = document.querySelector(".pairs-count");
const attemptsCount = document.querySelector(".attempts-count");
const time = document.querySelector(".game-timer-value");
const boardContainer = document.querySelector(".game-board");

//creation of the cards
function cards() {
  const element = document.createElement("button");
  element.textContent = Image;
  element.classList("memory-card");
  element.type = "button";
  element.ariaLabel = "Virar carta";
  element.innerHTML = "<img>";
}
