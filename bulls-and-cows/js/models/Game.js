import CandidateGenerator from '../logic/CandidateGenerator.js';
import BullsAndCows from '../logic/BullsAndCows.js';
import MinimaxSolver from '../logic/MinimaxSolver.js';

export default class Game {
    // Initialize the game components and start a new session.
    constructor() {
        this.candidateGenerator = new CandidateGenerator();
        this.bullsAndCows = new BullsAndCows();
        this.minimaxSolver = new MinimaxSolver();

        this.allNumbers = [];
        this.candidates = [];
        this.currentGuess = null;
        this.attempts = 0;
        this.history = [];
        this.isGameOver = false;

        this.start();
    }

    // Reset the game state and make the first guess.
    start() {
        this.allNumbers = this.candidateGenerator.generate();
        this.candidates = [...this.allNumbers];

        this.currentGuess = null;
        this.attempts = 0;
        this.history = [];
        this.isGameOver = false;

        return this.getNextGuess();
    }

    // Use minimax to choose the next guess unless only one candidate remains.
    getNextGuess() {
        if (this.isGameOver || this.candidates.length === 0) {
            return null;
        }

        if (this.candidates.length === 1) {
            this.currentGuess = this.candidates[0];
        } else {
            this.currentGuess = this.minimaxSolver.findBestGuess(
                this.candidates,
                this.allNumbers
            );
        }

        this.attempts++;

        return this.currentGuess;
    }

    // Process the player's feedback and narrow down the candidates.
    submitFeedback(bulls, cows) {
        if (this.isGameOver || this.currentGuess === null) {
            return {
                success: false,
                message: 'The game is not active.'
            };
        }

        // Validate the feedback before updating the game state.
        if (
            !Number.isInteger(bulls) ||
            !Number.isInteger(cows) ||
            bulls < 0 ||
            bulls > 4 ||
            cows < 0 ||
            cows > 4 ||
            bulls + cows > 4
        ) {
            return {
                success: false,
                message: 'Invalid Bulls and Cows values.'
            };
        }

        this.history.push({
            guess: this.currentGuess,
            bulls,
            cows
        });

        // Four bulls mean the computer guessed the correct number.
        if (bulls === 4) {
            this.isGameOver = true;

            return {
                success: true,
                gameOver: true,
                won: true,
                message: 'The computer guessed your number!',
                history: this.getHistory()
            };
        }

        // Keep only the candidates that match the given feedback.
        this.candidates = this.candidates.filter(candidate => {
            const result = this.bullsAndCows.getResult(
                candidate,
                this.currentGuess
            );

            return (
                result.bulls === bulls &&
                result.cows === cows
            );
        });

        // No remaining candidates means the feedback is inconsistent.
        if (this.candidates.length === 0) {
            this.isGameOver = true;

            return {
                success: false,
                gameOver: true,
                won: false,
                message: 'Your answers are inconsistent!',
                history: this.getHistory()
            };
        }

        return {
            success: true,
            gameOver: false,
            won: false,
            message: 'Feedback accepted.',
            history: this.getHistory()
        };
    }

    // Return a copy to protect the original history.
    getHistory() {
        return this.history.map(item => ({ ...item }));
    }

    // Return the number of guesses made.
    getAttempts() {
        return this.attempts;
    }

    // Return the computer's current guess.
    getCurrentGuess() {
        return this.currentGuess;
    }

    // Return the number of remaining possibilities.
    getRemainingCandidates() {
        return this.candidates.length;
    }

    // Check whether the game has ended.
    isOver() {
        return this.isGameOver;
    }
}