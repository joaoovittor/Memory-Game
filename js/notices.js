import { startMessage, victoryMessage, timeMessage } from "./dom.js";

let warningTimeout;
let endNoticeTimeout;

export function showStartNotice() {
  startMessage.classList.add("active");
  clearTimeout(warningTimeout);
  warningTimeout = setTimeout(() => {
    startMessage.classList.remove("active");
  }, 2000);
}

export function showVictoryNotice(timeFormatted) {
  victoryMessage.textContent = `Congratulations on finding all the pairs, you took ${timeFormatted}`;
  victoryMessage.classList.add("active");
  clearTimeout(endNoticeTimeout);
  endNoticeTimeout = setTimeout(() => {
    victoryMessage.classList.remove("active");
  }, 4000);
}

export function showTimeUpNotice() {
  timeMessage.classList.add("active");
  clearTimeout(endNoticeTimeout);
  endNoticeTimeout = setTimeout(() => {
    timeMessage.classList.remove("active");
  }, 4000);
}

export function hideAllNotices() {
  clearTimeout(warningTimeout);
  clearTimeout(endNoticeTimeout);
  startMessage.classList.remove("active");
  victoryMessage.classList.remove("active");
  timeMessage.classList.remove("active");
}
