---
type: champion
id: Lux
key: 99
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 4
magic: 9
difficulty: 5
---
# Lux, the Lady of Luminosity

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 416 apparitions : **93% de dégâts magiques**, soins 82/min, contrôle 1.5 s/min, encaisse 952/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 99 |
| Régén PV | 5.5 | 0.55 |
| Mana | 440 | 23.5 |
| Régén ressource | 9 | 0.8 |
| Armure | 21 | 5.2 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.669 | 3% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Illumination
Lux's damaging spells charge the target with energy for a few seconds. Lux's next attack ignites the energy, dealing bonus magic damage (depending on Lux's level) to the target.

- **Cooldown** : 0 s
- **Portée** : 0
- `TotalDamage` = ByCharLevelFormula + 35% AP
- Valeurs : `DebuffDuration` 6 · `APRatio` 0.35

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Light Binding
Lux releases a sphere of light that binds and deals damage to up to two enemy units.

**Infobulle** : Lux fires a ball of light, Rooting the first two enemies for {{ rootduration }} seconds and dealing {{ totaldamagett }} magic damage to each.{{ spellmodifierdescriptionappend }}

- **Coût** : 50
- **Portée** : 1175
- `TotalDamageTT` = 80 / 120 / 160 / 200 / 240 + 75% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `APRatio` 0.75 · `RootDuration` 2

### W · Prismatic Barrier
Lux throws her wand and bends the light around any friendly target it touches, protecting them from enemy damage.

**Infobulle** : Lux throws her wand, granting {{ totalshieldtt }} Shield for {{ shieldduration }} seconds to allies it passes through. Then it returns, granting the same Shield on its return.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1150
- `TotalShieldTT` = 40 / 55 / 70 / 85 / 100 + 40% AP
- Valeurs : `BaseShieldAmount` 40 / 55 / 70 / 85 / 100 · `APRatio` 0.4 · `ShieldDuration` 2.5

### E · Lucent Singularity
Fires an anomaly of twisted light to an area, which slows nearby enemies. Lux can detonate it to damage enemies in the area of effect.

**Infobulle** : Lux creates a light zone that Slows by {{ slowpercent }}% and reveals the area. After {{ slowzoneduration }} seconds or on Recasting this Ability, it detonates, dealing {{ totaldamagett }} magic damage and Slowing for an additional {{ slowlingerduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 1100
- `TotalDamageTT` = 65 / 115 / 165 / 215 / 265 + 80% AP
- `{ee9714e4}` = 25 / 30 / 35 / 40 / 45
- Valeurs : `VisionRadius` 650 · `SlowLingerDuration` 1 · `SlowPercent` 25 / 30 / 35 / 40 / 45 · `SlowZoneDuration` 5 · `BaseDamage` 65 / 115 / 165 / 215 / 265

### R · Final Spark
After gathering energy, Lux fires a beam of light that deals damage to all targets in the area. In addition, triggers Lux's passive ability and refreshes the Illumination debuff duration.

**Infobulle** : Lux fires a dazzling ray of light, dealing {{ totaldamage }} magic damage to all enemies in a line.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 60 / 50 / 40 s
- **Coût** : 100
- **Portée** : 3340
- `TotalDamage` = 300 / 400 / 500 + 120% AP
- Valeurs : `Damage` 300 / 400 / 500 · `ResetPercent` 0.3 / 0.4 / 0.5 · `ResetAssistWindow` 1.75

## Builds observés (haut niveau)
Source : 224 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 102 parties · 37% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 43 | 42% | 37% |
| 1er objet : [[Shurelya's Battlesong]] | 24 | 24% | 42% |
| 1er objet : [[Malignance]] | 14 | 14% | 50% |
| Core : [[Luden's Echo]] → [[Malignance]] → [[Stormsurge]] | 3 | 3% | 33% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 2 | 2% | 0% |
| Core : [[Luden's Echo]] → [[Cryptbloom]] → [[Stormsurge]] | 2 | 2% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 42 | 41% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 33 | 32% | 30% |
| Bottes : [[Boots of Swiftness]] | 8 | 8% | 62% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 58 | 57% | 41% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 14 | 14% | 36% |
| Sorts : Flash + Heal | 81 | 79% | 36% |
| Sorts : Flash + Ignite | 14 | 14% | 36% |
| Compétences : E>Q>W (EQWEEREQEQRQQW) | 73 | 72% | 41% |
| Compétences : E>W>Q (EQWEEREWEWRWWQQR) | 14 | 14% | 36% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 20 | 20% | 30% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 12 | 12% | 25% |

**Objets les plus achetés** : [[Luden's Echo]] 45% (39% V) · [[Stormsurge]] 37% (24% V) · [[Shurelya's Battlesong]] 24% (44% V) · [[Malignance]] 21% (57% V) · [[Shadowflame]] 11% (46% V) · [[Zhonya's Hourglass]] 8% (50% V) · [[Mikael's Blessing]] 7% (29% V) · [[Rabadon's Deathcap]] 7% (43% V) · [[Imperial Mandate]] 6% (33% V) · [[Horizon Focus]] 6% (50% V) · [[Redemption]] 3% (67% V) · [[Banshee's Veil]] 3% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shurelya's Battlesong]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 38% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Nautilus]] 43% (7) · [[Blitzcrank]] 29% (7) · [[Seraphine]] 33% (6) · [[Karma]] 33% (6) · [[Lulu]] 0% (5) · [[Alistar]] 20% (5) · [[Janna]] 40% (5) · [[Yuumi]] 75% (4) · [[Taric]] 25% (4) · [[Tahm Kench]] 25% (4)

### Mid : 85 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 46 | 54% | 46% |
| 1er objet : [[Luden's Echo]] | 35 | 41% | 63% |
| 1er objet : [[Stormsurge]] | 3 | 4% | 67% |
| Core : [[Luden's Echo]] → [[Shadowflame]] → [[Stormsurge]] | 6 | 7% | 67% |
| Core : [[Malignance]] → [[Shadowflame]] → [[Stormsurge]] | 5 | 6% | 80% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Stormsurge]] | 4 | 5% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 69 | 81% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 9% | 88% |
| Bottes : [[Mercury's Treads]] | 3 | 4% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 46 | 54% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 37 | 44% | 54% |
| Sorts : Flash + Teleport | 36 | 42% | 53% |
| Sorts : Flash + Barrier | 26 | 31% | 46% |
| Compétences : E>Q>W (EQWEEREQEQRQQWWR) | 83 | 98% | 54% |
| Compétences : Q>E>W (EQWEERQQQQRE) | 1 | 1% | 0% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 19 | 22% | 63% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 7% | 50% |

**Objets les plus achetés** : [[Stormsurge]] 58% (59% V) · [[Malignance]] 55% (47% V) · [[Luden's Echo]] 41% (63% V) · [[Shadowflame]] 29% (72% V) · [[Rabadon's Deathcap]] 13% (46% V) · [[Horizon Focus]] 11% (33% V) · [[Void Staff]] 8% (43% V) · [[Zhonya's Hourglass]] 6% (80% V) · [[Cryptbloom]] 4% (33% V) · [[Banshee's Veil]] 4% (33% V) · [[Hextech Rocketbelt]] 4% (67% V) · [[Imperial Mandate]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Horizon Focus]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×6.5 plus souvent
- [[Rabadon's Deathcap]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 25% V, ×2.2 plus souvent
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 17 parties, 82% V, ×2.1 plus souvent
- [[Shadowflame]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 76% V, ×1.7 plus souvent

**Face à (même poste)** : [[Zed]] 83% (6) · [[Twisted Fate]] 40% (5) · [[Syndra]] 80% (5) · [[Locke]] 40% (5) · [[Ekko]] 25% (4) · [[Viktor]] 33% (3) · [[Vex]] 33% (3) · [[Orianna]] 67% (3) · [[Jayce]] 67% (3) · [[Yasuo]] 67% (3)

### ADC : 37 parties · 38% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 30 | 81% | 40% |
| 1er objet : [[Luden's Echo]] | 5 | 14% | 20% |
| 1er objet : [[Stormsurge]] | 2 | 5% | 50% |
| Core : [[Malignance]] → [[Shadowflame]] → [[Stormsurge]] | 7 | 19% | 57% |
| Core : [[Malignance]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 4 | 11% | 50% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Stormsurge]] | 3 | 8% | 33% |
| Bottes : [[Sorcerer's Shoes]] | 33 | 89% | 39% |
| Bottes : [[Plated Steelcaps]] | 2 | 5% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 3% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 21 | 57% | 33% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 14 | 38% | 43% |
| Sorts : Flash + Teleport | 22 | 60% | 32% |
| Sorts : Exhaust + Flash | 8 | 22% | 50% |
| Compétences : E>Q>W (EQWEEREQEQRQQW) | 37 | 100% | 38% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Adaptive Force, Adaptive Force, Health | 2 | 5% | 0% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health | 2 | 5% | 50% |

**Objets les plus achetés** : [[Malignance]] 86% (41% V) · [[Stormsurge]] 68% (48% V) · [[Shadowflame]] 40% (40% V) · [[Rabadon's Deathcap]] 32% (25% V) · [[Zhonya's Hourglass]] 16% (17% V) · [[Void Staff]] 16% (33% V) · [[Luden's Echo]] 14% (20% V) · [[Horizon Focus]] 11% (0% V) · [[Cryptbloom]] 5% (0% V) · [[Staff of Flowing Water]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shadowflame]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 20% V, ×1.9 plus souvent
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V, ×1.5 plus souvent

**Face à (même poste)** : [[Jhin]] 20% (5) · [[Kai'Sa]] 67% (3) · [[Sivir]] 33% (3) · [[Ezreal]] 0% (3)

## Conseils
**Avec :**
- Lux has great zone control abilities. Try to set up Lucent Singularity to prevent an enemy's advance or escape.
- If you have trouble landing Prismatic Barrier, remember that it returns to you after it reaches max range. Try positioning yourself to hit your allies with its return trip.
- Lucent Singularity is a great scouting tool. Try throwing it into brush before walking into it to check for ambushes.

**Contre :**
- Lux has powerful zone control abilities. Try to spread out and attack from different directions so she cannot lock down a specific area.
- When retreating with low health, be prepared to dodge Lux's Final Spark, a red targeting beam fires prior to the main beam, so try to move to the side if possible.
