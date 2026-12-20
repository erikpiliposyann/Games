import { Game } from './src/Game.js';

const game = new Game(5);
game.newGame();
console.log(game.getState());
console.log('Solved:', game.solve());
console.log(game.getState());
