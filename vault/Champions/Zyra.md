---
type: champion
id: Zyra
key: 143
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 3
magic: 8
difficulty: 7
---
# Zyra, Rise of the Thorns

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 289 apparitions : **95% de dégâts magiques**, soins 173/min, contrôle 1.5 s/min, encaisse 979/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 574 | 93 |
| Régén PV | 5.5 | 0.5 |
| Mana | 418 | 25 |
| Régén ressource | 7 | 0.8 |
| Armure | 29 | 4.2 |
| RM | 30 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.681 | 2.11% |
| Portée | 575 | |
| Vitesse | 340 | |

## Passif · Garden of Thorns
Seeds spawn around Zyra periodically, becoming faster with level. Zyra can cast Deadly Spines or Grasping Roots near seeds to grow plants, who fight for Zyra.

- **Cooldown** : 8 s
- **Coût** : 70
- **Portée** : 1200
- `SeedCooldown` = 13.6→9.05 (niv. 1→18)
- `PlantDamage` = 15→75 (niv. 1→18) + 20% AP
- `monstermod` = 50→100 (niv. 1→18)
- `{c951f1e1}` = ByCharLevelBreakpoints
- Valeurs : `PlantDuration` 8 · `PlantBaseDmg` 12 · `PlantLvlScaling` 4 · `APRatio` 0.2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Deadly Spines
Thick vines spread through the ground and explode into spines, dealing magic damage to enemies within the area. If cast near a seed, Deadly Spines grows a Thorn Spitter plant, which fires at enemies from afar.

**Infobulle** : Zyra causes thick vines to spread and explode into spines, dealing {{ initialdamage }} magic damage.

If this Ability is cast near a Seed, the Seed grows into a Thorn Spitter that deals {{ spell.zyrap:plantdamage }} magic damage and lasts {{ spell.zyrap:plantduration }} seconds. Thorn Spitters have 575 range.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 55
- **Portée** : 800
- `InitialDamage` = 60 / 100 / 140 / 180 / 220 + 65% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220

### W · Rampant Growth
Zyra plants a seed, lasting up to 60 seconds. Deadly Spines and Grasping Roots cast near seeds will turn them into plants who fight for Zyra. Zyra can store multiple seeds at once, and killing enemies reduces Rampant Growth's recharge time.

**Infobulle** : Zyra plants a Seed that lasts {{ seedduration }} seconds. These Seeds grant True Sight of enemy champions that step on them for {{ visiongranted }} seconds, but are still destroyed.

This Ability has 2 charges with a {{ ammorechargetime }} second recharge time. Killing an enemy minion or monster reduces the recharge time by {{ killammorefundminion*100 }}%. Champion takedowns reduce the recharge time by {{ killammorefundchamp*100 }}% instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 850
- Valeurs : `KillAmmoRefundMinion` 0.35 · `KillAmmoRefundChamp` 1 · `VisionGranted` 2 · `SeedDuration` 60

### E · Grasping Roots
Zyra sends forth vines through the ground to ensnare her target, dealing damage and rooting enemies they come across. If cast near a seed, Grasping Roots grows a Vine Lasher, whose short range attacks reduce enemy Move Speed.

**Infobulle** : Zyra sends vines forward, Rooting for {{ rootduration }} second(s) and dealing {{ totaldamage }} magic damage. 

If this Ability passes near a Seed, the Seed grows into a Vine Lasher that deals {{ spell.zyrap:plantdamage }} magic damage and lasts {{ spell.zyrap:plantduration }} seconds. Vine Lashers have 400 range, and their Attacks Slow by {{ slowamountplantattack }}% for {{ slowdurationplantattack }} seconds. The Slow from multiple Vine Lashers stacks up to {{ maxslowstacks }} times.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 1100
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 60% AP
- Valeurs : `MaxSlowStacks` 2 · `PheromoneDuration` 4 · `RootDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `BaseDamage` 60 / 95 / 130 / 165 / 200 · `SlowAmountPlantAttack` 30 · `SlowDurationPlantAttack` 2

### R · Stranglethorns
Zyra summons a twisted thicket at her target location, dealing damage to enemies as it expands and knocking them airborne as it contracts. Plants within the thicket are enraged.

**Infobulle** : Zyra summons the fury of nature, growing a twisted thicket that deals {{ totaldamage }} magic damage. After 2 seconds, the vines snap upwards, Knocking Up for {{ knockupduration }} second.

Zyra's plants within the thicket become enraged, resetting their duration, gaining {{ enragedbonushealthpercent*100 }}% Health and Attacking for {{ plantdamagebonus }}% bonus damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 700
- `TotalDamage` = 200 / 300 / 400 + 70% AP
- Valeurs : `PlantDamageBonus` 50 · `KnockupDuration` 1 · `EnragedBonusHealthPercent` 0.5 · `BaseDamage` 200 / 300 / 400 · `EnragePlantsBonusDamage` 150

## Builds observés (haut niveau)
Source : 174 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 128 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 126 | 98% | 54% |
| 1er objet : [[Blackfire Torch]] | 2 | 2% | 50% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 24 | 19% | 67% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 7 | 6% | 71% |
| Core : [[Liandry's Torment]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 5 | 4% | 80% |
| Bottes : [[Sorcerer's Shoes]] | 103 | 80% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 6% | 38% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 40% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 49 | 38% | 53% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 46 | 36% | 54% |
| Sorts : Flash + Smite | 128 | 100% | 54% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 98 | 77% | 57% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 28 | 22% | 43% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Cut Down]] · [[Legend Haste]] · Ability Haste, Adaptive Force, Health Scaling | 27 | 21% | 63% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Move Speed, Health Scaling | 18 | 14% | 67% |

**Objets les plus achetés** : [[Liandry's Torment]] 98% (54% V) · [[Shadowflame]] 52% (59% V) · [[Zhonya's Hourglass]] 38% (55% V) · [[Rylai's Crystal Scepter]] 16% (55% V) · [[Rabadon's Deathcap]] 9% (75% V) · [[Blackfire Torch]] 9% (55% V) · [[Void Staff]] 9% (36% V) · [[Cryptbloom]] 6% (38% V) · [[Bloodletter's Curse]] 6% (29% V) · [[Banshee's Veil]] 5% (100% V) · [[Imperial Mandate]] 3% (25% V) · [[Hextech Rocketbelt]] 2% (100% V)

**Face à (même poste)** : [[Lee Sin]] 55% (11) · [[Taliyah]] 25% (8) · [[Nocturne]] 57% (7) · [[Nidalee]] 71% (7) · [[Fiddlesticks]] 50% (6) · [[Hecarim]] 67% (6) · [[Talon]] 60% (5) · [[Jayce]] 60% (5) · [[Graves]] 60% (5) · [[Kha'Zix]] 75% (4)

### Support : 30 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 23 | 77% | 56% |
| 1er objet : [[Rylai's Crystal Scepter]] | 5 | 17% | 60% |
| 1er objet : [[Blackfire Torch]] | 1 | 3% | 0% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Cryptbloom]] | 1 | 3% | 100% |
| Core : [[Liandry's Torment]] → [[Blackfire Torch]] → [[Shadowflame]] | 1 | 3% | 0% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 1 | 3% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 15 | 50% | 47% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 37% | 55% |
| Bottes : [[Boots of Swiftness]] | 3 | 10% | 67% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 20 | 67% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] | 6 | 20% | 33% |
| Sorts : Flash + Ignite | 13 | 43% | 69% |
| Sorts : Flash + Heal | 10 | 33% | 40% |
| Compétences : E>Q>W (EWQEEREQEQRQQWW) | 15 | 50% | 53% |
| Compétences : Q>E>W (EWQQQRQEQEREEW) | 8 | 27% | 62% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Relentless Hunter]] · [[Taste of Blood]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 10% | 67% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 3 | 10% | 67% |

**Objets les plus achetés** : [[Liandry's Torment]] 80% (54% V) · [[Rylai's Crystal Scepter]] 57% (65% V) · [[Zhonya's Hourglass]] 17% (60% V) · [[Cryptbloom]] 10% (67% V) · [[Blackfire Torch]] 10% (0% V) · [[Bloodletter's Curse]] 10% (33% V) · [[Imperial Mandate]] 7% (100% V) · [[Shadowflame]] 7% (0% V) · [[Morellonomicon]] 7% (50% V) · [[Mikael's Blessing]] 3% (0% V) · [[Shurelya's Battlesong]] 3% (100% V)

**Face à (même poste)** : [[Lulu]] 40% (5) · [[Nautilus]] 75% (4)

### ADC : 16 parties · 56% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 12 | 75% | 50% |
| 1er objet : [[Blackfire Torch]] | 4 | 25% | 75% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 2 | 12% | 50% |
| Core : [[Liandry's Torment]] → [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] | 2 | 12% | 100% |
| Core : [[Liandry's Torment]] → [[Blackfire Torch]] → [[Bloodletter's Curse]] | 2 | 12% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 14 | 88% | 64% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 12% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 11 | 69% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 5 | 31% | 60% |
| Sorts : Flash + Teleport | 15 | 94% | 53% |
| Sorts : Exhaust + Flash | 1 | 6% | 100% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 13 | 81% | 54% |
| Compétences : Q>E>W (QWEQQRQEQEREEWW) | 2 | 12% | 100% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Ability Haste, Move Speed, Health Scaling | 7 | 44% | 57% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Ability Haste, Adaptive Force, Health | 2 | 12% | 50% |

**Objets les plus achetés** : [[Liandry's Torment]] 100% (56% V) · [[Blackfire Torch]] 81% (62% V) · [[Rylai's Crystal Scepter]] 31% (80% V) · [[Void Staff]] 25% (75% V) · [[Bloodletter's Curse]] 19% (33% V) · [[Shadowflame]] 12% (100% V) · [[Rabadon's Deathcap]] 12% (50% V) · [[Cryptbloom]] 6% (100% V) · [[Zhonya's Hourglass]] 6% (100% V)

**Face à (même poste)** : [[Mel]] 33% (3)

## Conseils
**Avec :**
- Placing a seed in your spell's path after you have cast it gives you the best chance of having a seed in the proper spot.
- Seeds grant vision to your team.
- Zyra is a great ambusher - look for opportunities to set a trap of seeds in brush, then lure enemies in.

**Contre :**
- Zyra's seeds can be destroyed by stepping on them. If she tries to grow them as you do, dodge back at the last moment. 
- Moving closer to Zyra can be a smart move if she places plants too far away from herself.
- Plants take fixed damage from attacks and effects, similar to wards. They also expire quickly on their own.
- Moving the fight to a different area will deprive Zyra of accumulated seeds.
- Seeds placed by Zyra's W are larger, a different color, and grant a small amount of vision to her team.
