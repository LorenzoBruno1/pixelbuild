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

Classes : [[Fighter]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 192 apparitions : **96% de dégâts magiques**, soins 123/min, contrôle 0.5 s/min, encaisse 1723/min.
Tags : #AP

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
Source : 127 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 127 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 105 | 83% | 56% |
| 1er objet : [[Hextech Rocketbelt]] | 14 | 11% | 36% |
| 1er objet : [[Stormsurge]] | 2 | 2% | 50% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Bloodletter's Curse]] | 19 | 15% | 47% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 8 | 6% | 50% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 4 | 3% | 25% |
| Bottes : [[Plated Steelcaps]] | 41 | 32% | 51% |
| Bottes : [[Sorcerer's Shoes]] | 35 | 28% | 49% |
| Bottes : [[Boots of Swiftness]] | 28 | 22% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 65 | 51% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 52 | 41% | 50% |
| Sorts : Flash + Teleport | 68 | 54% | 60% |
| Sorts : Flash + Ignite | 52 | 41% | 46% |
| Compétences : Q>E>W (EQWQQRQEQEEREWWWRW) | 125 | 98% | 54% |
| Compétences : E>Q>W (EQWQQREEEERQQWWRW) | 2 | 2% | 50% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Absolute Focus]] · [[Scorch]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 13 | 10% | 54% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Triple Tonic]] · [[Cosmic Insight]] · Ability Haste, Adaptive Force, Health | 9 | 7% | 44% |

**Objets les plus achetés** : [[Liandry's Torment]] 87% (58% V) · [[Zhonya's Hourglass]] 39% (48% V) · [[Bloodletter's Curse]] 38% (60% V) · [[Shadowflame]] 20% (52% V) · [[Hextech Rocketbelt]] 16% (48% V) · [[Riftmaker]] 9% (46% V) · [[Rabadon's Deathcap]] 5% (83% V) · [[Stormsurge]] 3% (25% V) · [[Cryptbloom]] 2% (67% V) · [[Morellonomicon]] 2% (100% V) · [[Void Staff]] 2% (50% V) · [[Horizon Focus]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 35 parties, 51% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 44% V
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 67% V
- [[Boots of Swiftness]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 56% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 27 parties, 48% V
- [[Sorcerer's Shoes]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 67% V

**Face à (même poste)** : [[Fiora]] 50% (10) · [[Teemo]] 78% (9) · [[Jayce]] 67% (6) · [[Jax]] 50% (6) · [[Ambessa]] 0% (6) · [[Yone]] 60% (5) · [[Pantheon]] 50% (4) · [[Galio]] 50% (4) · [[Singed]] 75% (4) · [[K'Sante]] 75% (4)

## Conseils
**Avec :**
- Try and pace yourself to stay in the Danger Zone to maximize your effectiveness. It is easy to overheat if you rapidly use your abilities.
- Try and keep targets in the range of your Flamespitter. It can deal a lot of damage overtime.
- If you are winning a fight you can use your ultimate to wall off an escape path.

**Contre :**
- Watch Rumble's Heat bar carefully. If you see him Overheat, go in for the kill while his skills are disabled.
- Rumble's ultimate can deal a lot of damage if you stay inside the area of effect. When you see the missiles falling, move out of the way as quickly as possible.
- Rumble deals almost entirely magic damage. Build some Magic Resistance to reduce his damage.
