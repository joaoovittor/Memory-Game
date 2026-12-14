export const btnStart = document.querySelector(".btnStart");
export const btnRestart = document.querySelector(".game-info-restart");
export const pairsCount = document.querySelector(".pairs-count");
export const attemptsCount = document.querySelector(".attempts-count");
export const time = document.querySelector(".game-timer-value");
export const boardContainer = document.querySelector(".game-board");
export const statusMessage = document.querySelector(".game-intro p");
export const startMessage = document.querySelector(".startNotice");
export const victoryMessage = document.querySelector(".congratulationsNotice");
export const timeMessage = document.querySelector(".timeNotice");

export function creatModel({ text, classe, ariaLabel, type }) {
  const element = document.createElement("button");

  if (classe) element.className = classe;
  if (ariaLabel) element.setAttribute("aria-label", ariaLabel);
  if (type) element.setAttribute("type", type);

  if (text) {
    element.insertAdjacentHTML("beforeend", text);
  }

  return element;
}
