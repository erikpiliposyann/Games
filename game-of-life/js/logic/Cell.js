export default class Cell {
    // Bit 0 holds the current state, bit 1 holds the next state.
    #state;

    // Initialize the cell as dead by default.
    constructor(state = 0) {
        this.setState(state);
    }

    // Flip the current state without affecting the next state.
    toggle() {
        this.#state = this.#state ^ 1;
    }

    // Check whether the cell is alive in the current generation.
    isAlive() {
        return (this.#state & 1) === 1;
    }

    // Set the current state and clear any pending state.
    setState(state) {
        if (state !== 0 && state !== 1) {
            throw new Error('Cell state must be 0 or 1');
        }

        this.#state = state;
    }

    // Extract the current state using a bit mask.
    getState() {
        return this.#state & 1;
    }

    // Store the next state in bit 1 while preserving the current state.
    setNextState(state) {
        if (state !== 0 && state !== 1) {
            throw new Error('Cell state must be 0 or 1');
        }

        this.#state = (state << 1) | this.getState();
    }

    // Shift the next state into the current state position.
    applyNextState() {
        this.#state = (this.#state >> 1);
    }
}