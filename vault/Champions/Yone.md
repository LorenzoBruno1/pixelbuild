---
type: champion
id: Yone
key: 777
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Flow
attack: 8
defense: 4
magic: 4
difficulty: 8
---
# Yone, the Unforgotten

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 998 apparitions : **18% de dégâts magiques**, soins 257/min, contrôle 0.7 s/min, encaisse 1942/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 105 |
| Régén PV | 7.5 | 0.75 |
| Flow | 500 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.6 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Way of the Hunter
Yone deals magic damage with every second Attack. In addition, his critical strike chance is increased.

- **Cooldown** : 0 s
- **Portée** : 0
- `CurrentCritDamage` = 100% stat9
- Valeurs : `MagicDamageSplit` 0.5 · `YoneCritToAD` 50 · `CritChanceMultiplier` 1 · `CritDamageMod` 0.95

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Mortal Steel
Thrusts forward, damaging all enemies in a line.

On hit, grants a stack of Gathering Storm for a few seconds. At 2 stacks, Mortal Steel dashes Yone forward with a gust of wind knocking enemies Airborne.

**Infobulle** : Yone thrusts forward, dealing {{ qdamage }} physical damage.

On hit, grants a stack for {{ buffduration }} seconds. At 2 stacks, this ability causes Yone to dash forward with a wave of wind that Knocks Up for {{ q3knockupduration }} seconds and deals {{ qdamage }} physical damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 450
- `QDamage` = 25 / 50 / 75 / 100 / 125 + 105% AD
- `TotalDamageCrit` = 25 / 50 / 75 / 100 / 125 + StatBySubPart
- Valeurs : `BaseDamage` 25 / 50 / 75 / 100 / 125 · `ADRatio` 1.05 · `Width` 80 · `BuffDuration` 6 · `Q3MaxDistance` 450 · `Q3MinDistance` 450 · `Q3DashSpeed` 1500 · `Q3AoESize` 100 · `QAttackSpeedCDPercent` 0.6 · `QAttackSpeedCDMax` 0.667 · `QAttackSpeedCastReductionPercent` 0.417 · `QAttackSpeedCastReductionMax` 0.5 · `QBaseCastTime` 0.35 · `Q3KnockupHeight` 0.5 · `Q3KnockupDuration` 0.75

### W · Spirit Cleave
Cleaves forward, damaging all enemies in a cone. Grants a shield to Yone, the value is increased by the number of champions hit by the swipe.

Spirit Cleave's cooldown and cast time scale with attack speed.

**Infobulle** : Yone cleaves forward, dealing {{ basedamage*0.5 }} + {{ maxhealthdamage*50 }}% max Health physical damage and {{ basedamage*0.5 }} + {{ maxhealthdamage*50 }}% max Health magic damage.

If Yone hits, he gains {{ wshield }} Shield for {{ shieldduration }} seconds. The amount of Shield increases for each champion struck. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Portée** : 700
- `WDamage` = 10 / 20 / 30 / 40 / 50 + 100% AD
- `{8dfeb810}` = 100% AD
- `WShield` = 40→90 (niv. 1→18) + ShieldBADRatio × bonus AD
- `MinimumDamageMinions` = ByCharLevelBreakpoints
- `MonsterDamageCap` = ByCharLevelFormula
- Valeurs : `BaseDamage` 10 / 20 / 30 / 40 / 50 · `MinionMod` 0.25 · `HealthStealMultiplier` 1 · `ConeWidth` 40 · `WAttackSpeedCDPercent` 0.6 · `WAttackSpeedCDMax` 0.571 · `WAttackSpeedCastReductionPercent` 0.417 · `WAttackSpeedCastReductionMax` 0.5 · `WBaseCastTime` 0.5 · `WCritMultiplier` 0.8 · `MaxHealthDamage` 0.08 / 0.09 / 0.1 / 0.11 / 0.12 · `BaseShield` 10 / 20 / 30 / 40 / 50 · `FirstChampShieldMultiplier` 1 · `SecondChampShieldMultiplier` 0.5 · `ShieldDuration` 1.5 · `ShieldbADRatio` 0.65

### E · Soul Unbound
Yone's spirit leaves his body behind, gaining Move Speed. When this ability ends, Yone's spirit is forced back to his body and he repeats a portion of the damage he dealt as a spirit.

**Infobulle** : Yone enters a spirit form for {{ returntimer }} seconds, leaving his body behind for the duration and gaining {{ startingms*100 }}% to {{ movementspeed*100 }}% ramping Move Speed. 

When the spirit form ends, Yone snaps back to his body and repeats {{ deathmarkpercent*100 }}% of all Attack and Ability damage he dealt to champions during this time. You may Recast this ability during spirit form.

Recast: End spirit form early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19 / 16 / 13 / 10 s
- `{df232269}` = 20 / 35 / 50 / 65 / 80 + 25% AD
- Valeurs : `ReturnTimer` 5 · `MovementSpeed` 0.3 · `DeathmarkBase` 20 / 35 / 50 / 65 / 80 · `DeathmarkPercent` 0.25 / 0.275 / 0.3 / 0.325 / 0.35 · `RecastLockout` 0.5 · `EDashRange` 300 · `EDashSpeed` 1200 · `OnHitIncrease` 0.25 · `StartingMS` 0.1 · `MissingHealthPercent` 0.25 / 0.275 / 0.3 / 0.325 / 0.35

### R · Fate Sealed
Yone blinks behind the last champion in a line with a slash so powerful it pulls all enemies hit towards him.

**Infobulle** : Yone strikes all enemies along a path for {{ tooltipdamage }} physical damage and {{ tooltipdamage }} magic damage, teleporting behind the last champion hit and Knocking Up victims towards Yone.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 1000
- `Damage` = 200 / 400 / 600 + 80% bonus AD
- Valeurs : `BaseDamage` 200 / 400 / 600 · `ADRatio` 0.8 · `BlinkDistanceBehindTarget` 200 · `Width` 225 · `RKnockupHeight` 0.5 · `RKnockupDuration` 0.75 · `RKnockTowardsSpeed` 3000 · `RKnockTowardsDampener` 0.8

## Builds observés (haut niveau)
Source : 662 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 363 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Immortal Shieldbow]] | 222 | 61% | 51% |
| 1er objet : [[Blade of The Ruined King]] | 78 | 22% | 51% |
| 1er objet : [[Stormrazor]] | 48 | 13% | 52% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 79 | 22% | 56% |
| Core : [[Blade of The Ruined King]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 28 | 8% | 75% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 8 | 2% | 50% |
| Bottes : [[Berserker's Greaves]] | 357 | 98% | 51% |
| Bottes : [[Mercury's Treads]] | 3 | 1% | 0% |
| Bottes : [[Plated Steelcaps]] | 1 | 0% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 128 | 35% | 51% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 94 | 26% | 47% |
| Sorts : Exhaust + Flash | 187 | 52% | 50% |
| Sorts : Flash + Teleport | 138 | 38% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWR) | 362 | 100% | 50% |
| Compétences : Q>W>E (QWEQQRQWQE) | 1 | 0% | 0% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 29 | 8% | 55% |
| Runes : [[Fleet Footwork]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 19 | 5% | 47% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 88% (52% V) · [[Infinity Edge]] 62% (57% V) · [[Death's Dance]] 33% (58% V) · [[Blade of The Ruined King]] 22% (51% V) · [[Stormrazor]] 14% (52% V) · [[Lord Dominik's Regards]] 9% (59% V) · [[Guardian Angel]] 7% (80% V) · [[Mortal Reminder]] 6% (29% V) · [[Mercurial Scimitar]] 4% (43% V) · [[Jak'Sho, The Protean]] 2% (88% V) · [[Kaenic Rookern]] 2% (67% V) · [[Wit's End]] 1% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blade of The Ruined King]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 46% V, ×1.8 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Syndra]] 56% (23) · [[Akali]] 50% (20) · [[Locke]] 35% (20) · [[Cassiopeia]] 36% (14) · [[Zed]] 57% (14) · [[Twisted Fate]] 38% (13) · [[Sylas]] 38% (13) · [[Akshan]] 62% (13) · [[Viktor]] 58% (12) · [[Yasuo]] 50% (12)

### Top : 275 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blade of The Ruined King]] | 124 | 45% | 56% |
| 1er objet : [[Immortal Shieldbow]] | 108 | 39% | 47% |
| 1er objet : [[Stormrazor]] | 11 | 4% | 46% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 32 | 12% | 62% |
| Core : [[Blade of The Ruined King]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 24 | 9% | 58% |
| Core : [[Blade of The Ruined King]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 15 | 6% | 67% |
| Bottes : [[Berserker's Greaves]] | 268 | 98% | 50% |
| Bottes : [[Plated Steelcaps]] | 4 | 2% | 75% |
| Bottes : [[Gluttonous Greaves]] | 1 | 0% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 131 | 48% | 45% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 107 | 39% | 59% |
| Sorts : Exhaust + Flash | 202 | 74% | 54% |
| Sorts : Flash + Ignite | 37 | 14% | 54% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 267 | 97% | 51% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 8 | 3% | 38% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 42 | 15% | 36% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 22 | 8% | 64% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 80% (53% V) · [[Blade of The Ruined King]] 47% (56% V) · [[Infinity Edge]] 36% (58% V) · [[Death's Dance]] 22% (60% V) · [[Lord Dominik's Regards]] 22% (48% V) · [[Mortal Reminder]] 8% (70% V) · [[Guardian Angel]] 5% (79% V) · [[Stormrazor]] 4% (42% V) · [[Kraken Slayer]] 4% (55% V) · [[Mercurial Scimitar]] 3% (67% V) · [[Yun Tal Wildarrows]] 3% (25% V) · [[Jak'Sho, The Protean]] 2% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 37 parties, 62% V, ×1.8 plus souvent

**Face à (même poste)** : [[Jayce]] 56% (16) · [[Ambessa]] 62% (13) · [[Irelia]] 62% (13) · [[Ornn]] 55% (11) · [[Zaahen]] 50% (10) · [[K'Sante]] 50% (10) · [[Aatrox]] 33% (9) · [[Yorick]] 50% (8) · [[Camille]] 29% (7) · [[Jax]] 43% (7)

### ADC : 24 parties · 67% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Immortal Shieldbow]] | 8 | 33% | 75% |
| 1er objet : [[Stormrazor]] | 7 | 29% | 29% |
| 1er objet : [[Blade of The Ruined King]] | 5 | 21% | 80% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 5 | 21% | 100% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Death's Dance]] | 2 | 8% | 0% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 1 | 4% | 100% |
| Bottes : [[Berserker's Greaves]] | 24 | 100% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 12 | 50% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 6 | 25% | 67% |
| Sorts : Exhaust + Flash | 22 | 92% | 64% |
| Sorts : Flash + Teleport | 1 | 4% | 100% |
| Compétences : Q>E>W (QWEQQRQEQEREE) | 24 | 100% | 67% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Second Wind]] · [[Shield Bash]] · Attack Speed, Adaptive Force, Health | 3 | 12% | 67% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health | 2 | 8% | 50% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 71% (71% V) · [[Infinity Edge]] 58% (64% V) · [[Death's Dance]] 42% (80% V) · [[Stormrazor]] 29% (29% V) · [[Blade of The Ruined King]] 21% (80% V) · [[Yun Tal Wildarrows]] 17% (100% V) · [[Jak'Sho, The Protean]] 8% (100% V) · [[Lord Dominik's Regards]] 8% (100% V) · [[Guardian Angel]] 8% (50% V) · [[Kaenic Rookern]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Immortal Shieldbow]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 73% V, ×1.6 plus souvent

## Conseils
**Avec :**
-

**Contre :**
-
