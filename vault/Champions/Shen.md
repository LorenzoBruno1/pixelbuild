---
type: champion
id: Shen
key: 98
patch: "16.23.1"
classes: [Tank]
profile: [Tank]
resource: Energy
attack: 3
defense: 9
magic: 3
difficulty: 4
---
# Shen, the Eye of Twilight

Classes : [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1784 apparitions : **44% de dégâts magiques**, soins 166/min, contrôle 1.2 s/min, encaisse 2427/min.
Profils : [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 99 |
| Régén PV | 8.5 | 0.75 |
| Energy | 400 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.751 | 3% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Ki Barrier
After casting a spell, Shen gets a shield. Affecting other champions reduces the cooldown of this effect.

- **Cooldown** : 11 s
- **Portée** : 0
- `{58a09e24}` = 47→120 (niv. 1→18) + 13% bonus Current HP
- `ShieldCooldownReduction` = ByCharLevelBreakpoints
- `{87290189}` = 47→101 (niv. 1→18) + 7% bonus Current HP
- `{7e912bc4}` = {f3cbe7b2}
- `{a7305d7f}` = {f3cbe7b2}
- Valeurs : `ShieldDuration` 2.5 · `LeashDistanceThreshold` 3500 · `LeashPreferredResultDistance` 2250 · `DirectionIndicatorMinimumDistance` 150 · `PassiveCDFlexAmount` 0.125 · `ShieldCooldown` 11 · `ShenZedQuestShieldMultiplier` 1.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Twilight Assault
Shen recalls his spirit blade to attack with it, dealing damage based on the target's max health. The attacks are greatly empowered if it collides with an enemy champion, and all collided enemies are slowed while running away from Shen.

**Infobulle** : Shen recalls his Spirit Blade. Enemies hit by the pull are Slowed by {{ slowpercent }}% while moving away from Shen for the next {{ slowduration }} seconds.

Additionally, Shen's next {{ numenhancedattacks }} Attacks deal an additional {{ baseflatdamage }} plus {{ basepercenthealth }} max Health magic damage. If Shen hit an enemy champion with the Spirit Blade, the damage is increased to {{ baseflatdamage }} plus {{ emppercenthealth }} max Health magic damage and he gains {{ steroidas }}% Attack Speed for those Attacks.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.25 / 6.5 / 5.75 / 5 s
- **Coût** : 140 / 130 / 120 / 110 / 100
- `BaseFlatDamage` = ByCharLevelBreakpoints
- `BasePercentHealth` = 2 / 2.5 / 3 / 3.5 / 4 + 1.5% AP
- `EmpPercentHealth` = 5 / 5.5 / 6 / 6.5 / 7 + 2% AP
- Valeurs : `QBaseOnHitDamage` 10 · `QPerLevelOnHitDamage` 6 · `QTowerDamageModifier` 1 · `QCollisionRadiusStart` 110 · `QCollisionRadiusEnd` 130 · `MonsterAmp` 1 · `BasePercentDamage` 2 / 2.5 / 3 / 3.5 / 4 · `NumEnhancedAttacks` 3 · `SlowPercent` 25 / 30 / 35 / 40 / 45 · `SlowDuration` 2 · `EnhancedPercentDamage` 5 / 5.5 / 6 / 6.5 / 7 · `MinionDamageCap` 120 / 140 / 160 / 180 / 200 · `AttackBuffDuration` 8 · `SteroidAS` 50 · `SteroidDuration` 75

### W · Spirit's Refuge
Attacks that would hit Shen or his allies near his spirit blade are blocked.

**Infobulle** : Shen creates a defensive zone at his Spirit Blade for {{ zoneduration }} seconds. Attacks against allied champions in the zone are blocked. 

If there are no champions to protect in the zone when it starts, it will wait for up to {{ zonedelay }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 40
- Valeurs : `ZoneDuration` 1.75 · `ZoneDelay` 2

### E · Shadow Dash
Shen dashes in a direction, taunting enemies in his path.

**Infobulle** : Passive: Dealing damage with Twilight Assault or this Ability recovers {{ energyrefund }} Energy.

Active: Shen dashes, Taunting champions and jungle monsters for {{ ccduration }} seconds and dealing {{ tauntdamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Coût** : 150
- **Portée** : 600
- `energyrefund` = ByCharLevelBreakpoints
- `TauntDamage` = 60 / 85 / 110 / 135 / 160 + 11% bonus Current HP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `BonusHPRatio` 0.11 · `CCDuration` 1.5 · `CollisionPadding` 25 · `DepartureCollisionRadius` 125 · `ArrivalCollisionRadius` 150 · `DashBonusSpeed` 800 · `MinimumDistance` 300

### R · Stand United
Shen shields target allied champion from incoming damage, and soon after teleports to their location.

**Infobulle** : Shen grants an allied champion anywhere on the map between {{ shield }} and {{ maxshield }} Shield based on their missing Health for {{ shieldduration }} seconds (max Shield at 60% missing Health). After channeling for {{ channelduration }} seconds, Shen teleports to his ally's location with his Spirit Blade.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 200 / 180 / 160 s
- `Shield` = 120 / 220 / 320 + 15% bonus Current HP + 135% AP
- Valeurs : `ArrivalPersonalSpace` 175 · `ArrivalCheckRadiusVisible` 2000 · `ArrivalCheckRadiusInvisible` 600 · `BaseShieldAmount` 120 / 220 / 320 · `ShieldAPRatio` 1.35 · `MaxShieldThreshold` 0.4 · `MaxShieldMult` 1.6 · `ShieldDuration` 5 · `ChannelDuration` 3

## Builds observés (haut niveau)
Source : 1219 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Shen Top]] : 842 parties · 49% de victoires · 1er objet [[Titanic Hydra]]
- [[Shen Support]] : 273 parties · 50% de victoires · 1er objet [[Heartsteel]]
- [[Shen Jungle]] : 87 parties · 44% de victoires · 1er objet [[Titanic Hydra]]
- [[Shen Mid]] : 17 parties · 59% de victoires · 1er objet [[Titanic Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Keep an eye on allies and be ready to save them with your teleport.
- Leverage your Energy to get a long-term advantage over Mana users.

**Contre :**
- Be ready to dodge Shen's taunt and punish him if he misses.
- Once Shen reaches level 6, watch out for his global-range ultimate, which can turn fights quickly.
