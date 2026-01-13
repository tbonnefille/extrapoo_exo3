"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiceStatisticsService = void 0;
class DiceStatisticsService {
    constructor(dice) {
        this.dice = dice;
    }
    get totalRolls() {
        return this.dice["_rollHistory"].length;
    }
    get average() {
        const h = this.dice["_rollHistory"];
        if (h.length === 0)
            return null;
        return h.reduce((a, b) => a + b, 0) / h.length;
    }
    get min() {
        const h = this.dice["_rollHistory"];
        return h.length === 0 ? null : Math.min(...h);
    }
    get max() {
        const h = this.dice["_rollHistory"];
        return h.length === 0 ? null : Math.max(...h);
    }
    getMostFrequent() {
        const h = this.dice["_rollHistory"];
        if (h.length === 0)
            return null;
        const freq = {};
        for (const r of h)
            freq[r] = (freq[r] || 0) + 1;
        return Number(Object.entries(freq).reduce((a, b) => (a[1] > b[1] ? a : b))[0]);
    }
    getFrequencyDistribution() {
        const dist = {};
        for (let i = 1; i <= this.dice["_numberOfFaces"]; i++) {
            dist[i] = 0;
        }
        for (const r of this.dice["_rollHistory"]) {
            dist[r]++;
        }
        return dist;
    }
}
exports.DiceStatisticsService = DiceStatisticsService;
//# sourceMappingURL=DiceStatisticsService.js.map