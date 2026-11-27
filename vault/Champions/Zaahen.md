---
type: champion
id: Zaahen
key: 904
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 1
difficulty: 2
---
# Zaahen, The Unsundered

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 305 apparitions : **5% de dégâts magiques**, soins 479/min, contrôle 1.0 s/min, encaisse 2531/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 114 |
| Régén PV | 7.5 | 0.8 |
| Mana | 350 | 55 |
| Régén ressource | 8.15 | 0.75 |
| Armure | 36 | 5 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Cultivation of War
Zaahen's attacks and abilities against enemy champions  grant him stacks of Determination, gaining bonus Attack Damage per stack. When filled with Determination, Zaahen gains increased Attack Damage and can revive.

- **Cooldown** : 100 s
- **Portée** : 0
- `ReviveCooldownCalc` = ByCharLevelBreakpoints
- `RevivePercentCalc` = {4ce08984}
- `PercentBonusADCalc` = {ee18a47b}
- Valeurs : `PercentBonusAD` 0.025 · `FallOffDuration` 5 · `RevivePercent` 0.6 · `MaxStacks` 12 · `ReviveDuration` 4 · `NumberOfTicks` 32 · `MaxStacksMultiplier` 2 · `PBonusADMin` 0.015 · `PBonusADMax` 0.028 · `ReviveLevel1Value` 0.3 · `ReviveAdditionalBonusAtThisLevel` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · The Darkin Glaive
Zaahen slashes twice on his next attack, dealing bonus damage and healing himself. Zaahen can recast this ability to have his next attack deal bonus damage and knock up his target.

**Infobulle** : Zaahen slashes twice on his next Attack, dealing {{ initialdamage }} bonus physical damage and restoring {{ healpercent*100 }}% of his max Health.

Recast: Zaahen's next Attack deals {{ secondhitdamage }} bonus physical damage and Knocks the target Up for {{ knockupduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 25
- `InitialDamage` = 15 / 30 / 45 / 60 / 75 + 20% / 25% / 30% / 35% / 40% bonus AD
- `SecondHitDamage` = 30 / 60 / 90 / 120 / 150 + 20% / 25% / 30% / 35% / 40% bonus AD
- Valeurs : `Q1BaseDamage` 15 / 30 / 45 / 60 / 75 · `KnockUpDuration` 0.75 · `RecastWindow` 4 · `TimeBetweenAttacks` 1.5 · `HealPercent` 0.05 / 0.06 / 0.07 / 0.08 / 0.09 · `MinionHealPercent` 0.5 · `Q2BaseDamage` 30 / 60 / 90 / 120 / 150 · `QBonusRange` 25 · `QCoeff` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `MonsterDamagePercent` 1

### W · Dreaded Return
Zaahen stabs in a direction, damaging enemies hit, then pulls them toward him.

**Infobulle** : Zaahen stabs in a direction, dealing {{ initialdamage }} physical damage to enemies hit, then Pulls them toward him, dealing {{ secondarydamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50
- **Portée** : 850
- `InitialDamage` = 40 / 60 / 80 / 100 / 120 + 50% bonus AD
- `SecondaryDamage` = 30 / 50 / 70 / 90 / 110 + 30% bonus AD
- Valeurs : `InitialBaseDamage` 40 / 60 / 80 / 100 / 120 · `SecondaryBaseDamage` 30 / 50 / 70 / 90 / 110 · `MaximumPullDistance` 225 · `PullSpeed` 900

### E · Aureate Rush
Zaahen dashes to a location and slices around himself.

**Infobulle** : Zaahen dashes then slices around himself, dealing {{ basedamagecalc }} physical damage to nearby enemies.

Enemies at the edge of the slice take {{ bonusdamagecalc }} physical damage +{{ percenthpdamage*100 }}% of their maximum Health as magic damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 40
- `BaseDamageCalc` = 40 / 60 / 80 / 100 / 120 + 50% bonus AD
- Valeurs : `Damage_Base` 40 / 60 / 80 / 100 / 120 · `DashDistance` 350 · `DashSpeed` 900 · `MaximumRadius` 375 · `MinimumRadius` 200 · `PercentHPDamage` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `MonsterDamageCap` 400 · `MonsterDamageBonus` 50 · `SweetSpotDamageMod` 1.5 · `DamageBonusBase` 60 / 90 / 120 / 150 / 180

### R · Grim Deliverance
Zaahen rises then stabs downward, damaging enemies and healing for a portion of the damage dealt.

**Infobulle** : Passive: Zaahen gains {{ armorpen*100 }}% %i:scaleAPen% Armor Penetration.

Active: Zaahen rises, gaining {{ damagereduction*100 }}% Damage Reduction while casting.

Zaahen then stabs downward, dealing {{ damageendcalc }} physical damage and restoring {{ healpercent*100 }}% of the damage dealt to enemy champions as Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- **Portée** : 600
- `DamageEndCalc` = 250 / 400 / 550 + 200% bonus AD
- Valeurs : `DashMaxDistance` 600 · `DashMinDistance` 10 · `EndDamage` 250 / 400 / 550 · `DashSpeed` 2800 · `HealPercent` 0.33 · `AoESize` 550 · `DamageReduction` 0.5 · `ArmorPen` 0.1 / 0.2 / 0.3 · `BonusADDamageRatio` 2

## Builds observés (haut niveau)
Source : 177 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 144 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 95 | 66% | 55% |
| 1er objet : [[Stridebreaker]] | 38 | 26% | 63% |
| 1er objet : [[Black Cleaver]] | 2 | 1% | 100% |
| Core : [[Trinity Force]] → [[Death's Dance]] → [[Stridebreaker]] | 25 | 17% | 56% |
| Core : [[Trinity Force]] → [[Maw of Malmortius]] → [[Stridebreaker]] | 8 | 6% | 75% |
| Core : [[Stridebreaker]] → [[Trinity Force]] → [[Death's Dance]] | 6 | 4% | 83% |
| Bottes : [[Plated Steelcaps]] | 85 | 59% | 52% |
| Bottes : [[Mercury's Treads]] | 36 | 25% | 64% |
| Bottes : [[Berserker's Greaves]] | 1 | 1% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 43 | 30% | 63% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 31 | 22% | 58% |
| Sorts : Flash + Ignite | 70 | 49% | 59% |
| Sorts : Flash + Teleport | 46 | 32% | 52% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 142 | 99% | 55% |
| Compétences : Q>W>E (QWEQQRQEQWRWWEW) | 1 | 1% | 100% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Revitalize]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 15 | 10% | 40% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Nimbus Cloak]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 15 | 10% | 60% |

**Objets les plus achetés** : [[Trinity Force]] 78% (58% V) · [[Stridebreaker]] 69% (62% V) · [[Death's Dance]] 44% (56% V) · [[Maw of Malmortius]] 15% (71% V) · [[Endless Hunger]] 10% (64% V) · [[Black Cleaver]] 7% (60% V) · [[Sundered Sky]] 5% (43% V) · [[Sterak's Gage]] 4% (33% V) · [[Guardian Angel]] 2% (33% V) · [[Titanic Hydra]] 1% (50% V) · [[Spirit Visage]] 1% (50% V) · [[Blade of The Ruined King]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 62% V, ×5.7 plus souvent
- [[Endless Hunger]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×2.4 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 55 parties, 49% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 55 parties, 56% V
- [[Mercury's Treads]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 75% V

**Face à (même poste)** : [[Yone]] 50% (10) · [[Irelia]] 50% (8) · [[Renekton]] 17% (6) · [[Sett]] 67% (6) · [[Olaf]] 17% (6) · [[Ambessa]] 80% (5) · [[Kennen]] 80% (5) · [[Mordekaiser]] 80% (5) · [[Kled]] 100% (5) · [[Camille]] 40% (5)

### Jungle : 33 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 27 | 82% | 48% |
| 1er objet : [[Stridebreaker]] | 3 | 9% | 33% |
| 1er objet : [[Hubris]] | 3 | 9% | 67% |
| Core : [[Trinity Force]] → [[Death's Dance]] → [[Stridebreaker]] | 6 | 18% | 67% |
| Core : [[Trinity Force]] → [[Maw of Malmortius]] → [[Death's Dance]] | 4 | 12% | 50% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Death's Dance]] | 2 | 6% | 100% |
| Bottes : [[Plated Steelcaps]] | 17 | 52% | 53% |
| Bottes : [[Mercury's Treads]] | 7 | 21% | 43% |
| Bottes : [[Boots of Swiftness]] | 1 | 3% | 0% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 18% | 83% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 18% | 83% |
| Sorts : Flash + Smite | 33 | 100% | 48% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWRW) | 33 | 100% | 48% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health | 7 | 21% | 43% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 6% | 50% |

**Objets les plus achetés** : [[Trinity Force]] 88% (48% V) · [[Death's Dance]] 70% (52% V) · [[Stridebreaker]] 46% (53% V) · [[Endless Hunger]] 21% (71% V) · [[Maw of Malmortius]] 18% (50% V) · [[Hubris]] 9% (67% V) · [[Black Cleaver]] 6% (100% V) · [[Sundered Sky]] 6% (0% V) · [[Dead Man's Plate]] 3% (0% V) · [[Overlord's Bloodmail]] 3% (100% V) · [[Guardian Angel]] 3% (0% V) · [[Spirit Visage]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Stridebreaker]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V, ×2.0 plus souvent
- [[Stridebreaker]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 50% V, ×1.8 plus souvent
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 46% V

**Face à (même poste)** : [[Elise]] 33% (3) · [[Wukong]] 100% (3) · [[Qiyana]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
