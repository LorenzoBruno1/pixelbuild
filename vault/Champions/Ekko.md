---
type: champion
id: Ekko
key: 245
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 5
defense: 3
magic: 7
difficulty: 8
---
# Ekko, the Boy Who Shattered Time

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 578 apparitions : **87% de dégâts magiques**, soins 338/min, contrôle 0.6 s/min, encaisse 1645/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 99 |
| Régén PV | 9 | 0.9 |
| Mana | 280 | 70 |
| Régén ressource | 7 | 0.8 |
| Armure | 32 | 4.2 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.688 | 3.3% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Z-Drive Resonance
Every third attack or damaging spell on the same target deals bonus magic damage, and grants Ekko a burst of speed if the target is a champion.

- **Portée** : 0
- `BonusMS` = ByCharLevelBreakpoints
- `ThreeHitDamage` = ByCharLevelBreakpoints + 80% AP
- `SpeedDuration` = ByCharLevelBreakpoints
- Valeurs : `ModesMultiplier` 1 · `MonsterMod` 2.7 · `LockoutTime` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Timewinder
Ekko throws a temporal grenade that expands into a time-distortion field upon hitting an enemy champion, slowing and damaging anyone caught inside. After a delay, the grenade rewinds back to Ekko, dealing damage on its return.

**Infobulle** : Ekko throws a device dealing {{ initialdamage }} magic damage. On hitting a champion or reaching the end of its range, it expands into a field that Slows enemies inside by {{ slowpercent*-100 }}%. After it expands, Ekko recalls it, dealing {{ recalldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1075
- `InitialDamage` = 80 / 95 / 110 / 125 / 140 + 30% AP
- `RecallDamage` = 40 / 65 / 90 / 115 / 140 + 70% AP
- Valeurs : `OutgoingDamage` 80 / 95 / 110 / 125 / 140 · `ReturnDamage` 40 / 65 / 90 / 115 / 140 · `SlowPercent` -0.4 / -0.45 / -0.5 / -0.55 / -0.6 · `SlowZoneRadius` 165 · `ExpandDuration` 1.75

### W · Parallel Convergence
Ekko's basic attacks deal bonus magic damage to low health enemies. He can cast Parallel Convergence to split the timeline, creating an anomaly after a few seconds that slows enemies caught inside. If Ekko enters the anomaly, he gains shielding and stuns enemies by suspending them in time.

**Infobulle** : Passive: Ekko's Attacks against enemies below {{ belowhealththreshold*100 }}% Health deal {{ missinghealthpercent }} missing Health magic damage.

Active: Ekko launches a chronosphere lasting {{ slowzoneduration }} seconds after a delay that Slows enemies inside by {{ slowpercent }}%. If Ekko enters the sphere, he detonates it, Stunning for {{ stunduration }} seconds and gaining {{ totalshield }} Shield.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 1600
- `MissingHealthPercent` = 3 + 3% AP
- `TotalShield` = 100 / 120 / 140 / 160 / 180 + 150% AP
- Valeurs : `BaseOnHitDamage` 3 · `BelowHealthThreshold` 0.3 · `OnHitMinMinionDamage` 15 · `OnHitMaxMinionDamage` 150 · `AoERadius` 375 · `StunDuration` 2.25 · `ShieldBase` 100 / 120 / 140 / 160 / 180 · `SlowZoneDuration` 1.5 · `DelayBeforeDetonation` 3 · `DelayBeforeEnemyCanSee` 2 · `SlowPercent` 40

### E · Phase Dive
Ekko rolls evasively while charging up his Z-Drive. His next attack deals bonus damage and warps reality, teleporting him to his target.

**Infobulle** : Ekko dashes and empowers his next Attack to have bonus range, teleport him to his target, and deal an additional {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 325
- `TotalDamage` = 50 / 75 / 100 / 125 / 150 + 40% AP
- Valeurs : `BaseDamage` 50 / 75 / 100 / 125 / 150 · `DashDistance` 350 · `BuffDuration` 3 · `AttackRangeIncrease` 300

### R · Chronobreak
Ekko shatters his timeline, becoming untargetable and rewinding to a more favorable point in time. He returns to whenever he was a few seconds ago, and heals for a percentage of the damage received in that duration. Enemies near his arrival zone take massive damage.

**Infobulle** : Ekko turns back time, entering Stasis while teleporting to where he was 4 seconds ago and dealing {{ totaldamage }} magic damage to nearby enemies. In addition, Ekko restores {{ totalbaseheal }} Health, increased by {{ percenthealampperpercentmissinghealth }}% for each 1% Health he lost in last 4 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 80 / 50 s
- **Coût** : 100
- **Portée** : 850
- `TotalDamage` = 200 / 350 / 500 + 175% AP
- `TotalBaseHeal` = 100 / 150 / 200 + 60% AP
- Valeurs : `Damage` 200 / 350 / 500 · `FlatHeal` 100 / 150 / 200 · `AoERadius` 375 · `PercentHealAmpPerPercentMissingHealth` 3

## Builds observés (haut niveau)
Source : 393 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 255 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 147 | 58% | 55% |
| 1er objet : [[Stormsurge]] | 88 | 34% | 62% |
| 1er objet : [[Lich Bane]] | 9 | 4% | 56% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 54 | 21% | 57% |
| Core : [[Stormsurge]] → [[Dusk and Dawn]] → [[Rabadon's Deathcap]] | 34 | 13% | 76% |
| Core : [[Stormsurge]] → [[Dusk and Dawn]] → [[Shadowflame]] | 8 | 3% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 215 | 84% | 59% |
| Bottes : [[Mercury's Treads]] | 28 | 11% | 46% |
| Bottes : [[Plated Steelcaps]] | 2 | 1% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 70 | 28% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 65 | 26% | 55% |
| Sorts : Flash + Teleport | 136 | 53% | 56% |
| Sorts : Flash + Ignite | 113 | 44% | 58% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 255 | 100% | 56% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 69 | 27% | 55% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 39 | 15% | 72% |

**Objets les plus achetés** : [[Dusk and Dawn]] 89% (57% V) · [[Shadowflame]] 48% (50% V) · [[Rabadon's Deathcap]] 44% (64% V) · [[Stormsurge]] 42% (62% V) · [[Void Staff]] 12% (60% V) · [[Hextech Gunblade]] 5% (69% V) · [[Zhonya's Hourglass]] 4% (82% V) · [[Lich Bane]] 4% (55% V) · [[Nashor's Tooth]] 3% (25% V) · [[Hextech Rocketbelt]] 2% (40% V) · [[Riftmaker]] 2% (25% V) · [[Banshee's Veil]] 1% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 63% V, ×1.8 plus souvent
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 23 parties, 48% V

**Face à (même poste)** : [[Syndra]] 53% (15) · [[Sylas]] 57% (14) · [[Galio]] 71% (14) · [[Cassiopeia]] 50% (12) · [[Akali]] 40% (10) · [[Aurora]] 60% (10) · [[Locke]] 67% (9) · [[Taliyah]] 75% (8) · [[Ryze]] 25% (8) · [[Katarina]] 43% (7)

### Jungle : 89 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 46 | 52% | 56% |
| 1er objet : [[Nashor's Tooth]] | 38 | 43% | 47% |
| 1er objet : [[Stormsurge]] | 3 | 3% | 67% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 21 | 24% | 52% |
| Core : [[Nashor's Tooth]] → [[Dusk and Dawn]] → [[Rabadon's Deathcap]] | 13 | 15% | 62% |
| Core : [[Nashor's Tooth]] → [[Dusk and Dawn]] → [[Shadowflame]] | 7 | 8% | 43% |
| Bottes : [[Sorcerer's Shoes]] | 56 | 63% | 61% |
| Bottes : [[Mercury's Treads]] | 14 | 16% | 50% |
| Bottes : [[Plated Steelcaps]] | 1 | 1% | 0% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 18 | 20% | 33% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 15% | 62% |
| Sorts : Flash + Smite | 89 | 100% | 53% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 89 | 100% | 53% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 18 | 20% | 67% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 11 | 12% | 18% |

**Objets les plus achetés** : [[Dusk and Dawn]] 91% (53% V) · [[Shadowflame]] 51% (56% V) · [[Nashor's Tooth]] 49% (48% V) · [[Rabadon's Deathcap]] 49% (61% V) · [[Void Staff]] 19% (65% V) · [[Zhonya's Hourglass]] 17% (80% V) · [[Stormsurge]] 8% (43% V) · [[Lich Bane]] 3% (100% V) · [[Hextech Rocketbelt]] 3% (33% V) · [[Abyssal Mask]] 1% (100% V) · [[Morellonomicon]] 1% (100% V) · [[Cryptbloom]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 77% V, ×4.4 plus souvent
- [[Void Staff]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 69% V, ×2.2 plus souvent
- [[Void Staff]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 64% V, ×1.7 plus souvent
- [[Nashor's Tooth]] si ≥ 2 tanks ennemis : vs tanks, 28 parties, 46% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 50% V

**Face à (même poste)** : [[Lee Sin]] 43% (7) · [[Graves]] 60% (5) · [[Talon]] 20% (5) · [[Qiyana]] 75% (4) · [[Nidalee]] 50% (4) · [[Jarvan IV]] 75% (4) · [[Kha'Zix]] 50% (4) · [[Sylas]] 75% (4) · [[Hecarim]] 50% (4) · [[Rengar]] 67% (3)

### ADC : 29 parties · 55% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 19 | 66% | 58% |
| 1er objet : [[Stormsurge]] | 10 | 34% | 50% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 8 | 28% | 50% |
| Core : [[Stormsurge]] → [[Dusk and Dawn]] → [[Rabadon's Deathcap]] | 5 | 17% | 40% |
| Core : [[Stormsurge]] → [[Dusk and Dawn]] → [[Shadowflame]] | 2 | 7% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 21 | 72% | 52% |
| Bottes : [[Mercury's Treads]] | 5 | 17% | 80% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 12 | 41% | 58% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] + [[Stealth Ward]] | 8 | 28% | 38% |
| Sorts : Flash + Teleport | 25 | 86% | 52% |
| Sorts : Flash + Ignite | 3 | 10% | 100% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 29 | 100% | 55% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 13 | 45% | 62% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 12 | 41% | 50% |

**Objets les plus achetés** : [[Dusk and Dawn]] 100% (55% V) · [[Shadowflame]] 62% (56% V) · [[Rabadon's Deathcap]] 52% (47% V) · [[Stormsurge]] 38% (55% V) · [[Void Staff]] 10% (67% V) · [[Cryptbloom]] 3% (100% V) · [[Hextech Gunblade]] 3% (100% V) · [[Nashor's Tooth]] 3% (0% V) · [[Zhonya's Hourglass]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V, ×1.5 plus souvent
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 62% V

**Face à (même poste)** : [[Kalista]] 100% (4) · [[Ezreal]] 67% (3)

### Top : 20 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 14 | 70% | 57% |
| 1er objet : [[Stormsurge]] | 3 | 15% | 0% |
| 1er objet : [[Nashor's Tooth]] | 2 | 10% | 50% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 3 | 15% | 67% |
| Core : [[Nashor's Tooth]] → [[Dusk and Dawn]] → [[Shadowflame]] | 1 | 5% | 0% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Nashor's Tooth]] | 1 | 5% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 13 | 65% | 54% |
| Bottes : [[Mercury's Treads]] | 2 | 10% | 50% |
| Bottes : [[Plated Steelcaps]] | 2 | 10% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 9 | 45% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 8 | 40% | 38% |
| Sorts : Flash + Ignite | 15 | 75% | 40% |
| Sorts : Flash + Teleport | 3 | 15% | 67% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 20 | 100% | 50% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 6 | 30% | 33% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 4 | 20% | 50% |

**Objets les plus achetés** : [[Dusk and Dawn]] 95% (47% V) · [[Shadowflame]] 40% (62% V) · [[Rabadon's Deathcap]] 35% (57% V) · [[Stormsurge]] 15% (0% V) · [[Nashor's Tooth]] 15% (67% V) · [[Riftmaker]] 10% (100% V) · [[Hextech Gunblade]] 5% (0% V) · [[Void Staff]] 5% (0% V) · [[Hextech Rocketbelt]] 5% (100% V) · [[Bloodletter's Curse]] 5% (100% V) · [[Randuin's Omen]] 5% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 78% V

## Conseils
**Avec :**
- Chronobreak is a potent escape tool, but it can also be quite powerful when used offensively. Don't underestimate its damage potential.
- If you can proc Z-Drive Resonance on an enemy champion, it's worth taking risks to do so. The bonus Move Speed makes it easy to escape.
- Phase Dive's dash is a great tool for setting up Ekko's other abilities. Use it to get double hits with Timewinder or get into position to detonate Parallel Convergence.

**Contre :**
- Ekko is significantly weaker when his ultimate is down. Watch for the trail he leaves behind to determine if Chronobreak is available.
- Ekko's stun zone takes 3 seconds to arm. Watch for the image he creates on cast and try to guess where the zone was placed.
- The second hit of Timewinder does more damage than the first; try to avoid it.
