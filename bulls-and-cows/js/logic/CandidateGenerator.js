export default class CandidateGenerator {
    generate() {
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
}
