"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dice_1 = require("../dice");
//hellocc
//ÉTAPE 4 : Tester Votre Classe
// Test 1 : Dé standard à 6 faces
console.log("=== TEST 1 : Standard 6-sided dice ===");
const dice6 = new dice_1.DiceFacade /* ❓ NomClasse */(6);
dice6.roll();
dice6.roll();
dice6.roll();
dice6.rollMultiple(10);
console.log(`Last roll: ${dice6.lastRoll}`);
console.log(`Total rolls: ${dice6.totalRolls}`);
console.log(`Average: ${dice6.average?.toFixed(2)}`);
console.log(`Min: ${dice6.min}, Max: ${dice6.max}`);
dice6.displayStatistics();
dice6.displayHistory(5);
//problème avec la nouvelle structure
// Test 2 : Dé à 20 faces (D&D)
console.log("\n=== TEST 2 : D20 dice ===");
const dice20 = new dice_1.DiceFacade /* ❓ NomClasse */(20);
dice20.rollMultiple(50);
dice20.displayStatistics();
//ok
// Test 3 : Validation des erreurs
console.log("\n=== TEST 3 : Validation ===");
try {
    const invalidDice1 = new dice_1.DiceFacade /* ❓ NomClasse */(1); // Devrait échouer
}
catch (error) {
    console.log("✅ Error caught:", error.message);
}
try {
    const invalidDice2 = new dice_1.DiceFacade /* ❓ NomClasse */(150); // Devrait échouer
}
catch (error) {
    console.log("✅ Error caught:", error.message);
}
//ok
// Test 4 : Clear history
console.log("\n=== TEST 4 : Clear history ===");
const dice10 = new dice_1.DiceFacade /* ❓ NomClasse */(10);
dice10.rollMultiple(5);
console.log(`Rolls before clear: ${dice10.totalRolls}`);
dice10.clearHistory();
console.log(`Rolls after clear: ${dice10.totalRolls}`);
console.log(`Last roll after clear: ${dice10.lastRoll}`);
//ok
// Test 5 : Multiple independent dices
console.log("\n=== TEST 5 : Multiple independent dices ===");
const diceA = new dice_1.DiceFacade /* ❓ NomClasse */(6);
const diceB = new dice_1.DiceFacade /* ❓ NomClasse */(6);
diceA.rollMultiple(3);
diceB.rollMultiple(5);
console.log(`Dice A - Total rolls: ${diceA.totalRolls}, Last: ${diceA.lastRoll}`);
console.log(`Dice B - Total rolls: ${diceB.totalRolls}, Last: ${diceB.lastRoll}`);
//ok
// Test 6 : Statistics without rolls
console.log("\n=== TEST 6 : Empty dice ===");
const emptyDice = new dice_1.DiceFacade /* ❓ NomClasse */(6);
emptyDice.displayStatistics();
//ok
//# sourceMappingURL=tests.js.map