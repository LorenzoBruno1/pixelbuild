---
type: champion
id: Renekton
key: 58
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Fury
attack: 8
defense: 5
magic: 2
difficulty: 3
---
# Renekton, the Butcher of the Sands

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 527 apparitions : **18% de dégâts magiques**, soins 349/min, contrôle 0.8 s/min, encaisse 2470/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 660 | 111 |
| Régén PV | 8 | 0.75 |
| Fury | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 35 | 5.2 |
| RM | 28 | 2.05 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.665 | 2.75% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Reign of Anger
Renekton's attacks generate Fury, increased when he is low on life. This Fury can empower his abilities with bonus effects.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `FuryPerAttack` 5 · `FuryIncreasePercent` 0.5 · `LowHealthPercentThreshold` 0.5 · `InCombatDuration` 12 · `FuryCost` 50

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Cull the Meek
Renekton swings his blade, dealing moderate physical damage to all targets around him, and heals for a small portion of the damage dealt. If he has more than 50 Fury, his damage and heal are increased.

**Infobulle** : Renekton swings his blade, dealing {{ basicdamage }} physical damage and restoring {{ nonchamphealing }} Health per non-champion and {{ champhealing }} per champion hit. He also generates {{ minionfurygain }} Fury per non-champion and {{ championfurygain }} Fury per champion.

Fury Bonus: Damage is increased to {{ empdamage }} physical damage and healing is increased to {{ empnonchamphealing }} Health against non-champions and {{ empchamphealing }} Health against champions. Does not generate any Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Portée** : 325
- `BasicDamage` = 60 / 90 / 120 / 150 / 180 + 100% bonus AD
- `EmpDamage` = 90 / 135 / 180 / 225 / 270 + 140% bonus AD
- `NonChampHealing` = 2 / 3 / 4 / 5 / 6 + 2% bonus AD
- `ChampHealing` = 12 / 20 / 28 / 36 / 44 + 17% bonus AD
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `BaseADRatio` 1 · `BaseMinionHeal` 2 / 3 / 4 / 5 / 6 · `MinionHealADRatio` 0.02 · `ChampHeal` 12 / 20 / 28 / 36 / 44 · `ChampionHealADRatio` 0.17 · `BasicHealCap` 50 / 75 / 100 / 125 / 150 · `EmpoweredBaseDamage` 90 / 135 / 180 / 225 / 270 · `EmpoweredADRatio` 1.4 · `EmpoweredHealCap` 200 / 300 / 400 / 500 / 600 · `EmpoweredHealMultiplier` 3 · `Range` 400 · `UltimateRangeMod` 1.2 · `MinionFuryGain` 2.5 · `ChampionFuryGain` 10 · `FuryGainCap` 30

### W · Ruthless Predator
Renekton slashes his target twice, dealing moderate physical damage and stuns them for 0.75 seconds. If Renekton has more than 50 Fury, he slashes his target three times, destroying damage shields on the target, dealing high physical damage, and stunning them for 1.5 seconds.

**Infobulle** : Renekton's next Attack strikes twice, Stunning for {{ stunduration }} seconds and dealing a total of {{ basictotaldamage }} physical damage. Hitting a champion generates an additional {{ bonusfuryvschamps }} Fury.

Fury Bonus: Renekton Attacks 3 times instead, destroying Shields before dealing {{ emptotaldamage }} physical damage and Stunning for {{ enragedstunduration }} seconds. Does not generate any Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Portée** : 300
- `HitDamage` = 5 / 20 / 35 / 50 / 65 + 75% AD
- Valeurs : `BaseDamagePerHit` 5 / 20 / 35 / 50 / 65 · `TotalADPerHit` 0.75 · `StunDuration` 0.75 · `EnragedStunDuration` 1.5 · `BonusFuryVsChamps` 10 · `BuffDuration` 6

### E · Slice and Dice
Renekton dashes, dealing damage to units along the way. Empowered, Renekton deals bonus damage and reduces the Armor of units hit.

**Infobulle** : Renekton dashes, dealing {{ basicdamage }} physical damage. He generates {{ minionragegeneration }} Fury per non-champion and {{ championragegeneration }} Fury per champion hit. Hitting at least one enemy allows Renekton to Recast this Ability once for {{ dicetimer }} seconds. 

Fury Bonus: The Recast dash deals {{ empdamage }} physical damage instead and removes {{ enragedarmorshred }}% Armor for {{ shredtimer }} seconds. Does not generate Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Portée** : 450
- `BasicDamage` = 40 / 70 / 100 / 130 / 160 + 90% bonus AD
- `EmpDamage` = 70 / 115 / 160 / 205 / 250 + 135% bonus AD
- `DashSpeed` = 750 + 100% Crit
- Valeurs : `BaseDamage` 40 / 70 / 100 / 130 / 160 · `BaseADRatio` 0.9 · `EnragedBaseDamage` 70 / 115 / 160 / 205 / 250 · `EnragedADRatio` 1.35 · `EnragedArmorShred` 25 / 27.5 / 30 / 32.5 / 35 · `ShredTimer` 4 · `MinionRageGeneration` 2 · `ChampionRageGeneration` 10 · `FuryMax` 30 · `DiceTimer` 4 · `BaseDashSpeed` 750

### R · Dominus
Renekton transforms into the Tyrant form, gaining bonus Health and dealing damage to enemies around him. While in this form, Renekton gains Fury periodically.

**Infobulle** : Renekton surrounds himself with dark energies for {{ buffduration }} seconds, gaining {{ healthgain }} max Health and {{ furyoncast }} Fury. While active, he deals {{ totaldamagepersecond }} magic damage and gains {{ furypersecond }} Fury per second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 20
- `TotalDamagePerSecond` = 60 / 150 / 240 + 10% AP + 10% bonus AD
- Valeurs : `HealthGain` 300 / 500 / 700 · `AuraDamagePerSecond` 60 / 150 / 240 · `FuryPerSecond` 5 · `FuryOnCast` 20 · `BuffDuration` 15 · `TickRate` 0.5

## Builds observés (haut niveau)
Source : 400 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Renekton Top]] : 379 parties · 45% de victoires · 1er objet [[Eclipse]]
- [[Renekton Mid]] : 21 parties · 48% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Slice and Dice excels at harassing maneuvers. Slice in, follow up with another skill and then Dice back out to safety.
- Cull the Meek drains an enormous amount of life when used in the middle of the fray. You can use this to bait opponents into thinking you are weaker than you really are.
- Cooldown reduction is especially good for Renekton, allowing him to both quickly build up and use his Fury.

**Contre :**
- Pay close attention to Renekton's Fury gauge as that will usually signify when he is about to attack.
- Keeping Renekton from being able to fight and gain Fury by continually harassing him will severely reduce the effectiveness of his abilities.
