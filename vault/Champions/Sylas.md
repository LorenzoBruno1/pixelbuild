---
type: champion
id: Sylas
key: 517
patch: "16.23.1"
classes: [Mage, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 4
magic: 8
difficulty: 5
---
# Sylas, the Unshackled

Classes : [[Classe Mage]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 7112 apparitions : **97% de dégâts magiques**, soins 382/min, contrôle 0.8 s/min, encaisse 2053/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 122 |
| Régén PV | 9 | 0.9 |
| Mana | 400 | 70 |
| Régén ressource | 8 | 0.8 |
| Armure | 29 | 5.2 |
| RM | 32 | 2.55 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.645 | 3.5% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Petricite Burst
After casting a spell, Sylas stores a charge of Petricite Burst. Sylas's basic attacks will expend a charge and whirl his energized chains around him dealing bonus magic damage to enemies hit. While Sylas has a charge of Petricite Burst, he gains attack speed.

- **Cooldown** : 0 s
- **Portée** : 300
- `PassiveDamage` = 130% AD + 30% AP
- `PassiveAoEDamage` = 40% AD + 20% AP
- Valeurs : `AoE` 300 · `PassiveCharges` 3 · `PassiveDuration` 4 · `CheatingThreshold` 25 · `PassiveAttackSpeed` 1.25 · `MonsterDamageMulti` 1.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Chain Lash
Sylas lashes his chains out, intersecting at his targeted location dealing damage to and slowing enemies. 

After a delay, magical energy explodes from the intersection point dealing damage.

**Infobulle** : Sylas lashes his chains out, dealing {{ damage }} magic damage and Slowing by {{ slowamountcalc }} for {{ slowduration }} seconds. The place where the chains intersect explodes, dealing a further {{ explosiondamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 55
- **Portée** : 775
- `Damage` = 40 / 60 / 80 / 100 / 120 + 40% AP
- `SlowAmountCalc` = 0.15 / 0.2 / 0.25 / 0.3 / 0.35
- `ExplosionDamage` = 60 / 115 / 170 / 225 / 280 + 80% AP
- Valeurs : `BaseDamage` 40 / 60 / 80 / 100 / 120 · `APRatio1` 0.4 · `ExplosionBaseDamage` 60 / 115 / 170 / 225 / 280 · `APRatio2` 0.8 · `SlowAmount` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `MinionMod` 0.4 · `Q2AoE` 180 · `DetonationDelay` 0.6 · `SlowDuration` 1.5 · `MonsterMod` 1

### W · Kingslayer
Sylas lunges at an enemy with magical force dealing damage and healing himself against enemy champions.

**Infobulle** : Sylas lunges at an enemy with magical force dealing {{ mindamage }} magic damage. Against champions, Sylas restores between {{ minhealing }} and {{ maxhealing }} Health based on his missing Health (max healing at or below {{ maxexecutethreshold*100 }}% Health).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- `MinDamage` = 75 / 110 / 145 / 180 / 215 + 60% AP
- `MinHealing` = 20 / 40 / 60 / 80 / 100 + 30% AP + 5% bonus Current HP
- Valeurs : `Damage` 75 / 110 / 145 / 180 / 215 · `Healing` 20 / 40 / 60 / 80 / 100 · `MaxHealingPercentAmp` 2 · `MaxExecuteThreshold` 0.4 · `DamageAPRatio` 0.6 · `HealMinAPRatio` 0.3 · `HealMinHPRatio` 0.05

### E · Abscond / Abduct
Sylas dashes to a location. Sylas can recast the ability to throw his chains out, pulling himself to an enemy he hits.

**Infobulle** : Sylas quickly dashes, and prepares a Recast for 3.5 seconds.

Recast: Sylas throws his chains, pulling himself to the first enemy hit, dealing {{ damage }} magic damage, and Knocking Up for {{ knockupduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 65
- `Damage` = 80 / 130 / 180 / 230 / 280 + 80% AP
- Valeurs : `PullDamage` 80 / 130 / 180 / 230 / 280 · `KnockUpDuration` 0.5 · `APRatio` 0.8

### R · Hijack
Sylas steals the enemy's ultimate ability and can cast it freely.

**Infobulle** : Sylas hijacks an enemy champion, allowing him to cast a copy of their ultimate Ability, based on his Ultimate level and using his stats.

Hijacking an enemy places a Cooldown on them for {{ pertargetcooldown }}% (modified by Sylas' Ability Haste) of the enemy's ultimate's Cooldown, with a minimum of {{ minimumenemycooldown }} seconds, during which time Sylas cannot hijack them again.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 55 / 30 s
- **Coût** : 75
- **Portée** : 950
- `PerTargetCooldown` = ProductOfSubParts
- Valeurs : `EnemyCooldownPercent` 2 · `EnemyCooldownTooltip` 200 · `MinimumEnemyCooldown` 40 · `UltHoldDuration` 90

## Builds observés (haut niveau)
Source : 4760 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Sylas Mid]] : 2258 parties · 47% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Sylas Jungle]] : 1624 parties · 52% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Sylas Support]] : 465 parties · 48% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Sylas Top]] : 388 parties · 44% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Sylas ADC]] : 25 parties · 36% de victoires · 1er objet [[Hextech Rocketbelt]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Wait for you or your enemy to reach low health before using Kingslayer for maximum effect.
- Space out your ability usage to get maximum effect from Petricite Burst.
- Clever use of enemy ultimates can open up new possibilities to approach teamfights.

**Contre :**
- Sylas's healthbar can be deceptive, watch out for his Kingslayer!
- Try to fight Sylas when he isn't able to take your ultimate.
