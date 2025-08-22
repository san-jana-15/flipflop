const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");
const shuffleBtn = document.getElementById("shuffleBtn");

let cardsArray = ["🍉","🍍","🍎","🥝","🍓","🍌","🍇","🍒"];
let cards = [...cardsArray, ...cardsArray]; // duplicate for pairs
let firstCard, secondCard;
let lockBoard = false;
let matchedCount = 0;

// Fisher-Yates Shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Create Game Board
function createBoard() {
  gameBoard.innerHTML = "";
  shuffle(cards).forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${symbol}</div>
        <div class="card-back">❓</div>
      </div>
    `;
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

// Flip Card
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

// Check if two cards match
function checkMatch() {
  const isMatch =
    firstCard.querySelector(".card-front").textContent ===
    secondCard.querySelector(".card-front").textContent;

  isMatch ? disableCards() : unflipCards();
}

// If match, keep open
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
  matchedCount++;

  if (matchedCount === cardsArray.length) {
    setTimeout(() => alert("🎉 You Won!"), 500);
  }
}

// If not match, flip back
function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetBoard();
  }, 1000);
}

// Reset selection
function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Restart Game
function restartGame() {
  matchedCount = 0;
  createBoard();
}

// Shuffle Button
function shuffleGame() {
  matchedCount = 0;
  createBoard();
}

restartBtn.addEventListener("click", restartGame);
shuffleBtn.addEventListener("click", shuffleGame);

// Start game on load
createBoard();
