import { Game } from './src/Game.js';

const SIZE = 5;
const game = new Game(SIZE);

const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const messageEl = document.getElementById('message');
const newGameBtn = document.getElementById('new-game');
const solveBtn = document.getElementById('solve');

const cells = [];

function buildBoard() {
    boardEl.style.gridTemplateColumns = `repeat(${SIZE}, 60px)`;

    for (let row = 0; row < SIZE; row++) {
        cells[row] = [];
        for (let col = 0; col < SIZE; col++) {
            const cell = document.createElement('button');
            cell.className = 'cell';
            cell.addEventListener('click', () => {
                game.press(row, col);
                render();
            });
            boardEl.appendChild(cell);
            cells[row][col] = cell;
        }
    }
}

function render() {
    const state = game.getState();

    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            const cell = cells[row][col];
            const isOn = state.matrix[row][col] === 1;
            cell.classList.toggle('on', isOn);
            cell.classList.toggle('off', !isOn);
        }
    }

    movesEl.textContent = state.moveCount;

    if (state.isWon) {
        messageEl.textContent = state.solution
            ? `Solved in ${state.solution.length} moves`
            : 'You Win!';
    } else {
        messageEl.textContent = '';
    }
}

newGameBtn.addEventListener('click', () => {
    game.newGame();
    render();
});

solveBtn.addEventListener('click', () => {
    const moves = game.solve();

    if (moves === null) {
        messageEl.textContent = 'No solution';
    }

    render();
});

buildBoard();
game.newGame();
render();