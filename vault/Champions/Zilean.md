---
type: champion
id: Zilean
key: 26
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 5
magic: 8
difficulty: 6
---
# Zilean, the Chronokeeper

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 262 apparitions : **85% de dégâts magiques**, soins 402/min, contrôle 1.0 s/min, encaisse 1160/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 574 | 96 |
| Régén PV | 5.5 | 0.5 |
| Mana | 452 | 50 |
| Régén ressource | 11.35 | 0.8 |
| Armure | 24 | 5 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.658 | 2.13% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Time In A Bottle
Zilean stores time as Experience and can grant it to his allies. When he has enough Experience to finish an ally's level up, he can right-click them to impart it. Zilean receives as much Experience as he gives.

- **Portée** : 825
- `{e359ec0d}` = ByCharLevelBreakpoints
- `TotalXP` = BuffCounterByCoefficient
- Valeurs : `PassiveCooldown` 120 · `GamemodeInteger` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Time Bomb
Tosses a bomb to target area that sticks to units that come near it (prioritizes Champions). It detonates after 3 seconds, dealing area of effect damage. If a Time Bomb is detonated early by another Time Bomb, it also stuns enemies.

**Infobulle** : Zilean tosses a time-delayed bomb that sticks to the first unit which comes within a small area around it. After {{ fuseduration }} seconds it detonates, dealing {{ totaldamage }} magic damage.

Placing a second bomb on a unit that already has one detonates the first bomb immediately and Stuns enemies in the blast for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 900
- `TotalDamage` = 75 / 115 / 165 / 230 / 300 + 90% AP
- Valeurs : `BombBaseDamage` 75 / 115 / 165 / 230 / 300 · `APRatio` 0.9 · `StunDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `FuseDuration` 3

### W · Rewind
Zilean can prepare himself for future confrontations, reducing the cooldowns of his other basic abilities.

**Infobulle** : Zilean turns time, reducing his other basic Ability Cooldowns by {{ cooldownreduction }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- **Coût** : 35
- **Portée** : 600
- Valeurs : `CooldownReduction` 10 · `ManaCost` 35

### E · Time Warp
Zilean bends time around any unit, decreasing an enemy's Move Speed or increasing an ally's Move Speed for a short time.

**Infobulle** : Zilean Slows an enemy champion by {{ speedamount }}% or grants an allied champion {{ speedamount }}% Move Speed for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 50
- **Portée** : 550
- Valeurs : `Duration` 2.5 · `SpeedAmount` 40 / 55 / 70 / 85 / 99

### R · Chronoshift
Zilean places a protective time rune on an allied champion, teleporting the champion back in time if they take lethal damage.

**Infobulle** : Zilean grants a protective time rune to an allied champion for {{ rduration }} seconds. If the target would die, the rune rewinds their timeline, putting them into Stasis for {{ revivestateduration }} seconds, then reviving them and restoring {{ rtotalheal }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Coût** : 125 / 150 / 175
- **Portée** : 900
- `RTotalHeal` = 600 / 850 / 1100 + 200% AP
- Valeurs : `RBaseHeal` 600 / 850 / 1100 · `RDuration` 5 · `APRatio` 2 · `ReviveStateDuration` 3

## Builds observés (haut niveau)
Source : 137 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 95 parties · 41% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Shurelya's Battlesong]] | 38 | 40% | 45% |
| 1er objet : [[Locket of the Iron Solari]] | 25 | 26% | 40% |
| 1er objet : [[Mikael's Blessing]] | 9 | 10% | 33% |
| Core : [[Shurelya's Battlesong]] → [[Morellonomicon]] → [[Imperial Mandate]] | 1 | 1% | 0% |
| Core : [[Shurelya's Battlesong]] → [[Redemption]] → [[Knight's Vow]] | 1 | 1% | 100% |
| Core : [[Bandlepipes]] → [[Shurelya's Battlesong]] → [[Redemption]] | 1 | 1% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 80 | 84% | 41% |
| Bottes : [[Boots of Swiftness]] | 10 | 10% | 50% |
| Bottes : [[Mercury's Treads]] | 3 | 3% | 33% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 60 | 63% | 40% |
| Départ : [[Health Potion]] + [[Health Potion]] | 22 | 23% | 32% |
| Sorts : Flash + Heal | 72 | 76% | 39% |
| Sorts : Exhaust + Flash | 17 | 18% | 65% |
| Compétences : E>W>Q (QWEEEREWEWRWW) | 37 | 39% | 46% |
| Compétences : E>Q>W (QWEEEREQEQQRQ) | 32 | 34% | 44% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Waterwalking]] / [[Cheap Shot]] · [[Relentless Hunter]] · Ability Haste, Adaptive Force, Health Scaling | 8 | 8% | 62% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Triple Tonic]] · [[Magical Footwear]] · Ability Haste, Adaptive Force, Health | 6 | 6% | 33% |

**Objets les plus achetés** : [[Shurelya's Battlesong]] 50% (46% V) · [[Locket of the Iron Solari]] 37% (37% V) · [[Mikael's Blessing]] 28% (41% V) · [[Knight's Vow]] 21% (50% V) · [[Bandlepipes]] 21% (40% V) · [[Imperial Mandate]] 12% (27% V) · [[Redemption]] 7% (29% V) · [[Archangel's Staff]] 6% (50% V) · [[Cosmic Drive]] 4% (50% V) · [[Frozen Heart]] 3% (0% V) · [[Zhonya's Hourglass]] 3% (67% V) · [[Morellonomicon]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mikael's Blessing]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 50% V, ×2.0 plus souvent

**Face à (même poste)** : [[Lulu]] 27% (11) · [[Nami]] 57% (7) · [[Nautilus]] 50% (6) · [[Sona]] 20% (5) · [[Milio]] 0% (5) · [[Karma]] 100% (5) · [[Sylas]] 50% (4) · [[Soraka]] 75% (4) · [[Bard]] 25% (4) · [[Alistar]] 33% (3)

### Mid : 24 parties · 38% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Archangel's Staff]] | 20 | 83% | 40% |
| 1er objet : [[Luden's Echo]] | 1 | 4% | 100% |
| 1er objet : [[Kaenic Rookern]] | 1 | 4% | 0% |
| Core : [[Archangel's Staff]] → [[Horizon Focus]] → [[Cosmic Drive]] | 1 | 4% | 100% |
| Core : [[Archangel's Staff]] → [[Imperial Mandate]] → [[Horizon Focus]] | 1 | 4% | 0% |
| Core : [[Archangel's Staff]] → [[Bandlepipes]] → [[Morellonomicon]] | 1 | 4% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 23 | 96% | 35% |
| Bottes : [[Boots of Swiftness]] | 1 | 4% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 15 | 62% | 27% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 38% | 56% |
| Sorts : Flash + Teleport | 16 | 67% | 50% |
| Sorts : Exhaust + Flash | 3 | 12% | 0% |
| Compétences : Q>E>W (QWEQQRQEQEREEW) | 14 | 58% | 43% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 10 | 42% | 30% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Revitalize]] · Attack Speed, Adaptive Force, Health | 1 | 4% | 100% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 1 | 4% | 100% |

**Objets les plus achetés** : [[Archangel's Staff]] 83% (40% V) · [[Cosmic Drive]] 21% (80% V) · [[Horizon Focus]] 12% (33% V) · [[Locket of the Iron Solari]] 12% (33% V) · [[Luden's Echo]] 8% (100% V) · [[Mikael's Blessing]] 8% (50% V) · [[Bandlepipes]] 8% (50% V) · [[Hextech Rocketbelt]] 4% (100% V) · [[Kaenic Rookern]] 4% (0% V) · [[Imperial Mandate]] 4% (0% V) · [[Morellonomicon]] 4% (100% V) · [[Abyssal Mask]] 4% (0% V)

**Face à (même poste)** : [[Syndra]] 0% (3) · [[Yone]] 0% (3)

### Top : 18 parties · 72% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Archangel's Staff]] | 10 | 56% | 60% |
| 1er objet : [[Rod of Ages]] | 4 | 22% | 75% |
| 1er objet : [[Knight's Vow]] | 2 | 11% | 100% |
| Core : [[Rod of Ages]] → [[Shurelya's Battlesong]] → [[Archangel's Staff]] | 1 | 6% | 0% |
| Core : [[Archangel's Staff]] → [[Shurelya's Battlesong]] → [[Imperial Mandate]] | 1 | 6% | 0% |
| Core : [[Archangel's Staff]] → [[Imperial Mandate]] → [[Cosmic Drive]] | 1 | 6% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 17 | 94% | 71% |
| Bottes : [[Boots of Swiftness]] | 1 | 6% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 33% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 6 | 33% | 83% |
| Sorts : Flash + Teleport | 11 | 61% | 64% |
| Sorts : Exhaust + Flash | 4 | 22% | 100% |
| Compétences : Q>E>W (QWEQQRQEQEEREWWWRW) | 13 | 72% | 69% |
| Compétences : Q>W>E (QWEQQRQEQERWWWWR) | 3 | 17% | 67% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cosmic Insight]] · [[Triple Tonic]] · Ability Haste, Adaptive Force, Health Scaling | 3 | 17% | 100% |
| Runes : [[Glacial Augment]] · [[Cash Back]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Tenacity & Slow Resist | 3 | 17% | 67% |

**Objets les plus achetés** : [[Archangel's Staff]] 78% (64% V) · [[Shurelya's Battlesong]] 33% (67% V) · [[Knight's Vow]] 22% (75% V) · [[Rod of Ages]] 22% (75% V) · [[Imperial Mandate]] 17% (67% V) · [[Cosmic Drive]] 17% (67% V) · [[Frozen Heart]] 17% (100% V) · [[Mikael's Blessing]] 6% (100% V) · [[Redemption]] 6% (0% V) · [[Locket of the Iron Solari]] 6% (0% V) · [[Morellonomicon]] 6% (100% V) · [[Bandlepipes]] 6% (100% V)

## Conseils
**Avec :**
- You can combine the use of Time Bomb and Rewind to place two Time Bombs on a target quickly. Placing the second bomb will detonate the first and stun all nearby enemies.
- Time Warp is an effective way to enable allies to finish off enemies, or escape from a losing battle.
- Chronoshift is a powerful deterrent to attacking your carries, but casting Chronoshift too early in a fight can cause the enemy to switch targets too soon, making it less effective.

**Contre :**
- If you're able to match Zilean's speed, it can sometimes be beneficial to wait until his ultimate has faded before landing the killing blow.
- Zilean is fragile if a team focuses on him, but otherwise he's very difficult to kill. Commit to killing him as a team.
