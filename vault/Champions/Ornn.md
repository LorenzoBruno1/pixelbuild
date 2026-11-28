---
type: champion
id: Ornn
key: 516
patch: "16.23.1"
classes: [Tank]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 5
defense: 9
magic: 3
difficulty: 5
---
# Ornn, The Fire below the Mountain

Classes : [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1637 apparitions : **65% de dégâts magiques**, soins 191/min, contrôle 1.5 s/min, encaisse 2951/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 660 | 109 |
| Régén PV | 9 | 0.9 |
| Mana | 341 | 65 |
| Régén ressource | 8 | 0.6 |
| Armure | 33 | 5.2 |
| RM | 32 | 2.05 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Living Forge
Ornn gains an additional bonus Armor and Magic Resist from all sources.

Ornn can spend gold to forge non-consumable items anywhere.

Additionally, he can create masterwork items for himself and for his allies.

- **Cooldown** : 0 s
- `{7325018d}` = 90→10 (niv. 1→18)
- Valeurs : `MasterworkLevel` 13 · `BaseStatAmp` 0.1 · `AdditionalMythicStatAmp` 0.04 · `GameModeInteger` 1 · `UpgradeTotalGoldValue` 1000 · `UpgradeADEff` 35 · `UpgradeAPEff` 20 · `UpgradeHPEff` 2.66 · `UpgradeAREff` 20 · `UpgradeMREff` 18 · `UpgradeAHEff` 31.2 · `UpgradeASEff` 30

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Volcanic Rupture
Ornn slams the ground, sending out a fissure dealing damage and slowing enemies hit. After a small delay, a magma pillar forms at the end location.

**Infobulle** : Ornn slams the ground, creating a fissure dealing {{ totaldamage }} physical damage and Slowing by {{ slowamount }}% for {{ slowduration }} seconds. A pillar of rock forms at the fissure's end for {{ pillarduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 45
- **Portée** : 800
- `TotalDamage` = 20 / 45 / 70 / 95 / 120 + 110% AD
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `PillarDuration` 4 · `SlowAmount` 40 · `SlowDuration` 2

### W · Bellows Breath
Ornn advances, breathing fire. Enemies hit by the final gout of flame become Brittle.

**Infobulle** : Ornn stomps forward Unstoppably while breathing fire, dealing {{ maxpercenthpperticktooltip }}% max Health magic damage over {{ breathduration }} seconds. Enemies hit by the final bout of flame become Brittle for {{ brittleduration }} seconds.

Immobilizing effects on Brittle targets have their duration increased by 30% and deal an additional {{ brittlepercentmaxhpcalc }} max Health magic damage. Ornn's Attacks against Brittle targets Knock them Back, dealing the additional damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- `BrittlePercentMaxHPCalc` = 0.09→0.17 (niv. 1→18)
- `TotalMinimumDamage` = ProductOfSubParts
- `TotalMonsterDamageCap` = 52 / 64 / 76 / 88 / 100
- Valeurs : `MinimumDamagePerTick` 16 / 26 / 36 / 46 / 56 · `NumberOfTicks` 5 · `BaseDamageTooltip` 100 / 150 / 200 / 250 / 300 · `BreathDuration` 0.75 · `RectangleWidth` 175 · `RectangleLength` 500 · `MovementSpeedReduction` 0.35 · `FinalTickRectangleLength` 560 · `PercentHPPerTick` 0.024 / 0.026 / 0.028 / 0.03 / 0.032 · `MaxPercentHPPerTickTooltip` 12 / 13 / 14 / 15 / 16 · `MonsterDamagePerTickCap` 52 / 64 / 76 / 88 / 100 · `BrittleDuration` 3

### E · Searing Charge
Ornn charges, dealing damage to enemies he passes through. If Ornn collides with terrain while charging, the impact creates a shockwave around him which deals damage and knocks up enemies.

**Infobulle** : Ornn charges, dealing {{ totaldamage }} physical damage. If Ornn rams into terrain, he creates a shockwave that Knocks Up enemies for {{ knockupduration }} seconds and applies the same damage to those not hit by the charge.

Ornn's charge destroys magma pillars and terrain created by enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13.5 / 13 / 12.5 / 12 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 450
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 40% bonus Armor + 40% bonus MS
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `KnockupDuration` 1.25 · `DashRange` 650 · `ShockwaveRadius` 360 · `DashWallCheating` 150 · `DashSpeed` 1600 · `DashRadius` 175 · `ArmorRatio` 0.4 · `MRRatio` 0.4

### R · Call of the Forge God
Ornn summons a massive elemental at a location which travels toward him with increasing speed. Enemies run over by the elemental take damage, are slowed and are made Brittle. Ornn can recast the ability to charge into the elemental, redirecting it in the direction he hits it, causing the elemental to affect any enemies it runs over to be knocked up, dealing the same damage and re-applying Brittle.

**Infobulle** : Ornn summons a massive lava elemental, which stampedes towards him, dealing {{ rdamagecalc }} magic damage, applying Brittle to, and Slowing enemies hit by {{ rslowpercentbasepremath }}% for {{ brittledurationtooltiponly }} seconds.

Ornn can Recast to dash with a headbutt. If he dashes into the elemental, he redirects and empowers it, causing it to Knock Up the first champion for {{ rstunduration }} second and subsequent champions for {{ minstun }} seconds. The elemental also deals {{ rdamagecalc }} magic damage and reapplies Brittle.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 2500
- `RDamageCalc` = 125 / 175 / 225 + 20% AP
- `MinStun` = ProductOfSubParts
- Valeurs : `RCastRange` 2500 · `RBaseDamage` 125 / 175 / 225 · `RMissileMaxSpeed` 1200 · `RMissileAccelerationBase` 100 · `RSlowPercentBasePreMath` 40 / 50 / 60 · `RSlowDuration` 2 · `RRatio` 0.2 · `BrittleDurationTOOLTIPONLY` 3 · `RStunDuration` 1 · `RStunReduction` 0.5

## Builds observés (haut niveau)
Source : 1148 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ornn Top]] : 1100 parties · 51% de victoires · 1er objet [[Sunfire Aegis]]
- [[Ornn Support]] : 25 parties · 40% de victoires · 1er objet [[Knight's Vow]] ⚠️ petit échantillon
- [[Ornn Mid]] : 23 parties · 35% de victoires · 1er objet [[Hollow Radiance]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Learning build paths of items can help quickly select upgrades in lane.
- Volcanic Rupture can be used to set up zoning areas to threaten enemies.
- The order of your abilties matters! Try to optimize Brittle usage.

**Contre :**
- Try to stay away from walls. Ornn is much less strong if he cannot stun you.
- Attack Ornn to keep him from creating items in lane.
