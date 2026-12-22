export default class GameOfLife {
    // Start the simulation with the given board at generation zero.
    constructor(board) {
        this.board = board;
        this.generation = 0;
    }

    // A living cell survives with two or three living neighbors.
    shouldSurvive(neighbors) {
        return neighbors === 2 || neighbors === 3;
    }

    // A dead cell comes to life with exactly three living neighbors.
    shouldRevive(neighbors) {
        return neighbors === 3;
    }

    // Count living neighbors in all eight directions, respecting board boundaries.
    countAliveNeighbors(i, j) {
        let count = 0;

        const { rows, cols, grid } = this.board;

        // Top left
        if (i > 0 && j > 0 && grid[i - 1][j - 1].isAlive()) {
            count++;
        }

        // Top
        if (i > 0 && grid[i - 1][j].isAlive()) {
            count++;
        }

        // Top right
        if (i > 0 && j + 1 < cols && grid[i - 1][j + 1].isAlive()) {
            count++;
        }

        // Left
        if (j > 0 && grid[i][j - 1].isAlive()) {
            count++;
        }

        // Right
        if (j + 1 < cols && grid[i][j + 1].isAlive()) {
            count++;
        }

        // Bottom left
        if (i + 1 < rows && j > 0 && grid[i + 1][j - 1].isAlive()) {
            count++;
        }

        // Bottom
        if (i + 1 < rows && grid[i + 1][j].isAlive()) {
            count++;
        }

        // Bottom right
        if (i + 1 < rows && j + 1 < cols && grid[i + 1][j + 1].isAlive()) {
            count++;
        }

        return count;
    }

    // Determine the cell's next state from its current state and living neighbors.
    calculateNextState(i, j) {
        const neighbors = this.countAliveNeighbors(i, j);
        const cell = this.board.grid[i][j];

        if (cell.isAlive()) {
            cell.setNextState(Number(this.shouldSurvive(neighbors)));
        } else {
            cell.setNextState(Number(this.shouldRevive(neighbors)));
        }
    }

    // Store each cell's next state while preserving the current generation.
    calculateNextGeneration() {
        this.board.traverse((i, j) => {
            this.calculateNextState(i, j);
        });
    }

    // Replace each cell's current state with its previously calculated state.
    applyNextGeneration() {
        this.board.traverse((i, j) => {
            const cell = this.board.grid[i][j];
            cell.applyNextState();
        });
    }

    // Advance one generation in two passes using constant extra space.
    nextGeneration() {
        this.calculateNextGeneration();
        this.applyNextGeneration();
        this.generation++;
    }
}