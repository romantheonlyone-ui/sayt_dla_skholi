// Переключение между играми
const tabs = document.querySelectorAll('.game-tab');
const tictactoeDiv = document.getElementById('tictactoe');
const memoryDiv = document.getElementById('memory');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const game = tab.dataset.game;
    if (game === 'tictactoe') {
      tictactoeDiv.classList.remove('game-hidden');
      tictactoeDiv.classList.add('game-visible');
      memoryDiv.classList.remove('game-visible');
      memoryDiv.classList.add('game-hidden');
    } else {
      memoryDiv.classList.remove('game-hidden');
      memoryDiv.classList.add('game-visible');
      tictactoeDiv.classList.remove('game-visible');
      tictactoeDiv.classList.add('game-hidden');
    }
  });
});

// Крестики-нолики
let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;
const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function renderBoard() {
  const boardElement = document.getElementById('board');
  boardElement.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.textContent = board[i] || '';
    cell.addEventListener('click', () => makeMove(i));
    boardElement.appendChild(cell);
  }
}

function makeMove(index) {
  if (!gameActive || board[index]) return;
  
  board[index] = currentPlayer;
  renderBoard();
  
  if (checkWin()) {
    document.getElementById('gameStatus').textContent = `🏆 Игрок ${currentPlayer} победил! 🏆`;
    gameActive = false;
    return;
  }
  
  if (board.every(cell => cell)) {
    document.getElementById('gameStatus').textContent = '🤝 Ничья! 🤝';
    gameActive = false;
    return;
  }
  
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  document.getElementById('gameStatus').textContent = `Ход игрока ${currentPlayer}`;
}

function checkWin() {
  return winPatterns.some(pattern => {
    const [a,b,c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function resetTicTacToe() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  renderBoard();
  document.getElementById('gameStatus').textContent = 'Ваш ход (X)';
}

// Найди пару
const emojis = ['💻', '📱', '⌨️', '🖥️', '🧠', '📡', '🛰️', '🔐'];
let cards = [];
let flippedCards = [];
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

function initMemoryGame() {
  const doubled = [...emojis, ...emojis];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  cards = doubled.map((emoji, index) => ({
    id: index,
    emoji: emoji,
    flipped: false,
    matched: false
  }));
  flippedCards = [];
  lockBoard = false;
  moves = 0;
  matchedPairs = 0;
  updateMemoryStats();
  renderMemoryBoard();
}

function renderMemoryBoard() {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';
  cards.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.classList.add('memory-card');
    if (card.flipped || card.matched) {
      cardDiv.classList.add('flipped');
      cardDiv.textContent = card.emoji;
    } else {
      cardDiv.textContent = '?';
    }
    cardDiv.addEventListener('click', () => flipCard(card.id));
    grid.appendChild(cardDiv);
  });
}

function flipCard(id) {
  if (lockBoard) return;
  const card = cards.find(c => c.id === id);
  if (card.flipped || card.matched) return;
  
  card.flipped = true;
  flippedCards.push(card);
  renderMemoryBoard();
  
  if (flippedCards.length === 2) {
    moves++;
    updateMemoryStats();
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.emoji === card2.emoji) {
    card1.matched = true;
    card2.matched = true;
    card1.flipped = false;
    card2.flipped = false;
    matchedPairs++;
    updateMemoryStats();
    flippedCards = [];
    renderMemoryBoard();
    
    if (matchedPairs === 8) {
      setTimeout(() => {
        alert('🎉 Поздравляю! Ты нашёл все пары! 🎉');
      }, 50);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      card1.flipped = false;
      card2.flipped = false;
      flippedCards = [];
      lockBoard = false;
      renderMemoryBoard();
    }, 800);
  }
}

function updateMemoryStats() {
  document.getElementById('movesCount').textContent = moves;
  document.getElementById('matchedPairs').textContent = matchedPairs;
}

function resetMemory() {
  initMemoryGame();
}

// Инициализация
renderBoard();
initMemoryGame();

document.getElementById('resetTicTacToe').addEventListener('click', resetTicTacToe);
document.getElementById('resetMemory').addEventListener('click', resetMemory);