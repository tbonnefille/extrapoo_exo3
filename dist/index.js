"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dice = void 0;
console.log("test exo3");
//ÉTAPE 2 : Créer la Structure
// ❓ À COMPLÉTER : Créer la structure complète de la classe
class Dice /* ❓ Nom de la classe */ {
    // 🔨 CONSTRUCTOR
    // ❓ Quel paramètre minimum est nécessaire ?
    // ❓ Quelles validations effectuer ?
    constructor(faces) {
        // ❓ Validation du nombre de faces (min 2, max 100)
        if (faces < 2) {
            throw new Error("A dice must have at least 2 faces");
        }
        if (faces > 100) {
            throw new Error("Maximum 100 faces allowed");
        }
        // ❓ Initialisation des propriétés
        this._numberOfFaces = faces;
        this._lastRoll = null;
        this._rollHistory = [];
        console.log(`Dice created with ${faces} faces`);
    }
    // ⚙️ MÉTHODES PUBLIQUES - Actions principales
    // ❓ Méthode pour lancer le dé
    roll() {
        return 0;
    }
    // ❓ Méthode pour lancer plusieurs fois
    rollMultiple(times) {
        return [];
    }
    // ❓ Méthode pour effacer l'historique
    clearHistory() { }
    // ⚙️ GETTERS - Accès aux données
    // ❓ Getter pour le dernier lancer
    get lastRoll() {
        return null;
    }
    // ❓ Getter pour le nombre total de lancers
    get totalRolls() {
        return 0;
    }
    // ❓ Getter pour la moyenne
    get average() {
        return null;
    }
    // ❓ Getter pour le min
    get min() {
        return null;
    }
    // ❓ Getter pour le max
    get max() {
        return null;
    }
    // ⚙️ MÉTHODES PUBLIQUES - Statistiques
    // ❓ Méthode pour obtenir le nombre le plus fréquent
    getMostFrequent() {
        return null;
    }
    // ❓ Méthode pour obtenir la distribution de fréquence
    getFrequencyDistribution() {
        return {};
    }
    // ⚙️ MÉTHODES PUBLIQUES - Affichage
    // ❓ Méthode pour afficher les statistiques
    displayStatistics() { }
    // ❓ Méthode pour afficher l'historique
    displayHistory(lastN) { }
}
exports.Dice = Dice;
//# sourceMappingURL=index.js.map