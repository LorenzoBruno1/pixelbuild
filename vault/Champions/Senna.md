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

Classes : [[Support]] · [[Marksman]]

## Profil mesuré en partie
Mesuré sur 290 apparitions : **9% de dégâts magiques**, soins 585/min, contrôle 1.4 s/min, encaisse 1110/min.
Tags : #AD · #Healer · #HeavyCC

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
Source : 168 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 157 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Black Cleaver]] | 114 | 73% | 54% |
| 1er objet : [[Statikk Shiv]] | 15 | 10% | 53% |
| 1er objet : [[Serpent's Fang]] | 6 | 4% | 83% |
| Core : [[Black Cleaver]] → [[Statikk Shiv]] → [[Rapid Firecannon]] | 10 | 6% | 60% |
| Core : [[Black Cleaver]] → [[Infinity Edge]] → [[Rapid Firecannon]] | 8 | 5% | 38% |
| Core : [[Black Cleaver]] → [[Infinity Edge]] → [[Statikk Shiv]] | 5 | 3% | 80% |
| Bottes : [[Boots of Swiftness]] | 130 | 83% | 56% |
| Bottes : [[Plated Steelcaps]] | 10 | 6% | 40% |
| Bottes : [[Berserker's Greaves]] | 3 | 2% | 67% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 99 | 63% | 54% |
| Départ : [[Health Potion]] + [[Health Potion]] | 28 | 18% | 54% |
| Sorts : Flash + Heal | 138 | 88% | 51% |
| Sorts : Exhaust + Flash | 12 | 8% | 50% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 146 | 93% | 56% |
| Compétences : Q>E>W (QWEQQRQEQEREEWW) | 2 | 1% | 50% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health | 17 | 11% | 53% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Jack Of All Trades]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health | 17 | 11% | 35% |

**Objets les plus achetés** : [[Black Cleaver]] 81% (55% V) · [[Statikk Shiv]] 38% (60% V) · [[Rapid Firecannon]] 27% (57% V) · [[Infinity Edge]] 15% (50% V) · [[Hexoptics C44]] 12% (72% V) · [[Serpent's Fang]] 10% (62% V) · [[Chempunk Chainsword]] 8% (92% V) · [[Edge of Night]] 7% (64% V) · [[Phantom Dancer]] 4% (50% V) · [[Mortal Reminder]] 2% (25% V) · [[Echoes of Helia]] 2% (25% V) · [[Youmuu's Ghostblade]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Chempunk Chainsword]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 90% V, ×6.4 plus souvent
- [[Infinity Edge]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 44% V, ×2.2 plus souvent

**Face à (même poste)** : [[Nautilus]] 38% (16) · [[Bard]] 50% (10) · [[Alistar]] 50% (10) · [[Sona]] 30% (10) · [[Thresh]] 56% (9) · [[Lulu]] 44% (9) · [[Rakan]] 50% (8) · [[Karma]] 71% (7) · [[Nami]] 57% (7) · [[Rell]] 33% (6)

### ADC : 11 parties · 27% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 9 | 82% | 33% |
| 1er objet : [[Blade of The Ruined King]] | 1 | 9% | 0% |
| 1er objet : [[Dusk and Dawn]] | 1 | 9% | 0% |
| Core : [[Statikk Shiv]] → [[Phantom Dancer]] → [[Black Cleaver]] | 3 | 27% | 33% |
| Core : [[Statikk Shiv]] → [[Manamune]] → [[Black Cleaver]] | 3 | 27% | 67% |
| Core : [[Statikk Shiv]] → [[Hexoptics C44]] → [[Lord Dominik's Regards]] | 1 | 9% | 0% |
| Bottes : [[Boots of Swiftness]] | 9 | 82% | 22% |
| Bottes : [[Plated Steelcaps]] | 2 | 18% | 50% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 4 | 36% | 25% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 27% | 33% |
| Sorts : Flash + Barrier | 9 | 82% | 33% |
| Sorts : Exhaust + Flash | 2 | 18% | 0% |
| Compétences : Q>W>E (QWEQQRQWQWRWW) | 11 | 100% | 27% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Jack Of All Trades]] · [[Magical Footwear]] · Adaptive Force, Move Speed, Health Scaling | 2 | 18% | 50% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Adaptive Force, Move Speed, Health Scaling | 2 | 18% | 50% |

**Objets les plus achetés** : [[Statikk Shiv]] 91% (30% V) · [[Black Cleaver]] 64% (43% V) · [[Hexoptics C44]] 46% (0% V) · [[Phantom Dancer]] 27% (33% V) · [[Manamune]] 27% (67% V) · [[Infinity Edge]] 18% (0% V) · [[Rapid Firecannon]] 18% (100% V) · [[Lord Dominik's Regards]] 9% (0% V) · [[Blade of The Ruined King]] 9% (0% V) · [[Mortal Reminder]] 9% (0% V) · [[Zhonya's Hourglass]] 9% (100% V) · [[Guardian Angel]] 9% (100% V)

**Face à (même poste)** : [[Ezreal]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
