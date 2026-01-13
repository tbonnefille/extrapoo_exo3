"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiceFacade = void 0;
const Dice_1 = require("./domain/Dice");
const DiceStatisticsService_1 = require("./services/DiceStatisticsService");
const DiceController_1 = require("./controllers/DiceController");
class DiceFacade {
    constructor(faces) {
        this.dice = new Dice_1.Dice(faces);
        this.stats = new DiceStatisticsService_1.DiceStatisticsService(this.dice);
        this.controller = new DiceController_1.DiceController(this.dice, this.stats);
    }
    roll(times = 1) {
        this.dice.rollMultiple(times);
    }
    get totalRolls() {
        return this.stats.totalRolls;
    }
    get average() {
        return this.stats.average;
    }
    get min() {
        return this.stats.min;
    }
    get max() {
        return this.stats.max;
    }
    displayStatistics() {
        this.controller.displayStatistics();
    }
    displayHistory(lastN) {
        this.controller.displayHistory(lastN);
    }
    rollMultiple(times) {
        this.dice.rollMultiple(times);
    }
    get lastRoll() {
        return this.dice.lastRoll;
    }
    rollOnce() {
        this.dice.roll();
    }
    clearHistory() {
        this.dice.clearHistory();
    }
}
exports.DiceFacade = DiceFacade;
//# sourceMappingURL=DiceFacade.js.map