---
type: champion
id: Poppy
key: 78
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 6
defense: 7
magic: 2
difficulty: 6
---
# Poppy, Keeper of the Hammer

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 242 apparitions : **17% de dégâts magiques**, soins 170/min, contrôle 1.4 s/min, encaisse 2059/min.
Tags : #AD · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 110 |
| Régén PV | 9 | 0.8 |
| Mana | 300 | 45 |
| Régén ressource | 7 | 0.7 |
| Armure | 35 | 5 |
| RM | 32 | 2.05 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Iron Ambassador
Poppy throws her buckler that bounces off the target. Poppy can pick it up to gain a temporary shield.

- `ActualCooldown` = ByCharLevelBreakpoints
- `TotalDamage` = 20→180 (niv. 1→18)
- `ShieldValue` = StatBySubPart
- Valeurs : `BonusRange` 350 · `ShieldDuration` 3 · `ShieldPickUpTime` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Hammer Shock
Poppy swings her hammer, dealing damage and creating a zone that will slow enemies and explode after a delay.

**Infobulle** : Poppy smashes the ground, dealing {{ basedamage }} plus {{ healthdamagepercent }}% max Health physical damage and making the ground unstable. 

The unstable area Slows enemies by {{ movespeedmod }} and erupts after {{ delaybetweentwohits }} second, dealing {{ basedamage }} plus {{ healthdamagepercent }}% max Health physical damage again.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 430
- `BaseDamage` = 30 / 55 / 80 / 105 / 130 + 75% bonus AD
- `MoveSpeedMod` = 0.2 / 0.23 / 0.26 / 0.29 / 0.32 + 0.008% bonus Current HP
- Valeurs : `HealthDamagePercent` 7 / 7.5 / 8 / 8.5 / 9 · `BaseDamageValue` 30 / 55 / 80 / 105 / 130 · `SlowDuration` 0.5 · `BaseMoveSpeedMod` 0.2 / 0.23 / 0.26 / 0.29 / 0.32 · `DelayBetweenTwoHits` 1 · `MaxHealthDamageToNonHeroes` 70 / 105 / 140 / 175 / 210

### W · Steadfast Presence
Poppy passively gains Armor and Magic Resist. This bonus increases when she is low on Health. Poppy can activate Steadfast Presence to gain Move Speed and stop enemy dashes around her. If a dash is stopped, the enemy is slowed and grounded.

**Infobulle** : Passive: Poppy gains {{ bonusarmor }} Armor and {{ bonusmr }} Magic Resist. This bonus is doubled if Poppy is below {{ passiveempoweredhealthpercent*100 }}% Health.

Active: Poppy gains {{ haste }}% Move Speed and projects a field around her for {{ duration }} seconds that stops enemy dashes. Enemies who are stopped by the field are Grounded and Slowed by {{ slowamount*-100 }}% for {{ groundingduration }} seconds and take {{ interruptdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 50
- `BonusArmor` = 16% Armor
- `BonusMR` = 16% MS
- `InterruptDamage` = 70 / 110 / 150 / 190 / 230 + 70% AP
- Valeurs : `GroundingDuration` 2 · `SlowAmount` -0.25 · `PassiveResistPercent` 0.16 · `PassiveEmpoweredHealthPercent` 0.4 · `Duration` 2 · `Haste` 40 · `KnockupDuration` 0.5 · `DamageValue` 70 / 110 / 150 / 190 / 230

### E · Heroic Charge
Poppy dashes to the target and pushes it back. If the target is pushed into a wall, it is stunned.

**Infobulle** : Poppy tackles an enemy, dealing {{ tackledamage }} physical damage and carrying them forward. If Poppy tackles them into terrain, the enemy is Stunned for {{ stunduration }} seconds and take an additional {{ tackledamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 70
- **Portée** : 475
- `TackleDamage` = 40 / 60 / 80 / 100 / 120 + 60% bonus AD
- Valeurs : `BaseDamageValue` 40 / 60 / 80 / 100 / 120 · `WallDamage` 40 / 60 / 80 / 100 / 120 · `StunDuration` 1.6 / 1.7 / 1.8 / 1.9 / 2 · `DashSpeed` 1800 · `MaxEnemyPushbackDistance` 400

### R · Keeper's Verdict
Poppy channels a hammer strike that knocks enemies very far away.

**Infobulle** : Begin Casting: Poppy begins charging her hammer for up to {{ channelmaxduration }} seconds, Slowing herself by {{ selfslow }}%.

Release: Poppy smashes the ground, creating a shockwave that deals {{ damage }} physical damage to the first champion hit and surrounding enemies, Knocks them Back towards their Nexus, and makes them Untargetable while they fly. The range and Knock Back distance increase with charge duration.

An uncharged swing deals {{ halfdamage }} physical damage and Knocks Up for {{ knockupdurationsnap }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 500
- `Damage` = 200 / 300 / 400 + 90% bonus AD
- Valeurs : `BaseDamage` 200 / 300 / 400 · `ChannelDistanceUpdateTick` 0.25 · `ChannelMaxDuration` 4 · `MaxKnockbackDistance` 3400 · `KnockupDurationCharged` 2 · `KnockupDurationSnap` 1 · `DurationUntilFullyCharged` 1 · `SelfSlow` 15 · `CancelCDRefund` 30 · `SnapCastDamageRatio` 0.5

## Builds observés (haut niveau)
Source : 150 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 121 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 48 | 40% | 73% |
| 1er objet : [[Dead Man's Plate]] | 38 | 31% | 50% |
| 1er objet : [[Knight's Vow]] | 15 | 12% | 47% |
| Core : [[Dead Man's Plate]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 2 | 2% | 0% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Abyssal Mask]] | 2 | 2% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 2 | 2% | 100% |
| Bottes : [[Boots of Swiftness]] | 57 | 47% | 60% |
| Bottes : [[Plated Steelcaps]] | 27 | 22% | 41% |
| Bottes : [[Mercury's Treads]] | 22 | 18% | 86% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 44 | 36% | 59% |
| Départ : [[Health Potion]] + [[Health Potion]] | 29 | 24% | 55% |
| Sorts : Flash + Heal | 68 | 56% | 63% |
| Sorts : Flash + Ignite | 35 | 29% | 51% |
| Compétences : Q>E>W (EQWQQRQEQER) | 55 | 46% | 53% |
| Compétences : W>Q>E (QEWQQRWWWWRE) | 23 | 19% | 65% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Adaptive Force, Adaptive Force, Health Scaling | 13 | 11% | 69% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Adaptive Force, Adaptive Force, Health Scaling | 7 | 6% | 43% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 55% (67% V) · [[Dead Man's Plate]] 36% (52% V) · [[Knight's Vow]] 36% (64% V) · [[Protoplasm Harness]] 12% (73% V) · [[Mikael's Blessing]] 5% (50% V) · [[Force of Nature]] 4% (80% V) · [[Randuin's Omen]] 3% (25% V) · [[Abyssal Mask]] 2% (67% V) · [[Jak'Sho, The Protean]] 2% (67% V) · [[Sundered Sky]] 2% (0% V) · [[Bandlepipes]] 2% (67% V) · [[Thornmail]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Protoplasm Harness]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 71% V, ×8.3 plus souvent, **acheté en 1er**
- [[Protoplasm Harness]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 82% V, ×1.9 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 88% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 22 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 22 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 42% V

**Face à (même poste)** : [[Alistar]] 58% (26) · [[Rell]] 50% (10) · [[Nautilus]] 22% (9) · [[Bard]] 67% (6) · [[Leona]] 50% (6) · [[Renata Glasc]] 83% (6) · [[Pyke]] 80% (5) · [[Rakan]] 40% (5) · [[Pantheon]] 80% (5) · [[Thresh]] 50% (4)

### Top : 29 parties · 31% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Sunfire Aegis]] | 7 | 24% | 14% |
| 1er objet : [[Sundered Sky]] | 7 | 24% | 29% |
| 1er objet : [[Hollow Radiance]] | 6 | 21% | 33% |
| Core : [[Hollow Radiance]] → [[Winter's Approach]] → [[Spear of Shojin]] | 1 | 3% | 100% |
| Core : [[Sunfire Aegis]] → [[Spirit Visage]] → [[Jak'Sho, The Protean]] | 1 | 3% | 0% |
| Core : [[Sundered Sky]] → [[Spirit Visage]] → [[Winter's Approach]] | 1 | 3% | 0% |
| Bottes : [[Plated Steelcaps]] | 17 | 59% | 35% |
| Bottes : [[Mercury's Treads]] | 7 | 24% | 14% |
| Bottes : [[Boots of Swiftness]] | 2 | 7% | 50% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 31% | 22% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 8 | 28% | 38% |
| Sorts : Flash + Teleport | 22 | 76% | 32% |
| Sorts : Flash + Ignite | 7 | 24% | 29% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 24 | 83% | 29% |
| Compétences : Q>W>E (QEWQQRQEQWRWWEWRE) | 5 | 17% | 40% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Last Stand]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health | 4 | 14% | 25% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 3 | 10% | 0% |

**Objets les plus achetés** : [[Winter's Approach]] 34% (30% V) · [[Sunfire Aegis]] 28% (25% V) · [[Sundered Sky]] 28% (38% V) · [[Hollow Radiance]] 24% (43% V) · [[Iceborn Gauntlet]] 21% (67% V) · [[Eclipse]] 14% (25% V) · [[Spirit Visage]] 10% (33% V) · [[Jak'Sho, The Protean]] 10% (0% V) · [[Dead Man's Plate]] 10% (0% V) · [[Randuin's Omen]] 10% (67% V) · [[Trinity Force]] 7% (0% V) · [[Kaenic Rookern]] 7% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 11% V

**Face à (même poste)** : [[Garen]] 33% (3) · [[Fiora]] 0% (3) · [[Teemo]] 67% (3)

## Conseils
**Avec :**
- Iron Ambassador tends to land near walls, try to take advantage of this with Heroic Charge.
- Keeper's Verdict can be released immediately to send the enemy straight up, take advantage of this in duels.

**Contre :**
- Poppy can stop nearby enemies from dashing with Steadfast Presence.
- When Poppy starts to spin her hammer, she is charging Keeper's Verdict.
- You can step on Poppy's shield to deny it from her.
