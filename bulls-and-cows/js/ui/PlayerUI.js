import Player from "../models/Player.js";

import {
    createHistory,
    renderHistory,
    showMessage,
    setControlsDisabled
} from "./shared.js";

export default class PlayerUI {
    constructor(container) {
        this.container = container;

        this.player = new Player();

        this.render();
        this.getElements();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = `
            <div class="mode-header">
                <div class="mode-label">
                    <span class="status-dot"></span>
                    Solo Challenge
                </div>

                <p class="mode-description">
                    The computer has chosen a secret number.
                    Use Bulls and Cows to find it.
                </p>
            </div>

            <div class="game-layout">
                <section class="panel">
                    <div class="panel-header">
                        <h2>Your Guess</h2>

                        <span class="counter" id="attempts">
                            0 ATTEMPTS
                        </span>
                    </div>

                    <form id="guess-form" autocomplete="off">
                        <div class="input-group">
                            <label for="player-guess">
                                ENTER YOUR NUMBER
                            </label>

                            <input
                                class="guess-input"
                                id="player-guess"
                                type="text"
                                inputmode="numeric"
                                maxlength="4"
                                placeholder="----"
                                required
                            >

                            <span class="input-hint">
                                Enter 4 unique digits from 0 to 9.
                            </span>
                        </div>

                        <button class="submit-button" type="submit">
                            Submit Guess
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
        this.form = this.container.querySelector("#guess-form");

        this.guessInput = this.container.querySelector("#player-guess");

        this.attemptsElement = this.container.querySelector("#attempts");
    }

    // Update the attempt counter and guess history.
    updateUI() {
        const attempts = this.player.getAttempts();

        this.attemptsElement.textContent = attempts === 1
            ? "1 ATTEMPT"
            : `${attempts} ATTEMPTS`;

        renderHistory(
            this.container,
            this.player.getHistory()
        );
    }

    handleSubmit() {
        const guess = this.guessInput.value;

        const result = this.player.submitGuess(guess);

        if (!result.success) {
            showMessage(
                this.container,
                result.message,
                "error"
            );

            return;
        }

        this.updateUI();

        if (result.won) {
            setControlsDisabled(this.container, true);

            showMessage(
                this.container,
                `You won in ${this.player.getAttempts()} attempts!`
            );

            return;
        }

        showMessage(
            this.container,
            `${result.bulls} Bulls · ${result.cows} Cows`
        );

        this.form.reset();

        this.guessInput.focus();
    }

    bindEvents() {
        this.form.addEventListener("submit", event => {
            event.preventDefault();

            this.handleSubmit();
        });
    }
}