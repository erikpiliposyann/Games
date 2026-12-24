import Game from "../models/Game.js";

import {
    createHistory,
    renderHistory,
    showMessage,
    setControlsDisabled
} from "./shared.js";

export default class ComputerUI {
    constructor(container) {
        this.container = container;

        this.game = new Game();

        this.render();
        this.getElements();
        this.bindEvents();
        this.updateUI();
    }

    render() {
        this.container.innerHTML = `
            <div class="mode-header">
                <div class="mode-label">
                    <span class="status-dot"></span>
                    Minimax Algorithm
                </div>

                <p class="mode-description">
                    Think of a 4-digit number with unique digits.
                    The computer will try to guess it.
                </p>
            </div>

            <div class="game-layout">
                <section class="panel">
                    <div class="panel-header">
                        <h2>Computer's Guess</h2>

                        <span class="counter" id="attempts">
                            TRY 1
                        </span>
                    </div>

                    <div class="guess-display" id="guess"></div>

                    <form id="feedback-form">
                        <div class="feedback-inputs">
                            <div class="input-group">
                                <label for="bulls">BULLS</label>

                                <input
                                    id="bulls"
                                    type="number"
                                    min="0"
                                    max="4"
                                    placeholder="0"
                                    required
                                >
                            </div>

                            <div class="input-group">
                                <label for="cows">COWS</label>

                                <input
                                    id="cows"
                                    type="number"
                                    min="0"
                                    max="4"
                                    placeholder="0"
                                    required
                                >
                            </div>
                        </div>

                        <button class="submit-button" type="submit">
                            Submit Feedback
                            <span>→</span>
                        </button>
                    </form>

                    <div class="message" role="status"></div>
                </section>

                <section class="panel">
                    ${createHistory()}
                </section>
            </div>
        `;
    }

    getElements() {
        this.guessElement = this.container.querySelector("#guess");

        this.attemptsElement = this.container.querySelector("#attempts");

        this.bullsElement = this.container.querySelector("#bulls");

        this.cowsElement = this.container.querySelector("#cows");

        this.form = this.container.querySelector("#feedback-form");
    }

    // Display each digit separately.
    renderGuess() {
        const guess = this.game.getCurrentGuess();

        this.guessElement.innerHTML = "";

        for (const digit of guess) {
            const element = document.createElement("div");

            element.className = "digit";
            element.textContent = digit;

            this.guessElement.appendChild(element);
        }
    }

    updateUI() {
        this.renderGuess();

        this.attemptsElement.textContent =
            `TRY ${this.game.getAttempts()}`;

        renderHistory(
            this.container,
            this.game.getHistory()
        );
    }

    // Process feedback and request the next guess.
    handleSubmit() {
        const bulls = this.bullsElement.valueAsNumber;
        const cows = this.cowsElement.valueAsNumber;

        const result = this.game.submitFeedback(bulls, cows);

        if (!result.success) {
            showMessage(
                this.container,
                result.message,
                "error"
            );

            if (result.gameOver) {
                setControlsDisabled(this.container, true);

                renderHistory(
                    this.container,
                    this.game.getHistory()
                );
            }

            return;
        }

        if (result.gameOver) {
            this.updateUI();

            setControlsDisabled(this.container, true);

            showMessage(
                this.container,
                `The computer guessed your number in ${this.game.getAttempts()} attempts!`
            );

            return;
        }

        this.game.getNextGuess();

        this.form.reset();

        this.updateUI();

        const remaining = this.game.getRemainingCandidates();

        showMessage(
            this.container,
            `${remaining} possible numbers remaining`
        );

        this.bullsElement.focus();
    }

    bindEvents() {
        this.form.addEventListener("submit", event => {
            event.preventDefault();

            this.handleSubmit();
        });
    }
}