---
type: champion
id: Renekton
key: 58
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Fury
attack: 8
defense: 5
magic: 2
difficulty: 3
---
# Renekton, the Butcher of the Sands

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 349 apparitions : **18% de dégâts magiques**, soins 352/min, contrôle 0.8 s/min, encaisse 2441/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 660 | 111 |
| Régén PV | 8 | 0.75 |
| Fury | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 35 | 5.2 |
| RM | 28 | 2.05 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.665 | 2.75% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Reign of Anger
Renekton's attacks generate Fury, increased when he is low on life. This Fury can empower his abilities with bonus effects.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `FuryPerAttack` 5 · `FuryIncreasePercent` 0.5 · `LowHealthPercentThreshold` 0.5 · `InCombatDuration` 12 · `FuryCost` 50

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Cull the Meek
Renekton swings his blade, dealing moderate physical damage to all targets around him, and heals for a small portion of the damage dealt. If he has more than 50 Fury, his damage and heal are increased.

**Infobulle** : Renekton swings his blade, dealing {{ basicdamage }} physical damage and restoring {{ nonchamphealing }} Health per non-champion and {{ champhealing }} per champion hit. He also generates {{ minionfurygain }} Fury per non-champion and {{ championfurygain }} Fury per champion.

Fury Bonus: Damage is increased to {{ empdamage }} physical damage and healing is increased to {{ empnonchamphealing }} Health against non-champions and {{ empchamphealing }} Health against champions. Does not generate any Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Portée** : 325
- `BasicDamage` = 60 / 90 / 120 / 150 / 180 + 100% bonus AD
- `EmpDamage` = 90 / 135 / 180 / 225 / 270 + 140% bonus AD
- `NonChampHealing` = 2 / 3 / 4 / 5 / 6 + 2% bonus AD
- `ChampHealing` = 12 / 20 / 28 / 36 / 44 + 17% bonus AD
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `BaseADRatio` 1 · `BaseMinionHeal` 2 / 3 / 4 / 5 / 6 · `MinionHealADRatio` 0.02 · `ChampHeal` 12 / 20 / 28 / 36 / 44 · `ChampionHealADRatio` 0.17 · `BasicHealCap` 50 / 75 / 100 / 125 / 150 · `EmpoweredBaseDamage` 90 / 135 / 180 / 225 / 270 · `EmpoweredADRatio` 1.4 · `EmpoweredHealCap` 200 / 300 / 400 / 500 / 600 · `EmpoweredHealMultiplier` 3 · `Range` 400 · `UltimateRangeMod` 1.2 · `MinionFuryGain` 2.5 · `ChampionFuryGain` 10 · `FuryGainCap` 30

### W · Ruthless Predator
Renekton slashes his target twice, dealing moderate physical damage and stuns them for 0.75 seconds. If Renekton has more than 50 Fury, he slashes his target three times, destroying damage shields on the target, dealing high physical damage, and stunning them for 1.5 seconds.

**Infobulle** : Renekton's next Attack strikes twice, Stunning for {{ stunduration }} seconds and dealing a total of {{ basictotaldamage }} physical damage. Hitting a champion generates an additional {{ bonusfuryvschamps }} Fury.

Fury Bonus: Renekton Attacks 3 times instead, destroying Shields before dealing {{ emptotaldamage }} physical damage and Stunning for {{ enragedstunduration }} seconds. Does not generate any Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Portée** : 300
- `HitDamage` = 5 / 20 / 35 / 50 / 65 + 75% AD
- Valeurs : `BaseDamagePerHit` 5 / 20 / 35 / 50 / 65 · `TotalADPerHit` 0.75 · `StunDuration` 0.75 · `EnragedStunDuration` 1.5 · `BonusFuryVsChamps` 10 · `BuffDuration` 6

### E · Slice and Dice
Renekton dashes, dealing damage to units along the way. Empowered, Renekton deals bonus damage and reduces the Armor of units hit.

**Infobulle** : Renekton dashes, dealing {{ basicdamage }} physical damage. He generates {{ minionragegeneration }} Fury per non-champion and {{ championragegeneration }} Fury per champion hit. Hitting at least one enemy allows Renekton to Recast this Ability once for {{ dicetimer }} seconds. 

Fury Bonus: The Recast dash deals {{ empdamage }} physical damage instead and removes {{ enragedarmorshred }}% Armor for {{ shredtimer }} seconds. Does not generate Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Portée** : 450
- `BasicDamage` = 40 / 70 / 100 / 130 / 160 + 90% bonus AD
- `EmpDamage` = 70 / 115 / 160 / 205 / 250 + 135% bonus AD
- `DashSpeed` = 750 + 100% Crit
- Valeurs : `BaseDamage` 40 / 70 / 100 / 130 / 160 · `BaseADRatio` 0.9 · `EnragedBaseDamage` 70 / 115 / 160 / 205 / 250 · `EnragedADRatio` 1.35 · `EnragedArmorShred` 25 / 27.5 / 30 / 32.5 / 35 · `ShredTimer` 4 · `MinionRageGeneration` 2 · `ChampionRageGeneration` 10 · `FuryMax` 30 · `DiceTimer` 4 · `BaseDashSpeed` 750

### R · Dominus
Renekton transforms into the Tyrant form, gaining bonus Health and dealing damage to enemies around him. While in this form, Renekton gains Fury periodically.

**Infobulle** : Renekton surrounds himself with dark energies for {{ buffduration }} seconds, gaining {{ healthgain }} max Health and {{ furyoncast }} Fury. While active, he deals {{ totaldamagepersecond }} magic damage and gains {{ furypersecond }} Fury per second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 20
- `TotalDamagePerSecond` = 60 / 150 / 240 + 10% AP + 10% bonus AD
- Valeurs : `HealthGain` 300 / 500 / 700 · `AuraDamagePerSecond` 60 / 150 / 240 · `FuryPerSecond` 5 · `FuryOnCast` 20 · `BuffDuration` 15 · `TickRate` 0.5

## Builds observés (haut niveau)
Source : 222 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 211 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 116 | 55% | 47% |
| 1er objet : [[Black Cleaver]] | 58 | 28% | 48% |
| 1er objet : [[Stridebreaker]] | 24 | 11% | 42% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 25 | 12% | 56% |
| Core : [[Eclipse]] → [[Sterak's Gage]] → [[Black Cleaver]] | 12 | 6% | 67% |
| Core : [[Black Cleaver]] → [[Sterak's Gage]] → [[Death's Dance]] | 7 | 3% | 57% |
| Bottes : [[Plated Steelcaps]] | 138 | 65% | 47% |
| Bottes : [[Mercury's Treads]] | 56 | 26% | 41% |
| Bottes : [[Boots of Swiftness]] | 2 | 1% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 64 | 30% | 45% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 55 | 26% | 42% |
| Sorts : Flash + Ignite | 123 | 58% | 43% |
| Sorts : Flash + Teleport | 81 | 38% | 49% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 165 | 78% | 44% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEEREE) | 40 | 19% | 52% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 35 | 17% | 51% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health | 12 | 6% | 25% |

**Objets les plus achetés** : [[Black Cleaver]] 64% (48% V) · [[Eclipse]] 56% (48% V) · [[Death's Dance]] 31% (50% V) · [[Sterak's Gage]] 28% (55% V) · [[Stridebreaker]] 19% (44% V) · [[Spear of Shojin]] 13% (41% V) · [[Maw of Malmortius]] 7% (29% V) · [[Guardian Angel]] 6% (58% V) · [[Zeke's Convergence]] 4% (25% V) · [[Spirit Visage]] 4% (75% V) · [[Endless Hunger]] 2% (60% V) · [[Blade of The Ruined King]] 2% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 27% V, ×7.7 plus souvent
- [[Spear of Shojin]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 50% V, ×2.0 plus souvent
- [[Stridebreaker]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 44% V, ×1.6 plus souvent, **acheté en 1er**
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 45 parties, 58% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 36 parties, 39% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 101 parties, 52% V

**Face à (même poste)** : [[Ambessa]] 67% (15) · [[Irelia]] 46% (11) · [[Camille]] 44% (9) · [[Mordekaiser]] 12% (8) · [[Aatrox]] 0% (7) · [[Yone]] 29% (7) · [[Malphite]] 43% (7) · [[Jax]] 57% (7) · [[Dr. Mundo]] 57% (7) · [[Yasuo]] 71% (7)

### Mid : 11 parties · 55% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 5 | 46% | 60% |
| 1er objet : [[Stridebreaker]] | 3 | 27% | 67% |
| 1er objet : [[Hubris]] | 2 | 18% | 50% |
| Core : [[Eclipse]] → [[Spear of Shojin]] → [[Death's Dance]] | 2 | 18% | 100% |
| Core : [[Stridebreaker]] → [[Sterak's Gage]] → [[Death's Dance]] | 1 | 9% | 100% |
| Core : [[Eclipse]] → [[Zeke's Convergence]] → [[Black Cleaver]] | 1 | 9% | 0% |
| Bottes : [[Plated Steelcaps]] | 5 | 46% | 40% |
| Bottes : [[Mercury's Treads]] | 5 | 46% | 80% |
| Bottes : [[Gluttonous Greaves]] | 1 | 9% | 0% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 36% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 36% | 50% |
| Sorts : Flash + Teleport | 5 | 46% | 80% |
| Sorts : Flash + Ignite | 4 | 36% | 25% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 8 | 73% | 62% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 2 | 18% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 18% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 1 | 9% | 0% |

**Objets les plus achetés** : [[Eclipse]] 55% (67% V) · [[Death's Dance]] 46% (100% V) · [[Black Cleaver]] 27% (0% V) · [[Stridebreaker]] 27% (67% V) · [[Spear of Shojin]] 18% (100% V) · [[Sterak's Gage]] 18% (100% V) · [[Hubris]] 18% (50% V) · [[Axiom Arc]] 18% (50% V) · [[Zeke's Convergence]] 9% (0% V) · [[Endless Hunger]] 9% (100% V)

**Face à (même poste)** : [[Yasuo]] 50% (4)

## Conseils
**Avec :**
- Slice and Dice excels at harassing maneuvers. Slice in, follow up with another skill and then Dice back out to safety.
- Cull the Meek drains an enormous amount of life when used in the middle of the fray. You can use this to bait opponents into thinking you are weaker than you really are.
- Cooldown reduction is especially good for Renekton, allowing him to both quickly build up and use his Fury.

**Contre :**
- Pay close attention to Renekton's Fury gauge as that will usually signify when he is about to attack.
- Keeping Renekton from being able to fight and gain Fury by continually harassing him will severely reduce the effectiveness of his abilities.
