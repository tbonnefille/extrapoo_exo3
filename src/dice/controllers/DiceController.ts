
import { Dice } from "../domain/Dice";
import { DiceStatisticsService } from "../services/DiceStatisticsService";

export class DiceController {

    constructor(
        private readonly dice: Dice,
        private readonly stats: DiceStatisticsService
    ) {}

    roll(times = 1): void {
        this.dice.rollMultiple(times);
    }

    displayStatistics(): void {
        console.log("\n" + "=".repeat(50));
        console.log(`🎲 DICE STATISTICS`);
        console.log("=".repeat(50));

        const total = this.stats.totalRolls;
        console.log(`Total rolls: ${total}`);

        if (total === 0) return;

        console.log(`Average: ${this.stats.average?.toFixed(2)}`);
        console.log(`Min: ${this.stats.min}`);
        console.log(`Max: ${this.stats.max}`);
        console.log(`Most frequent: ${this.stats.getMostFrequent()}`);
    }

    displayHistory(lastN?: number): void {
        const history = this.dice["_rollHistory"];
        const toShow = lastN ? history.slice(-lastN) : history;
        console.log(`📜 History: ${toShow.join(", ")}`);
    }
}
