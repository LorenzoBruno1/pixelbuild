---
type: champion
id: XinZhao
key: 5
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 3
difficulty: 2
---
# Xin Zhao, the Seneschal of Demacia

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1769 apparitions : **11% de dégâts magiques**, soins 633/min, contrôle 0.9 s/min, encaisse 2261/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 106 |
| Régén PV | 8 | 0.7 |
| Mana | 274 | 55 |
| Régén ressource | 7.25 | 0.45 |
| Armure | 35 | 4.4 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.645 | 3.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Determination
Every third attack deals bonus damage and heals Xin Zhao.

- **Portée** : 0
- `TotalDamage` = StatBySubPart + StatBySubPart
- `TotalHealing` = StatBySubPart + StatBySubPart
- `HealHPRatio` = ByCharLevelBreakpoints
- `HealAPRatio` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Three Talon Strike
Xin Zhao's next 3 standard attacks deal increased damage with the third attack knocking an opponent into the air.

**Infobulle** : Xin Zhao's next 3 Attacks deal an additional {{ bonusdamage }} physical damage and reduces his other Ability's Cooldowns by 1 second. The third Attack also Knocks Up for {{ knockupduration }} seconds.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 30
- **Portée** : 375
- `BonusDamage` = 15 / 30 / 45 / 60 / 75 + 45% bonus AD
- Valeurs : `BADRatio` 0.45 · `BaseDamage` 15 / 30 / 45 / 60 / 75 · `KnockUpDuration` 0.75

### W · Wind Becomes Lightning
Xin Zhao slashes in front of himself with his spear, then thrusts it forward, slowing affected enemies and marking them as Challenged.

**Infobulle** : Xin Zhao slashes, dealing {{ slashdamage }} physical damage, then thrusts, dealing {{ thrustdamage }}. Enemies hit by the thrust are Slowed by {{ e6 }}% for {{ totalslowduration }} seconds. 

Champions and Large Monsters hit by the thrust are marked as Challenged for {{ markduration }} seconds and revealed unless Stealthed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 1000
- `SlashDamage` = 30 / 40 / 50 / 60 / 70 + 30% AD
- `ThrustDamage` = 50 / 85 / 120 / 155 / 190 + 90% AD + 65% AP
- `MinionMod` = ByCharLevelBreakpoints
- `TotalSlowDuration` = 1.5 + 0.5% AP
- Valeurs : `SlashBaseDamage` 30 / 40 / 50 / 60 / 70 · `ThrustBaseDamage` 50 / 85 / 120 / 155 / 190 · `CritChanceAmp` 0.333 · `MarkDuration` 3 · `HitNum` 4 · `DelayTime` 0.05 · `BaseSlowDuration` 1.5

### E · Audacious Charge
Xin Zhao charges to an enemy, gaining increased Attack Speed and dealing damage to all enemies in the area, slowing them briefly. This Ability gains increased range against Challenged targets.

**Infobulle** : Xin Zhao charges an enemy, dealing {{ chargedamage }} magic damage to nearby enemies and Slowing them by {{ slowamount }}% for {{ slowduration }} seconds.

Xin Zhao grants himself {{ f1 }}% (%i:scaleAS%%i:scaleAP%) Attack Speed for {{ asduration }} seconds.

This Ability's range is increased on enemies that are Challenged.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 50
- **Portée** : 650
- `ChargeDamage` = 50 / 75 / 100 / 125 / 150 + 120% AP
- Valeurs : `APRatio` 1.2 · `ASMod` 0.38 / 0.46 / 0.54 / 0.62 / 0.7 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `ASDuration` 5 · `SlowDuration` 0.5 · `SlowAmount` 30 · `APToASRatio` 0.001 · `PermanentASToASRatio` 4 · `AoERadius` 250

### R · Crescent Guard
Xin Zhao passively challenges an enemy he damaged recently. When activated, Xin Zhao deals damage to nearby enemies based on their current Health and knocks non-challenged targets back, becoming impervious to damage dealt by champions outside of the circle created.

**Infobulle** : Passive: The last champion Xin Zhao damaged with an Attack or Audacious Charge is Challenged for {{ markduration }} seconds.

Active: Xin Zhao unleashes a sweep around him that deals {{ totaldamage }} plus {{ percentcurrenthealthdamage*100 }}% current Health physical damage and Knocks Back all non-Challenged enemies. 
  
Afterwards, Xin Zhao becomes immune to damage from enemies outside the sweep range for {{ missiledefensebaseduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 500
- `TotalDamage` = 75 / 175 / 275 + 100% bonus AD + 110% AP
- Valeurs : `BaseDamage` 75 / 175 / 275 · `PercentCurrentHealthDamage` 0.15 · `MissileDefenseBaseDuration` 4 · `MissileDefenseRadius` 450 · `MarkDuration` 3

## Builds observés (haut niveau)
Source : 1210 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Xin Zhao Jungle]] : 1054 parties · 51% de victoires · 1er objet [[Titanic Hydra]]
- [[Xin Zhao Top]] : 90 parties · 51% de victoires · 1er objet [[Statikk Shiv]]
- [[Xin Zhao Mid]] : 51 parties · 51% de victoires · 1er objet [[Statikk Shiv]]
- [[Xin Zhao Support]] : 15 parties · 33% de victoires · 1er objet [[Voltaic Cyclosword]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Xin Zhao is a great initiator to combat. Lead the front to start a fight and use your ultimate to do the most damage possible.
- Try to position yourself so your ultimate's knockback is most effective.

**Contre :**
- Xin Zhao is a powerful initiator with both his charge and ultimate dealing damage to all units around him. Try having your team stay spread out until he's used his ultimate.
- Xin Zhao relies heavily on his Three Talon Strikes for damage and cooldown resets, so preventing him from finishing his combo will have a dramatic effect.
