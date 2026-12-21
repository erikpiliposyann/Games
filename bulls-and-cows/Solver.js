import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

function generateCandidates() {
    const candidates = [];

    for (let i = 0; i <= 9; i++) {
        for (let j = 0; j <= 9; j++) {
            for (let k = 0; k <= 9; k++) {
                for (let l = 0; l <= 9; l++) {
                    if (
                        i !== j &&
                        i !== k &&
                        i !== l &&
                        j !== k &&
                        j !== l &&
                        k !== l
                    ) {
                        candidates.push(`${i}${j}${k}${l}`);
                    }
                }
            }
        }
    }

    return candidates;
}

async function guess(candidates) {
    const allNumbers = generateCandidates();
    let currentGuess = '';

    try {
        while (true) {
            if (candidates.length === 1) {
                currentGuess = candidates[0];
            } else {
                currentGuess = findBestGuess(candidates, allNumbers);
            }

            console.log(`My guess is: ${currentGuess}`);

            let bulls;
            let cows;

            while (true) {
                bulls = Number(await rl.question('Bulls: '));
                cows = Number(await rl.question('Cows: '));

                if (
                    Number.isInteger(bulls) &&
                    Number.isInteger(cows) &&
                    bulls >= 0 &&
                    bulls <= 4 &&
                    cows >= 0 &&
                    cows <= 4 &&
                    bulls + cows <= 4
                ) {
                    break;
                }

                console.log('Invalid input! Enter valid Bulls and Cows.');
            }

            if (bulls === 4) {
                console.log('I guessed your number! The game is over.');
                return currentGuess;
            }

            candidates = candidates.filter(candidate => {
                const result = getBullsAndCows(candidate, currentGuess);

                return bulls === result[0] && cows === result[1];
            });

            if (candidates.length === 0) {
                console.log('Your answers are inconsistent!');
                return null;
            }
        }
    } finally {
        rl.close();
    }
}

function getBullsAndCows(secret, guess) {
    let bulls = 0;
    let cows = 0;

    for (let i = 0; i < secret.length; i++) {
        if (secret[i] === guess[i]) {
            bulls++;
        } else if (secret.includes(guess[i])) {
            cows++;
        }
    }

    return [bulls, cows];
}

function findBestGuess(candidates, allNumbers) {
    let bestGuess = null;
    let minWorstCase = Infinity;

    for (const possibleGuess of allNumbers) {
        const groups = new Map();

        for (const candidate of candidates) {
            const [bulls, cows] = getBullsAndCows(candidate, possibleGuess);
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

guess(generateCandidates());