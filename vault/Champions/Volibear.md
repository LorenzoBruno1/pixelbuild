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

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 173 apparitions : **46% de dégâts magiques**, soins 325/min, contrôle 1.0 s/min, encaisse 2464/min.
Tags : #Tank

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
Source : 114 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 101 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 29 | 29% | 52% |
| 1er objet : [[Statikk Shiv]] | 27 | 27% | 41% |
| 1er objet : [[Winter's Approach]] | 9 | 9% | 56% |
| Core : [[Statikk Shiv]] → [[Dusk and Dawn]] → [[Riftmaker]] | 4 | 4% | 50% |
| Core : [[Dusk and Dawn]] → [[Spirit Visage]] → [[Navori Flickerblade]] | 3 | 3% | 67% |
| Core : [[Winter's Approach]] → [[Unending Despair]] → [[Spirit Visage]] | 3 | 3% | 67% |
| Bottes : [[Plated Steelcaps]] | 40 | 40% | 42% |
| Bottes : [[Ionian Boots of Lucidity]] | 18 | 18% | 67% |
| Bottes : [[Mercury's Treads]] | 17 | 17% | 47% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 31 | 31% | 39% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 20 | 20% | 50% |
| Sorts : Flash + Ignite | 54 | 54% | 41% |
| Sorts : Exhaust + Flash | 30 | 30% | 63% |
| Compétences : W>Q>E (EQWWWRWQWQRQQEEREE) | 74 | 73% | 55% |
| Compétences : Q>W>E (QEWQQRQWQWWRWEEERE) | 16 | 16% | 38% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Revitalize]] / [[Legend Haste]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 4% | 25% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Triple Tonic]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Tenacity & Slow Resist | 4 | 4% | 50% |

**Objets les plus achetés** : [[Dusk and Dawn]] 42% (50% V) · [[Statikk Shiv]] 33% (48% V) · [[Spirit Visage]] 22% (68% V) · [[Navori Flickerblade]] 18% (44% V) · [[Riftmaker]] 15% (60% V) · [[Unending Despair]] 12% (58% V) · [[Winter's Approach]] 11% (64% V) · [[Hextech Gunblade]] 10% (20% V) · [[Thornmail]] 7% (14% V) · [[Randuin's Omen]] 7% (0% V) · [[Zeke's Convergence]] 7% (57% V) · [[Black Cleaver]] 7% (71% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Spirit Visage]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 82% V, ×1.8 plus souvent
- [[Navori Flickerblade]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 33% V, ×1.6 plus souvent
- [[Navori Flickerblade]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 36% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 55% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 82% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 31 parties, 42% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 46% V
- [[Ionian Boots of Lucidity]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 75% V

**Face à (même poste)** : [[Irelia]] 50% (8) · [[Camille]] 17% (6) · [[Aatrox]] 20% (5) · [[Yorick]] 75% (4) · [[Renekton]] 100% (4) · [[Riven]] 75% (4) · [[Yone]] 25% (4) · [[Gnar]] 33% (3) · [[Mordekaiser]] 33% (3) · [[Ornn]] 33% (3)

### Jungle : 13 parties · 31% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 7 | 54% | 29% |
| 1er objet : [[Statikk Shiv]] | 2 | 15% | 0% |
| 1er objet : [[Nashor's Tooth]] | 1 | 8% | 0% |
| Core : [[Dusk and Dawn]] → [[Spirit Visage]] → [[Navori Flickerblade]] | 1 | 8% | 100% |
| Core : [[Dusk and Dawn]] → [[Spirit Visage]] → [[Statikk Shiv]] | 1 | 8% | 0% |
| Core : [[Dusk and Dawn]] → [[Randuin's Omen]] → [[Navori Flickerblade]] | 1 | 8% | 0% |
| Bottes : [[Mercury's Treads]] | 5 | 38% | 20% |
| Bottes : [[Plated Steelcaps]] | 4 | 31% | 25% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 8% | 100% |
| Départ : [[Gustwalker Hatchling]] | 4 | 31% | 25% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 4 | 31% | 50% |
| Sorts : Flash + Smite | 13 | 100% | 31% |
| Compétences : Q>W>E (EWQQQRQWWQRWWEERE) | 8 | 62% | 38% |
| Compétences : W>Q>E (WEQQQRWWWWRQ) | 5 | 38% | 20% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Jack Of All Trades]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 23% | 33% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 23% | 33% |

**Objets les plus achetés** : [[Dusk and Dawn]] 54% (29% V) · [[Statikk Shiv]] 38% (20% V) · [[Navori Flickerblade]] 31% (25% V) · [[Spirit Visage]] 23% (33% V) · [[Black Cleaver]] 15% (50% V) · [[Trinity Force]] 15% (50% V) · [[Randuin's Omen]] 8% (0% V) · [[Nashor's Tooth]] 8% (0% V) · [[Shadowflame]] 8% (0% V) · [[Riftmaker]] 8% (0% V) · [[Thornmail]] 8% (0% V) · [[Spear of Shojin]] 8% (100% V)

## Conseils
**Avec :**
-

**Contre :**
-
