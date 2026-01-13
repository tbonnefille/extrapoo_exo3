"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiceController = void 0;
class DiceController {
    constructor(dice, stats) {
        this.dice = dice;
        this.stats = stats;
    }
    roll(times = 1) {
        this.dice.rollMultiple(times);
    }
    displayStatistics() {
        console.log("\n" + "=".repeat(50));
        console.log(`🎲 DICE STATISTICS`);
        console.log("=".repeat(50));
        const total = this.stats.totalRolls;
        console.log(`Total rolls: ${total}`);
        if (total === 0)
            return;
        console.log(`Average: ${this.stats.average?.toFixed(2)}`);
        console.log(`Min: ${this.stats.min}`);
        console.log(`Max: ${this.stats.max}`);
        console.log(`Most frequent: ${this.stats.getMostFrequent()}`);
    }
    displayHistory(lastN) {
        const history = this.dice["_rollHistory"];
        const toShow = lastN ? history.slice(-lastN) : history;
        console.log(`📜 History: ${toShow.join(", ")}`);
    }
}
exports.DiceController = DiceController;
//# sourceMappingURL=DiceController.js.map