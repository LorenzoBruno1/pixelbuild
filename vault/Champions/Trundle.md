---
type: champion
id: Trundle
key: 48
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 7
defense: 6
magic: 2
difficulty: 5
---
# Trundle, the Troll King

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 120 apparitions : **13% de dégâts magiques**, soins 611/min, contrôle 0.9 s/min, encaisse 2460/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 110 |
| Régén PV | 6 | 0.75 |
| Mana | 340 | 45 |
| Régén ressource | 7.5 | 0.6 |
| Armure | 37 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.67 | 2.9% |
| Portée | 175 | |
| Vitesse | 350 | |

## Passif · King's Tribute
When an enemy unit dies near Trundle, he heals for a percent of its maximum Health.

- **Portée** : 1400
- `RegenPercent` = 0.018→0.055 (niv. 1→18)

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Chomp
Trundle bites his opponent, dealing damage, briefly slowing and sapping some of their Attack Damage.

**Infobulle** : Trundle's next Attack deals {{ totaldamage }} physical damage and briefly Slows by {{ slowamount*100 }}%, then Trundle gains {{ bonusad }} Attack Damage for {{ sapdebuffduration }} seconds and the enemy loses {{ sappedad*-1 }} Attack Damage for the same duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 s
- **Coût** : 20
- **Portée** : 300
- `TotalDamage` = 10 / 30 / 50 / 70 / 90 + 115% / 125% / 135% / 145% / 155% AD
- Valeurs : `TooltipQADRatio` 0.15 / 0.25 / 0.35 / 0.45 / 0.55 · `BonusRange` 25 · `ADScaling` 1.15 / 1.25 / 1.35 / 1.45 / 1.55 · `BonusDamage` 10 / 30 / 50 / 70 / 90 · `BonusAD` 20 / 25 / 30 / 35 / 40 · `SappedAD` -10 / -12.5 / -15 / -17.5 / -20 · `SapDebuffDuration` 5 · `SlowDuration` 0.1 · `SlowAmount` 0.75 · `PrepDuration` 7

### W · Frozen Domain
Trundle turns target location into his domain, gaining Attack Speed, Move Speed, and increased healing from all sources while on it.

**Infobulle** : Trundle freezes an area for {{ duration }} seconds. While inside he gains {{ msbonus*100 }}% Move Speed, {{ asbonus*100 }}% Attack Speed, and {{ healingbonus*100 }}% increased healing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 40
- **Portée** : 750
- Valeurs : `MSBonus` 0.2 / 0.28 / 0.36 / 0.44 / 0.52 · `ASBonus` 0.3 / 0.5 / 0.7 / 0.9 / 1.1 · `HealingBonus` 0.25 · `Duration` 8 · `DomainArea` 775

### E · Pillar of Ice
Trundle creates an ice pillar at target location, becoming impassable terrain and slowing all nearby enemy units.

**Infobulle** : Trundle creates an icy pillar for {{ pillarduration }} seconds, briefly Knocking Back enemies directly over it and Slowing nearby enemies by {{ slowamount }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 19.5 / 18 / 16.5 / 15 s
- **Coût** : 75
- **Portée** : 1000
- Valeurs : `PillarDuration` 6 · `SlowAmount` 34 / 38 / 42 / 46 / 50 · `SlowRadius` 360 · `KnockbackRadius` 225 · `AllyDisplacementRange` 150 · `EnemyDisplacementRange` 225 · `EnemyDisplacementSpeed` 400 · `EnemyDisplacementGravity` 60

### R · Subjugate
Trundle immediately steals a percent of his target's Health, Armor and Magic Resistance. Over the next 4 seconds the amount of Health, Armor, and Magic Resistance stolen is doubled.

**Infobulle** : Trundle drains the lifeforce of an enemy champion, dealing {{ totalpercenthpdamage }} max Health magic damage and stealing {{ armormrshred*100 }}% Armor and Magic Resist over {{ actualdurationofdrainbuff }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 650
- `TotalPercentHPDamage` = 0.2 / 0.25 / 0.3 + 0.02% AP
- Valeurs : `PercentHPDamage` 0.2 / 0.25 / 0.3 · `ArmorMRShred` 0.4 · `DurationOfDrainForTooltip` 4 · `NumberOfTicks` 4 · `ShredDuration` 8 · `PercentOfDamageAndShredUpfront` 0.5 · `ActualDurationOfDrainBuff` 5 · `ScaleModelAmount` 0.02 · `PercentHPDamageAPRatio` 0.0002

## Builds observés (haut niveau)
Source : 103 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 54 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ravenous Hydra]] | 38 | 70% | 47% |
| 1er objet : [[Trinity Force]] | 10 | 18% | 50% |
| 1er objet : [[Blade of The Ruined King]] | 3 | 6% | 67% |
| Core : [[Ravenous Hydra]] → [[Trinity Force]] → [[Hullbreaker]] | 8 | 15% | 62% |
| Core : [[Ravenous Hydra]] → [[Trinity Force]] → [[Death's Dance]] | 3 | 6% | 33% |
| Core : [[Ravenous Hydra]] → [[Trinity Force]] → [[Randuin's Omen]] | 3 | 6% | 67% |
| Bottes : [[Plated Steelcaps]] | 30 | 56% | 50% |
| Bottes : [[Boots of Swiftness]] | 13 | 24% | 69% |
| Bottes : [[Mercury's Treads]] | 9 | 17% | 44% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 15 | 28% | 27% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 7 | 13% | 71% |
| Sorts : Flash + Ignite | 30 | 56% | 50% |
| Sorts : Exhaust + Flash | 11 | 20% | 46% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 51 | 94% | 49% |
| Compétences : W>Q>E (QWEQQRWWWWRQQEEREE) | 3 | 6% | 100% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Demolish]] · Attack Speed, Adaptive Force, Health Scaling | 17 | 32% | 41% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Demolish]] · Attack Speed, Adaptive Force, Health | 4 | 7% | 50% |

**Objets les plus achetés** : [[Ravenous Hydra]] 76% (49% V) · [[Trinity Force]] 68% (54% V) · [[Hullbreaker]] 30% (75% V) · [[Blade of The Ruined King]] 22% (50% V) · [[Death's Dance]] 11% (33% V) · [[Spirit Visage]] 9% (20% V) · [[Randuin's Omen]] 7% (75% V) · [[Wit's End]] 6% (33% V) · [[Mortal Reminder]] 4% (50% V) · [[Experimental Hexplate]] 4% (100% V) · [[Sterak's Gage]] 4% (50% V) · [[Thornmail]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 44% V, ×2.6 plus souvent
- [[Blade of The Ruined King]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 56% V, ×2.1 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 53% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 57% V

**Face à (même poste)** : [[Garen]] 25% (4) · [[Dr. Mundo]] 33% (3) · [[Tryndamere]] 100% (3) · [[Irelia]] 67% (3) · [[Olaf]] 67% (3)

### Jungle : 37 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 33 | 89% | 58% |
| 1er objet : [[Ravenous Hydra]] | 2 | 5% | 50% |
| 1er objet : [[Titanic Hydra]] | 1 | 3% | 0% |
| Core : [[Trinity Force]] → [[Spirit Visage]] → [[Dead Man's Plate]] | 7 | 19% | 71% |
| Core : [[Trinity Force]] → [[Bandlepipes]] → [[Zeke's Convergence]] | 5 | 14% | 60% |
| Core : [[Trinity Force]] → [[Spirit Visage]] → [[Randuin's Omen]] | 2 | 5% | 50% |
| Bottes : [[Mercury's Treads]] | 19 | 51% | 53% |
| Bottes : [[Plated Steelcaps]] | 16 | 43% | 62% |
| Bottes : [[Boots of Swiftness]] | 1 | 3% | 0% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 24% | 44% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 7 | 19% | 43% |
| Sorts : Flash + Smite | 36 | 97% | 53% |
| Sorts : Ghost + Smite | 1 | 3% | 100% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEERE) | 26 | 70% | 65% |
| Compétences : W>Q>E (QWEQQRWWWWRQQE) | 8 | 22% | 38% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 10 | 27% | 50% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 9 | 24% | 67% |

**Objets les plus achetés** : [[Trinity Force]] 92% (56% V) · [[Dead Man's Plate]] 54% (60% V) · [[Spirit Visage]] 49% (56% V) · [[Bandlepipes]] 19% (57% V) · [[Zeke's Convergence]] 14% (60% V) · [[Randuin's Omen]] 11% (25% V) · [[Ravenous Hydra]] 8% (33% V) · [[Blade of The Ruined King]] 8% (100% V) · [[Titanic Hydra]] 8% (33% V) · [[Guardian Angel]] 5% (100% V) · [[Sterak's Gage]] 5% (0% V) · [[Thornmail]] 5% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Dead Man's Plate]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 62% V, ×1.8 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 62% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 46% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 67% V

**Face à (même poste)** : [[Lee Sin]] 50% (4) · [[Udyr]] 67% (3) · [[Sejuani]] 33% (3) · [[Briar]] 67% (3)

### Support : 12 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Bandlepipes]] | 6 | 50% | 67% |
| 1er objet : [[Locket of the Iron Solari]] | 2 | 17% | 50% |
| 1er objet : [[Imperial Mandate]] | 1 | 8% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Zeke's Convergence]] → [[Randuin's Omen]] | 1 | 8% | 100% |
| Core : [[Mikael's Blessing]] → [[Bandlepipes]] → [[Knight's Vow]] | 1 | 8% | 0% |
| Core : [[Zeke's Convergence]] → [[Bandlepipes]] → [[Thornmail]] | 1 | 8% | 100% |
| Bottes : [[Plated Steelcaps]] | 6 | 50% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 25% | 33% |
| Bottes : [[Mercury's Treads]] | 1 | 8% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 42% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 3 | 25% | 33% |
| Sorts : Flash + Heal | 6 | 50% | 67% |
| Sorts : Exhaust + Flash | 4 | 33% | 50% |
| Compétences : E>Q>W (QEWQQREEEERQW) | 6 | 50% | 50% |
| Compétences : Q>W>E (QEWQQRQWQWRW) | 3 | 25% | 100% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Approach Velocity]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health | 2 | 17% | 50% |
| Runes : [[Guardian]] · [[Font of Life]] · [[Second Wind]] · [[Revitalize]] / [[Approach Velocity]] · [[Hextech Flashtraption]] · Ability Haste, Move Speed, Health Scaling | 1 | 8% | 0% |

**Objets les plus achetés** : [[Bandlepipes]] 67% (62% V) · [[Zeke's Convergence]] 50% (83% V) · [[Knight's Vow]] 33% (25% V) · [[Locket of the Iron Solari]] 17% (50% V) · [[Imperial Mandate]] 8% (100% V) · [[Randuin's Omen]] 8% (100% V) · [[Mikael's Blessing]] 8% (0% V) · [[Thornmail]] 8% (100% V)

## Conseils
**Avec :**
- Trundle excels at fighting within his Frozen Domain. Try to draw enemies onto it.
- Use Subjugate to soften a powerful enemy tank or to create a target for your team to focus fire.
- Chomp is good for lowering the physical damage of enemies; try to focus it on enemy physical damage dealers.

**Contre :**
- Trundle is very powerful at location-based combat. Try to draw him off of his Frozen Domain.
- Make sure to get out of his Pillar of Ice as quickly as possible, as it significantly slows you down.
