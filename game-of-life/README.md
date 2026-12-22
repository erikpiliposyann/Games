# Conway's Game of Life

An interactive implementation of Conway's Game of Life built with vanilla JavaScript, HTML Canvas, and CSS.

The simulation allows users to create patterns, control the evolution of cells, and observe how simple rules can produce complex behavior over time.

One of my main goals was to implement the simulation efficiently using bitwise operations to store both the current and next states of each cell without creating an additional matrix.

## Features

- Interactive grid with click and drag support
- Start, pause, and step-by-step simulation
- Random board generation
- Adjustable simulation speed
- Configurable grid size from 20×20 to 100×100
- Real-time generation and population statistics
- Predefined patterns
- Responsive dark-themed interface
- In-place generation updates using bitwise operations

## Game Rules

Each cell has two possible states: alive (`1`) or dead (`0`).

The next state of a cell depends on its current state and the number of living neighbors surrounding it.

- **Survival** — A living cell survives with two or three living neighbors.
- **Death** — A living cell dies if it has fewer than two or more than three living neighbors.
- **Birth** — A dead cell becomes alive if it has exactly three living neighbors.

All cells evolve simultaneously based on the previous generation.

## Technologies

- JavaScript (ES Modules)
- HTML5 Canvas
- CSS3
- Object-Oriented Programming (OOP)
- Bitwise Operations

No external libraries or frameworks are required.

## Project Structure

```text
game-of-life/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
└── js/
    ├── logic/
    │   ├── Cell.js
    │   ├── Grid.js
    │   └── GameOfLife.js
    ├── ui/
    │   └── GameUI.js
    └── main.js
```

## Architecture

The project follows an object-oriented approach, keeping the simulation logic separate from the user interface.

| Class | Responsibility |
|---|---|
| `Cell` | Manages the current and next states of a single cell. |
| `Grid` | Handles grid creation, traversal, randomization, and clearing. |
| `GameOfLife` | Implements the game rules, neighbor counting, and generation updates. |
| `GameUI` | Handles Canvas rendering, user interactions, and simulation controls. |

The `main.js` file initializes the components and connects them through dependency injection.

## Algorithm

One of the main challenges in Conway's Game of Life is updating every cell without affecting the calculations of its neighbors.

A common approach is to create a second matrix to store the next generation. This implementation uses an in-place algorithm that stores both states within a single number.

### Bitwise State Representation

Each cell uses the two least significant bits of its state.

- **Bit 0** — Current state
- **Bit 1** — Next state

| Binary | Decimal | Current State | Next State |
|---|---|---|---|
| `00` | 0 | Dead | Dead |
| `01` | 1 | Alive | Dead |
| `10` | 2 | Dead | Alive |
| `11` | 3 | Alive | Alive |

### Reading the Current State

A bit mask extracts the current state while ignoring the next state.

```js
this.#state & 1;
```

### Storing the Next State

The next state is shifted one position to the left and combined with the current state.

```js
this.#state = (state << 1) | this.getState();
```

### Applying the Next State

Once all cells have been evaluated, a right shift makes the next state the current one.

```js
this.#state = this.#state >> 1;
```

### Two-Pass Algorithm

Each generation is processed in two passes.

1. **Calculate** — Traverse the entire grid and calculate the next state of every cell while preserving the current generation.
2. **Apply** — Traverse the grid again and apply the previously calculated states.

```js
nextGeneration() {
    this.calculateNextGeneration();
    this.applyNextGeneration();
    this.generation++;
}
```

This approach ensures that every cell is evaluated against the same generation while avoiding an additional matrix.

## Complexity Analysis

For a grid with `n` rows and `m` columns:

| Operation | Time Complexity | Auxiliary Space |
|---|---|---|
| Count living neighbors | O(1) | O(1) |
| Calculate a cell's next state | O(1) | O(1) |
| Calculate the next generation | O(n × m) | O(1) |
| Apply the next generation | O(n × m) | O(1) |
| Complete generation update | O(n × m) | O(1) |

The grid itself requires **O(n × m)** memory, while each generation update uses **O(1)** additional space.

## Controls

| Control | Description |
|---|---|
| Start | Run the simulation |
| Pause | Pause the current simulation |
| Next Step | Advance by one generation |
| Random | Generate a random population |
| Clear Board | Remove all living cells |
| Speed | Adjust generations per second |
| Grid Size | Change the board dimensions |
| Click | Toggle a cell's state |
| Click & Drag | Draw or erase multiple cells |
| Space | Play or pause the simulation |
| Right Arrow | Advance by one generation |

## Predefined Patterns

| Pattern | Type | Description |
|---|---|---|
| Glider | Spaceship | Moves diagonally across the grid. |
| Blinker | Oscillator | Alternates between horizontal and vertical positions. |
| Beacon | Oscillator | Alternates between two configurations. |
| Toad | Oscillator | Repeats its original configuration every two generations. |

## Getting Started

Clone or download the project and open it in your preferred code editor.

### Using Live Server

1. Open the project in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Using Python

Run the following command from the project directory:

```bash
python3 -m http.server 5500
```

Open [http://localhost:5500](http://localhost:5500) in your browser.

## What I Learned

Through this project, I practiced:

- Designing reusable classes with clearly defined responsibilities
- Working with two-dimensional arrays and grid traversal
- Using bitwise operations to optimize memory usage
- Implementing an in-place algorithm with constant auxiliary space
- Working with callbacks and higher-order functions
- Rendering dynamic content using HTML Canvas
- Managing simulation timing and user interactions
- Separating game logic from the presentation layer

The most interesting part of this project was finding a way to preserve two generations of information within the same grid while keeping the implementation readable and efficient.

## Author

**Erik Piliposyan**
