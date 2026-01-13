extrapoo exo3


!après implémentation de nodemon, pour acceder aux tests de l'étape 4: ils sont dans dist/tests et à lancer avec node tests.js!



PB:

-c'est trop long
- j'ai essayé de découper et utiliser import/export. Pas si facile
- j'ai dû demander à chatgpt pour me donner/expliquer une structure à la express/nest
- cette structure n'était pas adaptée aux tests prévus
- chatgpt m'a appris à mettre en place une façade pour faire les tests prévus




## ÉTAPE 1 : Analyse

**❓ À COMPLÉTER** : Remplir ce tableau d'analyse complet

| Élément du code            | Type (Donnée/Constante/Action) | Visibilité (private/public/readonly) | Deviendra dans la classe                         |
| -------------------------- | ------------------------------ | ------------------------------------ | ------------------------------------------------ |
| `numberOfFaces`            | Donnée                         | private readonly                     | `private readonly _numberOfFaces: number`        |
| `lastRoll`                 | donnée                         | private                              | private _lastRoll: number                        |
| `rollHistory`              | donnée                         | private                              | private _rollHistory: number[]                   |
| `maxHistorySize`           | constante                      | private static readonly              | private static readonly MAX_HISTORY_SIZE: number |
| `createDice`               | action                         | public                               | constructor                                      |
| `roll`                     | action                         | public                               | public roll(): number                            |
| `rollMultiple`             | action                         | public                               | public rollMultiple(times: number): number[]     |
| `getLastRoll`              | action                         | public                               | get lastRoll()                                   |
| `getTotalRolls`            | action                         | public                               | get totalRolls()                                 |
| `getAverage`               | action                         | public                               | get average()                                    |
| `getMostFrequent`          | action                         | public                               | public getMostFrequent()                         |
| `getFrequencyDistribution` | action                         | public                               | public getFrequencyDistribution()                |
| `getMin`                   | action                         | public                               | get min()                                        |
| `getMax`                   | action                         | public                               | get max()                                        |
| `clearHistory`             | action                         | public                               | public clearHistory()                            |
| `displayStatistics`        | action                         | public                               | public displayStatistics()                       |
| `displayHistory`           | action                         | public                               | public displayHistory()                          |

**Questions de réflexion** :

1. Comment devrait s'appeler votre classe ? _______________Dice
    
2. Pourquoi `numberOfFaces` devrait être `readonly` ? ____________on ne doit pas pouvoir changer le nb de faces après la création du dice
    
3. La fonction `createDice` doit-elle devenir une méthode ou être remplacée par le constructor ? _____________remplacée par constructor
    
4. Quelles méthodes commençant par `get` pourraient devenir des getters ? _______________`lastRoll`, `totalRolls`, `average`, `min`, `max`
    
5. Pourquoi `rollHistory` doit être privé ? _______________ne doit pas pouvoir être modifié par l'extérieur




## Questions de Réflexion

1. **Pourquoi** `**_numberOfFaces**` **doit être** `**readonly**` **?**
    
    - Réponse : ______________on ne doit pas modifier ce nb après la création du dé_
        
2. **Pourquoi transformer** `**getLastRoll()**` **en getter plutôt qu'en méthode ?**
    
    - Réponse : _______________
        
3. **Pourquoi** `**_rollHistory**` **doit être privé et pas accessible directement ?**
    
    - Réponse : _______________pour ne pas être modifiable, ça fausserait les stats
        
4. **Quelle est la différence entre** `**dice6.lastRoll**` **(getter) et** `**dice6.roll()**` **(méthode) ?**
    
    - Réponse : _______________dice.lastRoll est une donnée, l'autre est une action
        
5. **Pourquoi limiter l'historique à MAX_HISTORY_SIZE ?**
    
    - Réponse : _______________
        
6. **Comment Math.random() est-il utilisé dans roll() ?**
    
    - Formule : _______________
        
7. **Pourquoi** `**average**`**,** `**min**`**,** `**max**` **peuvent retourner** `**null**` **?**
    
    - Réponse : _______________quand on lance aucun dé