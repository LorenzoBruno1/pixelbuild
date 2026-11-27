---
type: champion
id: Brand
key: 63
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 2
magic: 9
difficulty: 4
---
# Brand, the Burning Vengeance

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 192 apparitions : **95% de dégâts magiques**, soins 122/min, contrôle 1.3 s/min, encaisse 1216/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 105 |
| Régén PV | 5.5 | 0.55 |
| Mana | 469 | 21 |
| Régén ressource | 11 | 0.6 |
| Armure | 24 | 4.2 |
| RM | 30 | 1.3 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.681 | 2% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Blaze
Brand's spells light his targets ablaze, dealing damage over 4 seconds, stacking up to 3 times. If Brand kills an enemy while it is ablaze he regains mana. When Blaze reaches max stacks on a Champion or large monster, it becomes unstable. It detonates in 2 seconds, applying spell effects and dealing massive damage in an area around the victim.

- **Portée** : 0
- `ManaRestore` = ByCharLevelBreakpoints
- `ExplosionDamage` = 6→12 (niv. 1→18) + 2% AP
- `{4124b2bf}` = ProductOfSubParts
- `{afbf404a}` = ProductOfSubParts
- `JungleMonsterExplosionFlatCap` = ByCharLevelBreakpoints
- Valeurs : `MonsterMod` 270 · `PercentHealthDamage` 2 · `EpicMonsterDPSCap` 80 · `JungleMonsterDPSCap` 50 · `ManaRestoration` 20

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sear
Brand launches a ball of fire forward that deals magic damage. If the target is ablaze, Sear will stun the target.

**Infobulle** : Brand launches a fireball that deals {{ totaldamage }} magic damage to the first enemy hit.

If the target is Ablaze, they will be Stunned for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 70
- **Portée** : 1050
- `TotalDamage` = 70 / 100 / 130 / 160 / 190 + 65% AP
- Valeurs : `StunDuration` 1.75 · `SpellBaseDamage` 70 / 100 / 130 / 160 / 190

### W · Pillar of Flame
After a short delay, Brand creates a Pillar of Flame at a target area, dealing magic damage to enemy units within the area. Units that are ablaze take an additional 25% damage.

**Infobulle** : Brand creates a pillar of pure fire, dealing {{ totaldamage }} magic damage.

Units that are Ablaze take {{ empowereddamage }} damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 900
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 70% AP
- Valeurs : `APRatio` 0.7 · `BaseDamage` 75 / 120 / 165 / 210 / 255 · `PDamageBonus` 0.25

### E · Conflagration
Brand conjures a powerful blast at his target that spreads to nearby enemies, dealing magic damage. If the target is ablaze, Conflagration's spread is doubled.

**Infobulle** : Brand conjures a powerful blast at his target, dealing {{ edamagecalc }} magic damage to surrounding units.

If the target is Ablaze, the spread range is doubled.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 625
- `EDamageCalc` = 55 / 80 / 105 / 130 / 155 + 60% AP
- Valeurs : `BaseDamage` 55 / 80 / 105 / 130 / 155 · `APRatio` 0.6

### R · Pyroclasm
Brand unleashes a devastating torrent of fire that bounces up to 5 times off of Brand and nearby enemies, dealing magic damage to enemies each time bounce. Bounces prioritize stacking Blaze to max on Champions. If a target is ablaze, Pyroclasm will briefly slow them.

**Infobulle** : Brand unleashes a devastating torrent of fire that can bounce to Brand or another enemy up to 5 times, dealing {{ totaldamage }} magic damage to enemies each bounce. Bounces prioritize stacking Blaze to max on champions.

If the target is Ablaze, they are briefly Slowed by {{ slowamount }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 750
- `TotalDamage` = 100 / 175 / 250 + 30% AP
- Valeurs : `BaseDamage` 100 / 175 / 250 · `SlowAmount` 30 / 45 / 60 · `SlowDuration` 0.25 · `APRatio` 0.3

## Builds observés (haut niveau)
Source : 110 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 62 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 44 | 71% | 48% |
| 1er objet : [[Liandry's Torment]] | 12 | 19% | 58% |
| 1er objet : [[Blackfire Torch]] | 6 | 10% | 50% |
| Core : [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 8 | 13% | 38% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 3 | 5% | 33% |
| Core : [[Rylai's Crystal Scepter]] → [[Blackfire Torch]] → [[Liandry's Torment]] | 2 | 3% | 100% |
| Bottes : [[Boots of Swiftness]] | 23 | 37% | 70% |
| Bottes : [[Sorcerer's Shoes]] | 17 | 27% | 41% |
| Bottes : [[Ionian Boots of Lucidity]] | 10 | 16% | 30% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 45 | 73% | 49% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 14 | 23% | 50% |
| Sorts : Flash + Teleport | 40 | 64% | 52% |
| Sorts : Flash + Ignite | 15 | 24% | 33% |
| Compétences : E>W>Q (EQWEEREWEWRWWQQ) | 44 | 71% | 50% |
| Compétences : W>E>Q (WEQWWRWEWEREEQQR) | 11 | 18% | 55% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Absolute Focus]] · [[Scorch]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 7 | 11% | 43% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Absolute Focus]] · [[Scorch]] / [[Unflinching]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 7 | 11% | 71% |

**Objets les plus achetés** : [[Liandry's Torment]] 87% (56% V) · [[Rylai's Crystal Scepter]] 86% (49% V) · [[Blackfire Torch]] 16% (50% V) · [[Zhonya's Hourglass]] 14% (33% V) · [[Shadowflame]] 8% (60% V) · [[Hextech Rocketbelt]] 3% (100% V) · [[Void Staff]] 2% (0% V) · [[Archangel's Staff]] 2% (100% V) · [[Bloodletter's Curse]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 38% V
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 38% V
- [[Boots of Swiftness]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 69% V
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 27% V

**Face à (même poste)** : [[Locke]] 62% (8) · [[Syndra]] 75% (4) · [[Taliyah]] 75% (4) · [[Viktor]] 33% (3) · [[Yasuo]] 33% (3) · [[Akali]] 33% (3) · [[Katarina]] 33% (3) · [[Galio]] 33% (3)

### Support : 26 parties · 62% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 22 | 85% | 64% |
| 1er objet : [[Liandry's Torment]] | 2 | 8% | 50% |
| 1er objet : [[Blackfire Torch]] | 2 | 8% | 50% |
| Core : [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] → [[Bloodletter's Curse]] | 2 | 8% | 100% |
| Core : [[Rylai's Crystal Scepter]] → [[Infinity Edge]] → [[Zhonya's Hourglass]] | 1 | 4% | 0% |
| Core : [[Blackfire Torch]] → [[Void Staff]] → [[Liandry's Torment]] | 1 | 4% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 13 | 50% | 69% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 19% | 40% |
| Bottes : [[Boots of Swiftness]] | 5 | 19% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 50% | 38% |
| Départ : [[Health Potion]] + [[Health Potion]] | 6 | 23% | 100% |
| Sorts : Flash + Ignite | 14 | 54% | 64% |
| Sorts : Flash + Heal | 7 | 27% | 71% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEE) | 15 | 58% | 47% |
| Compétences : W>E>Q (QEWWWRWEWEREE) | 8 | 31% | 75% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 35% | 44% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 2 | 8% | 50% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 88% (61% V) · [[Liandry's Torment]] 65% (71% V) · [[Zhonya's Hourglass]] 19% (20% V) · [[Blackfire Torch]] 12% (33% V) · [[Bloodletter's Curse]] 8% (100% V) · [[Infinity Edge]] 4% (0% V) · [[Void Staff]] 4% (100% V) · [[Morellonomicon]] 4% (100% V) · [[Malignance]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 82% V, ×1.6 plus souvent
- [[Sorcerer's Shoes]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 78% V

**Face à (même poste)** : [[Blitzcrank]] 67% (3) · [[Leona]] 100% (3) · [[Nami]] 67% (3) · [[Janna]] 67% (3)

### Jungle : 12 parties · 33% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 11 | 92% | 36% |
| 1er objet : [[Blackfire Torch]] | 1 | 8% | 0% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Bloodletter's Curse]] | 2 | 17% | 50% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 2 | 17% | 50% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Void Staff]] | 1 | 8% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 7 | 58% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 25% | 0% |
| Bottes : [[Boots of Swiftness]] | 2 | 17% | 50% |
| Départ : [[Scorchclaw Pup]] | 5 | 42% | 40% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 33% | 25% |
| Sorts : Flash + Smite | 12 | 100% | 33% |
| Compétences : W>Q>E (QWEWWRWQWQRQQ) | 5 | 42% | 40% |
| Compétences : E>W>Q (WQEEEREWEWRWWQQRQ) | 5 | 42% | 40% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Cosmic Insight]] · [[Magical Footwear]] · Ability Haste, Move Speed, Health Scaling | 1 | 8% | 100% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cash Back]] · [[Triple Tonic]] · Ability Haste, Move Speed, Health Scaling | 1 | 8% | 100% |

**Objets les plus achetés** : [[Liandry's Torment]] 92% (36% V) · [[Rylai's Crystal Scepter]] 83% (40% V) · [[Bloodletter's Curse]] 25% (33% V) · [[Zhonya's Hourglass]] 25% (33% V) · [[Void Staff]] 17% (50% V) · [[Hextech Rocketbelt]] 8% (100% V) · [[Blackfire Torch]] 8% (0% V) · [[Shadowflame]] 8% (0% V)

### ADC : 10 parties · 70% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 6 | 60% | 50% |
| 1er objet : [[Blackfire Torch]] | 3 | 30% | 100% |
| 1er objet : [[Rylai's Crystal Scepter]] | 1 | 10% | 100% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 2 | 20% | 100% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Void Staff]] | 1 | 10% | 100% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Hextech Rocketbelt]] | 1 | 10% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 8 | 80% | 62% |
| Bottes : [[Boots of Swiftness]] | 1 | 10% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 70% | 71% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 3 | 30% | 67% |
| Sorts : Flash + Teleport | 5 | 50% | 80% |
| Sorts : Exhaust + Flash | 3 | 30% | 67% |
| Compétences : W>E>Q (WEQWWRWEWEREE) | 5 | 50% | 60% |
| Compétences : E>W>Q (WEQEEREWEWRWWQ) | 3 | 30% | 67% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 20% | 0% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health | 1 | 10% | 100% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 100% (70% V) · [[Liandry's Torment]] 90% (67% V) · [[Blackfire Torch]] 30% (100% V) · [[Hextech Rocketbelt]] 30% (67% V) · [[Void Staff]] 20% (100% V) · [[Zhonya's Hourglass]] 20% (100% V) · [[Rabadon's Deathcap]] 10% (100% V)

## Conseils
**Avec :**
- You can deter enemies from standing near their minions by setting them ablaze, due to Conflagration.
- You can use Brand's abilities in a variety of combinations to maximize his damage in different situations.
- Pyroclasm bounces randomly between enemies, so try to cast it on a small group of enemies if you want to hit the same target multiple times.

**Contre :**
- Brand must land an ability before his combo is able to get started. Dodging his Sear or Pillar of Flame will disrupt his rhythm.
- Try to move away from allies when you see Pyroclasm being cast. The initial missile speed is slow, which should give your team time to react.
- Brand's passive allows him to excel against teams that cluster together. Be sure to split up against him.
