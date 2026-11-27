---
type: champion
id: Gragas
key: 79
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 7
magic: 6
difficulty: 5
---
# Gragas, the Rabble Rouser

Classes : [[Fighter]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 264 apparitions : **92% de dégâts magiques**, soins 377/min, contrôle 1.5 s/min, encaisse 1811/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 115 |
| Régén PV | 5.5 | 0.5 |
| Mana | 400 | 47 |
| Régén ressource | 6 | 0.8 |
| Armure | 38 | 5 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.675 | 2.05% |
| Portée | 125 | |
| Vitesse | 330 | |

## Passif · Happy Hour
Gragas periodically heals upon using a skill.

- **Cooldown** : 12 s
- **Portée** : 0
- `HealAmount` = 5.5% Current HP
- `HealCooldown` = {4ce08984}
- Valeurs : `HealRatio` 0.055 · `Level1Value` 12 · `AdditionalBonusAtThisLevel` -2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Barrel Roll
Gragas rolls his cask to a location, which can be activated to explode or will explode on its own after 4 seconds. The potency of the explosion increases over time. Enemies struck by the blast have their Move Speed slowed.

**Infobulle** : Gragas rolls a cask that explodes after {{ barrelmaxduration }} seconds, dealing between {{ mindamage }} magic damage and {{ maxdamage }} magic damage and Slowing for between {{ slowpercent }} and {{ slowpercent*1.5 }}% for {{ slowduration }} seconds. The damage and Slow increase with time the cask spent before exploding. 

Gragas can Recast to detonate the cask early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80
- **Portée** : 850
- `MinDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowPercent` 40 / 45 / 50 / 55 / 60 · `SlowDuration` 2 · `BarrelMaxDuration` 4 · `BarrelCookMaxTime` 2 · `BarrelCookMaxAmp` 150 · `MinionDamageMod` 70

### W · Drunken Rage
Gragas samples his latest brew for 1 second. After finishing, he becomes boisterous and belligerent, dealing magic damage to all nearby enemies on his next basic attack and reducing damage received.

**Infobulle** : Gragas samples his brew, reducing incoming damage by {{ damagereduction }} for {{ defenseduration }} seconds and empowering his next Attack to deal an additional {{ totaldamage }} plus {{ maxhppercentdamage }}% max Health magic damage to the target and surrounding enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 30
- **Portée** : 20
- `DamageReduction` = 10 / 14 / 18 / 22 / 26 + 4% AP
- `TotalDamage` = 20 / 50 / 80 / 110 / 140 + 70% AP
- Valeurs : `AttackRangeBuff` 50 · `MaxHPPercentDamage` 7 · `BaseDamageReduction` 10 / 14 / 18 / 22 / 26 · `DamageReductionAP` 0.04 · `BaseDamage` 20 / 50 / 80 / 110 / 140 · `BaseDamageAP` 0.7 · `MonsterDamageCap` 300 · `DefenseDuration` 2.5 · `AttackDuration` 5 · `TurretDamageMod` 0.5

### E · Body Slam
Gragas charges to a location and collides with the first enemy unit he comes across, dealing damage to all nearby enemy units and stunning them.

**Infobulle** : Gragas charges forward, colliding with the first enemy, Knocking Up nearby enemies for {{ stunduration }} second and dealing {{ totaldamage }} magic damage to them.

This Ability's Cooldown is reduced by {{ cooldownrefund*100 }}% if Gragas collides with an enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13.5 / 13 / 12.5 / 12 s
- **Coût** : 50
- **Portée** : 600
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 60% AP
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.6 · `CooldownRefund` 0.4 · `StunDuration` 1 · `DashSpeed` 900 · `HitboxArea` 180 · `ForwardHitbox` 40

### R · Explosive Cask
Gragas hurls his cask to a location, dealing damage and knocking back enemies caught in the blast radius.

**Infobulle** : Gragas hurls his cask, dealing {{ damagedone }} magic damage and Knocking Away enemies from the impact zone.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 1000
- `DamageDone` = 200 / 300 / 400 + 80% AP
- Valeurs : `BaseDamage` 200 / 300 / 400 · `APRatio` 0.8 · `KnockbackDistance` 900

## Builds observés (haut niveau)
Source : 165 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 102 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 29 | 28% | 55% |
| 1er objet : [[Lich Bane]] | 24 | 24% | 50% |
| 1er objet : [[Archangel's Staff]] | 13 | 13% | 46% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 5 | 5% | 80% |
| Core : [[Rod of Ages]] → [[Winter's Approach]] → [[Cosmic Drive]] | 4 | 4% | 100% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Cosmic Drive]] | 3 | 3% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 59 | 58% | 51% |
| Bottes : [[Sorcerer's Shoes]] | 23 | 22% | 39% |
| Bottes : [[Mercury's Treads]] | 6 | 6% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 48 | 47% | 46% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 34 | 33% | 47% |
| Sorts : Flash + Teleport | 82 | 80% | 45% |
| Sorts : Flash + Ignite | 18 | 18% | 61% |
| Compétences : Q>E>W (EWQQQRQEQEREEWWRWW) | 84 | 82% | 50% |
| Compétences : Q>W>E (EWQQQRQWQWRWWEEREE) | 11 | 11% | 55% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 22 | 22% | 41% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 6% | 67% |

**Objets les plus achetés** : [[Lich Bane]] 36% (54% V) · [[Rod of Ages]] 28% (55% V) · [[Archangel's Staff]] 26% (50% V) · [[Hextech Rocketbelt]] 24% (36% V) · [[Cosmic Drive]] 20% (60% V) · [[Shadowflame]] 18% (56% V) · [[Winter's Approach]] 14% (79% V) · [[Zhonya's Hourglass]] 10% (70% V) · [[Luden's Echo]] 6% (50% V) · [[Stormsurge]] 6% (33% V) · [[Imperial Mandate]] 6% (50% V) · [[Rabadon's Deathcap]] 5% (80% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×5.1 plus souvent
- [[Winter's Approach]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 100% V, ×2.0 plus souvent
- [[Winter's Approach]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 67% V, ×1.9 plus souvent
- [[Cosmic Drive]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 58% V, ×1.6 plus souvent
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 38% V

**Face à (même poste)** : [[Ambessa]] 67% (9) · [[Ornn]] 50% (6) · [[Jayce]] 50% (6) · [[Ivern]] 60% (5) · [[Olaf]] 60% (5) · [[Jax]] 80% (5) · [[Irelia]] 25% (4) · [[K'Sante]] 75% (4) · [[Pantheon]] 50% (4) · [[Camille]] 33% (3)

### Jungle : 30 parties · 63% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 24 | 80% | 71% |
| 1er objet : [[Stormsurge]] | 4 | 13% | 25% |
| 1er objet : [[Hextech Rocketbelt]] | 2 | 7% | 50% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 4 | 13% | 75% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 3 | 10% | 100% |
| Core : [[Lich Bane]] → [[Hextech Rocketbelt]] → [[Imperial Mandate]] | 2 | 7% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 80% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 10% | 33% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 11 | 37% | 73% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 5 | 17% | 40% |
| Sorts : Flash + Smite | 30 | 100% | 63% |
| Compétences : Q>E>W (WEQQQRQEQEREEWW) | 27 | 90% | 63% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEERE) | 3 | 10% | 67% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Transcendence]] · [[Waterwalking]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 17% | 80% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 13% | 50% |

**Objets les plus achetés** : [[Lich Bane]] 83% (68% V) · [[Shadowflame]] 60% (72% V) · [[Zhonya's Hourglass]] 37% (64% V) · [[Stormsurge]] 30% (67% V) · [[Hextech Rocketbelt]] 23% (43% V) · [[Cryptbloom]] 10% (33% V) · [[Imperial Mandate]] 10% (67% V) · [[Rabadon's Deathcap]] 7% (100% V) · [[Void Staff]] 7% (100% V) · [[Archangel's Staff]] 3% (100% V) · [[Banshee's Veil]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 67% V, ×3.0 plus souvent
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 58% V

**Face à (même poste)** : [[Lee Sin]] 33% (3) · [[Hecarim]] 67% (3)

### Mid : 19 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 9 | 47% | 56% |
| 1er objet : [[Lich Bane]] | 6 | 32% | 67% |
| 1er objet : [[Rod of Ages]] | 2 | 10% | 50% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 2 | 10% | 100% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 2 | 10% | 0% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 1 | 5% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 13 | 68% | 69% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 26% | 20% |
| Bottes : [[Boots of Swiftness]] | 1 | 5% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 47% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 6 | 32% | 33% |
| Sorts : Flash + Ignite | 13 | 68% | 62% |
| Sorts : Flash + Teleport | 6 | 32% | 50% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 17 | 90% | 53% |
| Compétences : Q>W>E (EWQQQRQWQWWRWEEEER) | 2 | 10% | 100% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 10% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 1 | 5% | 100% |

**Objets les plus achetés** : [[Luden's Echo]] 47% (56% V) · [[Lich Bane]] 42% (62% V) · [[Shadowflame]] 42% (62% V) · [[Stormsurge]] 37% (86% V) · [[Rabadon's Deathcap]] 26% (40% V) · [[Zhonya's Hourglass]] 16% (33% V) · [[Archangel's Staff]] 10% (0% V) · [[Rod of Ages]] 10% (50% V) · [[Void Staff]] 5% (100% V) · [[Imperial Mandate]] 5% (0% V) · [[Cryptbloom]] 5% (0% V) · [[Hextech Rocketbelt]] 5% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 64% V

### Support : 14 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 5 | 36% | 20% |
| 1er objet : [[Hextech Rocketbelt]] | 4 | 29% | 75% |
| 1er objet : [[Imperial Mandate]] | 2 | 14% | 0% |
| Core : [[Hextech Rocketbelt]] → [[Locket of the Iron Solari]] → [[Imperial Mandate]] | 1 | 7% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 79% | 46% |
| Bottes : [[Mercury's Treads]] | 2 | 14% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 36% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] + [[Oracle Lens]] | 3 | 21% | 33% |
| Sorts : Flash + Ignite | 7 | 50% | 43% |
| Sorts : Flash + Heal | 6 | 43% | 33% |
| Compétences : E>W>Q (EWQEEREWEWR) | 8 | 57% | 25% |
| Compétences : Q>E>W (EWQQQRQEQER) | 3 | 21% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 21% | 100% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Hextech Flashtraption]] · [[Cosmic Insight]] · Ability Haste, Adaptive Force, Health | 1 | 7% | 100% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 71% (40% V) · [[Hextech Rocketbelt]] 43% (50% V) · [[Imperial Mandate]] 36% (40% V) · [[Knight's Vow]] 21% (33% V) · [[Zeke's Convergence]] 7% (100% V) · [[Protoplasm Harness]] 7% (0% V) · [[Mikael's Blessing]] 7% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 44% V

**Face à (même poste)** : [[Alistar]] 67% (3) · [[Rell]] 0% (3)

## Conseils
**Avec :**
- The damage reduction from Drunken Rage is applied when you start drinking, try to use it when you see damage coming your way.
- Try to knock enemies back into your towers with Explosive Cask.
- Try to combo Body Slam with Explosive Cask to set up kills for your team.

**Contre :**
- Gragas can knock everybody away with his ultimate. Be careful that you don't get knocked into him or, worse, an enemy tower.
- Body Slam is on a very low cooldown, making it difficult to pursue Gragas. Don't overextend yourself chasing him.
