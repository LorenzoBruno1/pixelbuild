---
type: champion
id: Sett
key: 875
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Grit
attack: 8
defense: 5
magic: 1
difficulty: 2
---
# Sett, the Boss

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 170 apparitions : **0% de dégâts magiques**, soins 184/min, contrôle 1.0 s/min, encaisse 2375/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 670 | 114 |
| Régén PV | 7 | 0.5 |
| Grit | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.7 |
| RM | 28 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 1.75% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Pit Grit
Sett's basic attacks alternate between left and right punch. Right punch is slightly stronger and faster. Sett also hates losing, gaining additional health regeneration based off of his missing health.

- **Portée** : 0
- `HealingCalc` = ByCharLevelFormula
- `RightPunchBonus` = ByCharLevelFormula + 55% bonus AD
- `{7733e08c}` = ByCharLevelBreakpoints
- `{a156fbdc}` = ByCharLevelBreakpoints
- Valeurs : `NumHits` 2 · `LockoutTimer` 10 · `MarkerDuration` 3 · `GrabDuration` 2 · `SelfSlowPercent` 0.5 · `MaxHPOnHit` 0.06 · `MissingHealthUnit` 0.01 · `AttackSpeed` 1.5 · `JabDamagePercent` 1 · `HookDamagePercentFinal` 1.5 · `PassiveHealthThreshold` 0.75 · `PassiveHealthThresholdAmp` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Knuckle Down
Sett's next two attacks deal additional damage based off of the target's max health. Sett also gains Move Speed while moving towards enemy champions.

**Infobulle** : Sett itches for a fight, gaining {{ msamount*100 }}% Move Speed towards enemy champions for {{ msduration }} seconds.

Additionally Sett's next two Attacks deal an additional {{ basedamage }} plus {{ maxhealthdamagecalc }} max Health physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Portée** : 0
- `MaxHealthDamageCalc` = 0.01 + 0.01% / 0.015% / 0.02% / 0.025% / 0.03% AD
- `BonusEnemyMaxHealthDamage` = ProductOfSubParts
- Valeurs : `Duration` 4 · `BaseDamage` 10 / 20 / 30 / 40 / 50 · `StackCount` 1 · `HealthCost` 0.1 · `MSAmount` 0.3 · `MSDuration` 1.5 · `AdrenalineDecayLockTimer` 1 · `BaseHealthCost` 20 · `ADRatio` 1.2 · `EnemyMaxHealthDamage` 0.01 · `QMinimumDamage` 10 / 15 / 20 / 25 / 30 · `MaxHealthTADRatio` 0.0001 / 0.00015 / 0.0002 / 0.00025 / 0.0003 · `MaxHealthTADRatioTOOLTIP` 1 / 1.5 / 2 / 2.5 / 3 · `MonsterCap` 400

### W · Haymaker
Sett passively stores damage he takes as Grit. On cast, Sett expends all stored Grit to gain a shield and punch an area, dealing true damage in the center and physical damage on the sides.

**Infobulle** : Passive: Sett stores {{ damagestored*100 }}% of damage taken as Grit, up to {{ maxgrit }}. Grit decays quickly {{ adrenalinestoragewindow }} seconds after the damage was taken.

Active: Sett consumes all Grit, gaining a {{ shieldconversion*100 }}% Grit consumed Shield decaying over {{ shieldmaxduration }} seconds. Sett then delivers a massive punch, dealing {{ damagecalc }} plus {{ damageconversion }} Grit consumed true damage to enemies in the center (max {{ f1 }} damage). Enemies not in the center instead take physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16.5 / 15 / 13.5 / 12 s
- `DamageCalc` = 80 / 100 / 120 / 140 / 160
- `DamageConversion` = 0.25 + 0.25% bonus AD
- `MaxGrit` = 50% Current HP
- Valeurs : `BaseDamage` 80 / 100 / 120 / 140 / 160 · `DamageAmp` 1 · `Duration` 0.75 · `MovementSpeed` 0.5 · `MSDuration` 2 · `GreyHealthDuration` 3 · `ShieldConversion` 1 · `DamageStored` 1 · `StoredHealth` 0.5 · `LockTime` 2 · `ResourceDecayRate` 0.3 · `DamageConversionBase` 0.25 · `EnrageDuration` 6 · `EnrageHealingMult` 0.5 · `EnrageADMult` 0.1 · `EnrageArmorPen` 0.5 · `ShieldMaxDuration` 3 · `ShieldDecayDelay` 0.75 · `AdrenalineStorageWindow` 4

### E · Facebreaker
Sett pulls in all enemies on opposite sides of him, dealing damage and stunning them. If enemies were only on one side, they are slowed instead of stunned.

**Infobulle** : Sett smashes enemies on either side of him into each other, dealing {{ damagecalc }} physical damage and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds. If Sett grabbed at least one enemy on each side, all enemies are Stunned for {{ stunduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Portée** : 490
- `DamageCalc` = 50 / 70 / 90 / 110 / 130 + 60% AD
- `tooltipadratio_e` = 60% AD
- `MonsterBonus` = 125→250 (niv. 1→18)
- Valeurs : `Duration` 0.25 · `LeapDistance` 250 · `BaseDamage` 50 / 70 / 90 / 110 / 130 · `MaxHealthDamage` 0.1 · `SlowAmount` 0.7 · `SlowDuration` 0.5 · `ThrowRange` 500 · `SingleBaseDamage` 10 / 20 / 30 / 40 / 50 · `StunDuration` 1 · `MonsterDamage` 150 / 175 / 200 / 225 / 250

### R · The Show Stopper
Sett carries an enemy champion through the air and slams them into the ground, dealing damage and slowing all enemies near where they land.

**Infobulle** : Sett grabs an enemy champion and Suppresses them as he carries them forward, then slams them into the ground, dealing {{ damagecalc }} plus {{ maxhealthdamage*100 }}% of the grabbed enemy's bonus Health physical damage to surrounding enemies and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} second. Enemies take less damage the further they are from where Sett lands.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- `DamageCalc` = 200 / 300 / 400 + 120% bonus AD
- `MaxHealthDamageCalc` = 0.4 / 0.5 / 0.6
- `tooltipadratio_r` = 100% bonus AD
- Valeurs : `GrabDuration` 1.5 · `MoveSpeedBonus` 800 · `MaxHealthDamage` 0.4 / 0.5 / 0.6 · `BaseDamage` 200 / 300 / 400 · `DistanceToFirstHit` 400 · `DistancePastFirstHit` 600 · `MaxPassiveStacks` 4 · `DelayBeforeDecay` 3 · `CarryDistancePerStack` 200 · `ResistDuration` 6 · `SlowAmount` 0.99 · `SlowDuration` 1 · `CraterDuration` 10 · `CraterRadius` 600 · `CraterMaxHaste` 0.6 · `CraterMaxSlow` 0.99 · `CraterEdgeDamageReduction` 0.5 · `CraterSweetSpotRadius` 125

## Builds observés (haut niveau)
Source : 100 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 100 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stridebreaker]] | 85 | 85% | 44% |
| 1er objet : [[Black Cleaver]] | 10 | 10% | 40% |
| 1er objet : [[Blade of The Ruined King]] | 2 | 2% | 50% |
| Core : [[Stridebreaker]] → [[Overlord's Bloodmail]] → [[Black Cleaver]] | 12 | 12% | 50% |
| Core : [[Stridebreaker]] → [[Overlord's Bloodmail]] → [[Sterak's Gage]] | 10 | 10% | 50% |
| Core : [[Stridebreaker]] → [[Sterak's Gage]] → [[Black Cleaver]] | 8 | 8% | 50% |
| Bottes : [[Plated Steelcaps]] | 47 | 47% | 51% |
| Bottes : [[Mercury's Treads]] | 23 | 23% | 44% |
| Bottes : [[Boots of Swiftness]] | 17 | 17% | 41% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 36 | 36% | 47% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 34 | 34% | 26% |
| Sorts : Flash + Ignite | 79 | 79% | 44% |
| Sorts : Flash + Teleport | 10 | 10% | 50% |
| Compétences : Q>W>E (WEQQQRQWQWRWWEEREE) | 93 | 93% | 43% |
| Compétences : W>Q>E (EWQWWRWQWQRQQEEREE) | 7 | 7% | 57% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Second Wind]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health Scaling | 16 | 16% | 62% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 11 | 11% | 18% |

**Objets les plus achetés** : [[Stridebreaker]] 91% (45% V) · [[Overlord's Bloodmail]] 50% (52% V) · [[Black Cleaver]] 42% (48% V) · [[Sterak's Gage]] 25% (48% V) · [[Hullbreaker]] 9% (44% V) · [[Spear of Shojin]] 5% (60% V) · [[Warmog's Armor]] 4% (50% V) · [[Blade of The Ruined King]] 2% (50% V) · [[Death's Dance]] 1% (0% V) · [[Thornmail]] 1% (100% V) · [[Randuin's Omen]] 1% (100% V) · [[Force of Nature]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sterak's Gage]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 33% V, ×1.9 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 39% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 32 parties, 53% V
- [[Boots of Swiftness]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 64% V

**Face à (même poste)** : [[Irelia]] 60% (10) · [[Fiora]] 43% (7) · [[Malphite]] 67% (6) · [[Zaahen]] 33% (6) · [[Jax]] 20% (5) · [[Ambessa]] 50% (4) · [[K'Sante]] 25% (4) · [[Akali]] 25% (4) · [[Olaf]] 75% (4) · [[Mordekaiser]] 0% (3)

## Conseils
**Avec :**
-

**Contre :**
-
