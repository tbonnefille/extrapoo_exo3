
import {
    Dice,
    DiceStatisticsService,
    DiceController
} from "./dice";


import { DiceFacade } from "./dice";

const dice = new Dice(6);
const stats = new DiceStatisticsService(dice);
const controller = new DiceController(dice, stats);

controller.roll(10);
controller.displayStatistics();
controller.displayHistory(5);


