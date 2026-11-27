---
type: champion
id: Rammus
key: 33
patch: "16.23.1"
classes: [Tank]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 10
magic: 5
difficulty: 5
---
# Rammus, the Armordillo

Classes : [[Tank]]

## Profil mesuré en partie
Mesuré sur 137 apparitions : **64% de dégâts magiques**, soins 387/min, contrôle 1.6 s/min, encaisse 3172/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 100 |
| Régén PV | 8 | 0.55 |
| Mana | 310 | 33 |
| Régén ressource | 7.85 | 0.5 |
| Armure | 35 | 4.5 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.7 | 2.215% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Spiked Shell
Rammus gains bonus Attack Damage scaling with his Armor and Magic Resistance.

- **Portée** : 0
- `TotalDamage` = 15% Armor + 15% MS
- Valeurs : `ArmorRatio` 0.15 · `MagicResistRatio` 0.15 · `BaseDamage` 10

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Powerball
Rammus accelerates in a ball towards his enemies, dealing damage and slowing targets affected by the impact.

**Infobulle** : Rammus curls into a ball, gaining {{ minimummovespeed }} Move Speed, accelerating up to {{ maximummovespeed }} Move Speed over {{ rollduration }} seconds. Rammus stops after colliding with an enemy, dealing {{ powerballdamage }} magic damage, Knocking Back, and Slowing nearby enemies by {{ slowpercent }}% for {{ slowduration }} second.

Recast: Rammus ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 60
- **Portée** : 300
- `PowerBallDamage` = 80 / 120 / 160 / 200 / 240 + 100% AP
- `MinimumMoveSpeed` = 0.25→0.391 (niv. 1→18)
- Valeurs : `QBaseDamage` 80 / 120 / 160 / 200 / 240 · `MSMultiplier` 1 · `APRatio` 1 · `RollDuration` 6 · `StunDuration` 0.35 · `KnockbackDistance` 125 · `HeightVariable` 25 · `SelfStunTiming` 0.25 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `SlowDuration` 1

### W · Defensive Ball Curl
Rammus goes into a defensive formation, vastly increasing his Armor and Magic Resistance, and returning damage to enemies that attack him.

**Infobulle** : Rammus enters a defensive formation for {{ buffduration }} seconds, gaining {{ bonusarmortooltip }} Armor and {{ bonusmrtooltip }} Magic Resist and dealing {{ returndamagecalc }} magic damage to enemies that Attack him.

Recast: Rammus ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40
- **Portée** : 300
- `ReturnDamageCalc` = 15 + 10% Armor + 10% MS
- `BonusArmorTooltip` = ProductOfSubParts + 30% / 35% / 40% / 45% / 50% Armor
- `BonusMRTooltip` = ProductOfSubParts + 30% / 35% / 40% / 45% / 50% MS
- `RecastDamageTooltip` = 15 + 10% Armor + 10% MS
- Valeurs : `BonusArmorPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `BonusMRPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `FlatBonusArmor` 25 / 30 / 35 / 40 / 45 · `FlatBonusMR` 20 / 25 / 30 / 35 / 40 · `BuffDuration` 7 · `DamageArmorRatio` 0.1 · `DamageMRRatio` 0.1 · `FlatDamageReturn` 15

### E · Frenzying Taunt
Rammus taunts an enemy champion or monster into a reckless assault against him.

**Infobulle** : Rammus Taunts an enemy champion or monster for {{ duration }} seconds. Monsters are dealt {{ monsterdamagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50
- **Portée** : 325
- `MonsterDamageCalc` = 80 / 100 / 120 / 140 / 160 + 70% AP
- Valeurs : `Duration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `MonsterDamage` 80 / 100 / 120 / 140 / 160 · `APRatio` 0.7

### R · Soaring Slam
Rammus hops into the air and slams down at a target area, dealing magic damage and slowing enemies. If cast while Rammus is in Powerball, Rammus knocks up enemies near the center as well.

**Infobulle** : Rammus hops into the air and slams down in an area, dealing {{ initialdamagecalc }} magic damage and Slowing by {{ slowamount*100 }}% for {{ slowduration }} seconds. If used during Powerball, enemies in the center take an additional {{ spell.powerball:powerballdamage }} magic damage and are Knocked Up for {{ knockupduration }} seconds.

Rammus then creates {{ numberofpulses }} aftershocks in the area over {{ buffduration }} seconds, repeating the Slow.

The range of this Ability is increased by Rammus's Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- `InitialDamageCalc` = 150 / 250 / 350 + 60% AP
- `PulseDamageCalc` = PulseBaseDamage + 10% AP
- `TooltipMaxDamageCalc` = 150 / 250 / 350 + 60% AP
- `MaxSlow` = ProductOfSubParts
- Valeurs : `SlowDuration` 1.5 · `SlowAmount` 0.3 / 0.4 / 0.5 · `TurretDamageModifier` 2 · `InitialDamage` 150 / 250 / 350 · `NumberOfPulses` 3 · `BuffDuration` 3.5 · `BaseCastRange` 800 · `TremorsAoERange` 400 · `TremorsKnockupRange` 200 · `KnockupDuration` 0.75 · `DashRangeGrowth` 1.5 · `MaxRangeForDmgGrowth` 1700 · `DashSpeedGrowth` 1.1 · `MinDashSpeed` 900 · `MaxDashSpeed` 2000 · `APRatio` 0.6

## Builds observés (haut niveau)
Source : 98 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 86 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Thornmail]] | 73 | 85% | 53% |
| 1er objet : [[Jak'Sho, The Protean]] | 5 | 6% | 60% |
| 1er objet : [[Protoplasm Harness]] | 3 | 4% | 33% |
| Core : [[Thornmail]] → [[Dead Man's Plate]] → [[Jak'Sho, The Protean]] | 15 | 17% | 47% |
| Core : [[Thornmail]] → [[Hollow Radiance]] → [[Jak'Sho, The Protean]] | 6 | 7% | 50% |
| Core : [[Thornmail]] → [[Protoplasm Harness]] → [[Jak'Sho, The Protean]] | 3 | 4% | 67% |
| Bottes : [[Mercury's Treads]] | 42 | 49% | 48% |
| Bottes : [[Plated Steelcaps]] | 36 | 42% | 58% |
| Bottes : [[Boots of Swiftness]] | 5 | 6% | 40% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Oracle Lens]] | 35 | 41% | 51% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 26 | 30% | 50% |
| Sorts : Flash + Smite | 80 | 93% | 49% |
| Sorts : Ghost + Smite | 5 | 6% | 60% |
| Compétences : W>E>Q (WQEQQRWWWWREEEERQ) | 38 | 44% | 53% |
| Compétences : W>Q>E (WQEWWRWQWEREQ) | 23 | 27% | 56% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Unflinching]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Health Scaling, Health Scaling | 41 | 48% | 46% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Unflinching]] / [[Celerity]] · [[Waterwalking]] · Attack Speed, Move Speed, Health Scaling | 14 | 16% | 36% |

**Objets les plus achetés** : [[Thornmail]] 90% (53% V) · [[Jak'Sho, The Protean]] 58% (52% V) · [[Dead Man's Plate]] 34% (48% V) · [[Protoplasm Harness]] 17% (47% V) · [[Kaenic Rookern]] 16% (57% V) · [[Randuin's Omen]] 15% (54% V) · [[Hollow Radiance]] 14% (50% V) · [[Sunfire Aegis]] 9% (50% V) · [[Phantom Dancer]] 7% (83% V) · [[Force of Nature]] 7% (83% V) · [[Frozen Heart]] 2% (50% V) · [[Knight's Vow]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V, ×7.5 plus souvent
- [[Protoplasm Harness]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×3.2 plus souvent
- [[Protoplasm Harness]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V, ×2.5 plus souvent
- [[Dead Man's Plate]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 46% V, ×2.0 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 31 parties, 61% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 50% V

**Face à (même poste)** : [[Graves]] 62% (13) · [[Lee Sin]] 62% (8) · [[Diana]] 0% (4) · [[Skarner]] 33% (3) · [[Nunu & Willump]] 67% (3) · [[Master Yi]] 67% (3) · [[Jarvan IV]] 0% (3) · [[Karthus]] 0% (3) · [[Shaco]] 33% (3) · [[Zyra]] 33% (3)

### Support : 12 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Thornmail]] | 9 | 75% | 67% |
| 1er objet : [[Jak'Sho, The Protean]] | 1 | 8% | 0% |
| 1er objet : [[Zeke's Convergence]] | 1 | 8% | 0% |
| Core : [[Thornmail]] → [[Dead Man's Plate]] → [[Jak'Sho, The Protean]] | 3 | 25% | 100% |
| Core : [[Thornmail]] → [[Protoplasm Harness]] → [[Dead Man's Plate]] | 1 | 8% | 100% |
| Core : [[Thornmail]] → [[Knight's Vow]] → [[Jak'Sho, The Protean]] | 1 | 8% | 0% |
| Bottes : [[Plated Steelcaps]] | 5 | 42% | 60% |
| Bottes : [[Mercury's Treads]] | 4 | 33% | 75% |
| Bottes : [[Boots of Swiftness]] | 2 | 17% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 50% | 83% |
| Départ : [[Health Potion]] + [[Health Potion]] | 3 | 25% | 0% |
| Sorts : Flash + Ignite | 6 | 50% | 67% |
| Sorts : Exhaust + Flash | 2 | 17% | 50% |
| Compétences : W>E>Q (WQEWWRQWEWREE) | 5 | 42% | 80% |
| Compétences : Q>E>W (WEQQQRQEQER) | 4 | 33% | 50% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Unflinching]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Health Scaling, Health Scaling | 5 | 42% | 80% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Unflinching]] / [[Magical Footwear]] · [[Triple Tonic]] · Attack Speed, Move Speed, Health | 2 | 17% | 0% |

**Objets les plus achetés** : [[Thornmail]] 75% (67% V) · [[Dead Man's Plate]] 42% (100% V) · [[Jak'Sho, The Protean]] 42% (60% V) · [[Protoplasm Harness]] 17% (100% V) · [[Randuin's Omen]] 17% (50% V) · [[Zeke's Convergence]] 17% (50% V) · [[Knight's Vow]] 8% (0% V) · [[Mikael's Blessing]] 8% (100% V)

## Conseils
**Avec :**
- Powerball can be used as an effective escape mechanism.
- Using taunt on a champion by your tower can cause the tower to attack your enemy.
- Tremors and Defensive Ball Curl can be used late in the game to obliterate towers. If you're bogged down in a team fight, it is often valuable to break off and attack the buildings.

**Contre :**
- Pay particular attention to when his Defensive Ball Curl is off. Rammus has much lower stats than a normal tank when he's out of the stance.
- Rammus often stacks high Armor, leaving him especially vulnerable to caster damage while not in Defensive Ball Curl.
