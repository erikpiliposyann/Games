import Cell from "./Cell.js";

export default class Grid {
    // Initialize the board with the given dimensions.
    constructor(rows, cols) {
        this.rows = rows;
        this.cols = cols;

        this.grid = this.createGrid();
    }

    // Create a two-dimensional array of independent Cell instances.
    createGrid() {
        const grid = Array.from({ length: this.rows }, () => {
            return Array.from({ length: this.cols }, () => {
                return new Cell();
            });
        });

        return grid;
    }

    // Visit every cell and pass its coordinates to the callback.
    traverse(callback) {
        for (let i = 0; i < this.rows; ++i) {
            for (let j = 0; j < this.cols; ++j) {
                callback(i, j);
            }
        }
    }

    // Give each cell an equal chance of being alive or dead.
    randomize() {
        this.traverse((i, j) => {
            const state = Math.floor(Math.random() * 2);
            this.grid[i][j].setState(state);
        });
    }

    // Reset all cells to the dead state without recreating the grid.
    clear() {
        this.traverse((i, j) => {
            this.grid[i][j].setState(0);
        });
    }
}