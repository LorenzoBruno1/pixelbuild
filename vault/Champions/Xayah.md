---
type: champion
id: Xayah
key: 498
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 10
defense: 6
magic: 1
difficulty: 5
---
# Xayah, the Rebel

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3256 apparitions : **1% de dégâts magiques**, soins 195/min, contrôle 0.7 s/min, encaisse 1175/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 107 |
| Régén PV | 3.25 | 0.75 |
| Mana | 340 | 40 |
| Régén ressource | 8.25 | 0.8 |
| Armure | 25 | 4.2 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.658 | 3.9% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Clean Cuts
After using an ability, Xayah's next basic attacks will hit all targets along their path and leave a Feather.

- **Cooldown** : 0 s
- **Portée** : 1000
- Valeurs : `PFeatherDuration` 6 · `PFeatherSpacingMin` 25 · `PFeatherSpacingMax` 40 · `PDamageFalloffMax` 0.55 · `PEmpoweredDuration` 8 · `PStacksPerCast` 3 · `PStackMax` 5 · `PDamageFalloffMin` 0.35 · `PDamageFalloffMid` 0.45

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Double Daggers
Xayah throws two damaging daggers that also drop Feathers she can recall.

**Infobulle** : Xayah throws two daggers, dealing {{ totaldamage }} physical damage each and leaving two Feathers. Targets hit after the first take {{ multihitdamage }} damage from each dagger.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 35
- **Portée** : 400
- `TotalDamage` = 45 / 60 / 75 / 90 / 105 + 50% bonus AD
- Valeurs : `BaseDamage` 45 / 60 / 75 / 90 / 105 · `MultiHitRatio` 0.5 · `StartingCastTime` 0.25 · `MinCastTime` 0.1 · `ASpeedCastTimeScalarPerHundrethSecond` 0.07 · `Missile1DelayTime` 0.334 · `Missile2DelayTime` 0.584 · `Missile1DelaySpeed` 3500 · `Missile2DelaySpeed` 3500

### W · Deadly Plumage
Xayah creates a storm of blades that increase her Attack Speed and damage while also granting her Move Speed if she attacks a champion.

**Infobulle** : Xayah creates a storm of blades for {{ wattackspeedduration }} seconds that grants her {{ wattackspeedamount }}% Attack Speed and cause her Attacks to fire a secondary blade that deals {{ bonusdamagepercent }}% damage.

When the secondary blade hits a champion, she grants herself {{ wmovespeedamount }}% Move Speed for {{ wmovespeedduration }} seconds.

If Rakan is nearby he will also gain the effects of this Ability, except he gains Move Speed when Xayah strikes a target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 1000
- Valeurs : `BonusDamagePercent` 25 · `WAttackSpeedAmount` 35 / 40 / 45 / 50 / 55 · `WAttackSpeedDuration` 4 · `WMoveSpeedAmount` 30 · `WMoveSpeedDuration` 1.5 · `WRakanSeekDistance` 1000

### E · Bladecaller
Xayah calls back all her dropped Feathers dealing damage and rooting enemies.

**Infobulle** : Xayah calls all Feathers back to her, dealing {{ featherdamage }} physical damage each. If {{ featherthreshold }} or more Feathers hit an enemy, they are Rooted for {{ rootduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 20
- **Portée** : 2000
- `FeatherDamage` = 50 / 65 / 80 / 95 / 110 + BADRatio × bonus AD
- Valeurs : `BaseDamage` 50 / 65 / 80 / 95 / 110 · `bADRatio` 0.4 · `CritRatio` 0.5 · `FeatherFalloff` 0.05 · `MinionMultiplier` 0.5 · `FeatherThreshold` 3 · `RootDuration` 1.25 · `FeatherReturnDelay` 0.25

### R · Featherstorm
Xayah leaps into the air becoming untargetable and throwing out a fan of daggers, dropping Feathers she can recall.

**Infobulle** : Xayah leaps into the air becoming Untargetable and Ghosted for 1.5 seconds before raining down daggers that deal {{ damage }} physical damage and leave behind a line of Feathers.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 450
- `Damage` = 200 / 300 / 400 + 100% bonus AD
- Valeurs : `RBaseDamage` 200 / 300 / 400 · `RAttackDelay` 1 · `RUntargetable` 1.25

## Builds observés (haut niveau)
Source : 2320 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Xayah ADC]] : 2320 parties · 53% de victoires · 1er objet [[Yun Tal Wildarrows]]

## Conseils
**Avec :**
- Xayah's attacks and abilities leave Feathers on the ground that she can later recall for massive area damage and control.
- Xayah can use Featherstorm to dodge almost any ability while also creating a ton of Feathers. Try to utilize the offensive and defensive aspects of this ability.

**Contre :**
- Xayah's Bladecaller will only root targets hit by 3 or more returning Feathers.
- Long fights in the same area with Xayah will allow her to drop a lot of Feathers. Try to stay on the move!
- Make sure you are ready when you go for the kill. Untargetability from Featherstorm can quickly turn an ambush in Xayah's favor.
