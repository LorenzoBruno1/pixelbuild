---
type: champion
id: Senna
key: 235
patch: "16.23.1"
classes: [Support, Marksman]
profile: [AD, Healer, HeavyCC]
resource: Mana
attack: 7
defense: 2
magic: 6
difficulty: 7
---
# Senna, the Redeemer

Classes : [[Classe Support]] · [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2697 apparitions : **10% de dégâts magiques**, soins 568/min, contrôle 1.3 s/min, encaisse 1109/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 530 | 89 |
| Régén PV | 3.5 | 0.55 |
| Mana | 350 | 45 |
| Régén ressource | 11.5 | 0.7 |
| Armure | 25 | 4 |
| RM | 33 | 1.1 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.625 | 2.6% |
| Portée | 600 | |
| Vitesse | 330 | |

## Passif · Absolution
When units die near Senna, their souls are periodically trapped by the Black Mist. Senna can attack these souls to free them, absorbing the Mist that held them in death. Mist fuels her Relic Cannon's power with increased Attack Damage, Attack Range, and Critical Strike Chance. 

Attacks from Senna's Relic Cannon take longer to fire, deal bonus damage, and briefly grant her a portion of her target's Move Speed.

- **Portée** : 0
- `BonusOnHitDamage` = 20% AD
- `MSSteal` = ByCharLevelBreakpoints
- `{bb59ad08}` = BuffCounterByNamedDataValue
- `BonusCurentHealthDamage` = ByCharLevelBreakpoints
- `DebuffDuration` = ByCharLevelBreakpoints
- `CriticalDamage` = 100% stat9
- Valeurs : `ADPerStack` 0.75 · `StacksForBonus` 20 · `SoulDuration` 8 · `BonusRange` 20 · `CritDamageMod` 0.8 · `BonusCritChance` 10 · `CritToLifestealConversionPercent` 0.35 · `SoulDropPercentChance` 0.32 · `SoulDropPercentChanceOnSennaKill` 0.05 · `MSStealDuration` 0.5 · `SoulTravelDistanceBad` 350 · `SoulTravelDistanceGood` -50 · `SoulTravelVarianceRadiusInner` 130 · `SoulTravelVarianceRadiusOuter` 150 · `ChanceForGoodSoul` 0.2 · `ThreshSoulsToTriggerQuest` 50 · `SennaSoulsToTriggerQuest` 100 · `QuestRewardForSennaStacks` 40 · `QuestRewardSennaAPPerStack` 1 · `QuestRewardSennaArmorPerStack` 1 · `QuestRewardForThreshStacks` 40 · `QuestAssistWindow` 3 · `MarkDuration` 4 · `ArmorShredDuration` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piercing Darkness
From the twin barrels of her Relic Cannon, Senna fires a unified beam of light and shadow through a target, healing allies and damaging enemies.

**Infobulle** : Senna shoots a bolt of piercing shadow through an ally or enemy, dealing {{ totaldamage }} physical damage to enemies and Slowing them by {{ totalslow }} for {{ slowduration }} second(s). Restores {{ totalheal }} Health to allied champions. 

Attacks reduce this Ability's Cooldown by {{ cdreductiononhit }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 600
- `TotalDamage` = 30 / 55 / 80 / 105 / 130 + 60% bonus AD
- `TotalHeal` = 40 / 60 / 80 / 100 / 120 + 35% AP + 40% bonus AD
- `TotalSlow` = 0.15 + 0.07% AP + 0.15% bonus AD
- Valeurs : `BaseDamage` 30 / 55 / 80 / 105 / 130 · `BaseHeal` 40 / 60 / 80 / 100 / 120 · `HealAPRatio` 0.35 · `HealADRatio` 0.4 · `CDReductionOnHit` 1 · `RectangleWidthEnemy` 100 · `RectangleWidthAlly` 280 · `RectangleLeadDistance` 80 · `RectangleRange` 1300 · `MaxTargetingRange` 1100 · `BaseSlow` 0.15 · `SlowDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `SlowAPRatio` 0.0007 · `BADDamageRatio` 0.6

### W · Last Embrace
Senna sends forth a wave of Black Mist. If it hits an enemy it latches onto them hungrily, rooting them and everything nearby after a brief delay.

**Infobulle** : Senna sends forth the Black Mist, dealing {{ damage }} physical damage to the first enemy hit. After a {{ delaytime }} second delay the target and other nearby enemies are Rooted for {{ rootduration }} second(s).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1250
- `Damage` = 70 / 110 / 150 / 190 / 230 + 90% bonus AD
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `RootDuration` 1.25 / 1.5 / 1.75 / 2 / 2.25 · `DelayTime` 1

### E · Curse of the Black Mist
Senna draws the Mist she has stored in her weapon into a storm around her, embracing darkness and becoming a wraith within. Allies who enter the area are camouflaged and also appear as wraiths as the Mist shrouds them. Wraiths gain increased Move Speed, are unselectable, and hide their identities.

**Infobulle** : Senna dissolves into a cloud of Black Mist for {{ buffduration }} seconds, becoming a Wraith. Allied champions who enter the Mist are Camouflaged and become Wraiths when they leave. Wraiths gain {{ totalms }} Move Speed, are Unselectable, and hide their identities as long as no enemy champions are nearby.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 24.5 / 23 / 21.5 / 20 s
- **Coût** : 70
- **Portée** : 400
- `TotalMS` = 0.2 + 0.05% AP
- Valeurs : `BuffDuration` 6 / 6.5 / 7 / 7.5 / 8 · `MovementSpeedPercent` 0.2 · `DefenseRadius` 400 · `DurationBeforeRestealth` 1.5 · `MinAllyduration` 2 · `AllyMSMult` 1 · `SmokeLinger` 3.5 · `SmokeArmTime` 0.25 · `SmokeRadius` 150 · `MSAPRatio` 0.0005

### R · Dawning Shadow
Senna calls upon the relic stones of fallen Sentinels, splitting her relic cannon into a holy array of shadow and light. She then fires a global beam that shields allies from harm, while damaging enemies caught in the center.

**Infobulle** : Senna fires a beam of light that deals {{ totaldamage }} physical damage to all enemy champions hit. Allied champions hit in a wider area receive {{ totalshield }} Shield for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- `TotalDamage` = 250 / 400 / 550 + 70% AP + 115% bonus AD
- `TotalShield` = 120 / 160 / 200 + 50% AP + BuffCounterByCoefficient
- Valeurs : `Damage` 250 / 400 / 550 · `Shield` 120 / 160 / 200 · `ShieldDuration` 3 · `PostCastAnimLock` 0.5 · `DamageAPRatio` 0.7 · `ShieldAPRatio` 0.5

## Builds observés (haut niveau)
Source : 1751 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Senna Support]] : 1612 parties · 51% de victoires · 1er objet [[Black Cleaver]]
- [[Senna ADC]] : 107 parties · 46% de victoires · 1er objet [[Statikk Shiv]]
- [[Senna Top]] : 21 parties · 19% de victoires · 1er objet [[Statikk Shiv]] ⚠️ petit échantillon
- [[Senna Mid]] : 11 parties · 46% de victoires · 1er objet [[Statikk Shiv]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
