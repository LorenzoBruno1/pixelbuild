---
type: champion
id: TwistedFate
key: 4
patch: "16.23.1"
classes: [Mage, Marksman]
profile: [AP, HeavyCC]
resource: Mana
attack: 6
defense: 2
magic: 6
difficulty: 9
---
# Twisted Fate, the Card Master

Classes : [[Mage]] · [[Marksman]]

## Profil mesuré en partie
Mesuré sur 552 apparitions : **84% de dégâts magiques**, soins 162/min, contrôle 1.4 s/min, encaisse 1265/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 604 | 108 |
| Régén PV | 5.5 | 0.6 |
| Mana | 333 | 39 |
| Régén ressource | 8 | 0.8 |
| Armure | 24 | 4.35 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Loaded Dice
Upon killing a unit, Twisted Fate rolls his 'lucky' dice receiving 1 to 6 bonus gold.

- **Portée** : 0
- Valeurs : `GoldRatioMinCherry` 0.02 · `GoldRatioMaxCherry` 0.08 · `GameModeInteger` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Wild Cards
Twisted Fate throws three cards, dealing damage to each enemy unit they pass through.

**Infobulle** : Twisted Fate throws three cards that deal {{ totaldamage }} magic damage each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.75 / 5.5 / 5.25 / 5 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 10000
- `TotalDamage` = 60 / 105 / 150 / 195 / 240 + 50% bonus AD + 85% AP
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `APRatio` 0.85 · `BonusADRatio` 0.5

### W · Pick a Card
Twisted Fate chooses a magic card from his deck, and uses that for his next attack, causing bonus effects.

**Infobulle** : Twisted Fate begins shuffling his deck, allowing him to Recast to lock in one of three cards and enhance his next Attack.
The Blue Card deals {{ bluedamage }} magic damage and restores {{ e6 }} Mana.The Red Card deals {{ reddamage }} to nearby enemies and Slows by {{ e2 }}% for 2.5 seconds.The Gold Card deals {{ golddamage }} and Stuns for {{ e3 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 200
- `BlueDamage` = 40 / 60 / 80 / 100 / 120 + 100% AD + 100% AP + StatBySubPart
- `RedDamage` = 30 / 45 / 60 / 75 / 90 + 100% AD + 70% AP + StatBySubPart
- `GoldDamage` = 15 / 22.5 / 30 / 37.5 / 45 + 100% AD + 50% AP + StatBySubPart
- Valeurs : `BlueBase` 40 / 60 / 80 / 100 / 120 · `RedBase` 30 / 45 / 60 / 75 / 90 · `GoldBase` 15 / 22.5 / 30 / 37.5 / 45 · `BlueCritMultiplier` 0.575 · `RedCritMultiplier` 0.35 · `GoldCritMultiplier` 0.25 · `ttBlueAP` 1 · `ttRedAP` 0.7 · `ttGoldAP` 0.5 · `ttAD` 1

### E · Stacked Deck
Every 4 attacks, Twisted Fate deals bonus damage. In addition, his Attack Speed is increased.

**Infobulle** : Passive: Twisted Fate gains {{ attackspeedbonus }}% Attack Speed and every 4th Attack deals an additional {{ bonusdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 0
- `BonusDamage` = 65 / 90 / 115 / 140 / 165 + 20% bonus AD + 40% AP
- Valeurs : `AttackSpeedBonus` 15 / 25 / 35 / 45 / 55 · `Damage` 65 / 90 / 115 / 140 / 165 · `APRatio` 0.4 · `BonusADRatio` 0.2 · `TowerEffectiveness` 0.5

### R · Destiny
Twisted Fate predicts the fortunes of his foes, revealing all enemy champions and enabling the use of Gate, which teleports Twisted Fate to any target location in 1.5 seconds.

**Infobulle** : Twisted Fate focuses on his cards, granting True Sight of all enemy champions on the map for {{ e1 }} seconds and allowing him to Recast.

Recast: Twisted Fate teleports up to {{ e4 }} units away.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 170 / 140 / 110 s
- **Coût** : 100
- **Portée** : 5500
- Valeurs : `RecastDuration` 6 / 8 / 10

## Builds observés (haut niveau)
Source : 318 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 276 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 213 | 77% | 55% |
| 1er objet : [[Hextech Rocketbelt]] | 28 | 10% | 71% |
| 1er objet : [[Luden's Echo]] | 16 | 6% | 62% |
| Core : [[Rod of Ages]] → [[Rapid Firecannon]] → [[Lich Bane]] | 135 | 49% | 57% |
| Core : [[Hextech Rocketbelt]] → [[Rapid Firecannon]] → [[Lich Bane]] | 13 | 5% | 85% |
| Core : [[Luden's Echo]] → [[Rapid Firecannon]] → [[Lich Bane]] | 7 | 2% | 71% |
| Bottes : [[Boots of Swiftness]] | 140 | 51% | 51% |
| Bottes : [[Mercury's Treads]] | 50 | 18% | 62% |
| Bottes : [[Ionian Boots of Lucidity]] | 46 | 17% | 65% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 120 | 44% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 118 | 43% | 55% |
| Sorts : Flash + Teleport | 164 | 59% | 55% |
| Sorts : Flash + Ignite | 60 | 22% | 50% |
| Compétences : Q>W>E (WEQQQRQWQWRWWEERE) | 254 | 92% | 57% |
| Compétences : W>Q>E (WEQQQRWWWWQRQEEE) | 14 | 5% | 43% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Move Speed, Health | 57 | 21% | 54% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Move Speed, Health | 21 | 8% | 57% |

**Objets les plus achetés** : [[Lich Bane]] 82% (56% V) · [[Rod of Ages]] 77% (55% V) · [[Rapid Firecannon]] 64% (60% V) · [[Zhonya's Hourglass]] 18% (69% V) · [[Hextech Rocketbelt]] 14% (74% V) · [[Rabadon's Deathcap]] 7% (53% V) · [[Luden's Echo]] 6% (59% V) · [[Shurelya's Battlesong]] 5% (54% V) · [[Kraken Slayer]] 2% (50% V) · [[Void Staff]] 2% (33% V) · [[Yun Tal Wildarrows]] 2% (60% V) · [[Dead Man's Plate]] 2% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 28 parties, 54% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 29 parties, 69% V

**Face à (même poste)** : [[Akali]] 47% (15) · [[Yone]] 62% (13) · [[Syndra]] 38% (13) · [[Ahri]] 60% (10) · [[Galio]] 70% (10) · [[Zed]] 70% (10) · [[Orianna]] 50% (10) · [[Taliyah]] 40% (10) · [[Locke]] 89% (9) · [[LeBlanc]] 75% (8)

### Top : 26 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 20 | 77% | 60% |
| 1er objet : [[Hextech Rocketbelt]] | 2 | 8% | 100% |
| 1er objet : [[Yun Tal Wildarrows]] | 1 | 4% | 0% |
| Core : [[Kraken Slayer]] → [[Yun Tal Wildarrows]] → [[Rapid Firecannon]] | 3 | 12% | 100% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Phantom Dancer]] | 1 | 4% | 0% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[The Collector]] | 1 | 4% | 0% |
| Bottes : [[Boots of Swiftness]] | 10 | 38% | 70% |
| Bottes : [[Berserker's Greaves]] | 7 | 27% | 14% |
| Bottes : [[Plated Steelcaps]] | 5 | 19% | 80% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 9 | 35% | 44% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 8 | 31% | 50% |
| Sorts : Flash + Ghost | 15 | 58% | 40% |
| Sorts : Exhaust + Flash | 6 | 23% | 83% |
| Compétences : E>W>Q (WEEWEREWEWRWQQQRQ) | 22 | 85% | 59% |
| Compétences : Q>W>E (WEQQQRQWQWWWREE) | 4 | 15% | 50% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Nimbus Cloak]] · [[Celerity]] · Attack Speed, Move Speed, Health | 2 | 8% | 0% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Move Speed, Health | 2 | 8% | 100% |

**Objets les plus achetés** : [[Kraken Slayer]] 77% (60% V) · [[Rapid Firecannon]] 58% (67% V) · [[Yun Tal Wildarrows]] 42% (64% V) · [[Terminus]] 12% (100% V) · [[Guinsoo's Rageblade]] 12% (100% V) · [[Lich Bane]] 12% (33% V) · [[Hextech Rocketbelt]] 8% (100% V) · [[Lord Dominik's Regards]] 8% (0% V) · [[Phantom Dancer]] 4% (0% V) · [[Infinity Edge]] 4% (0% V) · [[Shurelya's Battlesong]] 4% (100% V) · [[The Collector]] 4% (0% V)

### ADC : 16 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 12 | 75% | 42% |
| 1er objet : [[Yun Tal Wildarrows]] | 1 | 6% | 100% |
| 1er objet : [[Hexoptics C44]] | 1 | 6% | 100% |
| Core : [[Kraken Slayer]] → [[Yun Tal Wildarrows]] → [[Guinsoo's Rageblade]] | 7 | 44% | 57% |
| Core : [[Kraken Slayer]] → [[Yun Tal Wildarrows]] → [[Rapid Firecannon]] | 2 | 12% | 0% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Rapid Firecannon]] | 1 | 6% | 100% |
| Bottes : [[Gluttonous Greaves]] | 9 | 56% | 56% |
| Bottes : [[Boots of Swiftness]] | 4 | 25% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 1 | 6% | 0% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 9 | 56% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 25% | 0% |
| Sorts : Flash + Barrier | 8 | 50% | 62% |
| Sorts : Exhaust + Flash | 3 | 19% | 33% |
| Compétences : E>W>Q (WEEWEREWEWWRQQQQ) | 12 | 75% | 58% |
| Compétences : W>E>Q (WEWEWRWEWEERQQQQRQ) | 2 | 12% | 0% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 7 | 44% | 57% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 12% | 0% |

**Objets les plus achetés** : [[Kraken Slayer]] 75% (42% V) · [[Yun Tal Wildarrows]] 75% (50% V) · [[Rapid Firecannon]] 62% (50% V) · [[Infinity Edge]] 44% (43% V) · [[Guinsoo's Rageblade]] 44% (57% V) · [[Terminus]] 31% (60% V) · [[Lord Dominik's Regards]] 12% (100% V) · [[Hexoptics C44]] 12% (100% V) · [[Mortal Reminder]] 6% (0% V) · [[Bloodthirster]] 6% (100% V) · [[Rod of Ages]] 6% (100% V) · [[Lich Bane]] 6% (100% V)

## Conseils
**Avec :**
- Coordinate with your allies for the best time to use Destiny to ambush enemies.
- Stealth characters often escape a battle with very low hit points. Take advantage of Destiny's ability to reveal stealthed units to finish them off.
- Twisted Fate is viable as an Attack Damage or Ability Power character, letting him fit on many different team compositions.

**Contre :**
- Focus on dodging Wild Cards early when your champion doesn't have the hit points to afford getting hit.
- If you have low Health, use Destiny as an indicator to run to safety. It will give you a head start in escaping any possible ganks.
