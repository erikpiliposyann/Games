
import { Light } from './Light.js';

export class Board {
    #size;
    #grid;

    constructor(size) {
        if (!Number.isInteger(size) || size <= 0) {
            throw new Error('Board size must be a positive integer');
        }

        this.#size = size;

        this.#grid = Array.from({ length: this.#size }, () =>
            Array.from(
                { length: this.#size },
                () => new Light(0)
            )
        );
    }

    randomize() {
        const moves = this.#size * this.#size * 2;

        for (let i = 0; i < moves; i++) {
            const row = Math.floor(Math.random() * this.#size);
            const col = Math.floor(Math.random() * this.#size);

            this.toggleLight(row, col);
        }
    }

    toggleLight(row, col) {
        if (
            !Number.isInteger(row) ||
            !Number.isInteger(col) ||
            row < 0 ||
            col < 0 ||
            row >= this.#size ||
            col >= this.#size
        ) {
            return;
        }

        this.#grid[row][col].toggle();

        if (row > 0) {
            this.#grid[row - 1][col].toggle();
        }

        if (row < this.#size - 1) {
            this.#grid[row + 1][col].toggle();
        }

        if (col > 0) {
            this.#grid[row][col - 1].toggle();
        }

        if (col < this.#size - 1) {
            this.#grid[row][col + 1].toggle();
        }
    }

    isSolved() {
        for (let i = 0; i < this.#size; ++i) {
            for (let j = 0; j < this.#size; ++j) {
                if (this.#grid[i][j].getState() !== 0) {
                    return false;
                }
            }
        }

        return true;
    }

    static toggleMatrix(matrix, row, col) {
        const cells = [
            [row, col],
            [row - 1, col],
            [row + 1, col],
            [row, col - 1],
            [row, col + 1]
        ];

        for (const [r, c] of cells) {
            if (r >= 0 && r < matrix.length && c >= 0 && c < matrix[r].length) {
                matrix[r][c] ^= 1;
            }
        }
    }

    getMatrix() {
        return this.#grid.map(row =>
            row.map(light => light.getState())
        );
    }
}
