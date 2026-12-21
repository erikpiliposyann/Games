import BullsAndCows from './BullsAndCows.js';

export default class MinimaxSolver {
    constructor() {
        this.bullsAndCows = new BullsAndCows();
    }

    findBestGuess(candidates, allNumbers) {
        let bestGuess = null;
        let minWorstCase = Infinity;

        for (const possibleGuess of allNumbers) {
            const groups = new Map();

            for (const candidate of candidates) {
                const { bulls, cows } = this.bullsAndCows.getResult(
                    candidate,
                    possibleGuess
                );

                const key = `${bulls}-${cows}`;

                groups.set(key, (groups.get(key) || 0) + 1);

                const currentGroupSize = groups.get(key);

                if (currentGroupSize >= minWorstCase) {
                    break;
                }
            }

            const worstCase = Math.max(...groups.values());

            if (worstCase < minWorstCase) {
                minWorstCase = worstCase;
                bestGuess = possibleGuess;
            }
        }

        return bestGuess;
    }
}