import ComputerUI from "./ComputerUI.js";
import PlayerUI from "./PlayerUI.js";
import MultiplayerUI from "./MultiplayerUI.js";

export default class GameUI {
    constructor() {
        this.container = document.getElementById("game-content");

        this.modeButtons = document.querySelectorAll(".mode-button");
        this.restartButton = document.getElementById("restart");

        this.currentMode = "computer";
        this.currentUI = null;

        this.initialize();
    }

    initialize() {
        this.bindEvents();
        this.loadMode(this.currentMode);
    }

    // Create the interface for the selected game mode.
    loadMode(mode) {
        this.currentMode = mode;

        this.container.innerHTML = "";

        this.modeButtons.forEach(button => {
            const isActive = button.dataset.mode === mode;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);
        });

        switch (mode) {
            case "computer":
                this.currentUI = new ComputerUI(this.container);
                break;

            case "player":
                this.currentUI = new PlayerUI(this.container);
                break;

            case "multiplayer":
                this.currentUI = new MultiplayerUI(this.container);
                break;
        }
    }

    // Restart the current game mode.
    restart() {
        this.loadMode(this.currentMode);
    }

    bindEvents() {
        this.modeButtons.forEach(button => {
            button.addEventListener("click", () => {
                const mode = button.dataset.mode;

                if (mode !== this.currentMode) {
                    this.loadMode(mode);
                }
            });
        });

        this.restartButton.addEventListener("click", () => {
            this.restart();
        });
    }
}