// const cards = [
//   { id: 1, name: "rocket", image: "🚀" },
//   { id: 2, name: "pizza", image: "🍕" },
//   { id: 3, name: "cat", image: "🐱" },
//   { id: 4, name: "cactus", image: "🌵" },
//   { id: 5, name: "guitar", image: "🎸" },
//   { id: 6, name: "diamond", image: "💎" },
// ];

// const duplicatedCards = [...cards, ...cards];
let cards = [];
let duplicatedCards = [];
async function fetchCards() {
  const response = await fetch("/api/cards");
  cards = await response.json();
  duplicatedCards = [...cards, ...cards];
}
function createCardElements() {
  for (const card of duplicatedCards) {
    const cardElement = document.createElement("div");
    cardElement.classList.add("card");
    cardElement.dataset.framework = card.name;
    cardElement.innerHTML = `<div class="card-inner">
        <div class="card-front">${card.image}</div>
        <div class="card-back">❓</div>
      </div>`;
    document.querySelector(".memory-game").appendChild(cardElement);
  }
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// shuffleArray(duplicatedCards);

// createCardElements();

// const cardElements = document.querySelectorAll(".memory-game .card");

let revealCount = 0;
const revealCountElement = document.getElementById("reveal-count");
const timerElement = document.getElementById("timer");
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let timeLeft = 120; // 2 minutes in seconds
let timerId = null;

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    updateTimer();
  }, 1000);
}

function updateTimer() {
  if (timeLeft <= 0) {
    setTimeout(() => {
      alert("Time's up! Game over.");
      stopTimer();
    }, 200); // Delay to ensure the last second is displayed
  }
}

function stopTimer() {
  clearInterval(timerId);
}

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;
  if (timerId === null) {
    startTimer();
  }

  this.classList.add("flipped");

  revealCountElement.textContent = revealCount;
  if (!hasFlippedCard) {
    hasFlippedCard = true; //first click
    firstCard = this;
  } else {
    hasFlippedCard = false; //second click
    secondCard = this;
    revealCountElement.textContent = revealCount;
    checkForMatch();
  }
}

function revealCounter() {
  revealCount++;
  revealCountElement.textContent = revealCount;
  if (revealCount === cards.length) {
    setTimeout(() => {
      alert("Congratulations! You've matched all cards.");
    }, 200);
    stopTimer();
  }
}

function checkForMatch() {
  let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? matchCards() : noMatchCards();
}

function matchCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  revealCounter();
}

function noMatchCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    lockBoard = false;
  }, 1100); //6. Auto flip back
}

// cardElements.forEach((card) => card.addEventListener("click", flipCard));
async function initializeGame() {
  await fetchCards();

  shuffleArray(duplicatedCards);

  createCardElements();

  const cardElements = document.querySelectorAll(".memory-game .card");

  cardElements.forEach((card) => card.addEventListener("click", flipCard));
}
initializeGame();
