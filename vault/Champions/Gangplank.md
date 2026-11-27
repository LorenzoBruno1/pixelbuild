---
type: champion
id: Gangplank
key: 41
patch: "16.23.1"
classes: [Fighter]
profile: [AD]
resource: Mana
attack: 7
defense: 6
magic: 4
difficulty: 9
---
# Gangplank, the Saltwater Scourge

Classes : [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 282 apparitions : **21% de dégâts magiques**, soins 262/min, contrôle 0.4 s/min, encaisse 1440/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 114 |
| Régén PV | 6 | 0.6 |
| Mana | 280 | 60 |
| Régén ressource | 8 | 0.7 |
| Armure | 31 | 4.7 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 3.2% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Trial by Fire
Every few seconds, Gangplank's melee strike will set his opponent on fire.

- **Portée** : 0
- `TotalDamage` = 50→250 (niv. 1→18) + 100% bonus AD
- `MoveSpeed` = 0.15→0.3 (niv. 1→18)
- Valeurs : `Cooldown` 15 · `MoveSpeedDuration` 2 · `DoTDuration` 2.5 · `TurretDamageMult` 0.5 · `ADRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Parrrley
Shoots target, plundering Gold for each enemy unit killed.

**Infobulle** : {{Spell_GangplankQWrapper_Tooltip_{{ gamemodeinteger }}}}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4.5 s
- **Coût** : 50 / 45 / 40 / 35 / 30
- **Portée** : 625
- `ShotDamage` = 10 / 40 / 70 / 100 / 130 + 100% AD
- Valeurs : `SpellDamage` 10 / 40 / 70 / 100 / 130 · `ADRatio` 1 · `CherryRatio` 0.07 · `GameModeInteger` 1 · `CritDamageMod` 1 · `GoldProc` 3 / 4 / 5 / 6 / 7 · `SSProc` 4 / 5 / 6 / 7 / 8 · `PlunderThreshold` 500

### W · Remove Scurvy
Eats citrus to cure crowd control effects and restore Health.

**Infobulle** : Gangplank consumes a large amount of citrus fruit, removing all Disabling effects and restoring {{ basehealth }} plus {{ percentheal }}% missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- `BaseHealth` = 45 / 70 / 95 / 120 / 145 + 90% AP
- Valeurs : `BaseHeal` 45 / 70 / 95 / 120 / 145 · `PercentHeal` 13 · `BuffDuration_unused` 0.25 · `HasteAmount` 200 · `SteroidAmount_unused` 30 / 40 / 50 / 60 / 70

### E · Powder Keg
Gangplank uncovers a powder keg at target location. If he attacks it, it explodes, spreading the attack's damage to enemies in the area, slowing them.

**Infobulle** : Gangplank places a powder keg that can be attacked by Gangplank and enemy champions for {{ barrelduration }} seconds. When an enemy destroys it, the keg is defused. When Gangplank destroys it, it explodes, Slowing by {{ finalslowamount }}% for {{ debuffduration }} seconds and dealing the Attack's damage, ignoring {{ barrelarmorpenetration }}% Armor. Champions take an additional {{ bonusdamagetochampions }} physical damage.

Keg health decays every {{ barreldecaytime }} seconds. Keg explosions detonate other kegs with overlapping blast zones, but don't deal damage to the same target more than once. Keg explosions triggered by Parrrley will grant the bonus gold for targets killed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 1000
- `FinalSlowAmount` = 40 / 50 / 60 / 70 / 80
- `BarrelDecayTime` = ByCharLevelBreakpoints
- Valeurs : `BarrelSlow` 40 / 50 / 60 / 70 / 80 · `MaxBarrels` 3 / 3 / 4 / 4 / 5 · `DebuffDuration` 2 · `BonusDamageToChampions` 75 / 95 / 115 / 135 / 155 · `BarrelDuration` 25 · `BarrelBaseDecay` 2 · `BarrelEnemyGoldBounty` 10 · `MinionDamagePercentage` 100 · `CooldownBetweenBarrels` 0.5 · `BarrelArmorPenetration` 40

### R · Cannon Barrage
Gangplank signals his ship to bombard an area, slowing and damaging enemies.

**Infobulle** : Gangplank signals his ship to fire {{ totalwavestooltip }} waves of cannonballs anywhere on the map over {{ zoneduration }} seconds. Each wave Slows by {{ slowpercent }}% for {{ slowduration }} seconds and deals {{ onewavedamage }} magic damage. Maximum damage: {{ totaldamagetooltip }}

This Ability can be upgraded in the shop via Parrrley.

Fire at Will: Fires 6 additional waves of cannonballs.
Death's Daughter: Fires a Mega-Cannonball that deals {{ deathsdaughterdamage }} true damage and Slows by {{ deathsdaughterslow }}% for {{ deathsdaughterslowduration }} second.
Raise Morale: Allies inside Cannon Barrage gain {{ raisemoralehaste }}% Move Speed for {{ raisemoralehasteduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- `OneWaveDamage` = 40 / 70 / 100 + 10% AP
- `DeathsDaughterDamage` = 120 / 210 / 300 + 30% AP
- Valeurs : `DamagePerWave` 40 / 70 / 100 · `DeathsDaughterBaseDamage` 120 / 210 / 300 · `RaiseMoraleHaste` 40 · `ZoneDuration` 8 · `CannonDelay` 0.5 · `CannonInterval` 2 · `SlowPercent` 30 · `SlowDuration` 0.5 · `DeathsDaughterSlow` 75 · `DeathsDaughterSlowDuration` 1 · `RaiseMoraleHasteDuration` 2 · `TotalWavesTooltip` 12

## Builds observés (haut niveau)
Source : 173 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Gangplank Top]] : 157 parties · 56% de victoires · 1er objet [[Essence Reaver]]
- [[Gangplank Mid]] : 16 parties · 56% de victoires · 1er objet [[Essence Reaver]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Parrrley applies On Hit effects like Frozen Mallet or Black Cleaver.
- Paying attention to low-health enemies on the map can land you a surprise kill with Cannon Barrage.
- Try placing Cannon Barrage on the path of escape to cut off fleeing enemies.

**Contre :**
- Parrrley deals a high amount of physical damage. Items that grant Armor can help if an enemy Gangplank is doing well.
- Once Gangplank reaches level 6, watch out for his global-range ultimate, Cannon Barrage!
