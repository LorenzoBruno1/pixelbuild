---
type: champion
id: RekSai
key: 421
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Rage
attack: 8
defense: 5
magic: 2
difficulty: 3
---
# Rek'Sai, the Void Burrower

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1345 apparitions : **20% de dégâts magiques**, soins 697/min, contrôle 1.0 s/min, encaisse 2194/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 99 |
| Régén PV | 2.5 | 0.5 |
| Rage | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 35 | 4.5 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.667 | 2% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Fury of the Xer'Sai
Rek'Sai generates Fury by Attacking and hitting with basic Abilities. She consumes this Fury while Burrowed to restore health.

- **Cooldown** : 0 s
- **Portée** : 0
- `HealAmount` = StatBySubPart
- Valeurs : `FuryFromAttacks` 25 · `FuryFromAbilities` 25 · `FuryMinionMod` 0.16 · `HealDuration` 3 · `PauseDuration` 5 · `HealPercentStartValue` 0.09 · `HealPercentEndValue` 0.2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Queen's Wrath / Prey Seeker
Rek'Sai's next 3 basic attacks deal bonus Physical Damage to nearby enemies.

While Burrowed, Rek'Sai launches a burst of void-charged earth that damages and reveals enemies hit.

**Infobulle** : Unburrowed: Rek'Sai's next 3 Attacks within {{ buffduration }} seconds gain {{ attackspeed*100 }}% Attack Speed and deal an additional {{ totaldamagetooltip }} physical damage to nearby enemies. Attacks refresh the duration of this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 / 3.5 / 3 / 2.5 / 2 s
- **Portée** : 325
- `TotalDamageTooltip` = 30% / 35% / 40% / 45% / 50% AD
- `BurrowDamageTooltip` = 50 / 80 / 110 / 140 / 170 + 25% bonus AD + 70% AP
- Valeurs : `BuffDuration` 3 · `UnburrowedBaseDamage` 5 / 10 / 15 / 20 / 25 · `UnburrowedADRatio` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `AoERange` 300 · `AttackSpeed` 0.35 · `BurrowedBaseDamage` 50 / 80 / 110 / 140 / 170 · `BurrowedBonusADRatio` 0.25 · `BurrowedAPRatio` 0.7 · `BurrowedCooldown` 12 / 11.5 / 11 / 10.5 / 10 · `BurrowedAoE` 200 · `BurrowedDebuffDuration` 5

### W · Burrow / Un-burrow
Rek'Sai burrows into the ground, gaining new abilities and increased Move Speed. Her vision range is reduced and she cannot use basic attacks.

While Burrowed, Rek'Sai may cast Unburrow to knock up and damage nearby enemies.

**Infobulle** : Unburrowed: Rek'Sai burrows into the ground, gaining access to new Abilities but cannot Attack. She gains {{ burrowedmovespeed }} Move Speed, {{ visionradiusmod*-100 }}% reduced vision range, and nearby enemies that move and are otherwise unseen will have their positions revealed to Rek'sai and her allies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 1650
- `UnburrowDamage` = 30 / 55 / 80 / 105 / 130 + 80% AP
- Valeurs : `BaseDamage` 30 / 55 / 80 / 105 / 130 · `ADRatio` 0.5 · `APRatio` 0.8 · `KnockupDuration` 1 · `KnockupImmunity` 10 / 9 / 8 / 7 / 6 · `ChampKnockbackRange` 250 · `OtherKnockbackRange` 175 · `KnockbackDuration` 0.3 · `Slow` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `SlowDuration` 1.25 · `VisionRadiusMod` -0.65 · `KnockupRange` 220 · `LockoutTime` 0.15 · `SearchRange` 1500 · `TremorTickTime` 1 · `DistanceCheck` 85 · `BurrowedMoveSpeed` 5 / 10 / 15 / 20 / 25

### E · Furious Bite / Tunnel
Rek'Sai bites her target, dealing physical damage, or bonus true damage if she has max Fury.

While Burrowed, Rek'Sai creates a re-usable, long lasting tunnel. Enemies can destroy it by standing on top of either entrance.

**Infobulle** : Unburrowed: Rek'Sai bites a target, dealing {{ spell.reksaie:basedamagecalculation }} physical damage. At max Fury, the bite deals {{ spell.reksaie:empowereddamagecalculation }} true damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Portée** : 250
- `BaseDamageCalculation` = 70 / 95 / 120 / 145 / 170 + 60% bonus AD
- `DashSpeed` = 500 + 100% Crit
- `{009db1c8}` = 10
- Valeurs : `BaseDamage` 70 / 95 / 120 / 145 / 170 · `BonusAD` 0.6 · `EmpoweredRatio` 1.2 · `DashDistance` 850 · `MinimumRange` 850 · `DashSpeedBase` 500 · `DashSpeedMod` 1 · `MaximumTunnels` 8 · `TunnelDurationMinutes` 10 · `TunnelReuseCooldown` 6 / 5 / 4 / 3 / 2 · `DashCooldown` 18 / 17 / 16 / 15 / 14 · `TunnelTimeRatio` 0.65

### R · Void Rush
Rek'Sai passively marks targets by damaging them. She can activate this ability to become briefly untargetable and lunge at a marked target for heavy damage based on their maximum health.

**Infobulle** : Rek'Sai targets an enemy damaged by her in the last {{ preymarkduration }} seconds and then dives underground, becoming Untargetable. Moments later, she leaps unstoppably at her target, dealing {{ rbasedamagecalc }} plus {{ percenthealthdamage }}% max Health physical damage and resets the cooldown of Burrow / Un-burrow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 1500
- `RBaseDamageCalc` = 150 / 250 / 350 + 100% bonus AD
- Valeurs : `TravelDistancePercent` 0.4 · `ExtraDistance` 125 · `LeapMovementSpeed` 1400 · `VODistance` 4000 · `DamageCheckRadius` 1000 · `PreyMarkDuration` 5 · `RBaseDamage` 150 / 250 / 350 · `PercentHealthDamage` 15 / 20 / 25 · `CastBuffDuration` 1.1 · `ADRatio` 1

## Builds observés (haut niveau)
Source : 1009 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Rek'Sai Jungle]] : 885 parties · 49% de victoires · 1er objet [[Stridebreaker]]
- [[Rek'Sai Top]] : 113 parties · 44% de victoires · 1er objet [[Titanic Hydra]]
- [[Rek'Sai Support]] : 11 parties · 55% de victoires · 1er objet [[Titanic Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Keeping tunnels spread out across the map will ensure you have choices when you want to cast Void Rush.
- Cast Burrow before travelling around the map to take advantage of the increased Move Speed and the safety provided by Tremor Sense.
- Tremor Sense can warn you of enemies closing in, and is particularly useful when entering enemy territory.

**Contre :**
- If you see one of Rek'Sai's tunnels, briefly stand on one of the entrances to destroy it.
- Rek'Sai's Furious Bite gains damage as she builds Fury. Be very careful around her when her Fury is full.
- When Rek'Sai is near, she can see the position of you and your allies, but only if you're moving.
