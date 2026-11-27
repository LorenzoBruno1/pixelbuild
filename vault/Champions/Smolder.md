---
type: champion
id: Smolder
key: 901
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 8
defense: 2
magic: 5
difficulty: 6
---
# Smolder, the Fiery Fledgling

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 229 apparitions : **21% de dégâts magiques**, soins 181/min, contrôle 0.4 s/min, encaisse 1214/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 575 | 100 |
| Régén PV | 3.75 | 0.6 |
| Mana | 300 | 40 |
| Régén ressource | 8.5 | 0.7 |
| Armure | 24 | 4 |
| RM | 33 | 1.1 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.638 | 4% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Dragon Practice
Hitting champions with Abilities and killing enemies with Super Scorcher Breath grants a stack of Dragon Practice. Stacks increase the damage of Smolders basic Abilities.

- **Cooldown** : 0 s
- **Portée** : 0
- `Passive_QDamageIncrease` = BuffCounterByNamedDataValue
- `Passive_WDamageIncrease` = BuffCounterByNamedDataValue
- `TooltipOnly_QStacks` = BuffCounterByNamedDataValue
- `TooltipOnly_QCritMultiplier` = BuffCounterByNamedDataValue
- `EBonusDamage` = BuffCounterByNamedDataValue
- Valeurs : `QCritRatio` 1.4 · `QDamagePerStack` 0.25 · `WDamagePerStack` 0.55 · `EDamagePerStack` 0.08 · `EStacksPerAttackTooltip` 100

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Super Scorcher Breath
Smolder breathes fire on an enemy. As he gains more stacks, this ability becomes more powerful.

**Infobulle** : Smolder belches flame, dealing {{ totaldamage }} physical damage + {{ spell.smolderp:passive_qdamageincrease }} magic damage. If the target dies, Smolder refunds {{ manarestore }} Mana, once per cast.

Based on stacks of Dragon Practice, this Ability evolves to gain the following effects:{{ stacktier1 }} Stacks: Damages all enemies surrounding the target.{{ stacktier2 }} Stacks: Sends {{ tier2_numberofblowback }} explosions beyond the target that deal {{ tier2_blowbackpercentagedamage }}% of this Ability's damage.{{ stacktier3 }} Stacks: Burns the target, dealing {{ tier3_burn }} max Health true damage over {{ tier3_dotlength }} seconds. Enemy champions that drop below {{ tier3_executethreshold }} total health while burning are killed instantly.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5.5 / 5 / 4.5 / 4 / 3.5 s
- **Coût** : 25
- **Portée** : 550
- `TotalDamage` = 60 / 70 / 80 / 90 / 100 + 130% bonus AD
- `Tier2_NumberOfBlowback` = 2 + BuffCounterByCoefficient
- `Tier3_ExecuteThreshold` = 6.5
- `Tier3_Burn` = 0.025% bonus AD + BuffCounterByNamedDataValue
- Valeurs : `BaseDamage` 60 / 70 / 80 / 90 / 100 · `ADRatio` 1.3 · `StackTier1` 25 · `StackTier2` 125 · `StackTier3` 225 · `Tier1_ExplosionRadius` 285 · `Tier2_BlowbackDistance` 500 · `Tier2_BlowbackAmountBase` 2 · `Tier2_BlowbackExplosionRadius` 150 · `Tier2_BlowbackSpreadAngle` 15 · `Tier3_TrueDamagePercent` 0.01 · `Tier3_MonsterCap` 300 · `CritRatio` 0.75 · `LifestealMod` 0.5 · `Tier3_ExecuteThresholdStart` 6.5 · `Tier3_DotLength` 3 · `Tier2_BlowbackPercentageDamage` 50 · `minionmod` 1 · `Tier3_Burn_Stack_Mult` 5e-05 · `ManaRestore` 15

### W · Achooo!
Smolder lets out an adorable flaming sneeze that explodes when hitting enemy champions.

**Infobulle** : Smolder lets out an adorable flaming sneeze, dealing {{ initialdamage }} physical damage and Slowing by {{ slowamount*100 }}% for {{ slowduration }} seconds.

Hitting champions causes an explosion, dealing {{ explosiondamage }} physical + {{ spell.smolderp:passive_wdamageincrease }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1500
- `InitialDamage` = 60 / 70 / 80 / 90 / 100 + 60% bonus AD
- `ExplosionDamage` = 25 / 50 / 75 / 100 / 125 + 50% bonus AD + 80% AP
- Valeurs : `BaseDamage` 60 / 70 / 80 / 90 / 100 · `HitADRatio` 0.6 · `ExplosionBaseDamage` 25 / 50 / 75 / 100 / 125 · `ExplosionRadius` 385 · `SlowAmount` 0.35 · `SlowDuration` 1.5 · `ExplosionDamageMult` 1 · `ExplosionDamageMultihitPenalty` 0.75 · `MinionMod` 1

### E · Flap, Flap, Flap
Smolder takes flight ignoring terrain and bombarding the lowest health enemy.

**Infobulle** : Smolder takes flight, gaining {{ movespeed*100 }}% Move Speed and ignoring terrain for {{ duration }} seconds.

While flying, Smolder bombards the lowest Health enemy {{ totalnumberofattacks }} (rounded down) times for {{ damageperhit }} physical damage + {{ spell.smolderp:ebonusdamage }} magic damage per hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22 / 20 / 18 / 16 s
- **Coût** : 65
- **Portée** : 700
- `TotalNumberOfAttacks` = 5 + BuffCounterByNamedDataValue
- `DamagePerHit` = 10 / 15 / 20 / 25 / 30 + 30% AD
- Valeurs : `Duration` 1.25 · `MoveSpeed` 0.75 · `NumOfAttacksBase` 5 · `BaseDamage` 10 / 15 / 20 / 25 / 30 · `ADRatio` 0.3 · `Range` 700 · `NumAttackStackRatio` 0.01

### R · MMOOOMMMM!
Smolder calls his mom to breath fire from above, dealing extra damage and slowing enemies in the center of her fire.

**Infobulle** : Smolder's mom breathes fire from above, dealing {{ totaldamage }} physical damage. Enemies in the center take {{ tooltiponly_totalsweetspotdamage }} physical damage instead and are Slowed by {{ slowamount*100 }}% for {{ slowduration }} seconds.

Smolder's mom heals her son for {{ momhealcalc }} Health if she hits him.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 4200
- `TotalDamage` = 150 / 250 / 350 + 100% bonus AD + 100% AP
- `MomHealCalc` = 100 / 175 / 250 + 75% bonus AD + 75% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `ADRatio` 1 · `MomDistBehindOffset` 600 · `SlowDuration` 2 · `SlowAmount` 0.4 · `MomSpawnDelay` 1 · `SweetspotPercentageIncrease` 1.5 · `MomHeal` 100 / 175 / 250 · `SoundDistanceBehindSmolder` 100 · `SoundDistanceBehindSmolderSelfOnly` 1000 · `LingeringSimmerSoundAmount` 3 · `LingeringSimmerSoundOffset` 1500 · `MissileLandingSound` 500 · `VFXNorthAngleReplacement` 90 · `LingeringSimmerSoundDelay` 1 · `MinionMod` 0.5

## Builds observés (haut niveau)
Source : 123 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 112 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 95 | 85% | 53% |
| 1er objet : [[Infinity Edge]] | 6 | 5% | 50% |
| 1er objet : [[Hexoptics C44]] | 3 | 3% | 67% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Spear of Shojin]] | 15 | 13% | 60% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Rapid Firecannon]] | 13 | 12% | 46% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Rapid Firecannon]] | 9 | 8% | 44% |
| Bottes : [[Gluttonous Greaves]] | 40 | 36% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 34 | 30% | 53% |
| Bottes : [[Boots of Swiftness]] | 21 | 19% | 48% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 34 | 30% | 50% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 26% | 55% |
| Sorts : Flash + Barrier | 74 | 66% | 58% |
| Sorts : Flash + Teleport | 21 | 19% | 48% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 104 | 93% | 53% |
| Compétences : Q>E>W (QWEQQRQEQEREWEWR) | 5 | 4% | 40% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Jack Of All Trades]] · [[Magical Footwear]] · Adaptive Force, Move Speed, Health Scaling | 25 | 22% | 52% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Adaptive Force, Move Speed, Health Scaling | 15 | 13% | 40% |

**Objets les plus achetés** : [[Essence Reaver]] 88% (52% V) · [[Rapid Firecannon]] 55% (56% V) · [[Infinity Edge]] 43% (58% V) · [[Black Cleaver]] 42% (53% V) · [[Spear of Shojin]] 39% (61% V) · [[Lord Dominik's Regards]] 20% (48% V) · [[Hexoptics C44]] 11% (67% V) · [[Guardian Angel]] 10% (36% V) · [[Endless Hunger]] 7% (62% V) · [[Mortal Reminder]] 4% (100% V) · [[Mercurial Scimitar]] 4% (50% V) · [[Bloodthirster]] 3% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Boots of Swiftness]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 56% V

**Face à (même poste)** : [[Ezreal]] 50% (14) · [[Jhin]] 62% (13) · [[Kai'Sa]] 55% (11) · [[Nilah]] 50% (6) · [[Xayah]] 60% (5) · [[Zeri]] 60% (5) · [[Caitlyn]] 50% (4) · [[Lucian]] 50% (4) · [[Kalista]] 33% (3) · [[Ziggs]] 100% (3)

### Mid : 11 parties · 55% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 8 | 73% | 75% |
| 1er objet : [[Hexoptics C44]] | 1 | 9% | 0% |
| 1er objet : [[Black Cleaver]] | 1 | 9% | 0% |
| Core : [[Essence Reaver]] → [[Lord Dominik's Regards]] → [[Spear of Shojin]] | 1 | 9% | 100% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Rapid Firecannon]] | 1 | 9% | 0% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Maw of Malmortius]] | 1 | 9% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 36% | 25% |
| Bottes : [[Plated Steelcaps]] | 2 | 18% | 100% |
| Bottes : [[Gluttonous Greaves]] | 2 | 18% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 27% | 67% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 2 | 18% | 0% |
| Sorts : Flash + Teleport | 8 | 73% | 38% |
| Sorts : Exhaust + Flash | 2 | 18% | 100% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEERE) | 9 | 82% | 56% |
| Compétences : Q>E>W (QWEQQRQWQWWREEEERW) | 2 | 18% | 50% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Jack Of All Trades]] · [[Magical Footwear]] · Adaptive Force, Move Speed, Health Scaling | 3 | 27% | 67% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Move Speed, Health Scaling | 2 | 18% | 100% |

**Objets les plus achetés** : [[Essence Reaver]] 82% (67% V) · [[Spear of Shojin]] 46% (80% V) · [[Rapid Firecannon]] 46% (20% V) · [[Infinity Edge]] 27% (0% V) · [[Black Cleaver]] 27% (67% V) · [[Lord Dominik's Regards]] 18% (50% V) · [[Endless Hunger]] 9% (100% V) · [[Hexoptics C44]] 9% (0% V) · [[Guardian Angel]] 9% (0% V) · [[Zhonya's Hourglass]] 9% (0% V) · [[Maw of Malmortius]] 9% (100% V) · [[Chempunk Chainsword]] 9% (100% V)

**Face à (même poste)** : [[Yone]] 33% (3)

## Conseils
**Avec :**
- Smolder has a vulnerable early game. Focus on passive stacking and staying alive to become a strong dragon later!
- Smolder relies on his team to keep him safe. Try to find allies who can help you against enemy threats.
- Smolder can do a lot of damage to areas of enemies. Look for attack opportunities where the enemies are close together.

**Contre :**
- Smolder relies on his team for safety. Attack him when his team can't save him.
- Don't group up when facing Smolder!
- Smolder is very vulnerable in the early stages. Try to take advantage of his weakness before he can learn how to be a dragon!
- Smolders flight can be interrupted by hard CC and impacted by slows.
