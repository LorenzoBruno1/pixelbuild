---
type: champion
id: Rammus
key: 33
patch: "16.23.1"
classes: [Tank]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 10
magic: 5
difficulty: 5
---
# Rammus, the Armordillo

Classes : [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1285 apparitions : **67% de dégâts magiques**, soins 362/min, contrôle 1.5 s/min, encaisse 3095/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 100 |
| Régén PV | 8 | 0.55 |
| Mana | 310 | 33 |
| Régén ressource | 7.85 | 0.5 |
| Armure | 35 | 4.5 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.7 | 2.215% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Spiked Shell
Rammus gains bonus Attack Damage scaling with his Armor and Magic Resistance.

- **Portée** : 0
- `TotalDamage` = 15% Armor + 15% MS
- Valeurs : `ArmorRatio` 0.15 · `MagicResistRatio` 0.15 · `BaseDamage` 10

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Powerball
Rammus accelerates in a ball towards his enemies, dealing damage and slowing targets affected by the impact.

**Infobulle** : Rammus curls into a ball, gaining {{ minimummovespeed }} Move Speed, accelerating up to {{ maximummovespeed }} Move Speed over {{ rollduration }} seconds. Rammus stops after colliding with an enemy, dealing {{ powerballdamage }} magic damage, Knocking Back, and Slowing nearby enemies by {{ slowpercent }}% for {{ slowduration }} second.

Recast: Rammus ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 60
- **Portée** : 300
- `PowerBallDamage` = 80 / 120 / 160 / 200 / 240 + 100% AP
- `MinimumMoveSpeed` = 0.25→0.391 (niv. 1→18)
- Valeurs : `QBaseDamage` 80 / 120 / 160 / 200 / 240 · `MSMultiplier` 1 · `APRatio` 1 · `RollDuration` 6 · `StunDuration` 0.35 · `KnockbackDistance` 125 · `HeightVariable` 25 · `SelfStunTiming` 0.25 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `SlowDuration` 1

### W · Defensive Ball Curl
Rammus goes into a defensive formation, vastly increasing his Armor and Magic Resistance, and returning damage to enemies that attack him.

**Infobulle** : Rammus enters a defensive formation for {{ buffduration }} seconds, gaining {{ bonusarmortooltip }} Armor and {{ bonusmrtooltip }} Magic Resist and dealing {{ returndamagecalc }} magic damage to enemies that Attack him.

Recast: Rammus ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40
- **Portée** : 300
- `ReturnDamageCalc` = 15 + 10% Armor + 10% MS
- `BonusArmorTooltip` = ProductOfSubParts + 30% / 35% / 40% / 45% / 50% Armor
- `BonusMRTooltip` = ProductOfSubParts + 30% / 35% / 40% / 45% / 50% MS
- `RecastDamageTooltip` = 15 + 10% Armor + 10% MS
- Valeurs : `BonusArmorPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `BonusMRPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `FlatBonusArmor` 25 / 30 / 35 / 40 / 45 · `FlatBonusMR` 20 / 25 / 30 / 35 / 40 · `BuffDuration` 7 · `DamageArmorRatio` 0.1 · `DamageMRRatio` 0.1 · `FlatDamageReturn` 15

### E · Frenzying Taunt
Rammus taunts an enemy champion or monster into a reckless assault against him.

**Infobulle** : Rammus Taunts an enemy champion or monster for {{ duration }} seconds. Monsters are dealt {{ monsterdamagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50
- **Portée** : 325
- `MonsterDamageCalc` = 80 / 100 / 120 / 140 / 160 + 70% AP
- Valeurs : `Duration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `MonsterDamage` 80 / 100 / 120 / 140 / 160 · `APRatio` 0.7

### R · Soaring Slam
Rammus hops into the air and slams down at a target area, dealing magic damage and slowing enemies. If cast while Rammus is in Powerball, Rammus knocks up enemies near the center as well.

**Infobulle** : Rammus hops into the air and slams down in an area, dealing {{ initialdamagecalc }} magic damage and Slowing by {{ slowamount*100 }}% for {{ slowduration }} seconds. If used during Powerball, enemies in the center take an additional {{ spell.powerball:powerballdamage }} magic damage and are Knocked Up for {{ knockupduration }} seconds.

Rammus then creates {{ numberofpulses }} aftershocks in the area over {{ buffduration }} seconds, repeating the Slow.

The range of this Ability is increased by Rammus's Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- `InitialDamageCalc` = 150 / 250 / 350 + 60% AP
- `PulseDamageCalc` = PulseBaseDamage + 10% AP
- `TooltipMaxDamageCalc` = 150 / 250 / 350 + 60% AP
- `MaxSlow` = ProductOfSubParts
- Valeurs : `SlowDuration` 1.5 · `SlowAmount` 0.3 / 0.4 / 0.5 · `TurretDamageModifier` 2 · `InitialDamage` 150 / 250 / 350 · `NumberOfPulses` 3 · `BuffDuration` 3.5 · `BaseCastRange` 800 · `TremorsAoERange` 400 · `TremorsKnockupRange` 200 · `KnockupDuration` 0.75 · `DashRangeGrowth` 1.5 · `MaxRangeForDmgGrowth` 1700 · `DashSpeedGrowth` 1.1 · `MinDashSpeed` 900 · `MaxDashSpeed` 2000 · `APRatio` 0.6

## Builds observés (haut niveau)
Source : 1044 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Rammus Jungle]] : 928 parties · 54% de victoires · 1er objet [[Thornmail]]
- [[Rammus Support]] : 94 parties · 51% de victoires · 1er objet [[Thornmail]]
- [[Rammus Top]] : 22 parties · 50% de victoires · 1er objet [[Thornmail]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Powerball can be used as an effective escape mechanism.
- Using taunt on a champion by your tower can cause the tower to attack your enemy.
- Tremors and Defensive Ball Curl can be used late in the game to obliterate towers. If you're bogged down in a team fight, it is often valuable to break off and attack the buildings.

**Contre :**
- Pay particular attention to when his Defensive Ball Curl is off. Rammus has much lower stats than a normal tank when he's out of the stance.
- Rammus often stacks high Armor, leaving him especially vulnerable to caster damage while not in Defensive Ball Curl.
