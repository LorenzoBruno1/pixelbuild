---
type: champion
id: Sylas
key: 517
patch: "16.23.1"
classes: [Mage, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 4
magic: 8
difficulty: 5
---
# Sylas, the Unshackled

Classes : [[Mage]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 964 apparitions : **97% de dégâts magiques**, soins 400/min, contrôle 0.9 s/min, encaisse 1995/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 122 |
| Régén PV | 9 | 0.9 |
| Mana | 400 | 70 |
| Régén ressource | 8 | 0.8 |
| Armure | 29 | 5.2 |
| RM | 32 | 2.55 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.645 | 3.5% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Petricite Burst
After casting a spell, Sylas stores a charge of Petricite Burst. Sylas's basic attacks will expend a charge and whirl his energized chains around him dealing bonus magic damage to enemies hit. While Sylas has a charge of Petricite Burst, he gains attack speed.

- **Cooldown** : 0 s
- **Portée** : 300
- `PassiveDamage` = 130% AD + 30% AP
- `PassiveAoEDamage` = 40% AD + 20% AP
- Valeurs : `AoE` 300 · `PassiveCharges` 3 · `PassiveDuration` 4 · `CheatingThreshold` 25 · `PassiveAttackSpeed` 1.25 · `MonsterDamageMulti` 1.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Chain Lash
Sylas lashes his chains out, intersecting at his targeted location dealing damage to and slowing enemies. 

After a delay, magical energy explodes from the intersection point dealing damage.

**Infobulle** : Sylas lashes his chains out, dealing {{ damage }} magic damage and Slowing by {{ slowamountcalc }} for {{ slowduration }} seconds. The place where the chains intersect explodes, dealing a further {{ explosiondamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 55
- **Portée** : 775
- `Damage` = 40 / 60 / 80 / 100 / 120 + 40% AP
- `SlowAmountCalc` = 0.15 / 0.2 / 0.25 / 0.3 / 0.35
- `ExplosionDamage` = 60 / 115 / 170 / 225 / 280 + 80% AP
- Valeurs : `BaseDamage` 40 / 60 / 80 / 100 / 120 · `APRatio1` 0.4 · `ExplosionBaseDamage` 60 / 115 / 170 / 225 / 280 · `APRatio2` 0.8 · `SlowAmount` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `MinionMod` 0.4 · `Q2AoE` 180 · `DetonationDelay` 0.6 · `SlowDuration` 1.5 · `MonsterMod` 1

### W · Kingslayer
Sylas lunges at an enemy with magical force dealing damage and healing himself against enemy champions.

**Infobulle** : Sylas lunges at an enemy with magical force dealing {{ mindamage }} magic damage. Against champions, Sylas restores between {{ minhealing }} and {{ maxhealing }} Health based on his missing Health (max healing at or below {{ maxexecutethreshold*100 }}% Health).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- `MinDamage` = 75 / 110 / 145 / 180 / 215 + 60% AP
- `MinHealing` = 20 / 40 / 60 / 80 / 100 + 30% AP + 5% bonus Current HP
- Valeurs : `Damage` 75 / 110 / 145 / 180 / 215 · `Healing` 20 / 40 / 60 / 80 / 100 · `MaxHealingPercentAmp` 2 · `MaxExecuteThreshold` 0.4 · `DamageAPRatio` 0.6 · `HealMinAPRatio` 0.3 · `HealMinHPRatio` 0.05

### E · Abscond / Abduct
Sylas dashes to a location. Sylas can recast the ability to throw his chains out, pulling himself to an enemy he hits.

**Infobulle** : Sylas quickly dashes, and prepares a Recast for 3.5 seconds.

Recast: Sylas throws his chains, pulling himself to the first enemy hit, dealing {{ damage }} magic damage, and Knocking Up for {{ knockupduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 65
- `Damage` = 80 / 130 / 180 / 230 / 280 + 80% AP
- Valeurs : `PullDamage` 80 / 130 / 180 / 230 / 280 · `KnockUpDuration` 0.5 · `APRatio` 0.8

### R · Hijack
Sylas steals the enemy's ultimate ability and can cast it freely.

**Infobulle** : Sylas hijacks an enemy champion, allowing him to cast a copy of their ultimate Ability, based on his Ultimate level and using his stats.

Hijacking an enemy places a Cooldown on them for {{ pertargetcooldown }}% (modified by Sylas' Ability Haste) of the enemy's ultimate's Cooldown, with a minimum of {{ minimumenemycooldown }} seconds, during which time Sylas cannot hijack them again.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 55 / 30 s
- **Coût** : 75
- **Portée** : 950
- `PerTargetCooldown` = ProductOfSubParts
- Valeurs : `EnemyCooldownPercent` 2 · `EnemyCooldownTooltip` 200 · `MinimumEnemyCooldown` 40 · `UltHoldDuration` 90

## Builds observés (haut niveau)
Source : 605 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 274 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 216 | 79% | 42% |
| 1er objet : [[Lich Bane]] | 27 | 10% | 63% |
| 1er objet : [[Stormsurge]] | 12 | 4% | 58% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 31 | 11% | 55% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 21 | 8% | 52% |
| Core : [[Hextech Rocketbelt]] → [[Riftmaker]] → [[Bloodletter's Curse]] | 7 | 3% | 43% |
| Bottes : [[Sorcerer's Shoes]] | 99 | 36% | 52% |
| Bottes : [[Ionian Boots of Lucidity]] | 82 | 30% | 44% |
| Bottes : [[Mercury's Treads]] | 77 | 28% | 38% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 135 | 49% | 40% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 116 | 42% | 47% |
| Sorts : Flash + Ignite | 144 | 53% | 47% |
| Sorts : Flash + Teleport | 124 | 45% | 41% |
| Compétences : W>E>Q (EWQWWRWEWEREEQQ) | 157 | 57% | 45% |
| Compétences : Q>E>W (EWQQQRQEQEREEWWRWW) | 49 | 18% | 53% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 25 | 9% | 52% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health | 19 | 7% | 37% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 80% (43% V) · [[Riftmaker]] 42% (46% V) · [[Zhonya's Hourglass]] 30% (55% V) · [[Shadowflame]] 25% (48% V) · [[Lich Bane]] 11% (66% V) · [[Bloodletter's Curse]] 10% (41% V) · [[Rabadon's Deathcap]] 10% (59% V) · [[Stormsurge]] 8% (62% V) · [[Hextech Gunblade]] 4% (55% V) · [[Dusk and Dawn]] 3% (29% V) · [[Banshee's Veil]] 2% (50% V) · [[Void Staff]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lich Bane]] si ≥ 3 AP ennemis : vs magic damage, 19 parties, 58% V, ×2.4 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 44 parties, 39% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 49 parties, 35% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 33% V

**Face à (même poste)** : [[Ahri]] 33% (21) · [[Ekko]] 43% (14) · [[Galio]] 15% (13) · [[Syndra]] 54% (13) · [[Yone]] 62% (13) · [[Orianna]] 62% (13) · [[Akali]] 27% (11) · [[Zed]] 46% (11) · [[Taliyah]] 30% (10) · [[Lissandra]] 56% (9)

### Jungle : 224 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 177 | 79% | 50% |
| 1er objet : [[Lich Bane]] | 34 | 15% | 53% |
| 1er objet : [[Riftmaker]] | 4 | 2% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 72 | 32% | 58% |
| Core : [[Hextech Rocketbelt]] → [[Riftmaker]] → [[Bloodletter's Curse]] | 12 | 5% | 50% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 9 | 4% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 71 | 32% | 61% |
| Bottes : [[Sorcerer's Shoes]] | 60 | 27% | 48% |
| Bottes : [[Mercury's Treads]] | 42 | 19% | 57% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 73 | 33% | 51% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 39 | 17% | 54% |
| Sorts : Flash + Smite | 224 | 100% | 51% |
| Compétences : W>E>Q (EQWWWRWEWEREEQQRQQ) | 188 | 84% | 52% |
| Compétences : W>Q>E (QEWQWRWWWQREQQEREE) | 12 | 5% | 58% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 55 | 25% | 42% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 13 | 6% | 77% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 81% (51% V) · [[Riftmaker]] 66% (58% V) · [[Zhonya's Hourglass]] 51% (58% V) · [[Shadowflame]] 18% (50% V) · [[Rabadon's Deathcap]] 16% (69% V) · [[Lich Bane]] 16% (53% V) · [[Bloodletter's Curse]] 16% (63% V) · [[Stormsurge]] 3% (57% V) · [[Dusk and Dawn]] 3% (67% V) · [[Void Staff]] 3% (33% V) · [[Frozen Heart]] 1% (100% V) · [[Randuin's Omen]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 assassins ennemis : vs burst, 23 parties, 70% V, ×1.8 plus souvent
- [[Rabadon's Deathcap]] si ≥ 2 healers ennemis : Anti-heal, 17 parties, 76% V, ×1.7 plus souvent
- [[Lich Bane]] si ≥ 2 assassins ennemis : vs burst, 22 parties, 41% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 65% V

**Face à (même poste)** : [[Lee Sin]] 62% (21) · [[Qiyana]] 59% (17) · [[Jarvan IV]] 44% (16) · [[Kha'Zix]] 58% (12) · [[Hecarim]] 27% (11) · [[Jayce]] 73% (11) · [[Graves]] 50% (10) · [[Talon]] 33% (9) · [[Evelynn]] 29% (7) · [[Viego]] 50% (6)

### Support : 62 parties · 42% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 51 | 82% | 41% |
| 1er objet : [[Stormsurge]] | 9 | 14% | 56% |
| 1er objet : [[Bloodletter's Curse]] | 1 | 2% | 0% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 2 | 3% | 0% |
| Core : [[Stormsurge]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 1 | 2% | 100% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Stormsurge]] | 1 | 2% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 39% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 21 | 34% | 48% |
| Bottes : [[Mercury's Treads]] | 8 | 13% | 38% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 21 | 34% | 38% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 13 | 21% | 62% |
| Sorts : Flash + Ignite | 58 | 94% | 41% |
| Sorts : Flash + Heal | 2 | 3% | 100% |
| Compétences : W>E>Q (EWQWWRWEWERE) | 46 | 74% | 39% |
| Compétences : Q>W>E (EWQWQRWQQQRE) | 3 | 5% | 67% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Triumph]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 5 | 8% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Scorch]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health | 3 | 5% | 33% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 84% (42% V) · [[Zhonya's Hourglass]] 36% (41% V) · [[Stormsurge]] 24% (53% V) · [[Bloodletter's Curse]] 11% (71% V) · [[Shadowflame]] 11% (29% V) · [[Rabadon's Deathcap]] 3% (50% V) · [[Riftmaker]] 3% (50% V) · [[Cosmic Drive]] 3% (0% V) · [[Dead Man's Plate]] 2% (100% V) · [[Lich Bane]] 2% (100% V) · [[Banshee's Veil]] 2% (0% V) · [[Frozen Heart]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 38% V, ×2.3 plus souvent
- [[Stormsurge]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V, ×1.6 plus souvent, **acheté en 1er**
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 50% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 46% V

**Face à (même poste)** : [[Alistar]] 43% (7) · [[Karma]] 33% (6) · [[Lulu]] 20% (5) · [[Rell]] 20% (5) · [[Zilean]] 50% (4) · [[Pyke]] 25% (4) · [[Thresh]] 67% (3) · [[Bard]] 33% (3) · [[Nautilus]] 67% (3)

### Top : 45 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 31 | 69% | 55% |
| 1er objet : [[Rod of Ages]] | 5 | 11% | 60% |
| 1er objet : [[Riftmaker]] | 3 | 7% | 67% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 3 | 7% | 100% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 3 | 7% | 33% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Bloodletter's Curse]] | 2 | 4% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 18 | 40% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 13 | 29% | 62% |
| Bottes : [[Mercury's Treads]] | 6 | 13% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 25 | 56% | 44% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 19 | 42% | 68% |
| Sorts : Flash + Ignite | 29 | 64% | 55% |
| Sorts : Flash + Teleport | 14 | 31% | 50% |
| Compétences : W>E>Q (EWQWWRWEWEREEQQR) | 32 | 71% | 53% |
| Compétences : W>Q>E (EWQQQRWWWWQRQEEER) | 6 | 13% | 33% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 10 | 22% | 60% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 3 | 7% | 33% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 69% (55% V) · [[Riftmaker]] 56% (52% V) · [[Zhonya's Hourglass]] 33% (60% V) · [[Bloodletter's Curse]] 18% (62% V) · [[Shadowflame]] 18% (62% V) · [[Rod of Ages]] 11% (60% V) · [[Liandry's Torment]] 7% (33% V) · [[Lich Bane]] 7% (67% V) · [[Stormsurge]] 4% (50% V) · [[Rabadon's Deathcap]] 2% (100% V) · [[Hextech Gunblade]] 2% (0% V) · [[Cosmic Drive]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Riftmaker]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 64% V, ×1.7 plus souvent
- [[Riftmaker]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 56% V, ×1.7 plus souvent

**Face à (même poste)** : [[Malphite]] 60% (10) · [[Jayce]] 60% (5) · [[Gnar]] 100% (4)

## Conseils
**Avec :**
- Wait for you or your enemy to reach low health before using Kingslayer for maximum effect.
- Space out your ability usage to get maximum effect from Petricite Burst.
- Clever use of enemy ultimates can open up new possibilities to approach teamfights.

**Contre :**
- Sylas's healthbar can be deceptive, watch out for his Kingslayer!
- Try to fight Sylas when he isn't able to take your ultimate.
