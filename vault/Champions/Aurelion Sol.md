---
type: champion
id: AurelionSol
key: 136
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 3
magic: 8
difficulty: 7
---
# Aurelion Sol, The Star Forger

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 184 apparitions : **99% de dégâts magiques**, soins 101/min, contrôle 0.8 s/min, encaisse 1131/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 90 |
| Régén PV | 5.5 | 0.55 |
| Mana | 530 | 40 |
| Régén ressource | 8 | 0.75 |
| Armure | 22 | 4 |
| RM | 30 | 1.3 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.625 | 1.5% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Cosmic Creator
Aurelion Sol's damaging Abilities break down enemies into stacks of Stardust, which permanently improves each of his abilities.

- **Cooldown** : 0 s
- **Portée** : 0
- `QPassiveScaling` = BuffCounterByNamedDataValue
- `EPassiveScalingExecute` = BuffCounterByNamedDataValue
- `ExecuteHealthThreshold` = StatBySubPart
- Valeurs : `QMaxHealthTrueDamagePerStack` 0.00031 · `BaseExecutionThreshold` 5 · `ExecutionGrowthPerBreakpoint` 0.026

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Breath of Light
Aurelion Sol channels his dragon breath for a few seconds, damaging the first enemy hit and splashing reduced damage onto nearby enemies. Each second the breath is channeled directly at an enemy will deal bonus damage, which is improved by the amount of Stardust that's been collected. This ability collects Stardust if the target is a champion.

**Infobulle** : Aurelion Sol breathes starfire for up to {{ maxchannelduration }} seconds, dealing {{ damagepersecond }} magic damage per second to the first enemy hit and {{ aoemodifier*100 }}% of the damage to surrounding enemies.

Each full second of breath on the same enemy deals a burst of {{ burstdamage }} magic damage plus {{ burstbonustruedamagetochamps }} max Health magic damage and absorbs {{ qmassstolen }} Stardust if they are a champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 750
- `DamagePerSecond` = 45 / 60 / 75 / 90 / 105 + 55% AP
- `BurstDamage` = 60 / 70 / 80 / 90 / 100 + 30% AP
- `BurstBonusTrueDamageToChamps` = BuffCounterByNamedDataValue
- `LevelBasedRangeScaling` = ByCharLevelBreakpoints
- Valeurs : `AngularDegreesPerSec` 180 · `BeamWidth` 140 · `MaxChannelDuration` 3.25 / 3.25 / 3.25 / 3.25 / 9999 · `BurstAfter` 1 · `ManaCostPerSecond` 30 / 35 / 40 / 45 / 50 · `RankDamagePerSecond` 45 / 60 / 75 / 90 / 105 · `APPerSecond` 0.55 · `RankBurstDamage` 60 / 70 / 80 / 90 / 100 · `BurstAPRatio` 0.3 · `BeamSegments` 6 · `WProcCooldown` 1 · `QMassStolen` 2 · `DistancePerMass` 0.375 · `QMaxHealthTrueDamagePerStack` 0.00031 · `MonsterDamageCap` 300 · `AOEModifier` 0.5

### W · Astral Flight
Aurelion Sol flies over terrain in a targeted direction. While in this state, he can cast other abilities. Breath of Light no longer has a cooldown or maximum channel duration and deals increased damage while flying.

Astral Flight's remaining cooldown is reduced whenever an enemy champion dies after being recently damaged by Aurelion Sol.

Stardust increases Astral Flight's maximum range.

**Infobulle** : Aurelion Sol flies in a direction. While flying, Breath of Light has no Cooldown, no max channel duration, and its flat damage is increased by {{ truedamagebonus*100 }}%.

Takedowns on champions within {{ resetwindow }} seconds of damaging them refunds {{ tooltiptakedowncooldownmultiplier }}% of this Ability's Cooldown.

Recast: End flight early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20.5 / 19 / 17.5 / 16 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1500
- `DashSpeed` = 340 + 100% Crit
- `{ffd78035}` = 340 + 100% Crit
- `{e3ddb2ca}` = 0.8→1.2 (niv. 1→18)
- Valeurs : `TrueDamageBonus` 0.08 / 0.09 / 0.1 / 0.11 / 0.12 · `BaseMS` 340 · `BaseCruiseMS` 340 · `DistancePerMass` 7.5 · `ResetWindow` 3 · `TakedownCooldownMultiplier` 0.1 · `TooltipTakedownCooldownMultiplier` 90 · `FakeCastTime` 0.375 · `OverrideECastRange` 1100 · `CD` 22 / 20.5 / 19 / 17.5 / 16

### E · Singularity
Aurelion Sol summons a black hole, damaging enemies and slowly pulling them toward its center. This ability grants Stardust each time an enemy dies within the black hole and for each second an enemy champion is caught inside it. The center of the black hole executes enemies who are below a certain percentage of their maximum health. Stardust increases Singularity's area as well as the execution threshold.

**Infobulle** : Aurelion Sol summons a black hole, dealing {{ damagepersecond }} magic damage per second and Dragging enemies towards the center for {{ duration }} seconds. Enemies in the center below {{ currentexecutionthreshold }}% max Health die instantly.

The black hole absorbs Stardust when enemies die within it and each second an enemy champion is inside.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 90
- **Portée** : 750
- `DamagePerSecond` = 10 / 16 / 22 / 28 / 34 + 12% / 13% / 14% / 15% / 16% AP
- `{b0a79c98}` = 275 + BuffCounterByCoefficient
- `CurrentExecutionThreshold` = 5 + BuffCounterByNamedDataValue
- `{57c521f0}` = 150 + BuffCounterByNamedDataValue
- `{7741d788}` = ByCharLevelBreakpoints
- `LevelBasedRangeScaling` = ByCharLevelBreakpoints
- `{5dfac189}` = ProductOfSubParts + BuffCounterByNamedDataValue
- Valeurs : `ChampionMassPerSecond` 1 · `MinionMassDeath` 1 · `LargeMinionCountBonus` 2 · `LargeMonsterCountBonus` 2 · `ChampionCountBonus` 2 · `EpicMonsterCountBonus` 2 · `StartingRadius` 275 · `StartingInnerRadius` 120 · `GrowthBreakPoint` 1 · `StartingGravity` 150 · `NonChampGravity` 300 · `Duration` 5 · `BaseDamagePerSecond` 10 / 16 / 22 / 28 / 34 · `DamageperSecondAPRatio` 0.12 / 0.13 / 0.14 / 0.15 / 0.16 · `BaseExecutionThreshold` 5 · `ExecutionGrowthPerBreakpoint` 0.026 · `OuterRadiusAreaPerStack` 900 · `InnerRadiusAreaPerStack` 180 · `PI` 3.14 · `InversePI` 0.318 · `DamageAPRatioTT` 0.6 / 0.65 / 0.7 / 0.75 / 0.8

### R · Falling Star / The Skies Descend
Falling Star: Aurelion Sol crashes a star into the earth. This impact deals magic damage and stuns enemies while also granting Stardust for each enemy champion it hits. Gathering enough Stardust transforms Aurelion Sol's next Falling Star into The Skies Descend.

The Skies Descend: Aurelion Sol drags a giant star down from the heavens with an increased impact zone and increased damage, knocking up enemies rather than stunning them. A shockwave then spreads from the edge of the impact zone, which damages and slows the enemies it hits. Stardust increases the impact area of both Falling Star and The Skies Descend.

**Infobulle** : Aurelion Sol plucks a star from the heavens and crashes it into the earth, dealing {{ maxdamagetooltip }} magic damage, Stunning enemies {{ stunduration }} second, and absorbing {{ massstolen }} Stardust for each champion hit.

Gathering {{ calamitystacks }} Stardust transforms the next Falling Star into The Skies Descend.

The Skies Descend: Aurelion Sol drags a constellation's worth of fury down from the cosmos, dealing {{ r2damage }} magic damage in a larger area, Knocking Up enemies hit for {{ stunduration }} second, and unleashing a massive shockwave that deals {{ shockwavedamage }} magic damage to champions and Epic Monsters and Slows all enemies hit by {{ shockwaveslow*100 }}% for 1 second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 1250
- `MaxDamageTooltip` = 150 / 250 / 350 + 75% AP
- `{1d7ce9ef}` = ProductOfSubParts + BuffCounterByNamedDataValue
- Valeurs : `CalamityStacks` 75 · `StartingRadius` 275 · `SkiesDescendStartingRadius` 550 · `CalamitySizeBonus` 2 · `MassStolen` 5 · `BaseDamage` 150 / 250 / 350 · `APRatio` 0.75 · `StunDuration` 1 · `R2DamageRatio` 1.25 · `ShockwaveDamageRatio` 0.9 · `ShockwaveSlow` 0.5 · `AreaPerPassiveStack` 900 · `PI` 3.14 · `InversePI` 0.318

## Builds observés (haut niveau)
Source : 114 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 66 parties · 61% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 41 | 62% | 58% |
| 1er objet : [[Blackfire Torch]] | 19 | 29% | 74% |
| 1er objet : [[Liandry's Torment]] | 5 | 8% | 40% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 6 | 9% | 83% |
| Core : [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] → [[Bloodletter's Curse]] | 5 | 8% | 80% |
| Core : [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 4 | 6% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 32 | 48% | 66% |
| Bottes : [[Plated Steelcaps]] | 8 | 12% | 88% |
| Bottes : [[Mercury's Treads]] | 6 | 9% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 32 | 48% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 24 | 36% | 67% |
| Sorts : Flash + Teleport | 41 | 62% | 58% |
| Sorts : Exhaust + Flash | 13 | 20% | 69% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEE) | 43 | 65% | 51% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 23 | 35% | 78% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 9 | 14% | 56% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Health Scaling, Tenacity & Slow Resist | 5 | 8% | 20% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 92% (64% V) · [[Liandry's Torment]] 61% (65% V) · [[Blackfire Torch]] 44% (66% V) · [[Bloodletter's Curse]] 38% (68% V) · [[Zhonya's Hourglass]] 23% (93% V) · [[Rabadon's Deathcap]] 12% (62% V) · [[Horizon Focus]] 8% (80% V) · [[Banshee's Veil]] 6% (100% V) · [[Morellonomicon]] 2% (100% V) · [[Shadowflame]] 2% (0% V) · [[Stormsurge]] 2% (0% V) · [[Archangel's Staff]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Bloodletter's Curse]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 75% V, ×1.9 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 100% V, ×1.8 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 88% V

**Face à (même poste)** : [[Jhin]] 60% (10) · [[Corki]] 29% (7) · [[Yunara]] 83% (6) · [[Ezreal]] 75% (4) · [[Aphelios]] 50% (4) · [[Kai'Sa]] 100% (4) · [[Zeri]] 0% (3) · [[Viktor]] 100% (3) · [[Tristana]] 67% (3)

### Mid : 48 parties · 42% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 35 | 73% | 43% |
| 1er objet : [[Blackfire Torch]] | 13 | 27% | 38% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 6 | 12% | 67% |
| Core : [[Rylai's Crystal Scepter]] → [[Void Staff]] → [[Liandry's Torment]] | 5 | 10% | 40% |
| Core : [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 4 | 8% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 25 | 52% | 48% |
| Bottes : [[Mercury's Treads]] | 15 | 31% | 40% |
| Bottes : [[Plated Steelcaps]] | 4 | 8% | 25% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 25 | 52% | 44% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 22 | 46% | 41% |
| Sorts : Flash + Teleport | 41 | 85% | 44% |
| Sorts : Exhaust + Flash | 5 | 10% | 20% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 30 | 62% | 43% |
| Compétences : Q>E>W (EQWQQRQEQEREEW) | 18 | 38% | 39% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Scorch]] / [[Bone Plating]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 19% | 56% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Scorch]] / [[Cut Down]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 10% | 20% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 98% (43% V) · [[Liandry's Torment]] 56% (59% V) · [[Blackfire Torch]] 44% (48% V) · [[Zhonya's Hourglass]] 19% (33% V) · [[Void Staff]] 15% (43% V) · [[Banshee's Veil]] 8% (75% V) · [[Rabadon's Deathcap]] 8% (25% V) · [[Cryptbloom]] 8% (50% V) · [[Bloodletter's Curse]] 4% (0% V) · [[Kaenic Rookern]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 36% V
- [[Mercury's Treads]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 25% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 40% V

**Face à (même poste)** : [[Syndra]] 75% (4) · [[Anivia]] 50% (4) · [[Locke]] 33% (3) · [[Twisted Fate]] 0% (3) · [[Galio]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
