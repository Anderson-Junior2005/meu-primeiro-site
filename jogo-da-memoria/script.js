const EMOJIS = ["🍕", "🚀", "🐱", "🎸", "🌵", "🎲", "🍉", "🦄", "⚡", "🎯", "🐙", "🍩", "🌈", "🎃", "🐳", "🔥", "🎈", "🍎"];

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const matchesEl = document.getElementById("matches");
const timerEl = document.getElementById("timer");
const difficultySelect = document.getElementById("difficulty");
const restartBtn = document.getElementById("restart");
const winOverlay = document.getElementById("winOverlay");
const winSummary = document.getElementById("winSummary");
const playAgainBtn = document.getElementById("playAgain");
const howToPlayBtn = document.getElementById("howToPlayBtn");
const howToPlayOverlay = document.getElementById("howToPlayOverlay");
const closeHowToPlayBtn = document.getElementById("closeHowToPlay");

let flippedCards = [];
let matchedCount = 0;
let totalPairs = 8;
let moves = 0;
let lockBoard = false;
let seconds = 0;
let timerInterval = null;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startTimer() {
  stopTimer();
  seconds = 0;
  timerEl.textContent = formatTime(seconds);
  timerInterval = setInterval(() => {
    seconds++;
    timerEl.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function buildBoard() {
  totalPairs = parseInt(difficultySelect.value, 10);
  board.classList.toggle("grid-6", totalPairs === 18);

  const symbols = shuffle(EMOJIS.slice(0, totalPairs).concat(EMOJIS.slice(0, totalPairs)));
  shuffle(symbols);

  board.innerHTML = "";
  flippedCards = [];
  matchedCount = 0;
  moves = 0;
  lockBoard = false;
  movesEl.textContent = "0";
  matchesEl.textContent = "0";
  document.getElementById("matches").nextSibling.textContent = `/${totalPairs}`;
  winOverlay.classList.remove("visible");

  symbols.forEach((symbol) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.symbol = symbol;
    card.innerHTML = `
      <div class="card-face card-back"></div>
      <div class="card-face card-front">${symbol}</div>
    `;
    card.addEventListener("click", () => onCardClick(card));
    board.appendChild(card);
  });

  startTimer();
}

function onCardClick(card) {
  if (lockBoard) return;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
  if (flippedCards.length === 2) return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [first, second] = flippedCards;
  const isMatch = first.dataset.symbol === second.dataset.symbol;

  if (isMatch) {
    first.classList.add("matched");
    second.classList.add("matched");
    matchedCount++;
    matchesEl.textContent = matchedCount;
    flippedCards = [];

    if (matchedCount === totalPairs) {
      finishGame();
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      flippedCards = [];
      lockBoard = false;
    }, 800);
  }
}

function finishGame() {
  stopTimer();
  winSummary.textContent = `Você completou ${totalPairs} pares em ${moves} tentativas e ${formatTime(seconds)}.`;
  winOverlay.classList.add("visible");
}

restartBtn.addEventListener("click", buildBoard);
playAgainBtn.addEventListener("click", buildBoard);
difficultySelect.addEventListener("change", buildBoard);

howToPlayBtn.addEventListener("click", () => howToPlayOverlay.classList.add("visible"));
closeHowToPlayBtn.addEventListener("click", () => howToPlayOverlay.classList.remove("visible"));
howToPlayOverlay.addEventListener("click", (event) => {
  if (event.target === howToPlayOverlay) {
    howToPlayOverlay.classList.remove("visible");
  }
});

buildBoard();
