"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dice_1 = require("./dice");
const dice = new dice_1.Dice(6);
const stats = new dice_1.DiceStatisticsService(dice);
const controller = new dice_1.DiceController(dice, stats);
controller.roll(10);
controller.displayStatistics();
controller.displayHistory(5);
//# sourceMappingURL=main.js.map