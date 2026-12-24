export default class CandidateGenerator {
    static #candidates = null;

    // Generate all two-digit pairs with distinct digits.
    #generatePairs() {
        const pairs = [];

        for (let i = 0; i < 10; ++i) {
            for (let j = 0; j < 10; ++j) {
                if (i === j) continue;

                pairs.push({
                    value: `${i}${j}`,
                    mask: (1 << i) | (1 << j)
                });
            }
        }

        return pairs;
    }

    // Combine pairs that have no digits in common.
    generate() {
        if (CandidateGenerator.#candidates !== null) {
            return [...CandidateGenerator.#candidates];
        }

        const pairs = this.#generatePairs();
        const candidates = [];

        for (const first of pairs) {
            for (const second of pairs) {
                if (first.mask & second.mask) continue;

                candidates.push(first.value + second.value);
            }
        }

        CandidateGenerator.#candidates = candidates;

        return [...candidates];
    }
}