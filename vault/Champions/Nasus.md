---
type: champion
id: Nasus
key: 75
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 7
defense: 5
magic: 6
difficulty: 6
---
# Nasus, the Curator of the Sands

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 209 apparitions : **25% de dégâts magiques**, soins 476/min, contrôle 0.7 s/min, encaisse 2755/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 104 |
| Régén PV | 9 | 0.9 |
| Mana | 326 | 62 |
| Régén ressource | 7.45 | 0.5 |
| Armure | 34 | 4.7 |
| RM | 32 | 2.05 |
| AD | 67 | 0 |
| Vitesse d'attaque | 0.638 | 3.48% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Soul Eater
Nasus drains his foe's spiritual energy, giving him bonus Life Steal.

- **Portée** : 0
- `LifestealTooltip` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Siphoning Strike
Nasus strikes his foe, dealing damage and increasing the power of his future Siphoning Strikes if he slays his target.

**Infobulle** : Nasus' next Attack deals {{ totaldamage }} physical damage. Killing an enemy with this Attack permanently increases its damage by {{ basicstacks }}, increased to {{ bigstacks }} against champions, large minions and large jungle monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7.5 / 6.5 / 5.5 / 4.5 / 3.5 s
- **Coût** : 20
- **Portée** : 255
- `TotalDamage` = 30 / 50 / 70 / 90 / 110 + 100% AD + BuffCounterByCoefficient
- `CritDamage` = ProductOfSubParts + BuffCounterByCoefficient
- Valeurs : `BonusRange` 50 · `BonusDamage` 30 / 50 / 70 / 90 / 110 · `BasicStacks` 4 · `BigStacks` 10 · `BuffDuration` 10

### W · Wither
Nasus ages an enemy champion, decelerating their Move Speed and Attack Speed over time.

**Infobulle** : Nasus ages a champion, Slowing them by {{ slowbase }}%, increasing to {{ maxslowtooltiponly }}% over {{ duration }} seconds. Their Attack Speed is also reduced by {{ attackspeedslowmult*100 }}% of the Slow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 80
- **Portée** : 700
- Valeurs : `SlowBase` 35 · `SlowPerTick` 3 / 6 / 9 / 12 / 15 · `MaxSlowTooltipOnly` 47 / 59 / 71 / 83 / 95 · `AttackSpeedSlowMult` 0.75 · `Duration` 5

### E · Spirit Fire
Nasus unleashes a spirit flame at a location, dealing damage and reducing the Armor of enemies who stand on it.

**Infobulle** : Nasus ignites a spirit flame, dealing {{ initialdamage }} magic damage. Enemies in the area lose {{ armorshredpercent*-100 }}% Armor and take {{ totaldotdamage }} magic damage over {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 650
- `TotalDotDamage` = 10 / 16 / 22 / 28 / 34 + 12% AP
- `InitialDamage` = 50 / 80 / 110 / 140 / 170 + 60% AP
- Valeurs : `DamagePerTick` 10 / 16 / 22 / 28 / 34 · `ArmorShredPercent` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `Duration` 5 · `InitialHitDamage` 50 / 80 / 110 / 140 / 170

### R · Fury of the Sands
Nasus unleashes a mighty sandstorm that batters nearby enemies. While the storm rages, he gains increased Health, Attack Range, damages nearby enemies, has a reduced cooldown on Siphoning Strike, and gains bonus Armor and Magic Resistance.

**Infobulle** : Nasus becomes empowered in the sandstorm for 15 seconds, increasing his maximum Health by {{ bonushealth }} and Armor and Magic Resistance by {{ initialresistgain }}.

While the storm rages, nearby enemies take {{ damagecalc }} of their maximum Health as magic damage each second and Siphoning Strike has a {{ qcdr*100 }}% reduced Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- `DamageCalc` = AoeDamagePercent + 0.01% AP
- Valeurs : `BonusHealth` 300 / 450 / 600 · `AttackRangeIncrease` 50 · `AOEDamagePercent` 0.03 / 0.04 / 0.05 · `TickRate` 0.5 · `InitialResistGain` 40 / 55 / 70 · `MaxDamageCap` 240 · `Duration` 15 · `QCDR` 0.5 · `SizeIncreasePercent` 0.3 / 0.35 / 0.4 · `BaseAoERadius` 376 · `MinAoERadius` 400

## Builds observés (haut niveau)
Source : 125 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 82 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 54 | 66% | 52% |
| 1er objet : [[Frozen Heart]] | 9 | 11% | 44% |
| 1er objet : [[Iceborn Gauntlet]] | 8 | 10% | 25% |
| Core : [[Trinity Force]] → [[Spirit Visage]] → [[Frozen Heart]] | 11 | 13% | 46% |
| Core : [[Trinity Force]] → [[Bandlepipes]] → [[Spirit Visage]] | 3 | 4% | 0% |
| Core : [[Trinity Force]] → [[Frozen Heart]] → [[Force of Nature]] | 3 | 4% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 41 | 50% | 37% |
| Bottes : [[Plated Steelcaps]] | 16 | 20% | 62% |
| Bottes : [[Mercury's Treads]] | 15 | 18% | 60% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 29 | 35% | 28% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 22 | 27% | 55% |
| Sorts : Flash + Ghost | 35 | 43% | 43% |
| Sorts : Ghost + Teleport | 24 | 29% | 33% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEERE) | 73 | 89% | 41% |
| Compétences : Q>E>W (QEQEERQQWQREEWWWRW) | 6 | 7% | 67% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Ability Haste, Health Scaling, Health Scaling | 23 | 28% | 30% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Overgrowth]] / [[Cash Back]] · [[Approach Velocity]] · Ability Haste, Move Speed, Tenacity & Slow Resist | 5 | 6% | 60% |

**Objets les plus achetés** : [[Trinity Force]] 73% (53% V) · [[Frozen Heart]] 50% (49% V) · [[Spirit Visage]] 34% (43% V) · [[Randuin's Omen]] 16% (46% V) · [[Iceborn Gauntlet]] 15% (25% V) · [[Jak'Sho, The Protean]] 8% (57% V) · [[Bandlepipes]] 8% (43% V) · [[Sterak's Gage]] 6% (80% V) · [[Thornmail]] 6% (60% V) · [[Force of Nature]] 6% (80% V) · [[Dead Man's Plate]] 5% (25% V) · [[Essence Reaver]] 4% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Frozen Heart]] si ≥ 3 AD ennemis : vs physical damage, 26 parties, 50% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 62% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 56% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 29 parties, 41% V

**Face à (même poste)** : [[Irelia]] 29% (7) · [[Jayce]] 17% (6) · [[Gnar]] 40% (5) · [[Renekton]] 40% (5) · [[Olaf]] 60% (5) · [[Akali]] 50% (4) · [[Aatrox]] 0% (4) · [[Heimerdinger]] 75% (4) · [[Singed]] 67% (3) · [[Garen]] 33% (3)

### Mid : 43 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 27 | 63% | 67% |
| 1er objet : [[Spirit Visage]] | 7 | 16% | 29% |
| 1er objet : [[Essence Reaver]] | 3 | 7% | 67% |
| Core : [[Spirit Visage]] → [[Trinity Force]] → [[Frozen Heart]] | 3 | 7% | 33% |
| Core : [[Trinity Force]] → [[Bandlepipes]] → [[Jak'Sho, The Protean]] | 2 | 5% | 50% |
| Core : [[Trinity Force]] → [[Spirit Visage]] → [[Frozen Heart]] | 2 | 5% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 31 | 72% | 58% |
| Bottes : [[Mercury's Treads]] | 5 | 12% | 40% |
| Bottes : [[Boots of Swiftness]] | 4 | 9% | 75% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 15 | 35% | 60% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 35% | 67% |
| Sorts : Flash + Ghost | 33 | 77% | 58% |
| Sorts : Flash + Teleport | 3 | 7% | 33% |
| Compétences : Q>W>E (QEQWQRQWQWRWWEERE) | 42 | 98% | 60% |
| Compétences : Q>E>W (QEWQQRQEQEEREWW) | 1 | 2% | 0% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Ability Haste, Health Scaling, Health Scaling | 9 | 21% | 56% |
| Runes : [[Fleet Footwork]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Overgrowth]] · Ability Haste, Health Scaling, Health Scaling | 4 | 9% | 75% |

**Objets les plus achetés** : [[Trinity Force]] 77% (61% V) · [[Spirit Visage]] 46% (45% V) · [[Frozen Heart]] 30% (46% V) · [[Bandlepipes]] 26% (82% V) · [[Jak'Sho, The Protean]] 12% (20% V) · [[Iceborn Gauntlet]] 9% (50% V) · [[Force of Nature]] 9% (75% V) · [[Thornmail]] 9% (75% V) · [[Randuin's Omen]] 9% (100% V) · [[Essence Reaver]] 7% (67% V) · [[Protoplasm Harness]] 5% (0% V) · [[Sterak's Gage]] 5% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Spirit Visage]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 40% V, ×2.9 plus souvent
- [[Frozen Heart]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 33% V, ×2.0 plus souvent
- [[Spirit Visage]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 40% V, ×1.7 plus souvent
- [[Trinity Force]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 48% V, ×1.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Kassadin]] 80% (5) · [[Akali]] 50% (4) · [[Ekko]] 33% (3) · [[Syndra]] 67% (3)

## Conseils
**Avec :**
- Paying attention to last hitting with Siphoning Strike will have a large impact at the end of a game.
- If you're solo, Spirit Fire is a great way to farm a lane. It can be bad if you're in a lane with 2 and you push too far. Find the right balance between Siphoning Strike last hits and AoE farming.
- If you have low defenses, people will focus you down even during your ultimate. Try buying some survivability items even in your DPS builds.

**Contre :**
- While transformed by his ultimate, Nasus is stronger than most champions in the League. Engage him only if you have a clear advantage.
- Max rank Wither is a very effective counter to Attack Damage characters, so try to avoid getting caught alone by it.
- Nasus is prone to being kited. Try not to engage him at full Health.
