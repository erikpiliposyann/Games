import { Board } from './Board.js';
import { Solver } from './Solver.js';

export class Game {
    #size;
    #board;
    #moveCount;
    #solver;
    #solution = null;

    constructor(size = 5) {
        this.#size = size;
        this.#board = new Board(size);
        this.#moveCount = 0;
        this.#solver = new Solver();
    }

    newGame() {
        this.#board = new Board(this.#size);
        this.#board.randomize();
        this.#moveCount = 0;
        this.#solution = null;
    }

    press(row, col) {
        if (this.isWon()) {
            return false;
        }

        const isValid =
            Number.isInteger(row) && Number.isInteger(col) &&
            row >= 0 && row < this.#size &&
            col >= 0 && col < this.#size;

        if (!isValid) {
            return false;
        }

        this.#board.toggleLight(row, col);
        this.#moveCount++;
        return true;
    }

    isWon() {
        return this.#board.isSolved();
    }

    solve() {
        const moves = this.#solver.solve(this.#board);

        if (moves === null) {
            return null;
        }

        this.#solution = moves;

        for (const [row, col] of moves) {
            this.#board.toggleLight(row, col);
        }

        return moves;
    }

    getState() {
        return {
            matrix: this.#board.getMatrix(),
            moveCount: this.#moveCount,
            isWon: this.isWon(),
            solution: this.#solution
        };
    }
}