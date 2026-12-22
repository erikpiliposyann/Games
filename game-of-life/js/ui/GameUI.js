import Grid from "../logic/Grid.js";

export default class GameUI {
    // Connect the game logic to the interface and initialize UI state.
    constructor(game) {
        this.game = game;

        // Canvas
        this.canvas = document.getElementById("game-board");
        this.ctx = this.canvas.getContext("2d");

        // Statistics
        this.generation = document.getElementById("generation");
        this.aliveCells = document.getElementById("alive-cells");
        this.population = document.getElementById("population");
        this.progress = document.getElementById("progress");

        // Game controls
        this.startBtn = document.getElementById("start-btn");
        this.nextBtn = document.getElementById("next-btn");
        this.randomBtn = document.getElementById("random-btn");
        this.clearBtn = document.getElementById("clear-btn");

        // Simulation settings
        this.speedInput = document.getElementById("speed");
        this.speedValue = document.getElementById("speed-value");

        this.gridSize = document.getElementById("grid-size");
        this.gridInfo = document.getElementById("grid-info");

        this.status = document.getElementById("status");
        this.statusText = document.getElementById("status-text");

        this.patternButtons = document.querySelectorAll("[data-pattern]");

        // Simulation and drawing state
        this.intervalId = null;
        this.isRunning = false;
        this.isDrawing = false;
        this.drawState = 0;

        this.speed = Number(this.speedInput.value);

        // Board colors
        this.aliveColor = "#66f5a3";
        this.deadColor = "#192229";
        this.backgroundColor = "#090e12";
    }

    // Set up event listeners and display a randomized board.
    init() {
        this.bindEvents();
        this.game.board.randomize();
        this.resizeCanvas();
    }

    // Match the canvas resolution to the screen's pixel density.
    resizeCanvas() {
        const size = this.canvas.clientWidth;
        const ratio = window.devicePixelRatio || 1;

        this.canvas.width = Math.round(size * ratio);
        this.canvas.height = Math.round(size * ratio);

        this.render();
    }

    // Draw the current generation and count living cells in a single pass.
    render() {
        const { rows, cols, grid } = this.game.board;

        const cellWidth = this.canvas.width / cols;
        const cellHeight = this.canvas.height / rows;

        const gap = Math.max(1, cellWidth * 0.1);

        let aliveCount = 0;

        this.ctx.fillStyle = this.backgroundColor;

        this.ctx.fillRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        this.game.board.traverse((i, j) => {
            const cell = grid[i][j];

            // Convert grid coordinates to canvas coordinates.
            const x = j * cellWidth;
            const y = i * cellHeight;

            if (cell.isAlive()) {
                this.ctx.fillStyle = this.aliveColor;

                // Disable shadows on larger grids to reduce rendering costs.
                this.ctx.shadowColor = "#66f5a370";
                this.ctx.shadowBlur = cols <= 40 ? 8 : 0;

                aliveCount++;
            } else {
                this.ctx.fillStyle = this.deadColor;
                this.ctx.shadowBlur = 0;
            }

            this.ctx.fillRect(
                x + gap / 2,
                y + gap / 2,
                cellWidth - gap,
                cellHeight - gap
            );
        });

        this.ctx.shadowBlur = 0;

        this.updateStatistics(aliveCount);
    }

    // Keep the displayed statistics in sync with the board.
    updateStatistics(aliveCount) {
        const { rows, cols } = this.game.board;

        const totalCells = rows * cols;
        const percentage = (aliveCount / totalCells) * 100;

        this.generation.textContent = this.game.generation;

        this.aliveCells.textContent = aliveCount;

        this.population.textContent = `${percentage.toFixed(1)}%`;

        this.progress.style.width = `${percentage}%`;

        this.gridInfo.textContent = `${rows} × ${cols}`;
    }

    // Run the simulation at the selected number of generations per second.
    start() {
        if (this.isRunning) {
            return;
        }

        this.isRunning = true;

        this.intervalId = setInterval(() => {
            this.game.nextGeneration();
            this.render();
        }, 1000 / this.speed);

        this.startBtn.textContent = "❚❚ Pause Simulation";

        this.status.classList.add("running");
        this.statusText.textContent = "Running";
    }

    // Pause the simulation while preserving the current generation.
    stop() {
        clearInterval(this.intervalId);

        this.intervalId = null;
        this.isRunning = false;

        this.startBtn.textContent = "▶ Start Simulation";

        this.status.classList.remove("running");
        this.statusText.textContent = "Paused";
    }

    // Switch between running and paused states.
    toggleGame() {
        if (this.isRunning) {
            this.stop();
        } else {
            this.start();
        }
    }

    // Advance exactly one generation and leave the simulation paused.
    nextStep() {
        this.stop();

        this.game.nextGeneration();

        this.render();
    }

    // Start a new generation sequence with a random population.
    randomize() {
        this.stop();

        this.game.board.randomize();
        this.game.generation = 0;

        this.render();
    }

    // Clear the board and reset the generation counter.
    clear() {
        this.stop();

        this.game.board.clear();
        this.game.generation = 0;

        this.render();
    }

    // Apply the new speed without changing the board state.
    changeSpeed() {
        this.speed = Number(this.speedInput.value);

        this.speedValue.textContent = `${this.speed} gen/s`;

        if (this.isRunning) {
            this.stop();
            this.start();
        }
    }

    // Create a randomized board with the selected dimensions.
    changeGridSize() {
        this.stop();

        const size = Number(this.gridSize.value);

        this.game.board = new Grid(size, size);
        this.game.generation = 0;

        this.game.board.randomize();

        this.render();
    }

    // Map the pointer position to a valid row and column.
    getCellPosition(event) {
        const rect = this.canvas.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const { rows, cols } = this.game.board;

        const j = Math.floor(x / rect.width * cols);
        const i = Math.floor(y / rect.height * rows);

        if (i < 0 || i >= rows || j < 0 || j >= cols) {
            return null;
        }

        return { i, j };
    }

    // Use the first selected cell to determine whether to draw or erase.
    startDrawing(event) {
        if (event.button !== 0 || !event.isPrimary) {
            return;
        }

        const position = this.getCellPosition(event);

        if (!position) {
            return;
        }

        this.stop();

        const { i, j } = position;

        const cell = this.game.board.grid[i][j];

        this.isDrawing = true;
        this.drawState = cell.isAlive() ? 0 : 1;

        // Keep receiving pointer events outside the canvas.
        this.canvas.setPointerCapture(event.pointerId);

        cell.setState(this.drawState);

        this.render();
    }

    // Apply the same drawing state throughout the drag.
    draw(event) {
        if (!this.isDrawing || !event.isPrimary) {
            return;
        }

        const position = this.getCellPosition(event);

        if (!position) {
            return;
        }

        const { i, j } = position;

        const cell = this.game.board.grid[i][j];

        // Avoid unnecessary renders when the cell already matches.
        if (cell.getState() !== this.drawState) {
            cell.setState(this.drawState);

            this.render();
        }
    }

    // End the current drawing session.
    stopDrawing() {
        this.isDrawing = false;
    }

    // Place a predefined pattern at the center of an empty board.
    loadPattern(name) {
        const patterns = {
            glider: [
                [0, 1, 0],
                [0, 0, 1],
                [1, 1, 1]
            ],

            blinker: [
                [1, 1, 1]
            ],

            beacon: [
                [1, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 0, 1, 1],
                [0, 0, 1, 1]
            ],

            toad: [
                [0, 1, 1, 1],
                [1, 1, 1, 0]
            ]
        };

        const pattern = patterns[name];

        if (!pattern) {
            return;
        }

        this.stop();

        this.game.board.clear();
        this.game.generation = 0;

        const { rows, cols, grid } = this.game.board;

        // Calculate the offsets needed to center the pattern.
        const startRow = Math.floor(
            (rows - pattern.length) / 2
        );

        const startCol = Math.floor(
            (cols - pattern[0].length) / 2
        );

        for (let i = 0; i < pattern.length; ++i) {
            for (let j = 0; j < pattern[i].length; ++j) {
                grid[startRow + i][startCol + j]
                    .setState(pattern[i][j]);
            }
        }

        this.render();
    }

    // Connect user interactions to the corresponding game actions.
    bindEvents() {
        // Simulation controls
        this.startBtn.addEventListener("click", () => {
            this.toggleGame();
        });

        this.nextBtn.addEventListener("click", () => {
            this.nextStep();
        });

        this.randomBtn.addEventListener("click", () => {
            this.randomize();
        });

        this.clearBtn.addEventListener("click", () => {
            this.clear();
        });

        // Speed and grid settings
        this.speedInput.addEventListener("input", () => {
            this.changeSpeed();
        });

        this.gridSize.addEventListener("change", () => {
            this.changeGridSize();
        });

        // Mouse, touch, and pen interactions
        this.canvas.addEventListener("pointerdown", (event) => {
            this.startDrawing(event);
        });

        this.canvas.addEventListener("pointermove", (event) => {
            this.draw(event);
        });

        this.canvas.addEventListener("pointerup", () => {
            this.stopDrawing();
        });

        this.canvas.addEventListener("pointercancel", () => {
            this.stopDrawing();
        });

        // Pattern selection
        this.patternButtons.forEach(button => {
            button.addEventListener("click", () => {
                this.loadPattern(button.dataset.pattern);
            });
        });

        // Keep the canvas responsive.
        window.addEventListener("resize", () => {
            this.resizeCanvas();
        });

        // Keyboard shortcuts
        document.addEventListener("keydown", (event) => {
            if (event.target.matches("input, select, button")) {
                return;
            }

            if (event.code === "Space") {
                event.preventDefault();

                if (!event.repeat) {
                    this.toggleGame();
                }
            }

            if (event.code === "ArrowRight") {
                event.preventDefault();

                this.nextStep();
            }
        });
    }
}