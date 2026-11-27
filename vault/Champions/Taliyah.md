---
type: champion
id: Taliyah
key: 163
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 7
magic: 8
difficulty: 5
---
# Taliyah, the Stoneweaver

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 649 apparitions : **96% de dégâts magiques**, soins 146/min, contrôle 1.2 s/min, encaisse 1050/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 550 | 104 |
| Régén PV | 6.5 | 0.65 |
| Mana | 470 | 30 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 4.7 |
| RM | 28 | 1.3 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 1.36% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Rock Surfing
Taliyah gains Move Speed near walls.

- **Portée** : 0
- `TotalMS` = ByCharLevelBreakpoints
- Valeurs : `FallOffTime` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Threaded Volley
Taliyah throws a volley of rocks in a target direction, moving freely as she casts. This creates Worked Ground below her. If Taliyah casts Threaded Volley on Worked Ground, she consumes the ground to throw a stronger boulder that slows enemies.

**Infobulle** : Taliyah hurls 5 rocks, each dealing {{ rockdamage }} magic damage in an area around the first enemy hit while creating Worked Ground at that area. Subsequent hits against the same enemy deal {{ extramissilereduceddamagepercent }}% less damage.

Casts on worked ground cost {{ bigrockmanacost }} Mana and have {{ workedgroundcdr*100 }}% less Cooldown, consume the Worked Ground, and hurl a boulder that Slows enemies it hits by {{ slowpercent*100 }}% for {{ slowduration }} seconds, dealing {{ bigrockdamage }} magic damage to the primary target. Monsters hit by the boulder are Stunned for {{ monsterstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 1000
- `RockDamage` = 55 / 72.5 / 90 / 108 / 125 + 50% AP
- `TotalBonusFlatMonsterDamage` = 20 / 25 / 30 / 35 / 40
- Valeurs : `WorkedGroundCDR` 0.5 · `MinimumWorkedGroundCD` 0.75 · `BigRockDamageMult` 1.8 · `BaseDamage` 55 / 72.5 / 90 / 108 / 125 · `ExtraMissileReducedDamagePercent` 60 · `MonsterBonusFlatDamage` 20 / 25 / 30 / 35 / 40 · `SlowPercent` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `SlowDuration` 1.5 · `MonsterStunDuration` 3 · `AoERadius` 175 · `AoERadiusBig` 225 · `APRatio` 0.5 · `GroundExhaustDuration` 30 · `BigRockManaCost` 10 · `GroundExhaustRadius` 400

### W · Seismic Shove
Taliyah causes an area of ground to erupt and throws enemies within it in a direction of her choosing.

**Infobulle** : Taliyah quakes the earth, Knocking enemies in an area in the chosen direction.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12.5 / 11 / 9.5 / 8 s
- **Coût** : 40 / 30 / 20 / 10 / 0
- **Portée** : 900
- Valeurs : `KnockupDelay` 0.5 · `ThrowDistance` 400

### E · Unraveled Earth
Taliyah creates a slowing minefield. If enemies dash through it or are knocked through it, the mines explode and stun them.

**Infobulle** : Taliyah scatters loose stones in an area, Slowing enemies hit by {{ slowpercent*100 }}% and dealing {{ scatterdamage }} magic damage. The stones detonate when enemies dash or are Knocked through them, Stunning for the remaining movement duration + {{ stunduration }} seconds and dealing {{ detonationdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 90
- **Portée** : 950
- `ScatterDamage` = 70 / 115 / 160 / 205 / 250 + 70% AP
- `DetonationDamage` = 30 / 45 / 60 / 75 / 90 + 30% AP
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `BaseDetonationDamage` 30 / 45 / 60 / 75 / 90 · `MonsterModPercent` 2.25 · `StunDuration` 0.75 · `MaxStunDuration` 2 · `MineDamageFalloff` 0.25 · `DelayBetweenRows` 0.17 · `SlowPercent` 0.2 · `MineLifetime` 4 · `MineRadius` 85

### R · Weaver's Wall
Taliyah creates a very long wall and then surfs it.

**Infobulle** : Taliyah creates a massive earthen wall for {{ wallduration }} seconds. If she immediately Recasts, she will ride along the wall as it unravels. Moving or being immobilized will end the ride.

This ability cannot be cast if Taliyah has taken damage from Champions or structures within the last {{ damagelockouttime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 150 / 120 s
- **Coût** : 100
- **Portée** : 2500 / 4500 / 6500
- Valeurs : `DamageLockoutTime` 3 · `MaxJumpRange` 700 · `MinJumpRange` 150 · `MaxJumpRangeOverWalls` 1000 · `WallDuration` 4 · `WallLength` 2500 / 4500 / 6500 · `DCapPassive` 0.1 · `MissileSpeed` 2000 · `ManaCost` 100

## Builds observés (haut niveau)
Source : 468 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 223 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 204 | 92% | 52% |
| 1er objet : [[Luden's Echo]] | 18 | 8% | 50% |
| 1er objet : [[Hextech Rocketbelt]] | 1 | 0% | 0% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 53 | 24% | 60% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 11 | 5% | 27% |
| Core : [[Blackfire Torch]] → [[Banshee's Veil]] → [[Shadowflame]] | 11 | 5% | 55% |
| Bottes : [[Sorcerer's Shoes]] | 188 | 84% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 12 | 5% | 42% |
| Bottes : [[Mercury's Treads]] | 6 | 3% | 67% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 77 | 34% | 53% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 59 | 26% | 44% |
| Sorts : Flash + Smite | 223 | 100% | 52% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 222 | 100% | 52% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Coup de Grace]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 19 | 8% | 58% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 14 | 6% | 79% |

**Objets les plus achetés** : [[Blackfire Torch]] 92% (52% V) · [[Shadowflame]] 66% (51% V) · [[Zhonya's Hourglass]] 42% (56% V) · [[Rabadon's Deathcap]] 17% (51% V) · [[Void Staff]] 12% (56% V) · [[Banshee's Veil]] 9% (55% V) · [[Luden's Echo]] 8% (50% V) · [[Liandry's Torment]] 8% (59% V) · [[Cryptbloom]] 4% (50% V) · [[Hextech Rocketbelt]] 4% (30% V) · [[Rylai's Crystal Scepter]] 3% (43% V) · [[Bloodletter's Curse]] 3% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 55% V, ×1.7 plus souvent
- [[Rabadon's Deathcap]] si ≥ 2 assassins ennemis : vs burst, 21 parties, 43% V, ×1.6 plus souvent

**Face à (même poste)** : [[Lee Sin]] 52% (25) · [[Graves]] 56% (16) · [[Kindred]] 73% (11) · [[Jayce]] 80% (10) · [[Viego]] 50% (10) · [[Vi]] 33% (9) · [[Jarvan IV]] 62% (8) · [[Zyra]] 75% (8) · [[Briar]] 50% (6) · [[Bel'Veth]] 17% (6)

### Mid : 179 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 119 | 66% | 43% |
| 1er objet : [[Archangel's Staff]] | 29 | 16% | 48% |
| 1er objet : [[Luden's Echo]] | 24 | 13% | 42% |
| Core : [[Blackfire Torch]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 6 | 3% | 33% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 6 | 3% | 50% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 5 | 3% | 80% |
| Bottes : [[Ionian Boots of Lucidity]] | 95 | 53% | 41% |
| Bottes : [[Sorcerer's Shoes]] | 48 | 27% | 62% |
| Bottes : [[Mercury's Treads]] | 23 | 13% | 30% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 93 | 52% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 82 | 46% | 35% |
| Sorts : Flash + Teleport | 84 | 47% | 42% |
| Sorts : Flash + Ghost | 53 | 30% | 42% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 178 | 99% | 44% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health Scaling | 11 | 6% | 55% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 4% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 67% (43% V) · [[Rylai's Crystal Scepter]] 31% (36% V) · [[Shadowflame]] 24% (52% V) · [[Zhonya's Hourglass]] 20% (43% V) · [[Archangel's Staff]] 18% (50% V) · [[Liandry's Torment]] 16% (57% V) · [[Cryptbloom]] 14% (24% V) · [[Luden's Echo]] 13% (42% V) · [[Rabadon's Deathcap]] 12% (59% V) · [[Hextech Rocketbelt]] 10% (44% V) · [[Cosmic Drive]] 7% (50% V) · [[Bloodletter's Curse]] 5% (56% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Luden's Echo]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 54% V, ×2.2 plus souvent, **acheté en 1er**
- [[Shadowflame]] si ≥ 2 healers ennemis : Anti-heal, 22 parties, 64% V, ×2.0 plus souvent
- [[Archangel's Staff]] si ≥ 2 assassins ennemis : vs burst, 22 parties, 46% V, ×1.9 plus souvent, **acheté en 1er**
- [[Rabadon's Deathcap]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 80% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 15% V
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 25 parties, 64% V

**Face à (même poste)** : [[Syndra]] 53% (15) · [[Sylas]] 70% (10) · [[Twisted Fate]] 60% (10) · [[Locke]] 33% (9) · [[Ekko]] 25% (8) · [[Galio]] 43% (7) · [[Yone]] 29% (7) · [[Viktor]] 33% (6) · [[Yasuo]] 67% (6) · [[LeBlanc]] 60% (5)

### ADC : 53 parties · 64% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 48 | 91% | 67% |
| 1er objet : [[Luden's Echo]] | 5 | 9% | 40% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 5 | 9% | 80% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Cryptbloom]] | 3 | 6% | 67% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 45% | 58% |
| Bottes : [[Ionian Boots of Lucidity]] | 22 | 42% | 68% |
| Bottes : [[Boots of Swiftness]] | 6 | 11% | 83% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 30 | 57% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 21 | 40% | 67% |
| Sorts : Flash + Teleport | 23 | 43% | 74% |
| Sorts : Flash + Ghost | 11 | 21% | 64% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 52 | 98% | 65% |
| Compétences : E>Q>W (QEWQQRQEEEREQW) | 1 | 2% | 0% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 6% | 33% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health | 3 | 6% | 67% |

**Objets les plus achetés** : [[Blackfire Torch]] 91% (67% V) · [[Rylai's Crystal Scepter]] 36% (68% V) · [[Shadowflame]] 36% (58% V) · [[Rabadon's Deathcap]] 26% (50% V) · [[Zhonya's Hourglass]] 24% (77% V) · [[Hextech Rocketbelt]] 19% (70% V) · [[Cryptbloom]] 15% (62% V) · [[Luden's Echo]] 9% (40% V) · [[Cosmic Drive]] 6% (67% V) · [[Void Staff]] 6% (33% V) · [[Liandry's Torment]] 6% (67% V) · [[Bloodletter's Curse]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×2.6 plus souvent
- [[Rylai's Crystal Scepter]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 67% V, ×1.8 plus souvent
- [[Rabadon's Deathcap]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×1.8 plus souvent
- [[Shadowflame]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 36% V, ×1.5 plus souvent
- [[Shadowflame]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 38% V, ×1.5 plus souvent

**Face à (même poste)** : [[Kai'Sa]] 43% (7) · [[Kalista]] 80% (5) · [[Ezreal]] 75% (4) · [[Jinx]] 75% (4) · [[Yunara]] 50% (4)

### Support : 13 parties · 31% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 6 | 46% | 50% |
| 1er objet : [[Imperial Mandate]] | 3 | 23% | 0% |
| 1er objet : [[Luden's Echo]] | 2 | 15% | 0% |
| Core : [[Imperial Mandate]] → [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] | 2 | 15% | 0% |
| Core : [[Rylai's Crystal Scepter]] → [[Imperial Mandate]] → [[Bloodletter's Curse]] | 1 | 8% | 100% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Imperial Mandate]] | 1 | 8% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 46% | 33% |
| Bottes : [[Boots of Swiftness]] | 4 | 31% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 1 | 8% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] | 7 | 54% | 29% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 31% | 50% |
| Sorts : Flash + Heal | 8 | 62% | 12% |
| Sorts : Flash + Ignite | 5 | 38% | 60% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 11 | 85% | 18% |
| Compétences : Q>W>E (QEWQQQRWQWRW) | 1 | 8% | 100% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 15% | 0% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Relentless Hunter]] · [[Deep Ward]] · Attack Speed, Adaptive Force, Health | 1 | 8% | 0% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 77% (40% V) · [[Imperial Mandate]] 54% (43% V) · [[Blackfire Torch]] 31% (25% V) · [[Luden's Echo]] 15% (0% V) · [[Shadowflame]] 8% (0% V) · [[Liandry's Torment]] 8% (0% V) · [[Bloodletter's Curse]] 8% (100% V)

## Conseils
**Avec :**
- Try to throw enemies into Unraveled Earth using Seismic Shove.
- Remember, you don't always have to ride Weaver's Wall.
- Once you have Rylai's Crystal Scepter, casting Threaded Volley at enemies chasing you is a great way of making them regret everything.

**Contre :**
- When Taliyah casts Unraveled Earth in the lane, be on the lookout for Seismic Shove. If she throws you into her minefield, the throws and stones will break your bones.
- Taliyah's Threaded Volley is locked into a direction. If she's throwing rocks at you, dodge to the side!
