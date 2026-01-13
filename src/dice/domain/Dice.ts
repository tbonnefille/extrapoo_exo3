
export class Dice {

    protected readonly _numberOfFaces: number;
    protected _lastRoll: number | null = null;
    protected _rollHistory: number[] = [];

    protected static readonly MAX_HISTORY_SIZE = 100;

    constructor(faces: number) {
        if (faces < 2) throw new Error("A dice must have at least 2 faces");
        if (faces > 100) throw new Error("Maximum 100 faces allowed");

        this._numberOfFaces = faces;
    }

    roll(): number {
        const result = Math.floor(Math.random() * this._numberOfFaces) + 1;

        this._lastRoll = result;
        this._rollHistory.push(result);

        if (this._rollHistory.length > Dice.MAX_HISTORY_SIZE) {
            this._rollHistory.shift();
        }

        return result;
    }

    rollMultiple(times: number): number[] {
        if (times < 1) throw new Error("Must roll at least once");
        if (times > 1000) throw new Error("Maximum 1000 rolls at once");

        return Array.from({ length: times }, () => this.roll());
    }

    clearHistory(): void {
        this._rollHistory = [];
        this._lastRoll = null;
    }


//pour tests

    get lastRoll(): number | null {
        return this._lastRoll;
    }
}






