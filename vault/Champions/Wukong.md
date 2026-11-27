---
type: champion
id: MonkeyKing
key: 62
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 8
defense: 5
magic: 2
difficulty: 3
---
# Wukong, the Monkey King

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 361 apparitions : **14% de dégâts magiques**, soins 292/min, contrôle 0.6 s/min, encaisse 1963/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 99 |
| Régén PV | 5.5 | 0.65 |
| Mana | 330 | 65 |
| Régén ressource | 8 | 0.8 |
| Armure | 31 | 4.7 |
| RM | 28 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.69 | 3% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Stone Skin
Wukong gains stacking armor and max health regeneration while fighting champions and monsters.

- **Cooldown** : 20 s
- **Portée** : 0
- `BonusArmor` = 4.5→10 (niv. 1→18)
- Valeurs : `CombatDuration` 3 · `StackDuration` 5 · `MaxStacks` 5 · `StackMultiplier` 1 · `HealthPercentPer5` 0.0035 · `TooltipMult` 6 · `TooltipMaxHealthPercentPer5` 2.1 · `FallOffRate` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Crushing Blow
Wukong's next attack gains attack range, deals bonus damage, and reduces the target's armor for a few seconds.

**Infobulle** : Wukong and his Clone's next Attack gains {{ attackrangebonus }} range, deals an additional {{ bonusdamagett }} physical damage, and removes {{ armorshredpercent*100 }}% Armor for {{ shredduration }} seconds.

This Ability's cooldown is reduced by {{ cooldowndecrease }} seconds every time Wukong or his Clone hit an enemy with an Attack or Ability.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 20
- **Portée** : 250 / 275 / 300 / 325 / 350
- `TotalDamage` = 20 / 45 / 70 / 95 / 120 + 50% bonus AD
- `BonusDamageTT` = 20 / 45 / 70 / 95 / 120 + 50% bonus AD
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `ADRatio` 0.5 · `ArmorShredPercent` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `ShredDuration` 3 · `BuffDuration` 6 · `AttackRangeBonus` 135 / 145 / 155 / 165 / 175 · `CooldownDecrease` 0.5

### W · Warrior Trickster
Wukong becomes Invisible and dashes in a direction, leaving behind a clone that will attack nearby enemies.

**Infobulle** : Wukong dashes and becomes Invisible for {{ stealthduration }} second, leaving behind a stationary Clone for {{ cloneduration }} seconds.

The Clone Attacks nearby enemies Wukong has recently damaged and will mimic his ultimate, each dealing {{ clonedamagemod*100 }}% of normal damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 275
- Valeurs : `CloneDamageMod` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `StealthDuration` 1 · `CloneDuration` 4 · `DashSpeed` 900 · `RangeClamp` 300 · `MinRange` 100

### E · Nimbus Strike
Wukong dashes to a targeted enemy and sends out images to attack enemies near his target, dealing damage to each enemy struck.

**Infobulle** : Wukong dashes to an enemy, sending out Clones that mimic the dash to up to {{ extratargets }} additional enemies nearby. Each enemy struck takes {{ totaldamage }} magic damage. He and his Clone gain {{ attackspeed*100 }}% Attack Speed for {{ attackspeedduration }} seconds.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.25 / 8.5 / 7.75 / 7 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 650
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `AttackSpeed` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `AttackSpeedDuration` 5 · `DashSpeed` 1050 · `EndPointOffsetDistance` 75 · `ExtraTargets` 2 · `ExtraTargetRange` 700 · `MonsterDamageRatio` 1

### R · Cyclone
Wukong's extends his staff and spins it around repeatedly, gaining Move Speed.

Enemies struck take damage and are knocked up.

**Infobulle** : Wukong gains {{ movespeed*100 }}% Move Speed and spins his staff, Knocking Up nearby enemies for {{ knockupduration }} seconds and take {{ totaldamagett }} plus {{ percenthpdamagett }} max Health physical damage over {{ spinduration }} seconds.

This Ability can be cast a second time within {{ recastwindow }} seconds before going on cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 110 / 90 s
- **Coût** : 100
- **Portée** : 315
- `DamagePerSecondTotal` = 138% AD
- `{26c20668}` = 0.04 / 0.06 / 0.08
- `MonsterCap` = ByCharLevelBreakpoints
- Valeurs : `KnockupDuration` 0.6 · `SpinDuration` 2 · `MoveSpeed` 0.2 · `BasePercentMaxHPDmgPerSec` 0.04 / 0.06 / 0.08 · `SecondsPerTick` 0.25 · `RecastWindow` 8 · `LockoutTimeBetweenCasts` 1 · `ADRatioPerSecond` 1.38

## Builds observés (haut niveau)
Source : 184 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 156 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 153 | 98% | 44% |
| 1er objet : [[Profane Hydra]] | 1 | 1% | 0% |
| 1er objet : [[Eclipse]] | 1 | 1% | 100% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Death's Dance]] | 37 | 24% | 43% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Maw of Malmortius]] | 10 | 6% | 60% |
| Core : [[Trinity Force]] → [[Guardian Angel]] → [[Black Cleaver]] | 8 | 5% | 75% |
| Bottes : [[Plated Steelcaps]] | 58 | 37% | 48% |
| Bottes : [[Mercury's Treads]] | 54 | 35% | 52% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 3% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 30 | 19% | 53% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 16% | 36% |
| Sorts : Flash + Smite | 156 | 100% | 44% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWR) | 130 | 83% | 44% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEERE) | 25 | 16% | 48% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 40 | 26% | 42% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 19 | 12% | 53% |

**Objets les plus achetés** : [[Trinity Force]] 99% (45% V) · [[Black Cleaver]] 73% (46% V) · [[Death's Dance]] 36% (48% V) · [[Guardian Angel]] 14% (68% V) · [[Maw of Malmortius]] 10% (62% V) · [[Sundered Sky]] 8% (25% V) · [[Serpent's Fang]] 6% (44% V) · [[Profane Hydra]] 3% (50% V) · [[Sterak's Gage]] 2% (33% V) · [[Spear of Shojin]] 2% (33% V) · [[Kaenic Rookern]] 1% (50% V) · [[Endless Hunger]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 67% V, ×2.4 plus souvent
- [[Guardian Angel]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 67% V, ×2.3 plus souvent
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 34 parties, 50% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 41 parties, 49% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 27 parties, 52% V

**Face à (même poste)** : [[Lee Sin]] 46% (11) · [[Kha'Zix]] 30% (10) · [[Jarvan IV]] 67% (9) · [[Viego]] 56% (9) · [[Talon]] 67% (9) · [[Hecarim]] 33% (6) · [[Vi]] 33% (6) · [[Kayn]] 67% (6) · [[Elise]] 50% (6) · [[Nidalee]] 20% (5)

### Top : 28 parties · 39% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 12 | 43% | 42% |
| 1er objet : [[Eclipse]] | 7 | 25% | 29% |
| 1er objet : [[Black Cleaver]] | 5 | 18% | 40% |
| Core : [[Eclipse]] → [[Sundered Sky]] → [[Profane Hydra]] | 4 | 14% | 25% |
| Core : [[Trinity Force]] → [[Death's Dance]] → [[Profane Hydra]] | 3 | 11% | 33% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Profane Hydra]] | 2 | 7% | 0% |
| Bottes : [[Plated Steelcaps]] | 11 | 39% | 36% |
| Bottes : [[Mercury's Treads]] | 8 | 29% | 38% |
| Bottes : [[Gluttonous Greaves]] | 1 | 4% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 13 | 46% | 31% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 18% | 20% |
| Sorts : Flash + Ignite | 25 | 89% | 36% |
| Sorts : Flash + Teleport | 3 | 11% | 67% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWRWW) | 26 | 93% | 38% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEERE) | 2 | 7% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health Scaling | 7 | 25% | 29% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 2 | 7% | 0% |

**Objets les plus achetés** : [[Trinity Force]] 50% (43% V) · [[Profane Hydra]] 46% (31% V) · [[Black Cleaver]] 43% (42% V) · [[Eclipse]] 25% (29% V) · [[Death's Dance]] 21% (33% V) · [[Sundered Sky]] 14% (25% V) · [[Maw of Malmortius]] 14% (75% V) · [[Serpent's Fang]] 7% (100% V) · [[Iceborn Gauntlet]] 4% (100% V) · [[Manamune]] 4% (100% V) · [[Sterak's Gage]] 4% (0% V) · [[Mortal Reminder]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Profane Hydra]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 30% V, ×1.9 plus souvent
- [[Black Cleaver]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V, ×1.7 plus souvent
- [[Black Cleaver]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 33% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 44% V

**Face à (même poste)** : [[Darius]] 0% (3)

## Conseils
**Avec :**
- Decoy and Nimbus Strike work well together to quickly strike your enemy and get out before they can retaliate.
- Try using Decoy near brush to make an enemy overreact to your movement.

**Contre :**
- Wukong will often use Decoy after Nimbus Strike. Try delaying your abilities by a short amount of time to ensure that you're hitting the real Wukong.
- Wukong becomes tougher to kill when surrounded by his enemies. Try to isolate him to gain an advantage.
