
import Game from '../models/Game.js';

class GameUI {
    constructor() {
        // DOM elements
        this.guessElement = document.querySelector('#guess');
        this.attemptsElement = document.querySelector('#attempts');
        this.bullsElement = document.querySelector('#bulls');
        this.cowsElement = document.querySelector('#cows');

        this.submitFeedbackButton = document.querySelector('#submit-feedback');
        this.restartButton = document.querySelector('#restart');

        this.messageElement = document.querySelector('#message');

        this.historyListElement = document.querySelector('#history-list');
        this.historyCountElement = document.querySelector('#history-count');
        this.emptyHistoryElement = document.querySelector('#empty-history');

        this.gameStatusElement = document.querySelector('#game-status');

        // Game instance
        this.game = new Game();

        // Initialize game
        this.initialize();

        // Event listeners
        this.addEventListeners();
    }

    initialize() {
        this.renderGuess();
        this.renderAttempts();
        this.renderHistory();
        this.renderGameStatus();
    }

    addEventListeners() {
        this.submitFeedbackButton.addEventListener(
            'click',
            () => this.handleSubmitFeedback()
        );

        this.restartButton.addEventListener(
            'click',
            () => this.handleRestart()
        );

        this.bullsElement.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                this.handleSubmitFeedback();
            }
        });

        this.cowsElement.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                this.handleSubmitFeedback();
            }
        });
    }

    handleSubmitFeedback() {
        const bulls = Number(this.bullsElement.value);
        const cows = Number(this.cowsElement.value);

        if (
            this.bullsElement.value.trim() === '' ||
            this.cowsElement.value.trim() === ''
        ) {
            this.showMessage('Please enter both Bulls and Cows.');
            return;
        }

        const result = this.game.submitFeedback(bulls, cows);

        if (!result.success) {
            this.showMessage(result.message);
            return;
        }

        this.renderHistory();
        this.clearInputs();
        this.showMessage(result.message);

        if (result.gameOver) {
            this.handleGameOver(result);
            return;
        }

        this.game.getNextGuess();

        this.renderGuess();
        this.renderAttempts();
    }

    handleGameOver(result) {
        this.renderGameStatus();

        this.guessElement.textContent = this.game.getCurrentGuess();

        if (result.won) {
            this.gameStatusElement.textContent = 'WON';
        } else {
            this.gameStatusElement.textContent = 'GAME OVER';
        }

        this.submitFeedbackButton.disabled = true;
        this.bullsElement.disabled = true;
        this.cowsElement.disabled = true;
    }

    handleRestart() {
        this.game.start();

        this.submitFeedbackButton.disabled = false;
        this.bullsElement.disabled = false;
        this.cowsElement.disabled = false;

        this.clearInputs();

        this.messageElement.textContent = '';

        this.initialize();
    }

    renderGuess() {
        this.guessElement.textContent = this.game.getCurrentGuess() || '----';
    }

    renderAttempts() {
        this.attemptsElement.textContent = this.game.getAttempts();
    }

    renderHistory() {
        const history = this.game.getHistory();

        this.historyListElement.innerHTML = '';

        history.forEach((item, index) => {
            const listItem = document.createElement('li');

            const guess = document.createElement('strong');
            guess.textContent = item.guess;

            const feedback = document.createElement('span');
            feedback.textContent =
                `Bulls: ${item.bulls} | Cows: ${item.cows}`;

            const attempt = document.createElement('span');
            attempt.textContent = `#${index + 1}`;

            listItem.append(attempt, guess, feedback);

            this.historyListElement.appendChild(listItem);
        });

        this.historyCountElement.textContent =
            `${history.length} GUESSES`;

        this.emptyHistoryElement.hidden = history.length > 0;
    }

    renderGameStatus() {
        this.gameStatusElement.textContent = 'PLAYING';
    }

    clearInputs() {
        this.bullsElement.value = '';
        this.cowsElement.value = '';
    }

    showMessage(message) {
        this.messageElement.textContent = message;
    }
}

export default GameUI;
