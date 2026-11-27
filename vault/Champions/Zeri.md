---
type: champion
id: Zeri
key: 221
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Zeri, The Spark of Zaun

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 532 apparitions : **22% de dégâts magiques**, soins 225/min, contrôle 0.3 s/min, encaisse 1264/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 110 |
| Régén PV | 3.25 | 0.7 |
| Mana | 250 | 45 |
| Régén ressource | 6 | 0.8 |
| Armure | 24 | 4.2 |
| RM | 33 | 1.1 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Living Battery
Zeri's Attacks deal magic damage and are treated as Abilities. Moving and casting Burst Fire stores up energy in Zeri's Sparkpack. When fully charged her next Attack deals bonus damage.

- **Portée** : 0
- `PassiveAttackSpeed` = ByCharLevelBreakpoints
- Valeurs : `ShieldDuration` 3 · `HastePercent` 0.1 · `EnergizedDuration` 2 · `PercentShieldSteal` 0.45 · `ChampHitHasteDuration` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Burst Fire
Burst Fire shoots a burst of 7 rounds that deal attack damage to the first enemy hit. This Ability is treated as an Attack.

**Infobulle** : Zeri fires a burst of {{ numberofmissiles }} rounds that deals {{ activedamagethatcancrit }} physical damage to the first enemy hit. This Ability is treated as an Attack. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 700
- `ActiveDamageThatCanCrit` = 22 / 26 / 30 / 34 / 38 + 102% / 104% / 106% / 108% / 110% AD
- `MinDamage` = 10→25 (niv. 1→18) + 3% AP
- `CurrentCritDamage` = 100% stat9
- `PassiveMaxDamage` = 75→160 (niv. 1→18) + 110% AP
- `PassiveMaxChargePercentHealth` = 0.01→0.11 (niv. 1→18)
- `PassiveExecuteThreshold` = 70→160 (niv. 1→18) + 20% AP
- Valeurs : `MinCooldown` 0.5 · `AttackSpeedCap` 1.5 · `ExcessAttackSpeedToADMult` 0.6 · `BaseDamage` 22 / 26 / 30 / 34 / 38 · `ActiveADRatio` 1.02 / 1.04 / 1.06 / 1.08 / 1.1 · `NumberOfMissiles` 7 · `EnergizedMissiles` 3 · `SlowDuration` 0.25 · `SlowPercent` 0.99 · `ActivePercentDamageToTowers` 1 · `MaxPercentHealthToMonsters` 300 · `ChargePerAttack` 10 · `ChargeDistanceMultiplier` 0.025

### W · Ultrashock Laser
Zeri fires an electric pulse that slows and damages the first enemy hit. If the pulse hits a wall it expands into a long range laser.

**Infobulle** : Zeri fires an electric pulse that deals {{ totaldamage }} physical damage and Slows the first enemy hit by {{ slowpercent*100 }}% for {{ slowduration }} seconds.

If the pulse hits terrain, it expands into a laser that applies the effects in an area and Critically Strikes champions and monsters for {{ walldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1150
- `TotalDamage` = 30 / 70 / 110 / 150 / 190 + 100% AD + 50% AP
- Valeurs : `Damage` 30 / 70 / 110 / 150 / 190 · `ADRatio` 1 · `CriticalEffectiveness` 0.5 · `SlowPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `SlowDuration` 2 · `WallBeamRange` 1500 · `BeamWidth` 200 · `BeamCastTime` 0.85 · `MinCastTime` 0.3 · `ASpeedCastTimeScalarPerHundrethSecond` 0.09 · `BaseCastTime` 0.55 · `APRatio` 0.5

### E · Spark Surge
Zeri dashes a short distance and energizes Burst Fire to pierce through enemies. She will vault and grind over any terrain she touches.

**Infobulle** : Zeri dashes a short distance and vaults over any terrain she touches, greatly extending the dash range. For the next {{ buffduration }} seconds, her shots of Burst Fire pierce dealing {{ pendamagepercent*100 }}% damage to enemies after the first and an additional {{ bonusdamagetotal }} magic damage On-Hit to the first target struck. 

Hitting an enemy with an Attack reduces this Ability's cooldown by {{ cdreductionperhit }} seconds. Critical strikes reduce the cooldown by {{ critcdreductionperhit }} seconds instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22.5 / 21 / 19.5 / 18 s
- **Coût** : 90 / 85 / 80 / 75 / 70
- `DashSpeed` = 600 + 100% Crit
- `BonusDamageTotal` = 22 / 24 / 26 / 28 / 30 + 20% AP
- `{93e3e1a0}` = 600 + 100% Crit
- Valeurs : `MaxDistance` 300 · `MaxDistanceOverWalls` 3000 · `BuffDuration` 5 · `NumberOfPierceShots` 3 · `PenDamagePercent` 0.8 / 0.85 / 0.9 / 0.95 / 1 · `CDReductionPerHit` 0.5 · `ShortHopAnimCutoff` 250 · `MediumHopAnimCutoff` 550 · `RevealRangeOverWalls` 1500 · `BonusDamageBase` 22 / 24 / 26 / 28 / 30 · `BonusAPRatio` 0.2 · `IndicatorRevealTime` 0.75 · `CritScalingMod` 1 · `CritCDReductionPerHit` 1.5 · `CDReductionModNonChamp` 1

### R · Lightning Crash
Zeri discharges a nova of electricity and overcharges herself, gaining increased damage and stacking Move Speed that refreshes and gets stronger every time she hits an enemy champion. While overcharged, Burst fire becomes a faster triple shot that chains lightning between enemies.

**Infobulle** : Zeri discharges a nova of electricity, dealing {{ totalactivedamage }} magic damage to nearby enemies. If she hits an enemy champion, Zeri gains {{ baseaspercent*100 }}% Attack Speed and {{ basebonusms*100 }}% Move Speed for {{ rduration }} seconds. Hitting an enemy champion with an Attack or Ability extends this ability's duration and adds a stack of Overcharge for {{ maxhyperchargeduration }} seconds. Critical strikes add 2 additional stacks. Each stack grants {{ mspercent*100 }}% Move Speed.

During this time, Burst Fire becomes a faster triple shot that chains {{ chainphysicaldamage }} physical damage to nearby enemies.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 75 / 70 s
- **Coût** : 100
- **Portée** : 800
- `TotalBonusDamage` = 5 / 10 / 15 + 15% AP
- `TotalActiveDamage` = 150 / 250 / 350 + 110% AP + 60% bonus AD
- `ChainPhysicalDamage` = 40% AD
- Valeurs : `StackDuration` 5 · `MaxStacks` 100000 · `DurationIncreasePerHit` 2.5 · `MaxHyperchargeDuration` 2.5 · `BaseASPercent` 0.3 · `MSPercent` 0.015 · `RDuration` 5 · `BonusMagicDamage` 5 / 10 / 15 · `ActiveDamage` 150 / 250 / 350 · `NovaRange` 825 · `MaxChainTargets` 5 · `BaseBonusMS` 0.15 · `ChainADRatio` 0.4

## Builds observés (haut niveau)
Source : 359 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 359 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Yun Tal Wildarrows]] | 201 | 56% | 55% |
| 1er objet : [[Stormrazor]] | 142 | 40% | 53% |
| 1er objet : [[Hexoptics C44]] | 14 | 4% | 36% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Runaan's Hurricane]] | 94 | 26% | 63% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Runaan's Hurricane]] | 56 | 16% | 52% |
| Core : [[Yun Tal Wildarrows]] → [[Lord Dominik's Regards]] → [[Runaan's Hurricane]] | 28 | 8% | 39% |
| Bottes : [[Gluttonous Greaves]] | 209 | 58% | 59% |
| Bottes : [[Berserker's Greaves]] | 98 | 27% | 49% |
| Bottes : [[Plated Steelcaps]] | 21 | 6% | 62% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 149 | 42% | 48% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 141 | 39% | 62% |
| Sorts : Flash + Barrier | 201 | 56% | 54% |
| Sorts : Exhaust + Flash | 76 | 21% | 57% |
| Compétences : E>Q>W (EWQQRQEQEREEW) | 202 | 56% | 54% |
| Compétences : E>W>Q (EWQQRQEQEEREWWW) | 114 | 32% | 61% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 71 | 20% | 56% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cosmic Insight]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health | 33 | 9% | 48% |

**Objets les plus achetés** : [[Runaan's Hurricane]] 80% (54% V) · [[Infinity Edge]] 62% (60% V) · [[Yun Tal Wildarrows]] 56% (55% V) · [[Stormrazor]] 40% (53% V) · [[Lord Dominik's Regards]] 32% (55% V) · [[Mortal Reminder]] 13% (56% V) · [[Guardian Angel]] 12% (71% V) · [[Fiendhunter Bolts]] 11% (71% V) · [[Immortal Shieldbow]] 6% (61% V) · [[Mercurial Scimitar]] 6% (82% V) · [[Bloodthirster]] 6% (75% V) · [[Hexoptics C44]] 5% (47% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 25 parties, 60% V, ×2.1 plus souvent

**Face à (même poste)** : [[Kai'Sa]] 51% (43) · [[Yunara]] 49% (43) · [[Ezreal]] 68% (31) · [[Jhin]] 64% (25) · [[Corki]] 35% (20) · [[Tristana]] 64% (14) · [[Caitlyn]] 71% (14) · [[Xayah]] 38% (13) · [[Jinx]] 62% (13) · [[Aphelios]] 75% (12)

## Conseils
**Avec :**
-

**Contre :**
-
