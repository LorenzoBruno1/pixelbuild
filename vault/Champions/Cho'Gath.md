---
type: champion
id: Chogath
key: 31
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, Healer, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 7
magic: 7
difficulty: 5
---
# Cho'Gath, the Terror of the Void

Classes : [[Tank]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 479 apparitions : **74% de dégâts magiques**, soins 413/min, contrôle 2.1 s/min, encaisse 2707/min.
Tags : #AP · #Healer · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 644 | 94 |
| Régén PV | 9 | 0.85 |
| Mana | 270 | 60 |
| Régén ressource | 7.2 | 0.45 |
| Armure | 38 | 4.5 |
| RM | 32 | 2.05 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.658 | 1.44% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Carnivore
Whenever Cho'Gath kills a unit, he recovers Health and Mana. The values restored increase with Cho'Gath's level.

- **Portée** : 0
- `ChogathCarnivoreHeal` = ByCharLevelBreakpoints
- `ChogathCarnivoreMana` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rupture
Ruptures the ground at target location, popping enemy units into the air, dealing damage and slowing them.

**Infobulle** : Cho'Gath ruptures the ground, Knocking Up enemies for {{ e5 }} second, dealing {{ totaldamagetooltip }} magic damage, and Slowing them by {{ e2 }}% for {{ e3 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50
- **Portée** : 950
- `TotalDamageTooltip` = 80 / 135 / 190 / 245 / 300 + 100% AP
- Valeurs : `BaseDamage` 80 / 135 / 190 / 245 / 300 · `SlowAmountPercentage` 60

### W · Feral Scream
Cho'Gath unleashes a terrible scream at enemies in a cone, dealing magic damage and Silencing enemies for a few seconds.

**Infobulle** : Cho'Gath roars, Silencing enemies for {{ e2 }} seconds and dealing {{ totaldamagetooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 300
- `TotalDamageTooltip` = EffectValue + 70% AP

### E · Vorpal Spikes
Cho'Gath's attacks release deadly spikes, dealing damage and slowing all enemy units in front of him.

**Infobulle** : Cho'Gath's next 3 Attacks launch spikes that deal {{ flatdamagecalc }} plus {{ maxhealthpercentcalc }} of the target's max Health magic damage and Slow by {{ slowamountpercentage }}%, decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 30
- **Portée** : 40
- `FlatDamageCalc` = 30 / 50 / 70 / 90 / 110 + 30% AP
- `MaxHealthPercentCalc` = 2.5 / 2.85 / 3.2 / 3.55 / 3.9 + BuffCounterByNamedDataValue
- Valeurs : `BaseDamage` 30 / 50 / 70 / 90 / 110 · `APRatio` 0.3 · `PercentHealthDamage` 2.5 / 2.85 / 3.2 / 3.55 / 3.9 · `FeastStackMultiplier` 0.5 · `MonsterDamageCap` 200 · `SlowAmountPercentage` 30 / 35 / 40 / 45 / 50 · `SlowDuration` 1.5 · `AttackRangeIncrease` 50 · `MaximumAttacks` 3 · `BuffDuration` 6 · `ModifiedMonsterCap` 80 / 110 / 140 / 170 / 200

### R · Feast
Devours an enemy unit, dealing a high amount of true damage. If the target is killed, Cho'Gath grows, gaining maximum Health.

**Infobulle** : Cho'Gath ravenously feeds on an enemy, dealing {{ rdamage }} true damage to champions or {{ rmonsterdamage }} to minions or jungle monsters. If this kills the target, Cho'Gath gains a stack, which causes him to grow in size and gain {{ rhealthperstack }} max Health. Only {{ rminionmaxstacks }} stacks can be gained from minions and non-epic jungle monsters. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 70 / 60 s
- **Coût** : 100
- **Portée** : 175
- `RMonsterDamage` = 1200 + 50% AP + 10% bonus Current HP
- `RDamage` = 300 / 475 / 650 + 50% AP + 10% bonus Current HP
- `BonusAttackRange` = BuffCounterByNamedDataValue
- `{9f798bd0}` = BuffCounterByNamedDataValue
- Valeurs : `RBaseMonsterDamage` 1200 · `RBaseDamage` 300 / 475 / 650 · `RHealthPerStack` 80 / 120 / 160 · `RMinionMaxStacks` 6 · `RStoneplateRatio` 1 · `CastRangePerStack` 2.5 · `MaxBonusCastRange` 25 · `AttackRangePerStack` 4.7 / 6.2 / 7.7 · `MaxBonusAttackRange` 75

## Builds observés (haut niveau)
Source : 287 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 190 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 112 | 59% | 43% |
| 1er objet : [[Hextech Rocketbelt]] | 64 | 34% | 50% |
| 1er objet : [[Dead Man's Plate]] | 8 | 4% | 62% |
| Core : [[Heartsteel]] → [[Dead Man's Plate]] → [[Force of Nature]] | 22 | 12% | 46% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Riftmaker]] | 8 | 4% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Force of Nature]] | 8 | 4% | 75% |
| Bottes : [[Boots of Swiftness]] | 106 | 56% | 44% |
| Bottes : [[Plated Steelcaps]] | 41 | 22% | 46% |
| Bottes : [[Mercury's Treads]] | 35 | 18% | 54% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 36 | 19% | 36% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 26 | 14% | 54% |
| Sorts : Flash + Smite | 190 | 100% | 46% |
| Compétences : E>W>Q (EQEWEREWEWRWWQQRQQ) | 121 | 64% | 50% |
| Compétences : E>Q>W (EQEWEREQEQRQQWWRW) | 65 | 34% | 42% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Celerity]] · Adaptive Force, Move Speed, Health Scaling | 55 | 29% | 36% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Move Speed, Health Scaling | 31 | 16% | 36% |

**Objets les plus achetés** : [[Dead Man's Plate]] 65% (48% V) · [[Heartsteel]] 63% (42% V) · [[Hextech Rocketbelt]] 38% (48% V) · [[Force of Nature]] 30% (50% V) · [[Riftmaker]] 15% (59% V) · [[Randuin's Omen]] 14% (44% V) · [[Thornmail]] 11% (62% V) · [[Kaenic Rookern]] 10% (32% V) · [[Unending Despair]] 10% (44% V) · [[Jak'Sho, The Protean]] 10% (44% V) · [[Protoplasm Harness]] 2% (50% V) · [[Bandlepipes]] 2% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Force of Nature]] si ≥ 3 AP ennemis : vs magic damage, 38 parties, 50% V, ×2.6 plus souvent
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 47% V, ×2.1 plus souvent
- [[Riftmaker]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 71% V, ×1.7 plus souvent
- [[Randuin's Omen]] si ≥ 2 assassins ennemis : vs burst, 18 parties, 50% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 35 parties, 49% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 60% V

**Face à (même poste)** : [[Lee Sin]] 62% (16) · [[Qiyana]] 40% (10) · [[Jarvan IV]] 67% (9) · [[Talon]] 56% (9) · [[Hecarim]] 50% (8) · [[Lillia]] 57% (7) · [[Kha'Zix]] 29% (7) · [[Briar]] 0% (5) · [[Nunu & Willump]] 60% (5) · [[Jayce]] 40% (5)

### Top : 79 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 36 | 46% | 50% |
| 1er objet : [[Heartsteel]] | 28 | 35% | 46% |
| 1er objet : [[Frozen Heart]] | 2 | 2% | 100% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Riftmaker]] | 5 | 6% | 40% |
| Core : [[Heartsteel]] → [[Thornmail]] → [[Hollow Radiance]] | 2 | 2% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Hollow Radiance]] | 2 | 2% | 50% |
| Bottes : [[Plated Steelcaps]] | 30 | 38% | 53% |
| Bottes : [[Boots of Swiftness]] | 23 | 29% | 44% |
| Bottes : [[Mercury's Treads]] | 19 | 24% | 42% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 33 | 42% | 42% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 37% | 52% |
| Sorts : Flash + Teleport | 51 | 65% | 51% |
| Sorts : Flash + Ignite | 22 | 28% | 46% |
| Compétences : E>W>Q (QEWEEREWEWRWWQQR) | 35 | 44% | 51% |
| Compétences : E>Q>W (EQWEEREQEQRQQWWRW) | 26 | 33% | 46% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Celerity]] · Adaptive Force, Move Speed, Health Scaling | 23 | 29% | 44% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Conditioning]] · [[Overgrowth]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Health Scaling, Health Scaling | 5 | 6% | 80% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 51% (48% V) · [[Heartsteel]] 37% (48% V) · [[Riftmaker]] 29% (39% V) · [[Dead Man's Plate]] 27% (48% V) · [[Thornmail]] 18% (50% V) · [[Hollow Radiance]] 13% (60% V) · [[Kaenic Rookern]] 10% (50% V) · [[Randuin's Omen]] 10% (62% V) · [[Unending Despair]] 10% (50% V) · [[Jak'Sho, The Protean]] 10% (38% V) · [[Force of Nature]] 8% (33% V) · [[Frozen Heart]] 5% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hextech Rocketbelt]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 44% V, ×1.8 plus souvent, **acheté en 1er**
- [[Riftmaker]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 38% V, ×1.7 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 43% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 56% V
- [[Boots of Swiftness]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V

**Face à (même poste)** : [[Ambessa]] 40% (5) · [[Ornn]] 25% (4) · [[Jayce]] 0% (4) · [[Yone]] 33% (3) · [[Gwen]] 67% (3) · [[Zaahen]] 100% (3) · [[Mordekaiser]] 67% (3) · [[Irelia]] 0% (3) · [[Darius]] 67% (3) · [[Shen]] 33% (3)

### Mid : 18 parties · 56% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 13 | 72% | 62% |
| 1er objet : [[Heartsteel]] | 4 | 22% | 50% |
| 1er objet : [[Riftmaker]] | 1 | 6% | 0% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Riftmaker]] | 3 | 17% | 33% |
| Core : [[Hextech Rocketbelt]] → [[Dead Man's Plate]] → [[Jak'Sho, The Protean]] | 2 | 11% | 100% |
| Core : [[Heartsteel]] → [[Dead Man's Plate]] → [[Force of Nature]] | 1 | 6% | 100% |
| Bottes : [[Boots of Swiftness]] | 8 | 44% | 62% |
| Bottes : [[Mercury's Treads]] | 5 | 28% | 40% |
| Bottes : [[Plated Steelcaps]] | 2 | 11% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 11 | 61% | 64% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 22% | 50% |
| Sorts : Flash + Ignite | 9 | 50% | 44% |
| Sorts : Flash + Ghost | 6 | 33% | 67% |
| Compétences : E>W>Q (QEQWEREEEWRWWW) | 8 | 44% | 38% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEE) | 4 | 22% | 50% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Celerity]] · Adaptive Force, Move Speed, Health Scaling | 7 | 39% | 43% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Approach Velocity]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 4 | 22% | 75% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 78% (57% V) · [[Riftmaker]] 56% (70% V) · [[Dead Man's Plate]] 39% (57% V) · [[Heartsteel]] 22% (50% V) · [[Hollow Radiance]] 17% (67% V) · [[Force of Nature]] 11% (50% V) · [[Jak'Sho, The Protean]] 11% (100% V) · [[Randuin's Omen]] 11% (50% V) · [[Thornmail]] 6% (100% V) · [[Dusk and Dawn]] 6% (100% V) · [[Unending Despair]] 6% (0% V) · [[Stormsurge]] 6% (0% V)

## Conseils
**Avec :**
- Try to line up your attacks with Vorpal Spikes so that they kill minions and harass enemy champions at the same time.
- If you're having difficulty feasting upon champions, try eating minions until you're larger.
- Using Rupture on creeps in combination with Carnivore is a good way to gain Health and Mana.

**Contre :**
- Purchasing a few HP items decreases the chances of Cho'Gath killing you quickly.
- Focus on preventing Cho'Gath from reaching his max size.
- Rupture has a smoke cloud indicating the area it will strike. Try to watch out for it to prevent Cho'Gath from being able to combo his abilities.
