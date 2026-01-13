import { Dice } from "./domain/Dice";
import { DiceStatisticsService } from "./services/DiceStatisticsService";
import { DiceController } from "./controllers/DiceController";

export class DiceFacade {
    private dice: Dice;
    private stats: DiceStatisticsService;
    private controller: DiceController;

    constructor(faces: number) {
        this.dice = new Dice(faces);
        this.stats = new DiceStatisticsService(this.dice);
        this.controller = new DiceController(this.dice, this.stats);
    }

    roll(times = 1): void {
        this.dice.rollMultiple(times);
    }

    get totalRolls(): number {
        return this.stats.totalRolls;
    }

    get average(): number | null {
        return this.stats.average;
    }

    get min(): number | null {
        return this.stats.min;
    }

    get max(): number | null {
        return this.stats.max;
    }

    displayStatistics(): void {
        this.controller.displayStatistics();
    }

    displayHistory(lastN?: number): void {
        this.controller.displayHistory(lastN);
    }


rollMultiple(times: number): void {
    this.dice.rollMultiple(times);
}

get lastRoll(): number | null {
    return this.dice.lastRoll;
}


rollOnce(): void {
    this.dice.roll();
}


clearHistory(): void {
    this.dice.clearHistory();
}








    
}
