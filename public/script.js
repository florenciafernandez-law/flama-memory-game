const cards = [
  { id: 1, name: "rocket", image: "🚀" },
  { id: 2, name: "pizza", image: "🍕" },
  { id: 3, name: "cat", image: "🐱" },
  { id: 4, name: "cactus", image: "🌵" },
  { id: 5, name: "guitar", image: "🎸" },
  { id: 6, name: "diamond", image: "💎" },
];

const duplicatedCards = [...cards, ...cards];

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

shuffleArray(duplicatedCards);

createCardElements();

const cardElements = document.querySelectorAll(".memory-game .card");

let revealCount = 0;
const revealCountElement = document.getElementById("reveal-count");
const timerElement = document.getElementById("timer");
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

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
  {
    revealCount++;
  }
  revealCountElement.textContent = revealCount;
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

cardElements.forEach((card) => card.addEventListener("click", flipCard));
