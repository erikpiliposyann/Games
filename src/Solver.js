import { Board } from './Board.js';

export class Solver {

    solve(board) {
        if (!board || typeof board.getMatrix !== 'function') {
            throw new TypeError('Invalid board');
        }

        const matrix = board.getMatrix();

        if (
            !Array.isArray(matrix) ||
            matrix.length === 0 ||
            !Array.isArray(matrix[0]) ||
            matrix[0].length === 0
        ) {
            throw new Error('Board must not be empty');
        }

        const cols = matrix[0].length;
        const rows = matrix.length;

        for (let n = 0; n < 2 ** cols; ++n) {
            const moves = [];
            const copyBoard = matrix.map(row => [...row]);

            for (let j = 0; j < cols; ++j) {
                if ((n >> j) & 1) {
                    Board.toggleMatrix(copyBoard, 0, j);
                    moves.push([0, j]);
                }
            }

            this.clearRowsBelow(copyBoard, moves);

            if (copyBoard.every(row =>
                row.every(value => value === 0)
            )) {
                return moves;
            }
        }

        return null;
    }

    clearRowsBelow(matrix, moves) {
        const rows = matrix.length;
        const cols = matrix[0].length;

        for (let i = 1; i < rows; ++i) {
            for (let j = 0; j < cols; ++j) {
                if (matrix[i - 1][j] === 0) {
                    continue;
                }

                Board.toggleMatrix(matrix, i, j);
                moves.push([i, j]);
            }
        }
    }

    validateSolution(board, moves) {
        const matrix = board.getMatrix();

        for (const [row, col] of moves) {
            Board.toggleMatrix(matrix, row, col);
        }

        return matrix.every(row =>
            row.every(value => value === 0)
        );
    }
}
