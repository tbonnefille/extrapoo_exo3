console.log("test exo3");

//ÉTAPE 2 : Créer la Structure

// ❓ À COMPLÉTER : Créer la structure complète de la classe

export class Dice /* ❓ Nom de la classe */ {
    // 📦 PROPRIÉTÉS PRIVÉES
    // ❓ Déclarer toutes les propriétés privées
    // Attention aux types : number, number | null, number[]

    private readonly _numberOfFaces!: number;
    private _lastRoll!: number | null;
    private _rollHistory!: number[];

    // 📦 CONSTANTES
    // ❓ Déclarer les propriétés readonly/static

    private static readonly MAX_HISTORY_SIZE: number;

    // 🔨 CONSTRUCTOR
    // ❓ Quel paramètre minimum est nécessaire ?
    // ❓ Quelles validations effectuer ?
    constructor(faces: number) /* ❓ Paramètres */
    {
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

    roll(): number {
        return 0;
    }

    // ❓ Méthode pour lancer plusieurs fois

    rollMultiple(times: number): number[] {
        return [];
    }

    // ❓ Méthode pour effacer l'historique

    clearHistory(): void {}

    // ⚙️ GETTERS - Accès aux données
    // ❓ Getter pour le dernier lancer
    get lastRoll(): number | null {
        return null;
    }

    // ❓ Getter pour le nombre total de lancers
    get totalRolls(): number {
        return 0;
    }

    // ❓ Getter pour la moyenne

    get average(): number | null {
        return null;
    }

    // ❓ Getter pour le min

    get min(): number | null {
        return null;
    }

    // ❓ Getter pour le max

    get max(): number | null {
        return null;
    }

    // ⚙️ MÉTHODES PUBLIQUES - Statistiques
    // ❓ Méthode pour obtenir le nombre le plus fréquent

    getMostFrequent(): number | null {
        return null;
    }

    // ❓ Méthode pour obtenir la distribution de fréquence

    getFrequencyDistribution(): { [key: number]: number } {
        return {};
    }

    // ⚙️ MÉTHODES PUBLIQUES - Affichage
    // ❓ Méthode pour afficher les statistiques

    displayStatistics(): void {}

    // ❓ Méthode pour afficher l'historique

    displayHistory(lastN?: number): void {}
}
