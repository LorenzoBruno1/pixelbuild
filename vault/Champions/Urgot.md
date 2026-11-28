---
type: champion
id: Urgot
key: 6
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 8
---
# Urgot, the Dreadnought

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1383 apparitions : **1% de dégâts magiques**, soins 195/min, contrôle 1.0 s/min, encaisse 2296/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 102 |
| Régén PV | 7.5 | 0.7 |
| Mana | 340 | 45 |
| Régén ressource | 7.25 | 0.8 |
| Armure | 36 | 5 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 3.75% |
| Portée | 350 | |
| Vitesse | 330 | |

## Passif · Echoing Flames
Urgot's basic attacks and Purge periodically trigger blasts of flame from his legs, dealing physical damage.

- **Portée** : 0
- `PerLegCD` = ByCharLevelBreakpoints
- `ADDamage` = StatBySubPart
- `PercentHPRatio` = ByCharLevelBreakpoints
- `MonsterCap` = 100→360 (niv. 1→18)
- `TriggerRange` = 650 + 100% bonus stat31
- `CastRange` = 700 + 100% bonus stat31
- Valeurs : `LegWarningTime` 2.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Corrosive Charge
Fires an explosive charge at the target location, dealing physical damage and slowing enemies caught in the explosion.

**Infobulle** : Urgot fires an explosive charge, dealing {{ totaldamage }} physical damage and Slowing by {{ slowamount*100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 70
- **Portée** : 800
- `TotalDamage` = 25 / 70 / 115 / 160 / 205 + 70% AD
- Valeurs : `SlowDuration` 1.25 · `SlowAmount` 0.45 / 0.5 / 0.55 / 0.6 / 0.65 · `BaseDamage` 25 / 70 / 115 / 160 / 205 · `ExplosionDelayPostMissile` 0.3 · `DelayOnMissileLaunch` 0.1 · `WHalterDuration` 0.3 · `AoERadius` 210

### W · Purge
Urgot slows himself while he unloads his weapon on nearby enemies. Prioritizes enemy champions Urgot has recently struck with other abilities and triggers Echoing Flames.

**Infobulle** : Passive: Urgot's other Abilities mark the last champion hit for 5 seconds.

Active: Urgot begins firing his chain gun at the closest enemy, prioritizing marked enemies. He Attacks them {{ wattackspersecond }} times a second dealing {{ damagepershot }} physical damage per shot. Urgot can move while firing and has {{ slowresistance }}% Slow resistance, but loses {{ movespeedmod }} Move Speed.

At max rank, this Ability lasts indefinitely and can be Toggled on and off.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 9 / 6 / 3 / 0 s
- **Coût** : 40 / 30 / 20 / 10 / 0
- **Portée** : 490
- `DamagePerShot` = 12 + 20% / 23.5% / 27% / 30.5% / 34% AD
- `RangeCheck` = 450 + 100% bonus stat31
- Valeurs : `ADRatioTT` 0.2 / 0.235 / 0.27 / 0.305 / 0.34 · `OnHitDamageReduction` 0.5 · `WAttacksPerSecond` 3 · `BaseDamage` 12 · `MinionMinimumDamage` 50 · `SlowResistance` 40 · `Duration` 4 / 4 / 4 / 4 / 25000 · `MoveSpeedMod` 125 · `MoveSpeedDuration` 0.5

### E · Disdain
Urgot charges in a direction, shielding himself and trampling non-champion enemies. If he catches an enemy champion, he will stop and hurl them out of his way.

**Infobulle** : Urgot charges forward, gaining {{ etotalshieldhealth }} Shield for {{ eshieldduration }} seconds. The first champion hit is Stunned for {{ stunduration }} seconds and thrown behind Urgot. All enemies Urgot collides with take {{ edamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15.5 / 15 / 14.5 / 14 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 475
- `ETotalShieldHealth` = 55 / 75 / 95 / 115 / 135 + 135% bonus AD + 13.5% bonus Current HP
- `EDamage` = 90 / 120 / 150 / 180 / 210 + 100% bonus AD
- Valeurs : `EShieldDuration` 4 · `EShieldBaseHealth` 55 / 75 / 95 / 115 / 135 · `EShieldbADRatio` 1.35 · `EBaseDamage` 90 / 120 / 150 / 180 / 210 · `EShieldBonusHealthRatio` 0.135 · `StunDuration` 1.5 · `BaseDashSpeed` 1200 · `MinimumDashRange` 450 · `ThrowDistance` 100 · `WHalterDuration` 1.5

### R · Fear Beyond Death
Urgot fires a chem-drill that impales the first enemy champion hit. If that champion falls below a health threshold, Urgot judges them weak and can execute them.

**Infobulle** : Urgot fires a chem-drill, impaling the first champion hit, dealing {{ rcalculateddamage }} physical damage and Slowing for {{ rslowduration }} seconds by 1% per 1% missing Health, up to {{ rmovespeedmod }}%.

If the impaled victim falls below {{ rhealththreshold }}% Health, Urgot can Recast this Ability, Suppressing the victim and dragging them to himself. On reaching Urgot, they are killed and nearby enemies are Feared for {{ rfearduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 2500
- `RCalculatedDamage` = 100 / 225 / 350 + 50% bonus AD
- Valeurs : `RBaseDamage` 100 / 225 / 350 · `RBonusADRatio` 0.5 · `RMoveSpeedMod` 75 · `RSlowDuration` 4 · `RSlowMultiplier` 1 · `RFearDuration` 1.5 · `RHealthThreshold` 25 · `RChannelTimeReel` 1 · `RFearRadius` 600

## Builds observés (haut niveau)
Source : 829 parties Maître+ (patchs 16.22, 16.23), patch de référence 16.23.

- [[Urgot Top]] : 779 parties · 53% de victoires · 1er objet [[Black Cleaver]]
- [[Urgot Jungle]] : 20 parties · 40% de victoires · 1er objet [[Black Cleaver]] ⚠️ petit échantillon
- [[Urgot Mid]] : 18 parties · 39% de victoires · 1er objet [[Black Cleaver]] ⚠️ petit échantillon
- [[Urgot Support]] : 12 parties · 42% de victoires · 1er objet [[Black Cleaver]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Pay attention to your individual leg's cooldowns, as they make for a signficiant portion of your damage
- Land Corrosive Charge or Disdain to lock on to target's with Purge - a great way to trigger multiple legs in rapid succession.
- Save Fear Beyond Death for opponents you know are already too weak to survive. It's especially good for picking off fleeing foes.

**Contre :**
- Urgot relies heavily on blasting opponents with his legs, which have their own cooldowns and only detonate when he attacks in the direction they are facing. Avoid getting hit by multiple.
- Urgot can deal and absorb tremendous amounts of damage with Purge, but slows himself while firing.
- If you are struck by Fear Beyond Death, do your best to avoid falling below the execution threshold (25% of your Maximum Health) until the effect times out.
