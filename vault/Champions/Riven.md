---
type: champion
id: Riven
key: 92
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: None
attack: 8
defense: 5
magic: 1
difficulty: 8
---
# Riven, the Exile

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 334 apparitions : **0% de dégâts magiques**, soins 228/min, contrôle 1.0 s/min, encaisse 2021/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 100 |
| Régén PV | 8.5 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.4 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Runic Blade
Riven's abilities charge her blade, and her basic attacks expend charges to deal an additional damage.

- **Portée** : 0
- `TotalDamage` = StatBySubPart
- Valeurs : `Charges` 3 · `TowerRatio` 0.5 · `MonsterBonusDamage` 50

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Broken Wings
Riven lashes out in a series of strikes. This ability can be reactivated three times in a short time frame with the third hit knocking back nearby enemies.

**Infobulle** : Riven dashes forward, dealing {{ firstslashdamage }} physical damage. She can Recast this Ability twice. The first Recast is the same as the original, but the second has a different effect:

Recast: Riven leaps forward and slams, dealing {{ firstslashdamage }} physical damage and Knocks Up nearby enemies for 0.75 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 s
- **Portée** : 275
- `FirstSlashDamage` = 45 / 75 / 105 / 135 / 165 + 60% / 65% / 70% / 75% / 80% bonus AD
- Valeurs : `BaseDamage` 45 / 75 / 105 / 135 / 165 · `ADRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8

### W · Ki Burst
Riven emits a Ki Burst, damaging and stunning nearby enemies.

**Infobulle** : Riven's sword emits a burst of runic energy, dealing {{ totaldamage }} physical damage and Stunning for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 260
- `TotalDamage` = 65 / 95 / 125 / 155 / 185 + 100% bonus AD
- Valeurs : `StunDuration` 0.75 · `BaseDamage` 65 / 95 / 125 / 155 / 185

### E · Valor
Riven steps forward a short distance and blocks incoming damage.

**Infobulle** : Riven quickly dashes and gains {{ totalshield }} Shield for 1.5 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Portée** : 250
- `TotalShield` = 70 / 95 / 120 / 145 / 170 + 110% bonus AD
- Valeurs : `ShieldAmount` 70 / 95 / 120 / 145 / 170 · `BaseShieldAmount` 70 / 95 / 120 / 145 / 170 · `ShieldDuration` 1.5

### R · Blade of the Exile
Riven empowers her keepsake weapon with energy, and gains Attack Damage and Range. During this time, she also gains the ability to use Wind Slash, a powerful ranged attack, once.

**Infobulle** : Riven's weapon surges with spiritual energy, granting her {{ bonusad }} Attack Damage and increased range on damaging Abilities and Attacks for {{ duration }} seconds. While active, she can Recast.

Recast: Riven fires a wind slash that deals between {{ mindamage }} and {{ maxdamage }} physical damage, based on their missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Portée** : 200
- `MinDamage` = 100 / 150 / 200 + 55% bonus AD
- `MaxDamage` = 300 / 450 / 600 + 165% bonus AD
- `BonusAD` = 20% AD
- Valeurs : `MinBase` 100 / 150 / 200 · `MaxBase` 300 / 450 / 600 · `Duration` 15 · `PercentBonusAD` 0.2 · `TooltipAttackRange` 75

## Builds observés (haut niveau)
Source : 227 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 87 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Axiom Arc]] | 29 | 33% | 52% |
| 1er objet : [[Eclipse]] | 25 | 29% | 52% |
| 1er objet : [[Death's Dance]] | 14 | 16% | 43% |
| Core : [[Eclipse]] → [[Endless Hunger]] → [[Death's Dance]] | 12 | 14% | 33% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Death's Dance]] | 12 | 14% | 33% |
| Core : [[Axiom Arc]] → [[Maw of Malmortius]] → [[Death's Dance]] | 3 | 3% | 33% |
| Bottes : [[Ionian Boots of Lucidity]] | 62 | 71% | 53% |
| Bottes : [[Mercury's Treads]] | 10 | 12% | 40% |
| Bottes : [[Plated Steelcaps]] | 10 | 12% | 30% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 55 | 63% | 55% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 21 | 24% | 52% |
| Sorts : Flash + Ignite | 81 | 93% | 51% |
| Sorts : Exhaust + Flash | 4 | 5% | 25% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 84 | 97% | 48% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 1 | 1% | 100% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health Scaling | 41 | 47% | 49% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health | 11 | 13% | 46% |

**Objets les plus achetés** : [[Death's Dance]] 68% (44% V) · [[Endless Hunger]] 67% (48% V) · [[Axiom Arc]] 36% (55% V) · [[Eclipse]] 31% (52% V) · [[Maw of Malmortius]] 28% (42% V) · [[Black Cleaver]] 13% (64% V) · [[Lord Dominik's Regards]] 9% (62% V) · [[Guardian Angel]] 5% (25% V) · [[Mortal Reminder]] 3% (0% V) · [[Serpent's Fang]] 3% (33% V) · [[Sundered Sky]] 2% (100% V) · [[Umbral Glaive]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 27% V, ×2.6 plus souvent
- [[Eclipse]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 47% V, ×2.0 plus souvent, **acheté en 1er**
- [[Eclipse]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 40% V, ×1.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Ambessa]] 100% (7) · [[Yone]] 50% (4) · [[Olaf]] 50% (4) · [[Jax]] 75% (4) · [[Volibear]] 25% (4) · [[Rumble]] 67% (3) · [[K'Sante]] 33% (3) · [[Fiora]] 33% (3) · [[Jayce]] 33% (3) · [[Renekton]] 67% (3)

### ADC : 70 parties · 57% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Axiom Arc]] | 65 | 93% | 58% |
| 1er objet : [[Death's Dance]] | 2 | 3% | 50% |
| 1er objet : [[Maw of Malmortius]] | 2 | 3% | 50% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Death's Dance]] | 45 | 64% | 62% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Maw of Malmortius]] | 3 | 4% | 67% |
| Core : [[Death's Dance]] → [[Endless Hunger]] → [[Black Cleaver]] | 1 | 1% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 55 | 79% | 56% |
| Bottes : [[Mercury's Treads]] | 11 | 16% | 73% |
| Bottes : [[Plated Steelcaps]] | 3 | 4% | 33% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 60 | 86% | 62% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 7 | 10% | 14% |
| Sorts : Flash + Ignite | 52 | 74% | 62% |
| Sorts : Cleanse + Flash | 10 | 14% | 40% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 69 | 99% | 58% |
| Compétences : Q>W>E (QWEQQRQWQ) | 1 | 1% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health Scaling | 59 | 84% | 61% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Tenacity & Slow Resist | 3 | 4% | 0% |

**Objets les plus achetés** : [[Axiom Arc]] 94% (59% V) · [[Endless Hunger]] 90% (59% V) · [[Death's Dance]] 76% (60% V) · [[Maw of Malmortius]] 37% (62% V) · [[Lord Dominik's Regards]] 17% (58% V) · [[Guardian Angel]] 7% (60% V) · [[Serpent's Fang]] 3% (0% V) · [[Spirit Visage]] 3% (50% V) · [[Hubris]] 1% (0% V) · [[Black Cleaver]] 1% (100% V) · [[Randuin's Omen]] 1% (0% V) · [[Mortal Reminder]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 75% V

**Face à (même poste)** : [[Jhin]] 43% (7) · [[Kai'Sa]] 71% (7) · [[Zeri]] 67% (6) · [[Ezreal]] 100% (5) · [[Yunara]] 100% (3) · [[Sivir]] 33% (3) · [[Syndra]] 33% (3) · [[Kog'Maw]] 100% (3)

### Mid : 57 parties · 61% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Axiom Arc]] | 34 | 60% | 71% |
| 1er objet : [[Maw of Malmortius]] | 9 | 16% | 33% |
| 1er objet : [[Death's Dance]] | 7 | 12% | 43% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Death's Dance]] | 13 | 23% | 69% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Maw of Malmortius]] | 7 | 12% | 86% |
| Core : [[Maw of Malmortius]] → [[Endless Hunger]] → [[Death's Dance]] | 4 | 7% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 49 | 86% | 63% |
| Bottes : [[Gluttonous Greaves]] | 5 | 9% | 20% |
| Bottes : [[Mercury's Treads]] | 3 | 5% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 36 | 63% | 75% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 17 | 30% | 35% |
| Sorts : Flash + Ignite | 54 | 95% | 61% |
| Sorts : Flash + Teleport | 3 | 5% | 67% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 57 | 100% | 61% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health Scaling | 29 | 51% | 72% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health | 11 | 19% | 36% |

**Objets les plus achetés** : [[Death's Dance]] 70% (60% V) · [[Endless Hunger]] 70% (60% V) · [[Axiom Arc]] 65% (68% V) · [[Maw of Malmortius]] 47% (59% V) · [[Lord Dominik's Regards]] 19% (55% V) · [[Umbral Glaive]] 7% (100% V) · [[Spirit Visage]] 4% (100% V) · [[Guardian Angel]] 4% (0% V) · [[Serylda's Grudge]] 4% (50% V) · [[Black Cleaver]] 2% (100% V) · [[Profane Hydra]] 2% (100% V) · [[Serpent's Fang]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 62% V, ×4.6 plus souvent
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 67% V, ×1.8 plus souvent

**Face à (même poste)** : [[Zed]] 60% (5) · [[Syndra]] 25% (4) · [[Ahri]] 67% (3) · [[Kassadin]] 67% (3) · [[Locke]] 100% (3)

### Jungle : 13 parties · 69% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Axiom Arc]] | 9 | 69% | 78% |
| 1er objet : [[Umbral Glaive]] | 2 | 15% | 50% |
| 1er objet : [[Death's Dance]] | 2 | 15% | 50% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Death's Dance]] | 6 | 46% | 83% |
| Core : [[Death's Dance]] → [[Endless Hunger]] → [[Maw of Malmortius]] | 2 | 15% | 50% |
| Core : [[Axiom Arc]] → [[Endless Hunger]] → [[Serpent's Fang]] | 1 | 8% | 100% |
| Bottes : [[Mercury's Treads]] | 6 | 46% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 38% | 60% |
| Bottes : [[Plated Steelcaps]] | 2 | 15% | 100% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 31% | 100% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 2 | 15% | 50% |
| Sorts : Flash + Smite | 13 | 100% | 69% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWR) | 13 | 100% | 69% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Health Scaling | 4 | 31% | 75% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cash Back]] · [[Jack Of All Trades]] · Ability Haste, Adaptive Force, Tenacity & Slow Resist | 3 | 23% | 67% |

**Objets les plus achetés** : [[Endless Hunger]] 85% (64% V) · [[Death's Dance]] 85% (73% V) · [[Axiom Arc]] 69% (78% V) · [[Maw of Malmortius]] 31% (50% V) · [[Umbral Glaive]] 15% (50% V) · [[Guardian Angel]] 8% (100% V) · [[Serylda's Grudge]] 8% (100% V) · [[Mercurial Scimitar]] 8% (100% V) · [[Randuin's Omen]] 8% (100% V) · [[Serpent's Fang]] 8% (100% V)

## Conseils
**Avec :**
- Riven's Broken Wings locks onto the champion your cursor is over at the time of cast. If you want to move past your opponent, make sure that your cursor is past your opponent as well.
- Riven lacks a source of healing or strong defense and must compensate with burst combos. Lead into fights with Broken Wings and Ki Burst, while using Valor to escape and absorb counter-harass.

**Contre :**
- Riven has a great deal of mobility but she cannot move very far with any one skill. Rooting or silencing her during her combo will greatly reduce her effectiveness.
- All of Riven's damage is physical, prioritize high Armor if an opposing Riven gets out of control.
- Riven excels at dueling multiple melee attackers at once, as she will be on an almost equal footing damage-wise. If pairing up against Riven, don't go in as double melee until she has expended her full combo.
