---
type: champion
id: Locke
key: 805
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Healer, Assassin]
resource: Mana
attack: 6
defense: 4
magic: 2
difficulty: 5
---
# Locke, the Ashen Exorcist

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 564 apparitions : **94% de dégâts magiques**, soins 427/min, contrôle 0.5 s/min, encaisse 1503/min.
Tags : #AP · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 109 |
| Régén PV | 9 | 0.9 |
| Mana | 280 | 60 |
| Régén ressource | 7 | 0.8 |
| Armure | 32 | 4.2 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.688 | 3.3% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Silver Stake
Locke's attacks deal additional magic damage On-Hit, increased based on enemy missing Health.

- **Cooldown** : 0 s
- **Portée** : 0
- `MinOnHitDamage` = {ee18a47b} + 10% AP
- `MaxOnHitDamage` = {ee18a47b} + 20% AP
- Valeurs : `MinOnHitStartValue` 5 · `MinOnHitEndValue` 40 · `MaxOnHitStartValue` 10 · `MaxOnHitEndValue` 80

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ritual Nails
Locke readies a set of Soul Nails to throw, dealing damage to and marking enemies hit. Locke can consume the marks to deal bonus damage with his attacks.

**Infobulle** : Locke readies a set of Soul Nails to throw, dealing {{ missiledamage }} magic damage and marking enemies hit. Nails apply a {{ slowamount1*100 }}/{{ slowamount2*100 }}/{{ slowamount3*100 }}% Slow for {{ slowduration1 }}/{{ slowduration2 }}/{{ slowduration3 }} seconds, stacking with the amount of nails hit.

Attacking the enemy consumes the Soul Nails, dealing {{ naildamage }} magic damage per stack, increased by {{ twomarkbonuspercent }}% and {{ threemarkbonuspercent }}% for two and three nails respectively.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 70
- **Portée** : 950
- `MissileDamage` = 40 / 48 / 56 / 64 / 72 + 20% AP
- `NailDamage` = 25% / 27.5% / 30% / 32.5% / 35% AP + 15 / 22 / 29 / 36 / 43
- `AmmoCooldownReset` = 0.1→0.4 (niv. 1→18)
- Valeurs : `BaseMissileDamage` 40 / 48 / 56 / 64 / 72 · `Duration` 4 · `Ammo` 3 · `MaxStacks` 3 · `NailDuration` 4 · `SlowAmount1` 0.25 · `SlowAmount2` 0.25 · `SlowAmount3` 0.6 · `SlowDuration1` 1 · `SlowDuration2` 1 · `SlowDuration3` 2 · `MarkDamage` 15 / 22 / 29 / 36 / 43 · `MarkRatio` 0.25 / 0.275 / 0.3 / 0.325 / 0.35 · `TwoMarkBonusPercent` 20 · `ThreeMarkBonusPercent` 40 · `QMissileMinionMod` 1 · `QMarkMinionMod` 1

### W · Soul Ignition
Locke ignites his soul, gaining Attack Speed and Move Speed, and dealing damage to himself. At the end of the duration, Locke will heal back a portion of the damage he takes during the effect.

**Infobulle** : Locke ignites his own soul, gaining {{ attackspeed }} Attack Speed and {{ movespeed }} Move Speed that decays over {{ decaytimehelper }} seconds.

For {{ baseduration }} seconds, he suffers {{ healthcost*100 }}% current Health true damage per second but Heals back the last {{ damagerestoreamount }} damage taken, and an additional {{ additionalheal }} Health based on missing Health and time passed, up to a maximum of {{ maxhealingthreshold }} Health remaining.

Can be Recast to end early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 50
- **Portée** : 250
- `MoveSpeed` = 0.4 + 0.02% AP
- `DamageRestoreAmount` = 40 / 60 / 80 / 100 / 120 + 100% AP
- `Duration` = 5
- `AttackSpeed` = 0.4→0.7 (niv. 1→18)
- `MaxHealingThreshold` = {ee18a47b} + 60% AP
- `AdditionalHeal` = 20→200 (niv. 1→18) + 20% AP
- `DecayTimeHelper` = 1 + 1
- Valeurs : `BaseMoveSpeed` 0.4 · `BaseDuration` 5 · `Radius` 250 · `BaseDamageRestoreAmount` 40 / 60 / 80 / 100 / 120 · `HealthCost` 0.02 · `DecayTime` 1 · `MinMoveSpeed` 0.2 · `TimeMaxPower` 1 · `HealCapAPRatio` 0.6 · `HealCapLevel1Value` 100 · `HealCapLevel18Value` 500

### E · Ashen Pursuit
Locke teleports to a location before dashing to attack his next target, dealing damage to enemies passed through.

**Infobulle** : Locke teleports to a location, dealing {{ onhitdamage }} magic damage to nearby enemies on arrival. 

On his next Attack, he dashes to his target, dealing {{ dashdamage }} magic damage to all enemies in his path. Each hit consumes Soul Nails.

If Locke scores a takedown, the Cooldown of this Ability is reset.{{ spellmodifierdescriptionappend }}

- **Coût** : 30 / 40 / 50 / 60 / 70
- **Portée** : 425
- `OnHitDamage` = 40 / 55 / 70 / 85 / 100 + 50% AP
- `DashDamage` = 40 / 60 / 80 / 100 / 120 + 40% AP
- Valeurs : `BaseOnHitDamage` 40 / 55 / 70 / 85 / 100 · `MinCastRange` 150 · `Radius` 100 · `BaseDashDamage` 40 / 60 / 80 / 100 / 120 · `BonusRange` 275 · `E2AttackDelay` 0.1 · `APRatio` 0.4

### R · Purgatory
Locke throws a binding artifact that deals damage and potentially executes enemies hit. Locke gains additional power for sealing away enemy champions.

**Infobulle** : Locke throws a binding artifact to a location, dealing {{ damage }} magic damage and Slowing enemies in the area by {{ slowamount*100 }}%, decaying over {{ slowduration }} seconds. The artifact marks enemies hit for {{ duration }} seconds, sealing away marked enemy champions brought below {{ executetooltipcalc }}, and resetting the duration of the mark on other affected champions.

After the duration ends, if at least one champion was sealed, the artifact lands on the ground. Locke can pick up the artifact to permanently increase its execution threshold by {{ executethresholdperstack*100 }}%, and refund {{ cooldownreduction }}% of his total Cooldown, for each champion sealed.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1000
- `Damage` = 150 / 225 / 300 + 60% AP
- `ExecuteBonusCalc` = BuffCounterByNamedDataValue
- `{6c540a3a}` = 0.1 / 0.11 / 0.12 + BuffCounterByNamedDataValue
- Valeurs : `BaseDamage` 150 / 225 / 300 · `SlowDuration` 2 · `Radius` 400 · `SlowAmount` 0.99 · `ExecutionThreshold` 0.1 / 0.11 / 0.12 · `Duration` 5 · `CooldownReduction` 20 · `AbilityHastePerStack` 6 · `Anim_BiteTime` 0.39 · `ExecuteThresholdPerStack` 0.005

## Builds observés (haut niveau)
Source : 381 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 336 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 265 | 79% | 51% |
| 1er objet : [[Stormsurge]] | 66 | 20% | 36% |
| 1er objet : [[Dusk and Dawn]] | 3 | 1% | 67% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 29 | 9% | 52% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 28 | 8% | 50% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 24 | 7% | 46% |
| Bottes : [[Sorcerer's Shoes]] | 242 | 72% | 48% |
| Bottes : [[Mercury's Treads]] | 66 | 20% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 9 | 3% | 44% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 159 | 47% | 46% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 156 | 46% | 48% |
| Sorts : Flash + Ignite | 214 | 64% | 50% |
| Sorts : Flash + Teleport | 119 | 35% | 44% |
| Compétences : Q>W>E (QEWQQRQWQWRWWE) | 176 | 52% | 49% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 160 | 48% | 47% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Bone Plating]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health Scaling | 31 | 9% | 48% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cut Down]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health | 24 | 7% | 50% |

**Objets les plus achetés** : [[Lich Bane]] 91% (49% V) · [[Shadowflame]] 53% (51% V) · [[Stormsurge]] 44% (43% V) · [[Zhonya's Hourglass]] 30% (53% V) · [[Rabadon's Deathcap]] 26% (54% V) · [[Bloodletter's Curse]] 8% (42% V) · [[Void Staff]] 7% (48% V) · [[Banshee's Veil]] 4% (77% V) · [[Hextech Rocketbelt]] 2% (86% V) · [[Dusk and Dawn]] 1% (50% V) · [[Riftmaker]] 1% (100% V) · [[Guardian Angel]] 0% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 63 parties, 52% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 54% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 37 parties, 65% V

**Face à (même poste)** : [[Syndra]] 43% (28) · [[Galio]] 62% (21) · [[Yone]] 65% (20) · [[Akali]] 37% (19) · [[Orianna]] 50% (14) · [[Viktor]] 50% (14) · [[Yasuo]] 64% (11) · [[Ekko]] 33% (9) · [[Twisted Fate]] 11% (9) · [[Zed]] 56% (9)

### Jungle : 34 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 34 | 100% | 47% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 14 | 41% | 43% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 5 | 15% | 40% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 2 | 6% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 30 | 88% | 53% |
| Bottes : [[Mercury's Treads]] | 2 | 6% | 0% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 26% | 44% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] | 6 | 18% | 100% |
| Sorts : Flash + Smite | 34 | 100% | 47% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 32 | 94% | 44% |
| Compétences : Q>W>E (QEWQQRQWQWR) | 2 | 6% | 100% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Triumph]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health | 7 | 21% | 57% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Triumph]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health Scaling | 4 | 12% | 50% |

**Objets les plus achetés** : [[Lich Bane]] 100% (47% V) · [[Shadowflame]] 74% (52% V) · [[Zhonya's Hourglass]] 50% (41% V) · [[Stormsurge]] 29% (40% V) · [[Rabadon's Deathcap]] 24% (62% V) · [[Void Staff]] 12% (0% V) · [[Morellonomicon]] 3% (0% V) · [[Guardian Angel]] 3% (100% V)

**Face à (même poste)** : [[Jarvan IV]] 67% (3) · [[Talon]] 33% (3) · [[Lee Sin]] 0% (3) · [[Ambessa]] 33% (3)

### ADC : 11 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 9 | 82% | 33% |
| 1er objet : [[Stormsurge]] | 2 | 18% | 100% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Bloodletter's Curse]] | 1 | 9% | 0% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 1 | 9% | 0% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 9% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 91% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 7 | 64% | 29% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 36% | 75% |
| Sorts : Flash + Ignite | 9 | 82% | 33% |
| Sorts : Flash + Teleport | 2 | 18% | 100% |
| Compétences : Q>E>W (QEWQQRQEQERE) | 7 | 64% | 43% |
| Compétences : Q>W>E (QEWQQRQWQWRWW) | 4 | 36% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Bone Plating]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 18% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Cut Down]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health | 2 | 18% | 0% |

**Objets les plus achetés** : [[Lich Bane]] 91% (40% V) · [[Shadowflame]] 82% (44% V) · [[Rabadon's Deathcap]] 36% (25% V) · [[Stormsurge]] 27% (67% V) · [[Zhonya's Hourglass]] 18% (100% V) · [[Bloodletter's Curse]] 9% (0% V) · [[Void Staff]] 9% (100% V)

## Conseils
**Avec :**
-

**Contre :**
-
