---
type: champion
id: Rumble
key: 68
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP]
resource: Heat
attack: 3
defense: 6
magic: 8
difficulty: 10
---
# Rumble, the Mechanized Menace

Classes : [[Classe Fighter]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1266 apparitions : **96% de dégâts magiques**, soins 125/min, contrôle 0.6 s/min, encaisse 1787/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 105 |
| Régén PV | 7 | 0.6 |
| Heat | 150 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 36 | 4.7 |
| RM | 28 | 1.55 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.644 | 1.85% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Junkyard Titan
Every spell Rumble casts gives him Heat. When he reaches 50% Heat he reaches Danger Zone, granting all his basic abilities bonus effects. When he reaches 100% Heat, he starts Overheating, gaining bonus Attack Speed and granting his basic attacks bonus damage, but making him unable to cast spells for a few seconds.

- **Portée** : 0
- `TotalBaseDamage` = 5→40 (niv. 1→18) + 25% AP
- `OverheatAS` = 0.3→1 (niv. 1→18)
- `MonsterCapScaling` = 90→175 (niv. 1→18)
- Valeurs : `OverheatDuration` 4 · `DangerZoneHeat` 50 · `OverheatingHeat` 150 · `OverheatPercBonusDamage` 0.04 · `MonsterCap` 80 · `HeatDecayPerS` -10

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Flamespitter
Rumble torches opponents in front of him, dealing magic damage in a cone for 3 seconds. While in Danger Zone this damage is increased.

**Infobulle** : Rumble ignites his flamethrower, dealing {{ flatdamage }} plus {{ healthdamage*100 }}% max Health magic damage over {{ flamespitterduration }} seconds, reduced to {{ minionmod*100 }}% against minions.

Danger Zone: Damage is increased to {{ empowereddamage }} plus {{ empoweredhealth }} max Health.

Percent damage is limited to {{ monstercap }} damage on Monsters. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Portée** : 600
- `FlatDamage` = 50 / 75 / 100 / 125 / 150 + 105% AP
- `EmpoweredHealth` = 0.06 / 0.065 / 0.07 / 0.075 / 0.08
- `MonsterCap` = 65→300 (niv. 1→18)
- Valeurs : `BaseDamage` 50 / 75 / 100 / 125 / 150 · `MinionMod` 0.7 · `HealthDamage` 0.06 / 0.065 / 0.07 / 0.075 / 0.08 · `APRatio` 1.05 · `OverheatMulti` 1.5 · `FlamespitterDuration` 3 · `DebuffTicks` 3 · `TickRate` 0.25 · `TotalTicks` 12 · `InitialHeatCost` 20 · `BurnDuration` 0.6

### W · Scrap Shield
Rumble pulls up a shield, protecting him from damage and granting him a quick burst of speed. While in Danger Zone, the shield strength and speed bonus is increased.

**Infobulle** : Rumble tosses up a barrier, gaining {{ totalshield }} Shield for {{ shieldduration.1 }} seconds and {{ movespeed*100 }}% Move Speed for {{ movespeedduration }} second.

Danger Zone: The barrier grants {{ empoweredshield }} Shield and {{ empoweredms }} Move Speed instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Portée** : 20
- `TotalShield` = 25 / 55 / 85 / 115 / 145 + 30% AP + 4% Current HP
- `EmpoweredMS` = 0.1 / 0.15 / 0.2 / 0.25 / 0.3
- Valeurs : `HeatCost` 20 · `BaseShield` 25 / 55 / 85 / 115 / 145 · `HealthShield` 0.04 · `MoveSpeed` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `APRatio` 0.3 · `ShieldDuration` 1.5 · `MoveSpeedDuration` 1

### E · Electro Harpoon
Rumble launches a harpoon, electrocuting his target with magic damage, slowing their Move Speed, and reducing their Magic Resist. Rumble can carry 2 harpoons at a time. While in Danger Zone the damage and slow percentage is increased.

**Infobulle** : Rumble launches an electrified harpoon, dealing {{ totaldamage }} magic damage, Slowing by {{ baseslowamount }}% for {{ slowduration }} seconds, and reducing the enemy's Magic Resist by {{ percmagicpen*100 }}% for {{ shredduration }} seconds.

Hitting an enemy who's already Slowed by this Ability increases the Slow to {{ empoweredslowamount }}% and reduces the enemy's Magic Resist by {{ enhancedmagicpen*100 }}%

Danger Zone: The harpoon deals {{ empdamage }} magic damage instead and the Slow and reduced Magic Resist are increased by 50%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Portée** : 850
- `TotalDamage` = 55 / 80 / 105 / 130 / 155 + 50% AP
- Valeurs : `BaseDamage` 55 / 80 / 105 / 130 / 155 · `FirstCastHeatCost` 20 · `PercMagicPen` 0.1 / 0.12 / 0.14 / 0.16 / 0.18 · `EnhancedMagicPen` 0.2 / 0.24 / 0.28 / 0.32 / 0.36 · `ShredDuration` 4 · `SlowDuration` 2 · `BaseSlowAmount` 15 / 20 / 25 / 30 / 35 · `EmpoweredSlowAmount` 30 / 40 / 50 / 60 / 70

### R · The Equalizer
Rumble fires off a group of rockets, creating a wall of flames that damages and slows enemies.

**Infobulle** : Rumble launches a line of rockets, creating a burning trail that lasts {{ trailduration }} seconds, Slowing by {{ slowamount }}% and dealing {{ damagepersecond }} magic damage per second.

Rumble can control the direction of the trail by clicking and dragging while casting this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 105 / 80 s
- **Portée** : 1750
- `DamagePerSecond` = 120 / 200 / 280 + 40% AP
- Valeurs : `NumMissiles` 6 · `TrailDuration` 4.5 · `TickRate` 0.25 · `SlowAmount` 35 · `BaseDamagePerSecond` 120 / 200 / 280 · `MaxBurnSeconds` 5 · `BurnLingerTime` 1

## Builds observés (haut niveau)
Source : 1041 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Rumble Top]] : 897 parties · 50% de victoires · 1er objet [[Liandry's Torment]]
- [[Rumble Mid]] : 67 parties · 46% de victoires · 1er objet [[Liandry's Torment]]
- [[Rumble Jungle]] : 52 parties · 48% de victoires · 1er objet [[Liandry's Torment]]
- [[Rumble Support]] : 25 parties · 56% de victoires · 1er objet [[Liandry's Torment]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Try and pace yourself to stay in the Danger Zone to maximize your effectiveness. It is easy to overheat if you rapidly use your abilities.
- Try and keep targets in the range of your Flamespitter. It can deal a lot of damage overtime.
- If you are winning a fight you can use your ultimate to wall off an escape path.

**Contre :**
- Watch Rumble's Heat bar carefully. If you see him Overheat, go in for the kill while his skills are disabled.
- Rumble's ultimate can deal a lot of damage if you stay inside the area of effect. When you see the missiles falling, move out of the way as quickly as possible.
- Rumble deals almost entirely magic damage. Build some Magic Resistance to reduce his damage.
