import BullsAndCows from "./BullsAndCows.js";

export default class MinimaxSolver {
    constructor() {
        this.bullsAndCows = new BullsAndCows();
    }

    // Choose the guess that minimizes the worst-case outcome.
    findBestGuess(candidates, allNumbers) {
        // All opening guesses are equivalent by symmetry.
        if (candidates.length === allNumbers.length) {
            return allNumbers[0];
        }

        let bestGuess = null;
        let minWorstCase = Infinity;

        const groups = new Uint16Array(21);

        for (const possibleGuess of allNumbers) {
            groups.fill(0);
            let worstCase = 0;

            for (const candidate of candidates) {
                const { bulls, cows } = this.bullsAndCows.getResult(
                    candidate,
                    possibleGuess
                );

                // Encode feedback as a unique array index.
                const key = bulls * 5 + cows;
                const currentGroupSize = ++groups[key];

                // Track the largest group as candidates are evaluated.
                if (currentGroupSize > worstCase) {
                    worstCase = currentGroupSize;
                }

                // Skip guesses that cannot improve the current result.
                if (worstCase >= minWorstCase) {
                    break;
                }
            }

            if (worstCase < minWorstCase) {
                minWorstCase = worstCase;
                bestGuess = possibleGuess;
            }
        }

        return bestGuess;
    }
}