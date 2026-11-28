---
type: champion
id: Volibear
key: 106
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [Tank]
resource: Mana
attack: 7
defense: 7
magic: 4
difficulty: 3
---
# Volibear, the Relentless Storm

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2368 apparitions : **47% de dégâts magiques**, soins 299/min, contrôle 1.0 s/min, encaisse 2464/min.
Profils : [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 104 |
| Régén PV | 9 | 0.75 |
| Mana | 350 | 70 |
| Régén ressource | 6.25 | 0.5 |
| Armure | 35 | 5.2 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · The Relentless Storm
Volibear's Attacks and abilities grant Attack Speed, and eventually cause his Attacks to deal bonus magic damage to nearby enemies.

- `ChainLightningDamage` = ByCharLevelBreakpoints + 45% AP + 20% bonus AD
- `AttackSpeedCalc` = 0.05 + 0.04% AP
- Valeurs : `PDamageRatio` 0.2 · `BounceCounterMax` 5 · `APRatio` 0.45 · `BuffDuration` 6 · `PAttackSpeed` 0.05

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Thundering Smash
Volibear gains speed towards enemies, Stunning and damaging the first one he Attacks.

**Infobulle** : Volibear gains {{ minspeedcalc }} Move Speed, doubled to {{ maxspeedcalc }} towards enemy champions for the next {{ duration }} seconds. While active, Volibear's next Attack deals {{ calculateddamage }} physical damage and Stuns the target for {{ stunduration }} second.

Volibear becomes enraged if an enemy Immobilizes him before he Stuns a target, ending the Ability early but refreshing its Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50
- **Portée** : 300
- `CalculatedDamage` = 10 / 20 / 30 / 40 / 50 + 100% AD + 160% bonus AD
- `ADRatioTooltip` = 160% bonus AD
- `MinSpeedCalc` = 0.12 / 0.155 / 0.19 / 0.225 / 0.26
- `MaxSpeedCalc` = 0.24 / 0.31 / 0.38 / 0.45 / 0.52
- `{10404951}` = 160% bonus AD + 10 / 20 / 30 / 40 / 50
- Valeurs : `BaseDamage` 10 / 20 / 30 / 40 / 50 · `MinSpeed` 0.12 / 0.155 / 0.19 / 0.225 / 0.26 · `MaxSpeed` 0.24 / 0.31 / 0.38 / 0.45 / 0.52 · `Duration` 4 · `StunDuration` 1 · `BonusADRatio` 1.6 · `BonusRange` 25

### W · Frenzied Maul
Volibear damages an enemy, applying on-hit effects and marking them.  Casting this ability again on the same target deals bonus damage and Heals Volibear.

**Infobulle** : Volibear mauls an enemy, dealing {{ totaldamage }} physical damage and marking them for {{ markduration }} seconds.

If this Ability is used on a marked target, its damage is increased to {{ empowereddamage }} and Volibear restores {{ baseheal }} plus {{ percentmissinghealthhealingratio }} missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 20 / 25 / 30 / 35 / 40
- **Portée** : 325
- `TotalDamage` = 5 / 30 / 55 / 80 / 105 + 110% AD + 6% bonus Current HP
- `PercentMissingHealthHealingRatio` = 0.08 / 0.11 / 0.14 / 0.17 / 0.2
- Valeurs : `BaseDamage` 5 / 30 / 55 / 80 / 105 · `HealPercent` 0.08 / 0.11 / 0.14 / 0.17 / 0.2 · `BonusHealthRatio` 0.06 · `MarkDuration` 8 · `W2DamageMultiplier` 1.5 · `BaseHeal` 20 / 35 / 50 / 65 / 80 · `MinionAndMonsterMod` 0.5 · `W2BonusADDamageMultiplier` 0.0025

### E · Sky Splitter
Volibear summons a lightning bolt at a location, dealing damage and Slowing enemies while granting Volibear a Shield if he's inside the blast radius.

**Infobulle** : Volibear summons a thundercloud that fires a lightning bolt, dealing {{ totaldamagetooltip }} plus {{ percentdamage*100 }}% max Health magic damage and Slowing by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If Volibear is inside the blast zone, he gains a {{ shieldapratiotooltip }} plus {{ shieldamount*100 }}% max Health Shield for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 50
- **Portée** : 1200
- `ShieldValue` = StatBySubPart + 75% AP
- `CalculatedDamage` = 80 / 110 / 140 / 170 / 200 + 70% AP
- `APRatioTooltip` = 70% AP
- `ShieldAPRatioTooltip` = 75% AP
- `TotalDamageTooltip` = 80 / 110 / 140 / 170 / 200 + 70% AP
- `MonsterDamageCap` = 150 / 265 / 380 / 495 / 610 + 70% AP
- Valeurs : `SlowAmount` 0.4 · `BaseDamage` 80 / 110 / 140 / 170 / 200 · `PercentDamage` 0.11 / 0.12 / 0.13 / 0.14 / 0.15 · `ShieldAmount` 0.14 · `MonsterDamageCapBase` 150 / 265 / 380 / 495 / 610 · `ShieldDuration` 3 · `APRatio` 0.7 · `ShieldAPRatio` 0.75 · `SlowDuration` 2

### R · Stormbringer
Volibear leaps to a target location, Slowing and damaging enemies beneath him while gaining bonus Health.  Enemy towers near his landing location become temporarily disabled.

**Infobulle** : Volibear transforms and leaps, gaining {{ healthamount }} Health and {{ bonusattackrange }} Attack Range for the next {{ transformduration }} seconds.

Upon landing, Volibear cracks the earth, Disabling nearby towers for {{ towerdisableduration }} seconds and dealing {{ towerdamagetooltip }} physical damage to them. Nearby enemies are Slowed by {{ slowamount*100 }}%, decaying over 1 second. Enemies directly underneath Volibear suffer {{ sweetspotdamagetooltip }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 135 / 110 s
- **Coût** : 100
- **Portée** : 550
- `ADRatio` = 250% bonus AD
- `{4402b0fa}` = 300 / 500 / 700 + 250% bonus AD + 125% AP
- `APRatioTooltip` = 125% AP
- `TowerDamageTooltip` = 300 / 500 / 700 + 125% AP + 250% bonus AD
- `SweetSpotDamageTooltip` = 300 / 500 / 700 + 125% AP + 250% bonus AD
- `{d9a2963e}` = 175 / 350 / 525
- Valeurs : `SweetSpotDamage` 300 / 500 / 700 · `DashSpeed` 750 · `TransformDuration` 12 · `HealthAmount` 175 / 350 / 525 · `TowerDamage` 300 / 500 / 700 · `SlowAmount` 0.5 · `SlowDuration` 1 · `BonusAttackRange` 50 · `TowerDisableDuration` 2 / 3 / 4 · `APRatio` 1.25

## Builds observés (haut niveau)
Source : 1545 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Volibear Top]] : 1215 parties · 51% de victoires · 1er objet [[Statikk Shiv]]
- [[Volibear Jungle]] : 258 parties · 50% de victoires · 1er objet [[Dusk and Dawn]]
- [[Volibear Mid]] : 51 parties · 47% de victoires · 1er objet [[Statikk Shiv]]
- [[Volibear Support]] : 21 parties · 48% de victoires · 1er objet [[Dusk and Dawn]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
