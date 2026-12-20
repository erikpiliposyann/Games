# Lights Out

A Lights Out game with a 5×5 board, built with JavaScript (ES Modules) using OOP principles.

## Description

Each cell on the board can be either ON (1) or OFF (0). When you click on a cell, its state changes along with the states of its top, bottom, left, and right neighbors.

The goal is to turn off all the lights.

## Features

- 5×5 game board with clickable cells
- Move counter
- New Game – generates a random but always solvable board
- Solve – automatically finds and applies the solution
- Win message when all lights are turned off

## Project Architecture

| File | Responsibility |
|------|----------------|
| `src/Light.js` | Handles the state of a single light |
| `src/Board.js` | Manages the board and game rules |
| `src/Game.js` | Handles the game flow, moves, and win condition |
| `src/Solver.js` | Contains the solving algorithm |
| `index.html` | HTML structure of the interface |
| `style.css` | Handles the design and styling |
| `main.js` | Connects the UI with the game logic |

## Solver Algorithm

The algorithm tries all 2⁵ = 32 possible combinations of clicks in the first row.

The clicks in the first row determine all the clicks in the rows below it. This is because each cell can be turned off by clicking the cell directly below it.

After processing all rows, the algorithm checks whether the last row contains only zeros. If it does, a solution has been found.

The solution is then tested on the entire board to make sure it is correct.

## Installation and Running

The project requires Node.js (version 12 or higher). Since ES Modules are used, you need a local server to run the project in a browser.

```bash
cd lights-out
python3 -m http.server
```

Open the following URL in your browser:

`http://localhost:8000`

To run the terminal version:

```bash
node index.js
```

## Project Structure

```text
lights-out/
├── src/
│   ├── Light.js
│   ├── Board.js
│   ├── Game.js
│   └── Solver.js
├── index.html
├── style.css
├── main.js
├── index.js
├── package.json
└── README.md
```

## Author

Erik Piliposyan