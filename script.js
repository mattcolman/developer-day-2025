// Game state
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;

// Speaker data for Code with Claude 2025
const speakers = [
    {
        name: 'Dario Amodei',
        title: 'CEO at Anthropic',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/689a240f28a630c1b560618f_Anthropic-dario-amodei.jpg'
    },
    {
        name: 'Mike Krieger',
        title: 'CPO at Anthropic',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/682b6f5d7523a6c9c498f5e5_mike-krieger.jpg'
    },
    {
        name: 'Cat Wu',
        title: 'Product Manager at Anthropic',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/682420637566e243aa62dbe7_cat-wu.webp'
    },
    {
        name: 'Dianne Penn',
        title: 'Head of Product Management (Research)',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/6823ec2b06cb0a301cc32905_dianne-penn.jpg'
    },
    {
        name: 'Michael Gerstenhaber',
        title: 'Head of Product Management',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/6823eac7933aa2d7082571a8_michael-gerstenhaber.webp'
    },
    {
        name: 'Boris Cherny',
        title: 'Member of Technical Staff',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/68242073ba5cbaf37d851202_boris-cherny.webp'
    },
    {
        name: 'Beyang Liu',
        title: 'Co-founder & CTO at Sourcegraph',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/682b7dd6c1abaedea9dc595c_beyang-liu.jpg'
    },
    {
        name: 'Danny Wu',
        title: 'Head of AI Products at Canva',
        image: 'https://cdn.prod.website-files.com/67ed58c92cfedc451ebbbca1/682b7e9ae7fddf368670399b_danny-wu.jpg'
    }
];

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
    const cardPairs = [...speakers, ...speakers];

    // Shuffle cards
    shuffleArray(cardPairs);

    // Create card elements
    gameBoard.innerHTML = '';
    cardPairs.forEach((speaker, index) => {
        const card = createCard(speaker, index);
        cards.push(card);
        gameBoard.appendChild(card.element);
    });

    // Hide win modal
    winModal.classList.add('hidden');
}

// Create a card element
function createCard(speaker, index) {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.dataset.index = index;

    cardElement.innerHTML = `
        <div class="card-face card-front">
            <img src="${speaker.image}" alt="${speaker.name}" class="speaker-avatar">
            <div class="speaker-name">${speaker.name}</div>
        </div>
        <div class="card-face card-back"></div>
    `;

    const card = {
        element: cardElement,
        speaker: speaker,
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

    if (card1.speaker.name === card2.speaker.name) {
        // Match found
        card1.matched = true;
        card2.matched = true;
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');

        matchedPairs++;
        updateStats();
        flippedCards = [];

        // Check if game is won
        if (matchedPairs === speakers.length) {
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
    pairsDisplay.textContent = `${matchedPairs}/${speakers.length}`;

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
