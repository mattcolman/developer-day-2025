// Game state
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;

// Card symbols (emojis)
const symbols = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎹'];

// DOM elements
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const resetBtn = document.getElementById('resetBtn');
const winModal = document.getElementById('winModal');
const playAgainBtn = document.getElementById('playAgainBtn');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');

// Initialize game
function initGame() {
    // Reset game state
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    gameStarted = false;

    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // Update displays
    updateStats();

    // Create card pairs
    const cardPairs = [...symbols, ...symbols];

    // Shuffle cards
    shuffleArray(cardPairs);

    // Create card elements
    gameBoard.innerHTML = '';
    cardPairs.forEach((symbol, index) => {
        const card = createCard(symbol, index);
        cards.push(card);
        gameBoard.appendChild(card.element);
    });

    // Hide win modal
    winModal.classList.add('hidden');
}

// Create a card element
function createCard(symbol, index) {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.dataset.index = index;

    cardElement.innerHTML = `
        <div class="card-face card-front">${symbol}</div>
        <div class="card-face card-back"></div>
    `;

    const card = {
        element: cardElement,
        symbol: symbol,
        flipped: false,
        matched: false
    };

    cardElement.addEventListener('click', () => handleCardClick(card));

    return card;
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Handle card click
function handleCardClick(card) {
    // Start timer on first card flip
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    // Ignore if card is already flipped or matched
    if (card.flipped || card.matched || flippedCards.length >= 2) {
        return;
    }

    // Flip card
    card.flipped = true;
    card.element.classList.add('flipped');
    flippedCards.push(card);

    // Check for match when two cards are flipped
    if (flippedCards.length === 2) {
        moves++;
        updateStats();
        checkMatch();
    }
}

// Check if flipped cards match
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.symbol === card2.symbol) {
        // Match found
        card1.matched = true;
        card2.matched = true;
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');

        matchedPairs++;
        updateStats();
        flippedCards = [];

        // Check if game is won
        if (matchedPairs === symbols.length) {
            setTimeout(winGame, 500);
        }
    } else {
        // No match - flip cards back after delay
        setTimeout(() => {
            card1.flipped = false;
            card2.flipped = false;
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        updateStats();
    }, 1000);
}

// Update stats display
function updateStats() {
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `${matchedPairs}/${symbols.length}`;

    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Win game
function winGame() {
    clearInterval(timerInterval);
    finalMoves.textContent = moves;
    finalTime.textContent = timerDisplay.textContent;
    winModal.classList.remove('hidden');
}

// Event listeners
resetBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Start the game
initGame();
