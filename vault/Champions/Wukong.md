---
type: champion
id: MonkeyKing
key: 62
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 8
defense: 5
magic: 2
difficulty: 3
---
# Wukong, the Monkey King

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3052 apparitions : **15% de dégâts magiques**, soins 293/min, contrôle 0.7 s/min, encaisse 2003/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 99 |
| Régén PV | 5.5 | 0.65 |
| Mana | 330 | 65 |
| Régén ressource | 8 | 0.8 |
| Armure | 31 | 4.7 |
| RM | 28 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.69 | 3% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Stone Skin
Wukong gains stacking armor and max health regeneration while fighting champions and monsters.

- **Cooldown** : 20 s
- **Portée** : 0
- `BonusArmor` = 4.5→10 (niv. 1→18)
- Valeurs : `CombatDuration` 3 · `StackDuration` 5 · `MaxStacks` 5 · `StackMultiplier` 1 · `HealthPercentPer5` 0.0035 · `TooltipMult` 6 · `TooltipMaxHealthPercentPer5` 2.1 · `FallOffRate` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Crushing Blow
Wukong's next attack gains attack range, deals bonus damage, and reduces the target's armor for a few seconds.

**Infobulle** : Wukong and his Clone's next Attack gains {{ attackrangebonus }} range, deals an additional {{ bonusdamagett }} physical damage, and removes {{ armorshredpercent*100 }}% Armor for {{ shredduration }} seconds.

This Ability's cooldown is reduced by {{ cooldowndecrease }} seconds every time Wukong or his Clone hit an enemy with an Attack or Ability.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 20
- **Portée** : 250 / 275 / 300 / 325 / 350
- `TotalDamage` = 20 / 45 / 70 / 95 / 120 + 50% bonus AD
- `BonusDamageTT` = 20 / 45 / 70 / 95 / 120 + 50% bonus AD
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `ADRatio` 0.5 · `ArmorShredPercent` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `ShredDuration` 3 · `BuffDuration` 6 · `AttackRangeBonus` 135 / 145 / 155 / 165 / 175 · `CooldownDecrease` 0.5

### W · Warrior Trickster
Wukong becomes Invisible and dashes in a direction, leaving behind a clone that will attack nearby enemies.

**Infobulle** : Wukong dashes and becomes Invisible for {{ stealthduration }} second, leaving behind a stationary Clone for {{ cloneduration }} seconds.

The Clone Attacks nearby enemies Wukong has recently damaged and will mimic his ultimate, each dealing {{ clonedamagemod*100 }}% of normal damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 275
- Valeurs : `CloneDamageMod` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `StealthDuration` 1 · `CloneDuration` 4 · `DashSpeed` 900 · `RangeClamp` 300 · `MinRange` 100

### E · Nimbus Strike
Wukong dashes to a targeted enemy and sends out images to attack enemies near his target, dealing damage to each enemy struck.

**Infobulle** : Wukong dashes to an enemy, sending out Clones that mimic the dash to up to {{ extratargets }} additional enemies nearby. Each enemy struck takes {{ totaldamage }} magic damage. He and his Clone gain {{ attackspeed*100 }}% Attack Speed for {{ attackspeedduration }} seconds.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.25 / 8.5 / 7.75 / 7 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 650
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `AttackSpeed` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `AttackSpeedDuration` 5 · `DashSpeed` 1050 · `EndPointOffsetDistance` 75 · `ExtraTargets` 2 · `ExtraTargetRange` 700 · `MonsterDamageRatio` 1

### R · Cyclone
Wukong's extends his staff and spins it around repeatedly, gaining Move Speed.

Enemies struck take damage and are knocked up.

**Infobulle** : Wukong gains {{ movespeed*100 }}% Move Speed and spins his staff, Knocking Up nearby enemies for {{ knockupduration }} seconds and take {{ totaldamagett }} plus {{ percenthpdamagett }} max Health physical damage over {{ spinduration }} seconds.

This Ability can be cast a second time within {{ recastwindow }} seconds before going on cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 110 / 90 s
- **Coût** : 100
- **Portée** : 315
- `DamagePerSecondTotal` = 138% AD
- `{26c20668}` = 0.04 / 0.06 / 0.08
- `MonsterCap` = ByCharLevelBreakpoints
- Valeurs : `KnockupDuration` 0.6 · `SpinDuration` 2 · `MoveSpeed` 0.2 · `BasePercentMaxHPDmgPerSec` 0.04 / 0.06 / 0.08 · `SecondsPerTick` 0.25 · `RecastWindow` 8 · `LockoutTimeBetweenCasts` 1 · `ADRatioPerSecond` 1.38

## Builds observés (haut niveau)
Source : 2011 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Wukong Jungle]] : 1652 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Wukong Top]] : 285 parties · 48% de victoires · 1er objet [[Trinity Force]]
- [[Wukong Support]] : 39 parties · 28% de victoires · 1er objet [[Eclipse]]
- [[Wukong Mid]] : 35 parties · 49% de victoires · 1er objet [[Trinity Force]]

## Conseils
**Avec :**
- Decoy and Nimbus Strike work well together to quickly strike your enemy and get out before they can retaliate.
- Try using Decoy near brush to make an enemy overreact to your movement.

**Contre :**
- Wukong will often use Decoy after Nimbus Strike. Try delaying your abilities by a short amount of time to ensure that you're hitting the real Wukong.
- Wukong becomes tougher to kill when surrounded by his enemies. Try to isolate him to gain an advantage.
