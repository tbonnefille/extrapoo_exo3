// ❌ CODE À TRANSFORMER

let numberOfFaces = 6;
let lastRoll: number | null = null;
let rollHistory: number[] = [];
const maxHistorySize = 100;

function createDice(faces: number) {
    if (faces < 2) {
        console.log("❌ A dice must have at least 2 faces");
        return false;
    }
    
    if (faces > 100) {
        console.log("❌ Maximum 100 faces allowed");
        return false;
    }
    
    numberOfFaces = faces;
    lastRoll = null;
    rollHistory = [];
    console.log(`🎲 Dice created with ${faces} faces`);
    return true;
}

function roll(): number {
    const result = Math.floor(Math.random() * numberOfFaces) + 1;
    lastRoll = result;
    
    rollHistory.push(result);
    
    if (rollHistory.length > maxHistorySize) {
        rollHistory.shift(); // Remove oldest roll
    }
    
    console.log(`🎲 Rolled: ${result}`);
    return result;
}

function rollMultiple(times: number): number[] {
    if (times < 1) {
        console.log("❌ Must roll at least once");
        return [];
    }
    
    if (times > 1000) {
        console.log("❌ Maximum 1000 rolls at once");
        return [];
    }
    
    const results: number[] = [];
    
    for (let i = 0; i < times; i++) {
        results.push(roll());
    }
    
    console.log(`🎲 Rolled ${times} times`);
    return results;
}

function getLastRoll(): number | null {
    return lastRoll;
}

function getTotalRolls(): number {
    return rollHistory.length;
}

function getAverage(): number | null {
    if (rollHistory.length === 0) {
        return null;
    }
    
    const sum = rollHistory.reduce((acc, val) => acc + val, 0);
    return sum / rollHistory.length;
}

function getMostFrequent(): number | null {
    if (rollHistory.length === 0) {
        return null;
    }
    
    const frequency: { [key: number]: number } = {};
    
    for (const roll of rollHistory) {
        frequency[roll] = (frequency[roll] || 0) + 1;
    }
    
    let maxCount = 0;
    let mostFrequent = rollHistory[0];
    
    for (const [value, count] of Object.entries(frequency)) {
        if (count > maxCount) {
            maxCount = count;
            mostFrequent = parseInt(value);
        }
    }
    
    return mostFrequent;
}

function getFrequencyDistribution(): { [key: number]: number } {
    const distribution: { [key: number]: number } = {};
    
    for (let i = 1; i <= numberOfFaces; i++) {
        distribution[i] = 0;
    }
    
    for (const roll of rollHistory) {
        distribution[roll]++;
    }
    
    return distribution;
}

function getMin(): number | null {
    if (rollHistory.length === 0) {
        return null;
    }
    return Math.min(...rollHistory);
}

function getMax(): number | null {
    if (rollHistory.length === 0) {
        return null;
    }
    return Math.max(...rollHistory);
}

function clearHistory() {
    rollHistory = [];
    lastRoll = null;
    console.log("🗑️ History cleared");
}

function displayStatistics() {
    console.log("\n" + "=".repeat(50));
    console.log(`🎲 DICE STATISTICS (${numberOfFaces} faces)`);
    console.log("=".repeat(50));
    
    const total = getTotalRolls();
    console.log(`Total rolls: ${total}`);
    
    if (total === 0) {
        console.log("No rolls yet!");
        console.log("=".repeat(50) + "\n");
        return;
    }
    
    console.log(`Last roll: ${lastRoll}`);
    console.log(`Average: ${getAverage()?.toFixed(2)}`);
    console.log(`Min: ${getMin()}`);
    console.log(`Max: ${getMax()}`);
    console.log(`Most frequent: ${getMostFrequent()}`);
    
    console.log("\nFrequency distribution:");
    const distribution = getFrequencyDistribution();
    
    for (const [face, count] of Object.entries(distribution)) {
        const percentage = ((count / total) * 100).toFixed(1);
        const bar = "█".repeat(Math.floor(count / 2));
        console.log(`  Face ${face}: ${count} times (${percentage}%) ${bar}`);
    }
    
    console.log("=".repeat(50) + "\n");
}

function displayHistory(lastN?: number) {
    const historyToShow = lastN 
        ? rollHistory.slice(-lastN) 
        : rollHistory;
    
    console.log(`📜 History (${historyToShow.length} rolls): ${historyToShow.join(", ")}`);
}

// Utilisation
createDice(6);
roll();
roll();
roll();
rollMultiple(10);
displayStatistics();
displayHistory(5);