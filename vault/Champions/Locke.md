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

Classes : [[Classe Assassin]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3570 apparitions : **94% de dégâts magiques**, soins 392/min, contrôle 0.5 s/min, encaisse 1556/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil Assassin]]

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
Source : 2491 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Locke Mid]] : 2065 parties · 50% de victoires · 1er objet [[Lich Bane]]
- [[Locke Jungle]] : 244 parties · 41% de victoires · 1er objet [[Lich Bane]]
- [[Locke Top]] : 82 parties · 45% de victoires · 1er objet [[Lich Bane]]
- [[Locke Support]] : 54 parties · 39% de victoires · 1er objet [[Lich Bane]]
- [[Locke ADC]] : 46 parties · 56% de victoires · 1er objet [[Lich Bane]]

## Conseils
**Avec :**
-

**Contre :**
-
