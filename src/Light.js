export class Light {
    #isOn

    constructor(light = 0) {
        this.#isOn = light;
    }

    toggle() {
        this.#isOn = this.#isOn ^ 1;
    }

    getState(){
        return this.#isOn;
    }

    setState(val) {
        this.#isOn = val;
    }
}