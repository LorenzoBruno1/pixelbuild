---
type: champion
id: Draven
key: 119
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 9
defense: 3
magic: 1
difficulty: 8
---
# Draven, the Glorious Executioner

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 269 apparitions : **0% de dégâts magiques**, soins 231/min, contrôle 0.4 s/min, encaisse 1316/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 675 | 104 |
| Régén PV | 3.75 | 0.7 |
| Mana | 361 | 39 |
| Régén ressource | 8.05 | 0.65 |
| Armure | 29 | 4.5 |
| RM | 33 | 1.1 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.679 | 2.7% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · League of Draven
Draven gains his fans' Adoration when he catches a Spinning Axe or kills a minion, monster, or tower. Killing enemy champions grants Draven bonus gold based on how much Adoration he has.

- **Portée** : 0
- `DravenPassiveGoldEarned` = BuffCounterByCoefficient
- `DravenPassiveHighestBounty` = BuffCounterByCoefficient
- Valeurs : `PassiveGoldBase` 25 · `PassiveGoldPerStack` 2 · `PercentOfStacksLost` 50 · `StackGain` 1 · `StackGainEnemy` 10 · `CherryStacksPerRoundBeforeMultiplier` 10 · `CherryStackMultiplier` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Spinning Axe
Draven's next attack will deal bonus physical damage. This axe will ricochet off the target high up into the air. If Draven catches it, he automatically readies another Spinning Axe. Draven can have two Spinning Axes at once.

**Infobulle** : Draven readies a Spinning Axe, causing his next Attack to deal an additional {{ totaldamage }} physical damage and ricochet into the air. If Draven catches it, he readies another Spinning Axe.

Draven can hold two Spinning Axes at once.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 45
- **Portée** : 300
- `TotalDamage` = 40 / 45 / 50 / 55 / 60 + 75% / 85% / 95% / 105% / 115% bonus AD
- Valeurs : `BaseDamage` 40 / 45 / 50 / 55 / 60 · `ADScaling` 0.75 / 0.85 / 0.95 / 1.05 / 1.15 · `DurationTOOLTIP` 6 · `AxeDuration` 5.75

### W · Blood Rush
Draven gains increased Move Speed and Attack Speed. The Move Speed bonus decreases rapidly over its duration. Catching a Spinning Axe will refresh the cooldown of Blood Rush.

**Infobulle** : Draven becomes Ghosted, gains {{ temp_msmod }}% Move Speed decaying over {{ temp_msduration }} seconds and {{ temp_as }}% Attack Speed for {{ temp_asduration }} seconds.

When Draven catches a Spinning Axe, this Ability's Cooldown is refreshed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 40 / 35 / 30 / 25 / 20
- **Portée** : 1000
- Valeurs : `AttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `AttackSpeedDuration` 3 · `MoveSpeed` 0.5 / 0.55 / 0.6 / 0.65 / 0.7 · `MoveSpeedDuration` 1.5 · `Temp_MSMod` 50 / 55 / 60 / 65 / 70 · `Temp_MSDuration` 1.5 · `Temp_AS` 20 / 25 / 30 / 35 / 40 · `Temp_ASDuration` 3 · `Temp_MSDecay` -0.062 / -0.069 / -0.075 / -0.081 / -0.087

### E · Stand Aside
Draven throws his axes, dealing physical damage to targets hit and knocking them aside. Targets hit are slowed.

**Infobulle** : Draven chucks a sideways axe that deals {{ totaldamage }} physical damage, Knocks Back, and Slows by {{ slowamount }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 70
- **Portée** : 1050
- `TotalDamage` = 75 / 110 / 145 / 180 / 215 + 50% bonus AD
- Valeurs : `BaseDamage` 75 / 110 / 145 / 180 / 215 · `SlowAmount` 20 / 25 / 30 / 35 / 40 · `SlowDuration` 2 · `KnockbackDuration` 0.5

### R · Whirling Death
Draven hurls two massive axes to deal physical damage to each unit struck. Whirling Death slowly reverses direction and returns to Draven after striking an enemy champion. Draven may also activate this ability while the axes are in flight to cause it to return early. Deals less damage for each unit hit and resets when the axes reverse direction. Executes enemies who have less health than Draven's number of Adoration stacks.

**Infobulle** : Draven hurls two massive axes that deal {{ rcalculateddamage }} physical damage. Upon hitting a champion or Recasting, they reverse direction and return to Draven. The axes deal {{ rdamagereductionperhit*100 }}% less damage for each enemy hit, down to a minimum of {{ rmindamagepercent }}%.

If Whirling Death would leave an enemy champion with less health than {{ rpassivestackscoefficient*100 }}% of Draven's current League of Draven stacks ({{ rpassivetruedamage }}), he will execute them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 20000
- `RCalculatedDamage` = 200 / 300 / 400 + 110% / 130% / 150% bonus AD
- `RPassiveTrueDamage` = BuffCounterByNamedDataValue
- Valeurs : `RBaseDamage` 200 / 300 / 400 · `RMinDamagePercent` 50 · `RDamageReductionPerHit` 0.05 · `RCoefficient` 1.1 / 1.3 / 1.5 · `RPassiveStacksCoefficient` 1

## Builds observés (haut niveau)
Source : 160 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 160 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Bloodthirster]] | 78 | 49% | 42% |
| 1er objet : [[Hexoptics C44]] | 30 | 19% | 43% |
| 1er objet : [[Youmuu's Ghostblade]] | 15 | 9% | 80% |
| Core : [[Bloodthirster]] → [[Hexoptics C44]] → [[Infinity Edge]] | 20 | 12% | 50% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 14 | 9% | 43% |
| Core : [[Bloodthirster]] → [[Hexoptics C44]] → [[Lord Dominik's Regards]] | 9 | 6% | 56% |
| Bottes : [[Berserker's Greaves]] | 79 | 49% | 44% |
| Bottes : [[Gluttonous Greaves]] | 29 | 18% | 66% |
| Bottes : [[Plated Steelcaps]] | 25 | 16% | 32% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 58 | 36% | 45% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 54 | 34% | 57% |
| Sorts : Flash + Barrier | 101 | 63% | 48% |
| Sorts : Cleanse + Flash | 29 | 18% | 48% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 156 | 98% | 48% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 17 | 11% | 53% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 15 | 9% | 40% |

**Objets les plus achetés** : [[Hexoptics C44]] 68% (50% V) · [[Infinity Edge]] 62% (55% V) · [[Bloodthirster]] 58% (43% V) · [[Lord Dominik's Regards]] 51% (45% V) · [[The Collector]] 24% (44% V) · [[Immortal Shieldbow]] 12% (50% V) · [[Youmuu's Ghostblade]] 10% (75% V) · [[Guardian Angel]] 9% (43% V) · [[Mortal Reminder]] 8% (46% V) · [[Hubris]] 8% (33% V) · [[Rapid Firecannon]] 7% (55% V) · [[Yun Tal Wildarrows]] 6% (70% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Immortal Shieldbow]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 64% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 35% V
- [[Gluttonous Greaves]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 71% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 17 parties, 29% V

**Face à (même poste)** : [[Kai'Sa]] 31% (13) · [[Ezreal]] 46% (13) · [[Jhin]] 62% (13) · [[Zeri]] 75% (8) · [[Lucian]] 71% (7) · [[Jinx]] 57% (7) · [[Yunara]] 33% (6) · [[Aphelios]] 33% (6) · [[Xayah]] 33% (6) · [[Miss Fortune]] 50% (6)

## Conseils
**Avec :**
- If Draven doesn't move, Spinning Axe will fall near his present location. It will fall directly on him, or just to the right or left.
- If Draven does move after attacking, Spinning Axe will lead him in the direction of his movement. Use this to control where the Spinning Axe will go.

**Contre :**
- Launch skillshots toward the landing position of Draven's Spinning Axes.
- Disrupt Draven with the goal of making him drop his axes. If you do, his power drops dramatically.
