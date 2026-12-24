import CandidateGenerator from '../logic/CandidateGenerator.js';
import BullsAndCows from '../logic/BullsAndCows.js';

export default class Player {
    #secret;

    // Initialize the player with a given or randomly generated secret.
    constructor(secret = null) {
        this.candidateGenerator = new CandidateGenerator();
        this.bullsAndCows = new BullsAndCows();

        this.start(secret);
    }

    // Reset the player's progress and assign a secret number.
    start(secret = null) {
        if (secret !== null && !this.isValidGuess(secret)) {
            throw new Error('Invalid secret number.');
        }

        this.#secret = secret ?? this.generateSecret();
        this.attempts = 0;
        this.history = [];
        this.isGameOver = false;
    }

    // Pick a random number from all valid candidates.
    generateSecret() {
        const candidates = this.candidateGenerator.generate();
        const index = Math.floor(Math.random() * candidates.length);

        return candidates[index];
    }

    // A valid guess contains exactly four unique digits.
    isValidGuess(guess) {
        return (
            typeof guess === 'string' &&
            /^\d{4}$/.test(guess) &&
            new Set(guess).size === 4
        );
    }

    // Evaluate the guess and update the player's progress.
    submitGuess(guess) {
        if (this.isGameOver) {
            return {
                success: false,
                message: 'The game is already over.'
            };
        }

        if (!this.isValidGuess(guess)) {
            return {
                success: false,
                message: 'Enter four unique digits.'
            };
        }

        const { bulls, cows } = this.bullsAndCows.getResult(
            this.#secret,
            guess
        );

        this.attempts++;

        this.history.push({
            guess,
            bulls,
            cows
        });

        // Four bulls mean the player found the secret number.
        if (bulls === 4) {
            this.isGameOver = true;

            return {
                success: true,
                gameOver: true,
                won: true,
                bulls,
                cows,
                message: 'You guessed the number!',
                history: this.getHistory()
            };
        }

        return {
            success: true,
            gameOver: false,
            won: false,
            bulls,
            cows,
            message: 'Keep guessing!',
            history: this.getHistory()
        };
    }

    // Return a copy of the player's guess history.
    getHistory() {
        return this.history.map(item => ({ ...item }));
    }

    // Return the number of valid attempts.
    getAttempts() {
        return this.attempts;
    }

    // Check whether the player has won.
    isOver() {
        return this.isGameOver;
    }
}