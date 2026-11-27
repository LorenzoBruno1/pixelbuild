---
type: champion
id: Maokai
key: 57
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 8
magic: 6
difficulty: 3
---
# Maokai, the Twisted Treant

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 185 apparitions : **88% de dégâts magiques**, soins 387/min, contrôle 2.2 s/min, encaisse 2115/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 665 | 109 |
| Régén PV | 5 | 0.75 |
| Mana | 375 | 43 |
| Régén ressource | 6 | 0.6 |
| Armure | 35 | 5.2 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.8 | 2.125% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Sap Magic
Maokai's basic attack also heals him and deals additional damage on a moderate cooldown. Each time Maokai casts a spell or is struck by an enemy's spell, this cooldown is reduced.

- **Portée** : 0
- `PassiveCooldown` = 30→20 (niv. 1→18)
- `PassiveHealingTotal` = StatBySubPart
- Valeurs : `PassiveCooldownReduction` 4 · `PassiveHealthThreshold` 0.95 · `JungPassCooldownReduction` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bramble Smash
Maokai knocks back nearby enemies with a shockwave, dealing magic damage and slowing them.

**Infobulle** : Maokai smashes his fist into the ground, dealing {{ totaldamage }} plus {{ basepercenthealth*100 }}% max Health magic damage and briefly Slowing. Nearby enemies are also Knocked Back.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 40
- **Portée** : 600
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 50% AP
- `TotalPercentHealth` = 0.025 / 0.03 / 0.035 / 0.04 / 0.045
- Valeurs : `BaseDamage` 75 / 120 / 165 / 210 / 255 · `SlowAmount` 0.99 · `SlowDuration` 0.25 · `LolipopRadius` 325 · `KnockbackSpeed` 950 · `KnockbackDistance` 400 · `BasePercentHealth` 0.025 / 0.03 / 0.035 / 0.04 / 0.045 · `NonChampMax` 9999 · `BonusMonsterDamage` 150 / 160 / 170 / 180 / 190 · `APRatio` 0.5

### W · Twisted Advance
Maokai contorts into a mass of moving roots, becoming untargetable and dashing to the target. Upon arrival, he roots the target.

**Infobulle** : Maokai transforms into a moving mass of roots, becoming Untargetable and dashing to an enemy. Upon arrival, he Roots the enemy for {{ rootduration }} second(s) and deals {{ totaldamage }} magic damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 525
- `TotalDamage` = 60 / 85 / 110 / 135 / 160 + 40% AP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `RootDuration` 1 / 1.1 / 1.2 / 1.3 / 1.4 · `DashSpeed` 1300

### E · Sapling Toss
Maokai flings a sapling to the target area to stand guard. More effective in brush.

**Infobulle** : Maokai flings a sapling, which stands watch for {{ saplingduration }} seconds. Saplings chase nearby enemies, detonating on arrival to deal {{ totaldamage }} magic damage and Slow surrounding enemies by {{ slowamount*100 }}% for {{ slowduration }} seconds. Sap Magic's Cooldown is reduced by an additional 4 seconds if the sapling hits an enemy champion or epic monster.

If placed in brush, Saplings instead last for {{ empoweredsaplingduration }} seconds and cause a larger explosion, dealing {{ totalempowereddamage }} magic damage over {{ empowereddotduration }} seconds and Slowing enemies by {{ empoweredslowamount }}.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1100
- `EmpoweredSaplingDuration` = 30 + 1.5% bonus Current HP
- `TotalDamage` = 50 / 75 / 100 / 125 / 150 + BaseApRatio × AP + 5% bonus Current HP
- `TotalEmpoweredDamage` = 100 / 150 / 200 / 250 / 300 + 50% AP + 10% bonus Current HP
- `EmpoweredSlowAmount` = 0.45 + 0.01% AP + StatBySubPart
- `SaplingMoveSpeed` = ByCharLevelBreakpoints
- Valeurs : `SaplingDuration` 30 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `GrowthDuration` 0.5 · `SlowAmount` 0.45 · `SlowDuration` 2 · `EmpoweredDoTDuration` 2 · `EmpoweredBaseDamage` 100 / 150 / 200 / 250 / 300 · `SaplingDetectionRadius` 550 · `BaseEmpoweredSlowAmount` 0.45 · `MaxTraps` 25000 · `BaseAPRatio` 0.25 · `EmpoweredAPRatio` 0.5

### R · Nature's Grasp
Maokai summons a colossal wall of brambles and thorns that slowly advances forwards, damaging and rooting any enemies in the path.

**Infobulle** : Maokai summons a colossal wave of brambles and thorns, Rooting enemies for {{ minrootduration }} to {{ maxrootduration }} seconds, increasing with distance travelled, and dealing {{ totaldamage }} magic damage. Hitting a champion gives Maokai {{ movehaste*100 }}% Move Speed, decaying over {{ hasteduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 110 / 90 s
- **Coût** : 100
- **Portée** : 3000
- `TotalDamage` = 150 / 225 / 300 + 75% AP
- Valeurs : `MinRootDuration` 0.75 · `MaxRootDuration` 2.25 · `BaseDamage` 150 / 225 / 300 · `MoveHaste` 0.4 / 0.5 / 0.6 · `HasteDuration` 2 · `RootDuration` 0.6

## Builds observés (haut niveau)
Source : 113 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 66 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 33 | 50% | 64% |
| 1er objet : [[Bandlepipes]] | 10 | 15% | 50% |
| 1er objet : [[Knight's Vow]] | 9 | 14% | 44% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Knight's Vow]] | 3 | 4% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 2 | 3% | 50% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Abyssal Mask]] | 1 | 2% | 0% |
| Bottes : [[Boots of Swiftness]] | 42 | 64% | 60% |
| Bottes : [[Plated Steelcaps]] | 13 | 20% | 31% |
| Bottes : [[Mercury's Treads]] | 7 | 11% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 38 | 58% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] | 12 | 18% | 58% |
| Sorts : Flash + Ignite | 44 | 67% | 55% |
| Sorts : Flash + Heal | 16 | 24% | 62% |
| Compétences : Q>W>E (WQEQQRQWQWRW) | 53 | 80% | 58% |
| Compétences : Q>E>W (QWEQQRQWQWREEE) | 4 | 6% | 25% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Overgrowth]] / [[Legend Haste]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 9 | 14% | 56% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Health Scaling, Health Scaling | 8 | 12% | 75% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 64% (64% V) · [[Knight's Vow]] 41% (56% V) · [[Bandlepipes]] 33% (64% V) · [[Protoplasm Harness]] 15% (70% V) · [[Abyssal Mask]] 9% (50% V) · [[Mikael's Blessing]] 6% (25% V) · [[Liandry's Torment]] 4% (33% V) · [[Dead Man's Plate]] 4% (67% V) · [[Imperial Mandate]] 3% (50% V) · [[Zeke's Convergence]] 3% (50% V) · [[Thornmail]] 3% (50% V) · [[Frozen Heart]] 3% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Bandlepipes]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 67% V, ×2.0 plus souvent
- [[Knight's Vow]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 54% V, ×1.6 plus souvent
- [[Knight's Vow]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 67% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 33% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 38% V

**Face à (même poste)** : [[Alistar]] 20% (10) · [[Bard]] 50% (4) · [[Braum]] 50% (4) · [[Lulu]] 75% (4) · [[Rell]] 50% (4) · [[Rakan]] 25% (4) · [[Nami]] 67% (3) · [[Nautilus]] 100% (3)

### Top : 24 parties · 62% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Unending Despair]] | 6 | 25% | 67% |
| 1er objet : [[Sunfire Aegis]] | 6 | 25% | 67% |
| 1er objet : [[Hollow Radiance]] | 5 | 21% | 40% |
| Core : [[Sunfire Aegis]] → [[Spirit Visage]] → [[Randuin's Omen]] | 1 | 4% | 0% |
| Core : [[Unending Despair]] → [[Spirit Visage]] → [[Randuin's Omen]] | 1 | 4% | 100% |
| Core : [[Sunfire Aegis]] → [[Winter's Approach]] → [[Randuin's Omen]] | 1 | 4% | 100% |
| Bottes : [[Plated Steelcaps]] | 10 | 42% | 70% |
| Bottes : [[Mercury's Treads]] | 10 | 42% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 12% | 33% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 10 | 42% | 80% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 25% | 50% |
| Sorts : Flash + Teleport | 22 | 92% | 68% |
| Sorts : Flash + Ignite | 1 | 4% | 0% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEERE) | 23 | 96% | 61% |
| Compétences : Q>E>W (QWQEQRQEQEREEWWRW) | 1 | 4% | 100% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Overgrowth]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Health Scaling, Health Scaling | 3 | 12% | 67% |
| Runes : [[Grasp of the Undying]] · [[Font of Life]] · [[Second Wind]] · [[Revitalize]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Move Speed, Health Scaling | 2 | 8% | 0% |

**Objets les plus achetés** : [[Winter's Approach]] 62% (67% V) · [[Unending Despair]] 38% (67% V) · [[Sunfire Aegis]] 25% (67% V) · [[Hollow Radiance]] 25% (50% V) · [[Spirit Visage]] 21% (80% V) · [[Randuin's Omen]] 12% (67% V) · [[Frozen Heart]] 12% (33% V) · [[Knight's Vow]] 4% (0% V) · [[Kaenic Rookern]] 4% (100% V) · [[Abyssal Mask]] 4% (100% V) · [[Thornmail]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V

### Jungle : 23 parties · 61% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 22 | 96% | 59% |
| 1er objet : [[Sunfire Aegis]] | 1 | 4% | 100% |
| Core : [[Liandry's Torment]] → [[Unending Despair]] → [[Spirit Visage]] | 3 | 13% | 33% |
| Core : [[Liandry's Torment]] → [[Imperial Mandate]] → [[Bloodletter's Curse]] | 3 | 13% | 67% |
| Core : [[Liandry's Torment]] → [[Protoplasm Harness]] → [[Imperial Mandate]] | 2 | 9% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 48% | 73% |
| Bottes : [[Mercury's Treads]] | 5 | 22% | 40% |
| Bottes : [[Plated Steelcaps]] | 5 | 22% | 60% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 8 | 35% | 50% |
| Départ : [[Scorchclaw Pup]] | 6 | 26% | 50% |
| Sorts : Flash + Smite | 23 | 100% | 61% |
| Compétences : Q>E>W (QEWQQRQEQEEREW) | 18 | 78% | 61% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 5 | 22% | 60% |
| Runes : [[First Strike]] · [[Magical Footwear]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Ability Haste, Adaptive Force, Health Scaling | 5 | 22% | 40% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Overgrowth]] / [[Magical Footwear]] · [[Cosmic Insight]] · Ability Haste, Adaptive Force, Health Scaling | 2 | 9% | 100% |

**Objets les plus achetés** : [[Liandry's Torment]] 96% (59% V) · [[Imperial Mandate]] 48% (64% V) · [[Unending Despair]] 22% (60% V) · [[Spirit Visage]] 22% (40% V) · [[Protoplasm Harness]] 22% (60% V) · [[Bloodletter's Curse]] 22% (60% V) · [[Morellonomicon]] 9% (100% V) · [[Zeke's Convergence]] 9% (100% V) · [[Frozen Heart]] 4% (0% V) · [[Randuin's Omen]] 4% (0% V) · [[Thornmail]] 4% (0% V) · [[Rabadon's Deathcap]] 4% (100% V)

**Face à (même poste)** : [[Lee Sin]] 60% (5)

## Conseils
**Avec :**
- Saplings can be tossed into brush for empowered effect - but don't stack well.
- Try looking for flanks or other situations where Nature's Grasp is unavoidable or takes enemies by surprise.
- Maokai's passive makes him extremely durable against focus fire from spells - so long as he can still basic attack something.

**Contre :**
- Saplings will chase the first enemy that gets too close, but detonate after a few seconds or if they collide with other enemies. Be especially careful around brush sapling, as they are much more dangerous.
- The cooldown on Maokai's self healing is heavily gated on how many time you hit him with spells. Careful about wasting abilities on him.
- Maokai will avoid taking damage while he's using Twisted Advance, so don't waste your spells.
