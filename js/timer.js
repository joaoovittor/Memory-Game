import { time } from "./dom.js";

const INITIAL_TIME = 120;
let timeLeft = INITIAL_TIME;
let timerInterval;
let countdownElapsedSeconds = 0;
let penaltySeconds = 0;
let countdownStartedAt = null;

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
  return formatTime(INITIAL_TIME - timeLeft);
}

function updateCountdownElapsed() {
  if (countdownStartedAt !== null) {
    countdownElapsedSeconds = Math.floor(
      (Date.now() - countdownStartedAt) / 1000,
    );
  }
}

export function stopTimer() {
  clearInterval(timerInterval);
  updateCountdownElapsed();
  if (countdownStartedAt !== null) {
    timeLeft = Math.max(
      0,
      INITIAL_TIME - penaltySeconds - countdownElapsedSeconds,
    );
    time.textContent = formatTime(timeLeft);
  }
  countdownStartedAt = null;
}

export function resetTimer() {
  stopTimer();
  timeLeft = INITIAL_TIME;
  countdownElapsedSeconds = 0;
  penaltySeconds = 0;
  time.textContent = formatTime(timeLeft);
}

export function penalizeTime(seconds, onTimeUp) {
  updateCountdownElapsed();
  penaltySeconds += seconds;
  timeLeft = Math.max(
    0,
    INITIAL_TIME - penaltySeconds - countdownElapsedSeconds,
  );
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
  countdownElapsedSeconds = 0;
  penaltySeconds = 0;
  countdownStartedAt = Date.now();
  timeLeft = INITIAL_TIME;

  timerInterval = setInterval(() => {
    updateCountdownElapsed();
    timeLeft = Math.max(
      0,
      INITIAL_TIME - penaltySeconds - countdownElapsedSeconds,
    );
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
