---
type: champion
id: TahmKench
key: 223
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, Healer, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 9
magic: 6
difficulty: 5
---
# Tahm Kench, The River King

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 146 apparitions : **76% de dégâts magiques**, soins 436/min, contrôle 1.4 s/min, encaisse 2845/min.
Tags : #AP · #Healer · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 103 |
| Régén PV | 6.5 | 0.55 |
| Mana | 325 | 50 |
| Régén ressource | 8 | 1 |
| Armure | 39 | 4.7 |
| RM | 32 | 2.05 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · An Acquired Taste
Tahm Kench puts the heft of his immense body behind his attacks, gaining extra damage based on his total health. Damaging enemy champions builds stacks of An Acquired Taste. At three stacks, he can use Devour on an enemy champion.

- **Portée** : 0
- `TotalDamage` = ByCharLevelBreakpoints + 4% bonus Current HP + StatBySubPart
- Valeurs : `Duration` 5 · `MaxStacks` 3 · `PerStackDecayTimer` 1 · `APRatioPer100BonusHP` 0.0125

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Tongue Lash
Tahm Kench lashes out with his tongue, damaging and slowing the first unit hit and healing himself if he strikes an enemy champion.

Applies a stack of  An Acquired Taste to enemy champions. If the champion already has 3 stacks of An Acquired Taste, they are stunned and the stacks are consumed.

**Infobulle** : Deals {{ totaldamage }} magic damage to the first enemy hit and Slows them by {{ slowamount*100 }}% for {{ slowduration }} seconds. 

On champion hit, heals Tahm for {{ baseheal }} +{{ percenthealthhealing*100 }}% of his missing Health and applies a stack of An Acquired Taste dealing {{ spell.tahmkenchpassive:totaldamage }} extra magic damage. If that champion already had 3 stacks of An Acquired Taste, they will also be Stunned for {{ stunduration }} seconds, consuming the stacks.

Activate Devour while your tongue is in midair to devour enemy champions who already have 3 stacks of An Acquired Taste from a distance when you hit them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 50 / 46 / 42 / 38 / 34
- **Portée** : 900
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 100% AP
- Valeurs : `BaseDamage` 75 / 120 / 165 / 210 / 255 · `SlowAmount` 0.5 · `SlowDuration` 2 · `StunDuration` 1.5 · `PercentHealthHealing` 0.05 / 0.055 / 0.06 / 0.065 / 0.07 · `BaseHeal` 10 / 20 / 30 / 40 / 50

### W · Abyssal Dive
Dive down and then re-appear at target location, damaging and knocking up all enemies in an area.

**Infobulle** : Dive down and then re-appear at target location, dealing {{ totaldamage }} magic damage and Knock Up all enemies in an area for {{ knockupduration }} second. Hitting at least one enemy champion refunds {{ champrefund*100 }}% of the Cooldown and Mana cost. 

Devoured allies can be taken along for the ride (but can always hop out early).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 20 / 19 / 18 / 17 s
- **Coût** : 60 / 75 / 90 / 105 / 120
- **Portée** : 1000 / 1050 / 1100 / 1150 / 1200
- `TotalDamage` = 100 / 135 / 170 / 205 / 240 + 150% AP
- Valeurs : `BaseDamage` 100 / 135 / 170 / 205 / 240 · `KnockUpDuration` 1 · `AoEDelayFromChannelStart` 1.5 · `TotalTime` 2 · `ChannelTime` 1.35 · `EnemyWarningDelayFromChannelStart` 0.75 · `ChampRefund` 0.4 / 0.425 / 0.45 / 0.475 / 0.5

### E · Thick Skin
Passive: Tahm Kench stores a percent of the damage he takes and heals based on it while out of combat.

Active: Convert all stored damage into a temporary shield.

**Infobulle** : Passive: {{ greyhealthratio*100 }}% of damage Tahm Kench takes is stored by his Thick Skin, increased to {{ greyhealthratioenhanced*100 }}% if there are at least {{ enhancedthreshold }} nearby enemy champions. If Kench has not taken damage within {{ ooctimer }} seconds, Thick Skin will rapidly be consumed to heal Tahm for {{ greyhealthhealingratio }} of its value.

Active: Convert all your stored Thick Skin into a Shield, lasting {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Portée** : 2400
- `GreyHealthHealingRatio` = 0.6→1 (niv. 1→18)
- `GreyHealthMaximum` = 300% Current HP
- Valeurs : `ShieldDuration` 2.5 · `OOCTimer` 4 · `GreyHealthRatio` 0.15 / 0.23 / 0.31 / 0.39 / 0.47 · `MaxHPHealRatio` 0.1 · `GreyHealthRatioEnhanced` 0.42 / 0.44 / 0.46 / 0.48 / 0.5 · `EnhancedThreshold` 2 · `ThresholdRadius` 2400

### R · Devour
Tahm Kench devours a champion for a few seconds, dealing magic damage if they are an enemy, or shielding them if they are an ally.

**Infobulle** : Tahm Kench devours a champion for a few seconds. He can Recast to spit them out.

Enemy Champions: Require 3 stacks of An Acquired Taste. Are devoured for up to {{ enemyduration }} seconds and take {{ basedamage }} (+{{ percenthpdamage }} of their Max Health) magic damage. Tahm Kench is Slowed by {{ slowamount*100 }}% and Grounded during this effect.

Ally Champions: Are devoured for up to {{ allyduration }} seconds and are granted {{ totalshield }} Shield which decays gradually after being spit out. Allies can also choose to exit early. Tahm Kench is Grounded during this effect, but can cast Abyssal Dive and gains {{ allyspeedamount*100 }}% Move Speed for {{ allyduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 100
- `PercentHPDamage` = 0.15 + 0.07% AP
- `TotalShield` = 650 / 800 / 950 + 100% AP
- `CDCalc` = ProductOfSubParts
- Valeurs : `EnemyDuration` 3 · `BaseDamage` 100 / 250 / 400 · `AllyDuration` 3 · `BaseShield` 650 / 800 / 950 · `SlowAmount` 0.4 · `BasePercentHPDamage` 0.15 · `DataCooldown` 120 / 100 / 80 · `DataManaCost` 100 · `SpitOutRangeAlly` 300 · `SpitOutRangeEnemy` 300 · `CastTime` 0.25 · `MinimumAllyDuration` 1 · `AllySpeedAmount` 0.6 · `ShieldDecayPerSecond` 200

## Builds observés (haut niveau)
Source : 97 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 71 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 49 | 69% | 51% |
| 1er objet : [[Locket of the Iron Solari]] | 8 | 11% | 25% |
| 1er objet : [[Knight's Vow]] | 6 | 8% | 50% |
| Core : [[Heartsteel]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 3 | 4% | 100% |
| Core : [[Heartsteel]] → [[Thornmail]] → [[Randuin's Omen]] | 2 | 3% | 100% |
| Core : [[Heartsteel]] → [[Unending Despair]] → [[Dusk and Dawn]] | 2 | 3% | 100% |
| Bottes : [[Mercury's Treads]] | 29 | 41% | 48% |
| Bottes : [[Plated Steelcaps]] | 20 | 28% | 60% |
| Bottes : [[Boots of Swiftness]] | 14 | 20% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] | 30 | 42% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 26 | 37% | 50% |
| Sorts : Flash + Ignite | 27 | 38% | 41% |
| Sorts : Exhaust + Flash | 25 | 35% | 60% |
| Compétences : Q>W>E (QWEQQRQWQWRW) | 52 | 73% | 52% |
| Compétences : Q>E>W (QEWQQRQEQWR) | 9 | 13% | 44% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Unflinching]] / [[Triumph]] · [[Legend Alacrity]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 20 | 28% | 55% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Unflinching]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Health Scaling, Health Scaling | 12 | 17% | 17% |

**Objets les plus achetés** : [[Heartsteel]] 70% (52% V) · [[Thornmail]] 27% (47% V) · [[Knight's Vow]] 16% (64% V) · [[Locket of the Iron Solari]] 14% (30% V) · [[Protoplasm Harness]] 13% (56% V) · [[Dusk and Dawn]] 10% (71% V) · [[Randuin's Omen]] 8% (67% V) · [[Unending Despair]] 8% (83% V) · [[Spirit Visage]] 7% (20% V) · [[Warmog's Armor]] 4% (100% V) · [[Mikael's Blessing]] 3% (50% V) · [[Bandlepipes]] 3% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Knight's Vow]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 62% V, ×1.8 plus souvent, **acheté en 1er**
- [[Knight's Vow]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 73% V
- [[Boots of Swiftness]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 50% V

**Face à (même poste)** : [[Leona]] 75% (4) · [[Rakan]] 75% (4) · [[Thresh]] 25% (4) · [[Lux]] 75% (4) · [[Taric]] 50% (4) · [[Blitzcrank]] 25% (4) · [[Pyke]] 0% (3) · [[Karma]] 33% (3) · [[Nautilus]] 100% (3) · [[Alistar]] 33% (3)

### Top : 26 parties · 42% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 21 | 81% | 43% |
| 1er objet : [[Dusk and Dawn]] | 2 | 8% | 50% |
| 1er objet : [[Thornmail]] | 1 | 4% | 0% |
| Core : [[Heartsteel]] → [[Dusk and Dawn]] → [[Riftmaker]] | 2 | 8% | 100% |
| Core : [[Heartsteel]] → [[Dusk and Dawn]] → [[Spirit Visage]] | 2 | 8% | 50% |
| Core : [[Thornmail]] → [[Dusk and Dawn]] → [[Spirit Visage]] | 1 | 4% | 0% |
| Bottes : [[Mercury's Treads]] | 17 | 65% | 41% |
| Bottes : [[Plated Steelcaps]] | 7 | 27% | 43% |
| Bottes : [[Boots of Swiftness]] | 1 | 4% | 100% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 10 | 38% | 30% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 7 | 27% | 43% |
| Sorts : Exhaust + Flash | 8 | 31% | 50% |
| Sorts : Flash + Ignite | 8 | 31% | 25% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEERE) | 23 | 88% | 48% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 3 | 12% | 0% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Triumph]] · [[Legend Alacrity]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 7 | 27% | 43% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Unflinching]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Health Scaling, Health Scaling | 5 | 19% | 60% |

**Objets les plus achetés** : [[Heartsteel]] 88% (48% V) · [[Dusk and Dawn]] 58% (47% V) · [[Thornmail]] 15% (0% V) · [[Spirit Visage]] 12% (33% V) · [[Riftmaker]] 12% (100% V) · [[Unending Despair]] 8% (100% V) · [[Hollow Radiance]] 8% (0% V) · [[Frozen Heart]] 4% (0% V) · [[Randuin's Omen]] 4% (0% V) · [[Sunfire Aegis]] 4% (100% V) · [[Imperial Mandate]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 33% V

**Face à (même poste)** : [[Sett]] 33% (3)

## Conseils
**Avec :**
- Your most important function as a support is to keep fragile allies safe. Keep Devour's range and cooldown in mind and position accordingly!
- Consider carefully when to use Thick Skin's active. Sometimes shielding early to avoid further damage is good, but sometimes the healing is more beneficial.

**Contre :**
- When you see Tahm Kench use the shield from Thick Skin, remember that he just opted out of a good deal of healing. He will also not accumulate new gray health until Thick Skin comes off cooldown. Use this to your advantage!
- Watch out for Kench's Abyssal Dive - you can cancel it's channel with immobilizing crowd control effects.
