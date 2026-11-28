---
type: champion
id: Zaahen
key: 904
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 1
difficulty: 2
---
# Zaahen, The Unsundered

Classes : [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1586 apparitions : **5% de dégâts magiques**, soins 474/min, contrôle 1.0 s/min, encaisse 2552/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 114 |
| Régén PV | 7.5 | 0.8 |
| Mana | 350 | 55 |
| Régén ressource | 8.15 | 0.75 |
| Armure | 36 | 5 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Cultivation of War
Zaahen's attacks and abilities against enemy champions  grant him stacks of Determination, gaining bonus Attack Damage per stack. When filled with Determination, Zaahen gains increased Attack Damage and can revive.

- **Cooldown** : 100 s
- **Portée** : 0
- `ReviveCooldownCalc` = ByCharLevelBreakpoints
- `RevivePercentCalc` = {4ce08984}
- `PercentBonusADCalc` = {ee18a47b}
- Valeurs : `PercentBonusAD` 0.025 · `FallOffDuration` 5 · `RevivePercent` 0.6 · `MaxStacks` 12 · `ReviveDuration` 4 · `NumberOfTicks` 32 · `MaxStacksMultiplier` 2 · `PBonusADMin` 0.015 · `PBonusADMax` 0.028 · `ReviveLevel1Value` 0.3 · `ReviveAdditionalBonusAtThisLevel` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · The Darkin Glaive
Zaahen slashes twice on his next attack, dealing bonus damage and healing himself. Zaahen can recast this ability to have his next attack deal bonus damage and knock up his target.

**Infobulle** : Zaahen slashes twice on his next Attack, dealing {{ initialdamage }} bonus physical damage and restoring {{ healpercent*100 }}% of his max Health.

Recast: Zaahen's next Attack deals {{ secondhitdamage }} bonus physical damage and Knocks the target Up for {{ knockupduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 25
- `InitialDamage` = 15 / 30 / 45 / 60 / 75 + 20% / 25% / 30% / 35% / 40% bonus AD
- `SecondHitDamage` = 30 / 60 / 90 / 120 / 150 + 20% / 25% / 30% / 35% / 40% bonus AD
- Valeurs : `Q1BaseDamage` 15 / 30 / 45 / 60 / 75 · `KnockUpDuration` 0.75 · `RecastWindow` 4 · `TimeBetweenAttacks` 1.5 · `HealPercent` 0.05 / 0.06 / 0.07 / 0.08 / 0.09 · `MinionHealPercent` 0.5 · `Q2BaseDamage` 30 / 60 / 90 / 120 / 150 · `QBonusRange` 25 · `QCoeff` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `MonsterDamagePercent` 1

### W · Dreaded Return
Zaahen stabs in a direction, damaging enemies hit, then pulls them toward him.

**Infobulle** : Zaahen stabs in a direction, dealing {{ initialdamage }} physical damage to enemies hit, then Pulls them toward him, dealing {{ secondarydamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50
- **Portée** : 850
- `InitialDamage` = 40 / 60 / 80 / 100 / 120 + 50% bonus AD
- `SecondaryDamage` = 30 / 50 / 70 / 90 / 110 + 30% bonus AD
- Valeurs : `InitialBaseDamage` 40 / 60 / 80 / 100 / 120 · `SecondaryBaseDamage` 30 / 50 / 70 / 90 / 110 · `MaximumPullDistance` 225 · `PullSpeed` 900

### E · Aureate Rush
Zaahen dashes to a location and slices around himself.

**Infobulle** : Zaahen dashes then slices around himself, dealing {{ basedamagecalc }} physical damage to nearby enemies.

Enemies at the edge of the slice take {{ bonusdamagecalc }} physical damage +{{ percenthpdamage*100 }}% of their maximum Health as magic damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 40
- `BaseDamageCalc` = 40 / 60 / 80 / 100 / 120 + 50% bonus AD
- Valeurs : `Damage_Base` 40 / 60 / 80 / 100 / 120 · `DashDistance` 350 · `DashSpeed` 900 · `MaximumRadius` 375 · `MinimumRadius` 200 · `PercentHPDamage` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `MonsterDamageCap` 400 · `MonsterDamageBonus` 50 · `SweetSpotDamageMod` 1.5 · `DamageBonusBase` 60 / 90 / 120 / 150 / 180

### R · Grim Deliverance
Zaahen rises then stabs downward, damaging enemies and healing for a portion of the damage dealt.

**Infobulle** : Passive: Zaahen gains {{ armorpen*100 }}% %i:scaleAPen% Armor Penetration.

Active: Zaahen rises, gaining {{ damagereduction*100 }}% Damage Reduction while casting.

Zaahen then stabs downward, dealing {{ damageendcalc }} physical damage and restoring {{ healpercent*100 }}% of the damage dealt to enemy champions as Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- **Portée** : 600
- `DamageEndCalc` = 250 / 400 / 550 + 200% bonus AD
- Valeurs : `DashMaxDistance` 600 · `DashMinDistance` 10 · `EndDamage` 250 / 400 / 550 · `DashSpeed` 2800 · `HealPercent` 0.33 · `AoESize` 550 · `DamageReduction` 0.5 · `ArmorPen` 0.1 / 0.2 / 0.3 · `BonusADDamageRatio` 2

## Builds observés (haut niveau)
Source : 1126 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zaahen Top]] : 899 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Zaahen Jungle]] : 194 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Zaahen Mid]] : 23 parties · 35% de victoires · 1er objet [[Stridebreaker]] ⚠️ petit échantillon
- [[Zaahen Support]] : 10 parties · 60% de victoires · 1er objet [[Stridebreaker]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
