import CandidateGenerator from '../logic/CandidateGenerator.js';
import BullsAndCows from '../logic/BullsAndCows.js';
import MinimaxSolver from '../logic/MinimaxSolver.js';

export default class Game {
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

    start() {
        this.allNumbers = this.candidateGenerator.generate();
        this.candidates = [...this.allNumbers];

        this.currentGuess = null;
        this.attempts = 0;
        this.history = [];
        this.isGameOver = false;

        return this.getNextGuess();
    }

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

    submitFeedback(bulls, cows) {
        if (this.isGameOver || this.currentGuess === null) {
            return {
                success: false,
                message: 'The game is not active.'
            };
        }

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

    getHistory() {
        return this.history.map(item => ({ ...item }));
    }

    getAttempts() {
        return this.attempts;
    }

    getCurrentGuess() {
        return this.currentGuess;
    }

    getRemainingCandidates() {
        return this.candidates.length;
    }

    isOver() {
        return this.isGameOver;
    }
}