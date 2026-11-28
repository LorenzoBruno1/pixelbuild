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

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 8528 apparitions : **18% de dégâts magiques**, soins 278/min, contrôle 0.8 s/min, encaisse 2047/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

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
Source : 5475 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Yone Mid]] : 2776 parties · 49% de victoires · 1er objet [[Immortal Shieldbow]]
- [[Yone Top]] : 2580 parties · 49% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Yone ADC]] : 70 parties · 61% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Yone Jungle]] : 30 parties · 43% de victoires · 1er objet [[Yun Tal Wildarrows]]
- [[Yone Support]] : 19 parties · 47% de victoires · 1er objet [[Blade of The Ruined King]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
