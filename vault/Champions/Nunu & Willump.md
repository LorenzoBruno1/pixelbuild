---
type: champion
id: Nunu
key: 20
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, Healer, Tank]
resource: Mana
attack: 4
defense: 6
magic: 7
difficulty: 4
---
# Nunu & Willump, the Boy and His Yeti

Classes : [[Classe Tank]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1167 apparitions : **94% de dégâts magiques**, soins 558/min, contrôle 1.2 s/min, encaisse 2137/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 90 |
| Régén PV | 5 | 0.8 |
| Mana | 280 | 42 |
| Régén ressource | 7 | 0.5 |
| Armure | 29 | 4.2 |
| RM | 32 | 2.05 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.625 | 2.25% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Call of the Freljord
Nunu increases the attack speed and Move Speed of Willump and a nearby ally, and causes Willump's basic attacks to damage enemies around the target.

- **Cooldown** : 20 s
- **Coût** : 40
- **Portée** : 20
- `CleaveDamage` = 30% AD
- Valeurs : `MonsterRadius` 700 · `LargeRadius` 1000 · `BloodBoilBaseDuration` 4 · `ADRatioForAOE` 0.3 · `ASIncrease` 0.2 · `MSIncrease` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Consume
Willump takes a bite out of a minion, monster, or enemy champion, dealing damage and healing himself.

**Infobulle** : Nunu asks Willump to take a bite of an enemy, dealing {{ monsterminiondamage }} true damage and restoring {{ monsterhealing }} Health when used against a minion or jungle monster. Against a champion, it instead deals {{ totalchampiondamage }} magic damage and restores {{ championhealing }} Health.

The healing is increased by {{ lowhealthhealingscalar*100 }}% when Nunu and Willump are below {{ lowhealththreshhold*100 }}% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 60
- **Portée** : 125
- `MonsterHealing` = 65 / 95 / 125 / 155 / 185 + 10% bonus Current HP + 90% AP
- `TotalChampionDamage` = 60 / 100 / 140 / 180 / 220 + 5% bonus Current HP + 65% AP
- Valeurs : `MonsterMinionDamage` 400 / 600 / 800 / 1000 / 1200 · `BaseHealing` 65 / 95 / 125 / 155 / 185 · `ChampionDamage` 60 / 100 / 140 / 180 / 220 · `PercentageOfBonusHP` 0.1 · `ChampionHealingScalar` 0.6 · `LowHealthThreshhold` 0.5 · `LowHealthHealingScalar` 0.5 · `BonusMaxHPDamage` 0.05 · `ChampDamageAPRatio` 0.65 · `MonsterHealingAPRatio` 0.9

### W · Biggest Snowball Ever!
Willump creates a snowball that grows in size and speed as he rolls it.  The snowball damages and knocks up enemies.

**Infobulle** : Nunu and Willump create a snowball that grows in size and speed as they roll it. They turn slower while rolling it, but can increase turning speed by holding the turn.

The snowball does between {{ noimpactsnowballdamage }} and {{ maximumsnowballdamage }} magic damage, and Knocks Up for between {{ baseknockupduration }} and {{ maximumstunduration }} seconds when it collides with a champion, large monster or wall. These values scale up with distance rolled.

Nunu and Willump can Recast to let the snowball go early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 7500
- `MaximumSnowballDamage` = 180 / 225 / 270 / 315 / 360 + 150% AP
- `MaximumStunDuration` = 0.5 + 0.75
- Valeurs : `MonsterCollisionRadiusScalar` 1.25 · `MonsterImpactRadiusScalar` 1.75 · `InitialCastRadiusScalar` 2.5 · `WalkDistanceAfterThrow` 350 · `TurnRateMultiplier1` 1.75 · `TurnRateMultiplier2` 2.5 · `TurnRateMultiplier3` 3.25 · `TurnRateMultTime1` 1 · `TurnRateMultTime2` 2 · `TurnRateMultTime3` 3 · `BaseDamage` 180 / 225 / 270 / 315 / 360 · `MaxDamageTime` 5 · `MaxDamageScalar` 1 · `MaxDuration` 10 · `BaseKnockupDuration` 0.5 · `AdditionalKnockupOverTime` 0.25 · `AdditionalStunDurationOverTime` 0.75 · `NoImpactDamageScalar` 0.333 · `MaximumSnowballRollDistance` 1750 · `MinimumSnowballRollDistance` 750 · `SlowAmount` -0.5 · `SlowDuration` 1 · `MinimumSnowballRadius` 75 · `MaximumSnowballRadius` 200 · `AdditionalStartingSpeed` 75 · `AdditionalSpeedPerLevel` 10 · `AdditionalSpeedCapPerLevel` 10 · `MinimumSnowballMissileSpeed` 350 · `LargeSnowballTime` 5 · `MediumSnowballTime` 2.5 · `LargeSnowballMissileWidth` 200 · `MediumSnowballMissileWidth` 138 · `SmallSnowballMissileWidth` 75 · `MaximumAPRatio` 1.5

### E · Snowball Barrage
Nunu throws multiple snowballs that damage enemies.  When he's finished, Willump roots any champions or large monsters that were hit by a snowball.

**Infobulle** : Nunu throws three snowballs, dealing {{ totalsnowballdamage }} magic damage per snowball and Slowing enemies hit by all three by {{ slowamount*-100 }}% for {{ slowduration }} second. Nunu can Recast this up to twice more.

After {{ totalspellduration }} seconds, Nunu Roots all nearby enemies that had been Slowed by the snowballs for {{ rootduration }} seconds and deals an additional {{ totalrootdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 625
- `TotalSnowballDamage` = 15 / 22.5 / 30 / 37.5 / 45 + 12% AP
- `TotalRootDamage` = 20 / 30 / 40 / 50 / 60 + 80% AP
- `RootDuration` = 0.5→1.5 (niv. 1→18)
- Valeurs : `BaseDamage` 15 / 22.5 / 30 / 37.5 / 45 · `SlowAmount` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `SlowDuration` 1 · `RootDamage` 20 / 30 / 40 / 50 / 60 · `TotalSpellDuration` 3 · `DelayBetweenSnowballs` 0.15 · `SplashConeLength` 225 · `SplashConeAngle` 22.5

### R · Absolute Zero
Nunu & Willump create a powerful blizzard in an area that slows enemies and deals massive damage at the end.

**Infobulle** : Nunu and Willump channel a powerful blizzard for up to {{ channelduration }} seconds. Enemies inside are Slowed by {{ slowstartamount*-100 }}%, increasing to {{ maxslowamount*-100 }}% over the duration. Nunu and Willump also gain {{ totalshieldamount }} Shield for the duration before decaying over {{ shielddecayduration }} seconds afterwards.

When the blizzard ends, it detonates, dealing up to {{ maximumdamage }} magic damage based on channel time. Nunu and Willump can Recast to end the blizzard early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 650
- `TotalShieldAmount` = 65 / 75 / 85 + 30% / 40% / 50% bonus Current HP + 150% AP
- `MaximumDamage` = 750 / 1100 / 1450 + 300% AP
- Valeurs : `BaseDamage` 750 / 1100 / 1450 · `SlowStartAmount` -0.5 · `MaxSlowAmount` -0.95 · `ChannelDuration` 3 · `SlowDuration` 3 · `MaxShieldDuration` 6 · `ShieldDecayDuration` 3 · `BaseShieldAmount` 65 / 75 / 85 · `ShieldBonusHealthPercent` 0.3 / 0.4 / 0.5

## Builds observés (haut niveau)
Source : 1016 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Nunu & Willump Jungle]] : 780 parties · 53% de victoires · 1er objet [[Liandry's Torment]]
- [[Nunu & Willump Mid]] : 136 parties · 57% de victoires · 1er objet [[Stormsurge]]
- [[Nunu & Willump Support]] : 87 parties · 54% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Nunu & Willump Top]] : 13 parties · 46% de victoires · 1er objet [[Stormsurge]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Consume allows Nunu to stay in a lane against ranged opponents.
- You can choose to interrupt Absolute Zero early for partial damage if an opponent is about to run out of range.
- It's often beneficial to delay the casting of Absolute Zero until the initial round of disables are used. Try to hang back before rushing into a team fight.

**Contre :**
- Interrupting the charge up on Absolute Zero will lower the amount of damage your team takes.
- Using Summoner Flash is a surefire way to escape Absolute Zero.
- Biggest Snowball Ever moves very fast but cannot turn as quickly, so don't try to escape it by running away in a straight line.  Instead, make sudden, sharp turns.
