"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dice = void 0;
class Dice {
    constructor(faces) {
        this._lastRoll = null;
        this._rollHistory = [];
        if (faces < 2)
            throw new Error("A dice must have at least 2 faces");
        if (faces > 100)
            throw new Error("Maximum 100 faces allowed");
        this._numberOfFaces = faces;
    }
    roll() {
        const result = Math.floor(Math.random() * this._numberOfFaces) + 1;
        this._lastRoll = result;
        this._rollHistory.push(result);
        if (this._rollHistory.length > Dice.MAX_HISTORY_SIZE) {
            this._rollHistory.shift();
        }
        return result;
    }
    rollMultiple(times) {
        if (times < 1)
            throw new Error("Must roll at least once");
        if (times > 1000)
            throw new Error("Maximum 1000 rolls at once");
        return Array.from({ length: times }, () => this.roll());
    }
    clearHistory() {
        this._rollHistory = [];
        this._lastRoll = null;
    }
    //pour tests
    get lastRoll() {
        return this._lastRoll;
    }
}
exports.Dice = Dice;
Dice.MAX_HISTORY_SIZE = 100;
//# sourceMappingURL=Dice.js.map