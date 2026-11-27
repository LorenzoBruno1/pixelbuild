---
type: champion
id: DrMundo
key: 36
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [Healer, Tank]
resource: None
attack: 5
defense: 7
magic: 6
difficulty: 5
---
# Dr. Mundo, the Madman of Zaun

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 310 apparitions : **54% de dégâts magiques**, soins 749/min, contrôle 0.5 s/min, encaisse 3433/min.
Tags : #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 103 |
| Régén PV | 7 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.5 |
| RM | 29 | 2.3 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.67 | 3.3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Goes Where He Pleases
Dr. Mundo resists the first Immobilizing effect that hits him, instead losing Health and dropping a chemical cannister nearby. Dr. Mundo can pick it up by walking over it, restoring Health and reducing this Ability's Cooldown.

Dr. Mundo also has significantly increased Health regeneration.

- **Cooldown** : 0 s
- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `MaxHealthRegen` = ByCharLevelBreakpoints
- Valeurs : `CannisterGroundDuration` 7 · `CannisterPickupRadius` 115 · `CannisterDistanceAway` 525 · `CannisterMaxAngle` 70 · `VFXLineIndicatorRange` 1000 · `PassiveCooldownRefund` 15 · `CurrentHealthLoss` 0.04 · `MaxHealthGain` 0.04

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Infected Bonesaw
Dr. Mundo throws an infected bonesaw, dealing damage to the first enemy hit based on their current health and slowing them.

**Infobulle** : Dr. Mundo hurls his bonesaw, dealing {{ currenthealthdamage*100 }}% current Health magic damage to the first enemy hit and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If the bonesaw hits a champion or monster, Dr. Mundo restores {{ healthrestoreonhitchampionmonster }} Health. If it hits a non-champion or non-monster, Dr. Mundo instead restores {{ healthrestoreonhitminion }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 975
- `HealthRestoreOnHitChampionMonster` = ProductOfSubParts
- `HealthRestoreOnHitMinion` = ProductOfSubParts
- Valeurs : `SlowDuration` 2 · `SlowAmount` 0.4 · `CurrentHealthDamage` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `MinimumDamage` 80 / 130 / 180 / 230 / 280 · `MaximumMonsterDamage` 250 / 325 / 400 / 475 / 550 · `HealthCost` 50 / 60 / 70 / 80 / 90 · `HealthRefundOnHitChampionMonsterPercent` 1 · `HealthRefundOnHitMinionPercent` 0.5

### W · Heart Zapper
Dr. Mundo electrocutes himself, dealing persistent damage to nearby enemies and storing a portion of damage he takes. At the end of the duration or on Recast, Dr. Mundo deals a burst of damage to nearby enemies. If the burst hit an enemy, he heals a percentage of the stored damage.

**Infobulle** : Dr. Mundo charges up a defibrilator, dealing {{ damagepertick*4 }} magic damage each second for up to {{ duration }} seconds to nearby enemies. Additionally he stores {{ grayhealthstorageinitial }} of damage taken for the first {{ grayhealthinitialduration }} seconds and {{ grayhealthstorage*100 }}% for the remaining duration as gray health and can Recast.

Recast: Detonate the defibrilator, dealing {{ totaldamage }} magic damage to nearby enemies. If this hits at least one champion, Dr. Mundo restores {{ grayhealthbigmod*100 }}% of gray health, otherwise he instead restores {{ grayhealthsmallmod*100 }}% of gray health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16.5 / 16 / 15.5 / 15 s
- **Portée** : 325
- `TotalDamage` = 20 / 35 / 50 / 65 / 80 + 7% bonus Current HP
- `GrayHealthStorageInitial` = 0.8→0.95 (niv. 1→18)
- Valeurs : `Duration` 3 · `CurrentHealthCost` 0.08 · `GrayHealthStorage` 0.25 · `GrayHealthInitialDuration` 0.75 · `GrayHealthBigMod` 1 · `GrayHealthSmallMod` 0.5 · `SecondCastRange` 325 · `SecondCastLockout` 0.5 · `DamagePerTick` 5 / 8.75 / 12.5 / 16.2 / 20 · `RecastBaseDamage` 20 / 35 / 50 / 65 / 80

### E · Blunt Force Trauma
Passive - Dr. Mundo gains bonus Attack Damage, increasing based on his max Health.

Active - Dr. Mundo slams his “medical” bag into an enemy, dealing additional damage based on his missing Health. If the enemy dies they are swatted away, dealing damage to enemies they pass through.

**Infobulle** : Passive: Dr Mundo gains {{ passivebonusad }} Attack Damage.

Active: Dr Mundo violently swings his "medical" bag, causing his next Attack to deal an additional {{ additionaldamage }} physical damage, increased by up to {{ maxdamageamptooltip }} based on his missing Health. If the enemy is killed, Mundo swats them away, dealing {{ additionaldamage }} physical damage to enemies they pass through.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.25 / 7.5 / 6.75 / 6 s
- **Portée** : 0
- `AdditionalDamage` = 5 / 15 / 25 / 35 / 45 + 5% bonus Current HP
- `MaxDamageAmpTooltip` = 1.4 + -1
- `PassiveBonusAD` = 200% / 230% / 260% / 290% / 320% Current HP
- Valeurs : `AttackOverrideDuration` 4 · `FlatHealthCost` 10 / 25 / 40 / 55 / 70 · `BaseDamage` 5 / 15 / 25 / 35 / 45 · `BonusHealthRatio` 0.05 · `MaxMissingHealthThreshold` 0.7 · `MaxDamageAmp` 1.4 · `MinionMod` 1.4 · `MissileDistance` 800 · `MonsterMod` 1.4 · `HealthToADRatio` 2 / 2.3 / 2.6 / 2.9 / 3.2

### R · Maximum Dosage
Dr. Mundo pumps himself with chemicals, instantly healing a percent of his missing Health. He then gains Move Speed and regenerates a portion of his maximum Health over a long duration.

**Infobulle** : Dr. Mundo pumps himself with chemicals, gaining {{ missinghealthheal*100 }}% of his missing Health as max Health, {{ speedboostamount*100 }}% Move Speed, and regenerating {{ maxhealthhot*100 }}% max Health over {{ duration }} seconds.

At Rank 3, both healing effects are increased by an additional {{ bonuspernearbychampion*100 }}% per nearby enemy champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 20
- Valeurs : `Duration` 10 · `SpeedBoostAmount` 0.15 / 0.25 / 0.35 · `MissingHealthHeal` 0.15 / 0.2 / 0.25 · `MaxHealthHoT` 0.2 / 0.4 / 0.6 · `TakedownDurationExtension` 2 · `BonusPerNearbyChampion` 0.05

## Builds observés (haut niveau)
Source : 193 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 138 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 74 | 54% | 58% |
| 1er objet : [[Warmog's Armor]] | 56 | 41% | 45% |
| 1er objet : [[Randuin's Omen]] | 2 | 1% | 50% |
| Core : [[Warmog's Armor]] → [[Spirit Visage]] → [[Heartsteel]] | 12 | 9% | 50% |
| Core : [[Warmog's Armor]] → [[Heartsteel]] → [[Titanic Hydra]] | 11 | 8% | 46% |
| Core : [[Heartsteel]] → [[Randuin's Omen]] → [[Dead Man's Plate]] | 10 | 7% | 80% |
| Bottes : [[Boots of Swiftness]] | 71 | 51% | 61% |
| Bottes : [[Plated Steelcaps]] | 41 | 30% | 42% |
| Bottes : [[Mercury's Treads]] | 9 | 6% | 22% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 45 | 33% | 64% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 32 | 23% | 53% |
| Sorts : Flash + Teleport | 67 | 49% | 49% |
| Sorts : Flash + Ignite | 38 | 28% | 68% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 88 | 64% | 50% |
| Compétences : E>Q>W (QEWQQREEEERQQWWRWW) | 50 | 36% | 52% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Overgrowth]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Health Scaling, Health Scaling | 24 | 17% | 46% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Overgrowth]] / [[Magical Footwear]] · [[Biscuit Delivery]] · Attack Speed, Health Scaling, Health Scaling | 18 | 13% | 72% |

**Objets les plus achetés** : [[Heartsteel]] 89% (55% V) · [[Warmog's Armor]] 62% (48% V) · [[Spirit Visage]] 28% (53% V) · [[Dead Man's Plate]] 23% (59% V) · [[Randuin's Omen]] 20% (63% V) · [[Titanic Hydra]] 11% (60% V) · [[Mortal Reminder]] 6% (62% V) · [[Thornmail]] 5% (29% V) · [[Force of Nature]] 4% (50% V) · [[Unending Despair]] 3% (75% V) · [[Overlord's Bloodmail]] 3% (50% V) · [[Kaenic Rookern]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 18 parties, 67% V, ×1.9 plus souvent
- [[Titanic Hydra]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×1.8 plus souvent
- [[Dead Man's Plate]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 65% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 28 parties, 50% V

**Face à (même poste)** : [[Jayce]] 50% (8) · [[Renekton]] 43% (7) · [[Malphite]] 0% (6) · [[Aatrox]] 40% (5) · [[Gwen]] 80% (5) · [[Shen]] 40% (5) · [[Sion]] 25% (4) · [[Yone]] 75% (4) · [[Urgot]] 100% (4) · [[Jax]] 50% (4)

### Jungle : 55 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 54 | 98% | 48% |
| 1er objet : [[Spirit Visage]] | 1 | 2% | 0% |
| Core : [[Heartsteel]] → [[Spirit Visage]] → [[Dead Man's Plate]] | 31 | 56% | 61% |
| Core : [[Heartsteel]] → [[Spirit Visage]] → [[Force of Nature]] | 2 | 4% | 0% |
| Core : [[Heartsteel]] → [[Randuin's Omen]] → [[Dead Man's Plate]] | 2 | 4% | 0% |
| Bottes : [[Boots of Swiftness]] | 44 | 80% | 50% |
| Bottes : [[Plated Steelcaps]] | 6 | 11% | 50% |
| Bottes : [[Mercury's Treads]] | 2 | 4% | 0% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 28 | 51% | 54% |
| Départ : [[Gustwalker Hatchling]] | 8 | 14% | 25% |
| Sorts : Flash + Smite | 54 | 98% | 48% |
| Sorts : Ghost + Smite | 1 | 2% | 0% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRW) | 54 | 98% | 48% |
| Compétences : E>Q>W (QEWQQREEEERQQWWRWW) | 1 | 2% | 0% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Magical Footwear]] · [[Approach Velocity]] · Attack Speed, Health Scaling, Health Scaling | 30 | 55% | 53% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Health Scaling, Health Scaling | 12 | 22% | 50% |

**Objets les plus achetés** : [[Heartsteel]] 100% (47% V) · [[Dead Man's Plate]] 87% (48% V) · [[Spirit Visage]] 67% (57% V) · [[Titanic Hydra]] 13% (57% V) · [[Randuin's Omen]] 13% (43% V) · [[Force of Nature]] 9% (20% V) · [[Thornmail]] 7% (0% V) · [[Unending Despair]] 4% (100% V) · [[Sterak's Gage]] 4% (50% V) · [[Overlord's Bloodmail]] 4% (100% V) · [[Jak'Sho, The Protean]] 2% (100% V) · [[Knight's Vow]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Spirit Visage]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 56% V, ×1.5 plus souvent

**Face à (même poste)** : [[Lee Sin]] 20% (5) · [[Master Yi]] 33% (3) · [[Taliyah]] 67% (3) · [[Elise]] 100% (3) · [[Jayce]] 0% (3) · [[Graves]] 100% (3) · [[Qiyana]] 33% (3)

## Conseils
**Avec :**
- A well-timed Sadism can bait enemy champions into attacking you even when they lack the damage to finish you.
- Spirit Visage will increase the healing done by your ultimate and lower cooldowns on all of your abilities.
- Cleavers are a powerful tool for killing neutral monsters. Instead of returning to base, farm neutral monsters until your ultimate can heal you.

**Contre :**
- Try to coordinate high-damage abilities with your allies right after Dr. Mundo uses his ultimate, but if you're unable to kill him quickly with burst he will heal through the damage.
- Try casting Ignite when Dr. Mundo uses Sadism to negate a large portion of its healing.
