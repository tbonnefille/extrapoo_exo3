"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiceFacade = exports.DiceController = exports.DiceStatisticsService = exports.Dice = void 0;
var Dice_1 = require("./domain/Dice");
Object.defineProperty(exports, "Dice", { enumerable: true, get: function () { return Dice_1.Dice; } });
var DiceStatisticsService_1 = require("./services/DiceStatisticsService");
Object.defineProperty(exports, "DiceStatisticsService", { enumerable: true, get: function () { return DiceStatisticsService_1.DiceStatisticsService; } });
var DiceController_1 = require("./controllers/DiceController");
Object.defineProperty(exports, "DiceController", { enumerable: true, get: function () { return DiceController_1.DiceController; } });
//pour les tests
var DiceFacade_1 = require("./DiceFacade");
Object.defineProperty(exports, "DiceFacade", { enumerable: true, get: function () { return DiceFacade_1.DiceFacade; } });
//# sourceMappingURL=index.js.map