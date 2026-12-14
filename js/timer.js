import { time } from "./dom.js";

const INITIAL_TIME = 120;
let timeLeft = INITIAL_TIME;
let timerInterval;
let elapsedSeconds = 0;

export function formatTime(secondsTotal) {
  const safeSeconds = Math.max(0, secondsTotal);
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, "0");
  const seconds = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function getTimeLeft() {
  return timeLeft;
}

export function getTimeSpentFormatted() {
  return formatTime(elapsedSeconds);
}

export function stopTimer() {
  clearInterval(timerInterval);
}

export function resetTimer() {
  stopTimer();
  timeLeft = INITIAL_TIME;
  elapsedSeconds = 0;
  time.textContent = formatTime(timeLeft);
}

export function penalizeTime(seconds, onTimeUp) {
  timeLeft -= seconds;
  if (timeLeft <= 0) {
    timeLeft = 0;
    stopTimer();
    time.textContent = formatTime(timeLeft);
    onTimeUp();
    return;
  }
  time.textContent = formatTime(timeLeft);
}

export function startTimer(onTimeUp) {
  stopTimer();
  timerInterval = setInterval(() => {
    elapsedSeconds++;
    timeLeft--;
    if (timeLeft <= 0) {
      timeLeft = 0;
      stopTimer();
      time.textContent = formatTime(timeLeft);
      onTimeUp();
      return;
    }
    time.textContent = formatTime(timeLeft);
  }, 1000);
}
