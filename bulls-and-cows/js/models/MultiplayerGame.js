import Player from "./Player.js";

export default class MultiplayerGame {
    constructor(player1Secret, player2Secret) {
        this.start(player1Secret, player2Secret);
    }

    // Each player tries to guess the opponent's secret.
    start(player1Secret, player2Secret) {
        this.player1 = new Player(player2Secret);
        this.player2 = new Player(player1Secret);

        this.round = 1;
        this.winner = null;
        this.isGameOver = false;

        this.player1Submitted = false;
        this.player2Submitted = false;
    }

    // Allow each player to submit one guess per round.
    submitGuess(playerId, guess) {
        if (this.isGameOver) {
            return {
                success: false,
                message: "The game is already over."
            };
        }

        if (playerId !== 1 && playerId !== 2) {
            return {
                success: false,
                message: "Invalid player."
            };
        }

        if (
            (playerId === 1 && this.player1Submitted) ||
            (playerId === 2 && this.player2Submitted)
        ) {
            return {
                success: false,
                message: "Wait for the other player."
            };
        }

        const player = playerId === 1
            ? this.player1
            : this.player2;

        const result = player.submitGuess(guess);

        if (!result.success) {
            return result;
        }

        if (playerId === 1) {
            this.player1Submitted = true;
        } else {
            this.player2Submitted = true;
        }

        // Evaluate the round once both players have guessed.
        if (this.player1Submitted && this.player2Submitted) {
            this.finishRound();
        }

        return {
            success: true,
            bulls: result.bulls,
            cows: result.cows,
            gameOver: this.isGameOver,
            winner: this.winner,
            round: this.round
        };
    }

    // Determine the winner or move to the next round.
    finishRound() {
        const player1Won = this.player1.isOver();
        const player2Won = this.player2.isOver();

        if (player1Won && player2Won) {
            this.winner = "draw";
            this.isGameOver = true;
        } else if (player1Won) {
            this.winner = 1;
            this.isGameOver = true;
        } else if (player2Won) {
            this.winner = 2;
            this.isGameOver = true;
        } else {
            this.round++;

            this.player1Submitted = false;
            this.player2Submitted = false;
        }
    }

    // Return the current round number.
    getRound() {
        return this.round;
    }

    // Return the winner, a draw, or null while the game is active.
    getWinner() {
        return this.winner;
    }

    // Check whether the match has ended.
    isOver() {
        return this.isGameOver;
    }
}