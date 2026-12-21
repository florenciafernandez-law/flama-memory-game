const cards = document.querySelectorAll(".card");

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

function flipCard() {
  if (lockBoard) return;

  this.classList.add("flipped");
  if (!hasFlippedCard) {
    hasFlippedCard = true; //first click
    firstCard = this;
  } else {
    hasFlippedCard = false; //second click
    secondCard = this;
    checkForMatch();
  }
}

function checkForMatch() {
  let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? matchCards() : noMatchCards();
}

function matchCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
}

function noMatchCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    lockBoard = false;
  }, 1100); //6. Auto flip back
}

(function shuffle() {
  //3. Shuffle pairs
  cards.forEach((card) => {
    let randomPos = Math.floor(Math.random() * 12);
    card.style.order = randomPos;
  });
})();

cards.forEach((card) => {
  card.addEventListener("click", flipCard);
});
