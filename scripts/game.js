const container = document.getElementById('container');
const scoreDiv = document.getElementById('score');
const messageDiv = document.getElementById('message');
const restartBtn = document.getElementById('restart');
let score = 0;
let gameOver = false;
let cells = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function setupGame() {
  container.innerHTML = '';
  score = 0;
  gameOver = false;
  scoreDiv.textContent = 'Diamonds Collected: 0';
  messageDiv.textContent = '';
  restartBtn.style.display = 'none';
  cells = [];

  const items = Array(8).fill('diamond').concat(Array(8).fill('bomb'));
  shuffle(items);

  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.type = items[i];

    const flipInner = document.createElement('div');
    flipInner.className = 'flip-inner';

    const flipFront = document.createElement('div');
    flipFront.className = 'flip-front';

    const flipBack = document.createElement('div');
    flipBack.className = 'flip-back';

    if (items[i] === 'diamond') {
      const diamond = document.createElement('div');
      diamond.className = 'diamond';
      flipBack.appendChild(diamond);
    } else {
      const bomb = document.createElement('div');
      bomb.className = 'bomb';
      flipBack.appendChild(bomb);
    }

    flipInner.appendChild(flipFront);
    flipInner.appendChild(flipBack);
    cell.appendChild(flipInner);

    const handleClick = function () {
      if (gameOver || cell.classList.contains('flipped')) return;
      cell.classList.add('flipped');
      if (cell.dataset.type === 'diamond') {
        score++;
        scoreDiv.textContent = 'Diamonds Collected: ' + score;
        if (score === 8) {
          messageDiv.textContent = '💎 You collected all diamonds! You win!';
          gameOver = true;
          restartBtn.style.display = 'inline-block';
        }
      } else {
        messageDiv.textContent = '💥 Boom! Game Over!';
        gameOver = true;
        revealAll();
        restartBtn.style.display = 'inline-block';
      }
    };

    cell.addEventListener('click', handleClick);
    cell.addEventListener('touchstart', handleClick);

    container.appendChild(cell);
    cells.push(cell);
  }
}

function revealAll() {
  cells.forEach(cell => {
    if (!cell.classList.contains('flipped')) {
      cell.classList.add('flipped');
    }
  });
}

restartBtn.addEventListener('click', setupGame);
setupGame();