---
type: champion
id: Chogath
key: 31
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 7
magic: 7
difficulty: 5
---
# Cho'Gath, the Terror of the Void

Classes : [[Classe Tank]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4963 apparitions : **75% de dégâts magiques**, soins 390/min, contrôle 2.3 s/min, encaisse 2900/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 644 | 94 |
| Régén PV | 9 | 0.85 |
| Mana | 270 | 60 |
| Régén ressource | 7.2 | 0.45 |
| Armure | 38 | 4.5 |
| RM | 32 | 2.05 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.658 | 1.44% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Carnivore
Whenever Cho'Gath kills a unit, he recovers Health and Mana. The values restored increase with Cho'Gath's level.

- **Portée** : 0
- `ChogathCarnivoreHeal` = ByCharLevelBreakpoints
- `ChogathCarnivoreMana` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rupture
Ruptures the ground at target location, popping enemy units into the air, dealing damage and slowing them.

**Infobulle** : Cho'Gath ruptures the ground, Knocking Up enemies for {{ e5 }} second, dealing {{ totaldamagetooltip }} magic damage, and Slowing them by {{ e2 }}% for {{ e3 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50
- **Portée** : 950
- `TotalDamageTooltip` = 80 / 135 / 190 / 245 / 300 + 100% AP
- Valeurs : `BaseDamage` 80 / 135 / 190 / 245 / 300 · `SlowAmountPercentage` 60

### W · Feral Scream
Cho'Gath unleashes a terrible scream at enemies in a cone, dealing magic damage and Silencing enemies for a few seconds.

**Infobulle** : Cho'Gath roars, Silencing enemies for {{ e2 }} seconds and dealing {{ totaldamagetooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 300
- `TotalDamageTooltip` = EffectValue + 70% AP

### E · Vorpal Spikes
Cho'Gath's attacks release deadly spikes, dealing damage and slowing all enemy units in front of him.

**Infobulle** : Cho'Gath's next 3 Attacks launch spikes that deal {{ flatdamagecalc }} plus {{ maxhealthpercentcalc }} of the target's max Health magic damage and Slow by {{ slowamountpercentage }}%, decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 30
- **Portée** : 40
- `FlatDamageCalc` = 30 / 50 / 70 / 90 / 110 + 30% AP
- `MaxHealthPercentCalc` = 2.5 / 2.85 / 3.2 / 3.55 / 3.9 + BuffCounterByNamedDataValue
- Valeurs : `BaseDamage` 30 / 50 / 70 / 90 / 110 · `APRatio` 0.3 · `PercentHealthDamage` 2.5 / 2.85 / 3.2 / 3.55 / 3.9 · `FeastStackMultiplier` 0.5 · `MonsterDamageCap` 200 · `SlowAmountPercentage` 30 / 35 / 40 / 45 / 50 · `SlowDuration` 1.5 · `AttackRangeIncrease` 50 · `MaximumAttacks` 3 · `BuffDuration` 6 · `ModifiedMonsterCap` 80 / 110 / 140 / 170 / 200

### R · Feast
Devours an enemy unit, dealing a high amount of true damage. If the target is killed, Cho'Gath grows, gaining maximum Health.

**Infobulle** : Cho'Gath ravenously feeds on an enemy, dealing {{ rdamage }} true damage to champions or {{ rmonsterdamage }} to minions or jungle monsters. If this kills the target, Cho'Gath gains a stack, which causes him to grow in size and gain {{ rhealthperstack }} max Health. Only {{ rminionmaxstacks }} stacks can be gained from minions and non-epic jungle monsters. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 70 / 60 s
- **Coût** : 100
- **Portée** : 175
- `RMonsterDamage` = 1200 + 50% AP + 10% bonus Current HP
- `RDamage` = 300 / 475 / 650 + 50% AP + 10% bonus Current HP
- `BonusAttackRange` = BuffCounterByNamedDataValue
- `{9f798bd0}` = BuffCounterByNamedDataValue
- Valeurs : `RBaseMonsterDamage` 1200 · `RBaseDamage` 300 / 475 / 650 · `RHealthPerStack` 80 / 120 / 160 · `RMinionMaxStacks` 6 · `RStoneplateRatio` 1 · `CastRangePerStack` 2.5 · `MaxBonusCastRange` 25 · `AttackRangePerStack` 4.7 / 6.2 / 7.7 · `MaxBonusAttackRange` 75

## Builds observés (haut niveau)
Source : 3067 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Cho'Gath Jungle]] : 1697 parties · 53% de victoires · 1er objet [[Heartsteel]]
- [[Cho'Gath Top]] : 973 parties · 48% de victoires · 1er objet [[Heartsteel]]
- [[Cho'Gath Mid]] : 231 parties · 50% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Cho'Gath Support]] : 129 parties · 49% de victoires · 1er objet [[Heartsteel]]
- [[Cho'Gath ADC]] : 37 parties · 62% de victoires · 1er objet [[Hextech Rocketbelt]]

## Conseils
**Avec :**
- Try to line up your attacks with Vorpal Spikes so that they kill minions and harass enemy champions at the same time.
- If you're having difficulty feasting upon champions, try eating minions until you're larger.
- Using Rupture on creeps in combination with Carnivore is a good way to gain Health and Mana.

**Contre :**
- Purchasing a few HP items decreases the chances of Cho'Gath killing you quickly.
- Focus on preventing Cho'Gath from reaching his max size.
- Rupture has a smoke cloud indicating the area it will strike. Try to watch out for it to prevent Cho'Gath from being able to combo his abilities.
