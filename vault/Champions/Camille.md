---
type: champion
id: Camille
key: 164
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Tank, Assassin]
resource: Mana
attack: 8
defense: 6
magic: 3
difficulty: 4
---
# Camille, the Steel Shadow

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 716 apparitions : **8% de dégâts magiques**, soins 246/min, contrôle 0.8 s/min, encaisse 2039/min.
Profils : [[Profil AD]] · [[Profil Tank]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 99 |
| Régén PV | 8.5 | 0.8 |
| Mana | 375 | 52 |
| Régén ressource | 8.15 | 0.75 |
| Armure | 35 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.644 | 2.5% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Adaptive Defenses
Basic attacks on champions grant a shield equal to a percentage of Camille's maximum health against their damage type (Physical or Magic) for a brief duration.

- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `ShieldAmount` = StatBySubPart
- Valeurs : `ShieldDuration` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Precision Protocol
Camille's next attack deals bonus damage and grants bonus Move Speed. This spell can be recast for a short period of time, doing significantly increased bonus damage if Camille delays a period of time between the two attacks.

**Infobulle** : Camille's next Attack deals an additional {{ bonusdamage }} physical damage and grants her {{ msbonus*100 }}% Move Speed for {{ msduration }} second. This ability can be Recast in the next {{ qtotalrecasttime }} seconds.

If the Recast Attack hits at least {{ qrampuptime }} seconds after the first, the bonus damage is increased to {{ empoweredbonusdamage }} and {{ damageconversionpercentage }} of the Attack's damage is converted into true damage.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 25
- **Portée** : 325
- `DamageConversionPercentage` = ByCharLevelBreakpoints
- `BonusDamage` = tADRatio × AD
- Valeurs : `QRampUpTime` 1.5 · `BonusAARange` 50 · `TADRatio` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `MSBonus` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `MSDuration` 1 · `QEmpoweredAmp` 2 · `Q2Duration` 2 · `QTotalRecastTime` 3.5

### W · Tactical Sweep
Camille blasts in a cone after a delay, dealing damage. Enemies in the outer half are slowed and take extra damage, while also healing Camille.

**Infobulle** : Camille winds up and slices, dealing {{ basedamagetotal }} physical damage.

Enemies hit by the outer half are Slowed by {{ slowpercentage }}% decaying over {{ slowduration }} seconds, and they take an additional {{ outeredgetooltip }} max Health physical damage. Camille restores {{ outerconehealingratio }}% of the bonus damage dealt to champions as Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 610
- `OuterEdgeTooltip` = 0.07 / 0.075 / 0.08 / 0.085 / 0.09 + 0.025% bonus AD
- `BaseDamageTotal` = 60 / 85 / 110 / 135 / 160 + 60% bonus AD
- `MonsterHealthDamageCap` = 300
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `BADRatio` 0.6 · `SlowDuration` 2 · `ChargeDuration` 0.75 · `SlowPercentage` 80 · `OuterConeMaxHPDamage` 0.07 / 0.075 / 0.08 / 0.085 / 0.09 · `ADRequiredFor1PercentDamage` 40 · `ADRequiredTooltipOnly` 0.00025 · `MonsterDamageReduction` 50 · `OuterConeHealingRatio` 100 · `BlastLength` 650 · `ConeAngle` 35

### E · Hookshot
Camille pulls herself to a wall, leaping off and knocking up enemy champions upon landing.

**Infobulle** : Camille fires a hookshot that attaches to terrain, pulling her to it for 1 second and allowing this Ability to be Recast.

Recast: Camille dashes from the wall, colliding with the first enemy champion hit. Upon landing, she gains {{ asbuff*100 }}% Attack Speed for {{ asduration }} seconds, deals {{ totaldamage }} physical damage to nearby enemies, and Stuns enemy champions for {{ knockupduration }} seconds. Dashes towards enemy champions travel twice as far.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 70
- **Portée** : 800
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 75% bonus AD
- Valeurs : `EMinionMonsterGhostDuration` 3 · `KnockupDuration` 0.75 · `ASBuff` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `DashSpeed` 1050 · `ASDuration` 5 · `WallHangDuration` 1 · `E2LongDashRange` 800 · `E2ShortDashRange` 400 · `ECollisionRange` 130 · `BADRatio` 0.75

### R · The Hextech Ultimatum
Camille dashes to target champion, anchoring them to the area. She also deals bonus magic damage to the target with her basic attacks.

**Infobulle** : Camille briefly becomes Untargetable and leaps onto an enemy champion, interrupting channels and locking them into an area they cannot escape by any means for {{ rduration }} seconds. Other nearby enemies are Knocked Away. Her Attacks against the trapped enemy deal an additional {{ rpercentcurrenthpdamage }}% current Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 115 / 90 s
- **Coût** : 100
- **Portée** : 475
- Valeurs : `RPercentCurrentHPDamage` 4 / 6 / 8 · `RDuration` 2.5 / 3.25 / 4 · `RCircleRadius` 425

## Builds observés (haut niveau)
Source : 561 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Camille Top]] : 376 parties · 53% de victoires · 1er objet [[Trinity Force]]
- [[Camille Support]] : 156 parties · 50% de victoires · 1er objet [[Experimental Hexplate]]
- [[Camille Mid]] : 17 parties · 47% de victoires · 1er objet [[Trinity Force]] ⚠️ petit échantillon
- [[Camille Jungle]] : 12 parties · 67% de victoires · 1er objet [[Trinity Force]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Try waiting until the other team is distracted with fighting your team, and use Hookshot to pick off vulnerable targets.
- Use the CC from your abilities to land both of your Precision Protocol attacks on enemies.

**Contre :**
- Camille's shield only works against one damage type, so hit her when she's vulnerable to your damage.
- The Hextech Ultimatum has a very short range to cast, so try to flash away from her before she gets close.
