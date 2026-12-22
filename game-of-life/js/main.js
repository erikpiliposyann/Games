import Grid from "./logic/Grid.js";
import GameOfLife from "./logic/GameOfLife.js";
import GameUI from "./ui/GameUI.js";

const board = new Grid(40, 40);
const game = new GameOfLife(board);
const ui = new GameUI(game);

ui.init();