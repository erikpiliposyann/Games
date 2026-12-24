import MultiplayerGame from "../models/MultiplayerGame.js";

import {
    createHistory,
    renderHistory,
    showMessage,
    setControlsDisabled
} from "./shared.js";

export default class MultiplayearUI {
    constructor(container) {
        this.container = container;

        this.game = null;

        this.player1Secret = null;
        this.player2Secret = null;

        this.renderSetup();
    }

    // Let both players choose their secret numbers.
    renderSetup() {
        this.container.innerHTML = `
            <div class="mode-header">
                <div class="mode-label">
                    <span class="status-dot"></span>
                    Local Multiplayer
                </div>

                <p class="mode-description">
                    Choose your secret numbers.
                    Look away while the other player enters theirs.
                </p>
            </div>

            <div class="game-layout">
                ${this.createSecretPanel(1)}
                ${this.createSecretPanel(2)}
            </div>
        `;

        this.bindSetupEvents();
    }

    createSecretPanel(playerId) {
        return `
            <section
                class="panel player-panel ${playerId === 2 ? "player-two" : ""}"
                id="player-${playerId}"
            >
                <div class="panel-header">
                    <div class="player-title">
                        <span class="player-number">
                            ${playerId}
                        </span>

                        <h2>Player ${playerId}</h2>
                    </div>
                </div>

                <form class="secret-form" autocomplete="off">
                    <div class="input-group">
                        <label for="secret-${playerId}">
                            YOUR SECRET NUMBER
                        </label>

                        <input
                            class="guess-input"
                            id="secret-${playerId}"
                            type="password"
                            inputmode="numeric"
                            autocomplete="new-password"
                            maxlength="4"
                            placeholder="----"
                            required
                        >

                        <span class="input-hint">
                            Choose 4 unique digits.
                        </span>
                    </div>

                    <button class="submit-button" type="submit">
                        Lock Secret
                        <span>→</span>
                    </button>
                </form>

                <div class="message" role="status"></div>
            </section>
        `;
    }

    bindSetupEvents() {
        for (let playerId = 1; playerId <= 2; ++playerId) {
            const panel = this.container.querySelector(
                `#player-${playerId}`
            );

            const form = panel.querySelector(".secret-form");

            form.addEventListener("submit", event => {
                event.preventDefault();

                this.handleSecret(playerId);
            });
        }
    }

    // Validate and store the player's secret.
    handleSecret(playerId) {
        const panel = this.container.querySelector(
            `#player-${playerId}`
        );

        const input = panel.querySelector("input");

        const secret = input.value;

        if (
            !/^\d{4}$/.test(secret) ||
            new Set(secret).size !== 4
        ) {
            showMessage(
                panel,
                "Enter 4 unique digits.",
                "error"
            );

            return;
        }

        if (playerId === 1) {
            this.player1Secret = secret;
        } else {
            this.player2Secret = secret;
        }

        input.value = "";

        setControlsDisabled(panel, true);

        showMessage(
            panel,
            "Secret locked. Waiting for the other player...",
            "waiting"
        );

        if (this.player1Secret && this.player2Secret) {
            this.startGame();
        }
    }

    // Start the match once both secrets are ready.
    startGame() {
        this.game = new MultiplayerGame(
            this.player1Secret,
            this.player2Secret
        );

        this.player1Secret = null;
        this.player2Secret = null;

        this.renderGame();
        this.bindGameEvents();
    }

    renderGame() {
        this.container.innerHTML = `
            <div class="mode-header">
                <div class="mode-label">
                    <span class="status-dot"></span>

                    <span id="round">
                        Round ${this.game.getRound()}
                    </span>
                </div>

                <p class="mode-description">
                    Guess your opponent's number.
                    Each player gets one attempt per round.
                </p>
            </div>

            <div id="game-result" role="status"></div>

            <div class="game-layout">
                ${this.createPlayerPanel(1)}
                ${this.createPlayerPanel(2)}
            </div>
        `;
    }

    createPlayerPanel(playerId) {
        return `
            <section
                class="panel player-panel ${playerId === 2 ? "player-two" : ""}"
                id="player-${playerId}"
            >
                <div class="panel-header">
                    <div class="player-title">
                        <span class="player-number">
                            ${playerId}
                        </span>

                        <h2>Player ${playerId}</h2>
                    </div>

                    <span class="counter attempts">
                        0 ATTEMPTS
                    </span>
                </div>

                <form class="guess-form" autocomplete="off">
                    <div class="input-group">
                        <label for="guess-${playerId}">
                            YOUR GUESS
                        </label>

                        <input
                            class="guess-input"
                            id="guess-${playerId}"
                            type="text"
                            inputmode="numeric"
                            maxlength="4"
                            placeholder="----"
                            required
                        >
                    </div>

                    <button class="submit-button" type="submit">
                        Submit Guess
                        <span>→</span>
                    </button>
                </form>

                <div class="message" role="status"></div>

                ${createHistory()}
            </section>
        `;
    }

    bindGameEvents() {
        for (let playerId = 1; playerId <= 2; ++playerId) {
            const panel = this.container.querySelector(
                `#player-${playerId}`
            );

            const form = panel.querySelector(".guess-form");

            form.addEventListener("submit", event => {
                event.preventDefault();

                this.handleGuess(playerId);
            });
        }
    }

    // Submit one guess and wait for the other player.
    handleGuess(playerId) {
        const panel = this.container.querySelector(
            `#player-${playerId}`
        );

        const input = panel.querySelector("input");

        const guess = input.value;

        const currentRound = this.game.getRound();

        const result = this.game.submitGuess(playerId, guess);

        if (!result.success) {
            showMessage(
                panel,
                result.message,
                "error"
            );

            return;
        }

        input.value = "";

        setControlsDisabled(panel, true);

        panel.classList.add("waiting");

        showMessage(
            panel,
            "Waiting for the other player...",
            "waiting"
        );

        if (this.game.isOver()) {
            this.updatePlayers();
            this.handleGameOver();

            return;
        }

        if (this.game.getRound() !== currentRound) {
            this.updatePlayers();
            this.startNextRound();
        }
    }

    // Reveal both results after the round is complete.
    updatePlayers() {
        this.updatePlayer(1, this.game.player1);
        this.updatePlayer(2, this.game.player2);
    }

    updatePlayer(playerId, player) {
        const panel = this.container.querySelector(
            `#player-${playerId}`
        );

        const attempts = panel.querySelector(".attempts");

        const history = player.getHistory();

        const lastGuess = history[history.length - 1];

        attempts.textContent = player.getAttempts() === 1
            ? "1 ATTEMPT"
            : `${player.getAttempts()} ATTEMPTS`;

        renderHistory(panel, history);

        panel.classList.remove("waiting");

        if (lastGuess) {
            showMessage(
                panel,
                `${lastGuess.bulls} Bulls · ${lastGuess.cows} Cows`
            );
        }
    }

    // Unlock both players for the next round.
    startNextRound() {
        const round = this.container.querySelector("#round");

        round.textContent = `Round ${this.game.getRound()}`;

        const panels = this.container.querySelectorAll(
            ".player-panel"
        );

        panels.forEach(panel => {
            setControlsDisabled(panel, false);
        });
    }

    // Display the winner or a draw.
    handleGameOver() {
        const winner = this.game.getWinner();

        const result = this.container.querySelector("#game-result");

        const round = this.container.querySelector("#round");

        const panels = this.container.querySelectorAll(
            ".player-panel"
        );

        panels.forEach(panel => {
            setControlsDisabled(panel, true);

            panel.classList.remove("waiting");
        });

        round.textContent = `Game Over · Round ${this.game.getRound()}`;

        result.className = "game-result";

        if (winner === "draw") {
            result.textContent = "It's a Draw!";

            panels.forEach(panel => {
                panel.classList.add("winner");
            });

            return;
        }

        result.textContent = `Player ${winner} Wins!`;

        const winnerPanel = this.container.querySelector(
            `#player-${winner}`
        );

        winnerPanel.classList.add("winner");
    }
}