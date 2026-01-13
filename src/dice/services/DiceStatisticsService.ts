
import { Dice } from "../domain/Dice";

export class DiceStatisticsService {

    constructor(private readonly dice: Dice) {}

    get totalRolls(): number {
        return this.dice["_rollHistory"].length;
    }

    get average(): number | null {
        const h = this.dice["_rollHistory"];
        if (h.length === 0) return null;
        return h.reduce((a, b) => a + b, 0) / h.length;
    }

    get min(): number | null {
        const h = this.dice["_rollHistory"];
        return h.length === 0 ? null : Math.min(...h);
    }

    get max(): number | null {
        const h = this.dice["_rollHistory"];
        return h.length === 0 ? null : Math.max(...h);
    }

    getMostFrequent(): number | null {
        const h = this.dice["_rollHistory"];
        if (h.length === 0) return null;

        const freq: Record<number, number> = {};
        for (const r of h) freq[r] = (freq[r] || 0) + 1;

        return Number(
            Object.entries(freq).reduce((a, b) => (a[1] > b[1] ? a : b))[0]
        );
    }

    getFrequencyDistribution(): Record<number, number> {
        const dist: Record<number, number> = {};
        for (let i = 1; i <= this.dice["_numberOfFaces"]; i++) {
            dist[i] = 0;
        }
        for (const r of this.dice["_rollHistory"]) {
            dist[r]++;
        }
        return dist;
    }
}
