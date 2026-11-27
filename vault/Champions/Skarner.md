---
type: champion
id: Skarner
key: 72
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 7
defense: 8
magic: 5
difficulty: 5
---
# Skarner, the Primordial Sovereign

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 156 apparitions : **30% de dégâts magiques**, soins 321/min, contrôle 1.4 s/min, encaisse 2825/min.
Tags : #AD · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 110 |
| Régén PV | 7.5 | 0.75 |
| Mana | 320 | 40 |
| Régén ressource | 7.2 | 0.75 |
| Armure | 33 | 4.5 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 335 | |

## Passif · Threads of Vibration
Skarner's Attacks, Shattered Earth, Upheaval, and Impale, apply Quaking. At max stacks of Quaking, enemies take max Health magic damage over its duration.

- **Portée** : 0
- `PercentHealthDamage` = 5→9 (niv. 1→18)
- `DamageMonsterCap` = 100→300 (niv. 1→18)
- Valeurs : `StacksToTriggerPassive` 3 · `Duration` 4 · `TickFrequency` 0.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Shattered Earth / Upheaval
Skarner rips a boulder from the earth that empowers his attacks and can be thrown as a powerful projectile.

**Infobulle** : Skarner rips a boulder from the ground, empowering his next 3 Attacks with {{ attackspeed*100 }}% Attack Speed and dealing {{ abilitydamage }} physical damage to surrounding enemies. His final Attack will deal an additional {{ maxhppercent*100 }}% max Health physical damage and Slow affected foes by {{ slowpercent*100 }}% for {{ slowduration }}s.

Recast: Skarner ends this Ability and throws his boulder, dealing {{ spell.skarnerq:abilitydamage }} + {{ spell.skarnerq:maxhppercent*100 }}% max Health physical damage, and additionally Slowing the first enemy hit — and any other surrounding enemies — by {{ spell.skarnerq:slowpercent*100 }}% for {{ spell.skarnerq:slowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 6.75 / 5.5 / 4.25 / 3 s
- **Coût** : 30
- `AbilityDamage` = 10 / 20 / 30 / 40 / 50 + 90% bonus AD + 3% bonus Current HP
- Valeurs : `RockHoldDuration` 5 · `AttackRadius` 300 · `BaseDamage` 10 / 20 / 30 / 40 / 50 · `MaxHPPercent` 0.11 · `SlowDuration` 1 · `SlowPercent` 0.4 · `MonsterDamageCap` 150 / 200 / 250 / 300 / 350 · `AttackRange` 25 · `AttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `BonusHealthRatio` 0.03 · `ADRatio` 0.9 · `TurretDamageMod` 1

### W · Seismic Bastion
Skarner gains a shield and creates an earthquake whose shockwave damages and slows foes.

**Infobulle** : Skarner gains {{ initialshield }} Shield for {{ shieldduration }}s and triggers an earthquake that deals {{ damage }} magic damage and Slows nearby enemies by {{ sloweffect*-100 }}% for {{ slowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 700
- `InitialShield` = 8% Current HP
- `Damage` = 50 / 70 / 90 / 110 / 130 + 80% AP
- Valeurs : `BaseDamage` 50 / 70 / 90 / 110 / 130 · `DamageAPRatio` 0.8 · `InitialShieldRatio` 0.08 · `ShieldDuration` 2.5 · `SlowEffect` -0.2 · `SlowDuration` 1

### E · Ixtal's Impact
Skarner charges forward and passes through terrain. If he collides with a champion or large monster, he'll slam them into the next wall he hits to damage and stun them.

**Infobulle** : Skarner charges forward, steering toward the chosen direction and ignoring terrain. If he runs into a champion or large monster, Skarner drags them along for the rest of his charge.

Colliding into a wall with an enemy in tow deals {{ pindamage }} physical damage to the enemy and Stuns them for {{ stunduration }}s.

Skarner can Recast this Ability to end his charge early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1700
- `PinDamage` = 30 / 60 / 90 / 120 / 150 + 120% bonus AD + 6% Current HP
- Valeurs : `ChargeDuration` 2.75 · `InitialSpeed` 150 · `Acceleration` 100 · `MaximumSpeed` 950 · `GrabHitboxRadius` 160 · `GrabHitboxOffset` 90 · `WallRevealRadius` 650 · `WallWarningRadius` 1750 · `GrabbedMoveSpeedBonus` 200 · `MinGrabbedSpeed` 650 · `DistancePostGrab` 675 · `StunDuration` 1.1 · `PinBaseDamage` 30 / 60 / 90 / 120 / 150 · `ADRatio` 1.2 · `PinDamageRatio` 0.06 · `VictimOffsetIncrease` 200 · `RefundPercent` 0.65 · `MinimumQRenew` 1.5 · `InitialHitboxRadius` 160 · `InitialHitboxOffset` 90 · `SecondHitboxDelay` 0.3 · `SecondHitboxRadius` 100 · `SecondHitboxOffset` 150 · `FinalHitboxDelay` 0.4

### R · Impale
Skarner's tails lash forward to suppress enemy champions. Once suppressed, the victims will be dragged along by Skarner as he moves around.

**Infobulle** : Skarner's tails lash forward, dealing {{ damage }} magic damage and Suppressing the first 3 champions he hits for {{ duration }}s. Those hit are dragged along by Skarner for the duration of this Ability.

If Skarner hits at least one champion he gains {{ speedboostamount*100 }}% Move Speed for {{ speedboostduration }} seconds.

If Shattered Earth is active, Skarner will cast Upheaval first.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 625
- `Damage` = 150 / 250 / 350 + 100% AP
- Valeurs : `BackwardOffset` 50 · `HitboxStartHalfWidth` 175 · `HitboxEndHalfWidth` 100 · `BaseDamage` 150 / 250 / 350 · `Duration` 1.5 · `HoldDistance` 300 · `SpeedBoostAmount` 0.4 · `SpeedBoostDuration` 1.5 · `DropDistance` 200

## Builds observés (haut niveau)
Source : 114 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 76 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 65 | 86% | 49% |
| 1er objet : [[Trinity Force]] | 5 | 7% | 40% |
| 1er objet : [[Protoplasm Harness]] | 5 | 7% | 60% |
| Core : [[Heartsteel]] → [[Unending Despair]] → [[Spirit Visage]] | 17 | 22% | 65% |
| Core : [[Heartsteel]] → [[Unending Despair]] → [[Randuin's Omen]] | 4 | 5% | 25% |
| Core : [[Heartsteel]] → [[Unending Despair]] → [[Jak'Sho, The Protean]] | 3 | 4% | 33% |
| Bottes : [[Mercury's Treads]] | 33 | 43% | 58% |
| Bottes : [[Plated Steelcaps]] | 30 | 40% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 3% | 0% |
| Départ : [[Scorchclaw Pup]] | 14 | 18% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 11 | 14% | 64% |
| Sorts : Flash + Smite | 76 | 100% | 50% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 72 | 95% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEEEWW) | 3 | 4% | 67% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Approach Velocity]] · [[Magical Footwear]] · Ability Haste, Health Scaling, Health Scaling | 32 | 42% | 62% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Magical Footwear]] · [[Approach Velocity]] · Ability Haste, Health Scaling, Health Scaling | 6 | 8% | 50% |

**Objets les plus achetés** : [[Heartsteel]] 86% (49% V) · [[Unending Despair]] 60% (48% V) · [[Spirit Visage]] 33% (68% V) · [[Randuin's Omen]] 18% (57% V) · [[Jak'Sho, The Protean]] 13% (50% V) · [[Protoplasm Harness]] 12% (56% V) · [[Knight's Vow]] 10% (75% V) · [[Kaenic Rookern]] 8% (67% V) · [[Bandlepipes]] 7% (40% V) · [[Trinity Force]] 7% (40% V) · [[Sterak's Gage]] 5% (75% V) · [[Titanic Hydra]] 3% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Spirit Visage]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 69% V, ×1.6 plus souvent
- [[Spirit Visage]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 80% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 56% V
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 21 parties, 52% V

**Face à (même poste)** : [[Lee Sin]] 14% (14) · [[Qiyana]] 25% (4) · [[Graves]] 75% (4) · [[Rengar]] 50% (4) · [[Master Yi]] 67% (3) · [[Rammus]] 67% (3) · [[Jayce]] 0% (3) · [[Kha'Zix]] 67% (3) · [[Sylas]] 67% (3) · [[Naafiri]] 67% (3)

### Top : 21 parties · 52% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 5 | 24% | 60% |
| 1er objet : [[Winter's Approach]] | 4 | 19% | 75% |
| 1er objet : [[Black Cleaver]] | 3 | 14% | 67% |
| Core : [[Titanic Hydra]] → [[Unending Despair]] → [[Sterak's Gage]] | 1 | 5% | 100% |
| Core : [[Sunfire Aegis]] → [[Knight's Vow]] → [[Winter's Approach]] | 1 | 5% | 100% |
| Core : [[Sunfire Aegis]] → [[Overlord's Bloodmail]] → [[Winter's Approach]] | 1 | 5% | 0% |
| Bottes : [[Plated Steelcaps]] | 12 | 57% | 58% |
| Bottes : [[Mercury's Treads]] | 4 | 19% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 5% | 0% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 10 | 48% | 70% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 5 | 24% | 40% |
| Sorts : Flash + Teleport | 12 | 57% | 67% |
| Sorts : Flash + Ignite | 8 | 38% | 25% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 16 | 76% | 44% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 5 | 24% | 80% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Cash Back]] · [[Cosmic Insight]] · Ability Haste, Health Scaling, Tenacity & Slow Resist | 3 | 14% | 67% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Adaptive Force, Health Scaling, Health | 2 | 10% | 50% |

**Objets les plus achetés** : [[Winter's Approach]] 52% (73% V) · [[Heartsteel]] 24% (60% V) · [[Titanic Hydra]] 19% (75% V) · [[Randuin's Omen]] 19% (50% V) · [[Unending Despair]] 14% (67% V) · [[Black Cleaver]] 14% (67% V) · [[Manamune]] 10% (0% V) · [[Sunfire Aegis]] 10% (50% V) · [[Knight's Vow]] 10% (50% V) · [[Spirit Visage]] 10% (50% V) · [[Sterak's Gage]] 5% (100% V) · [[Liandry's Torment]] 5% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Winter's Approach]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 67% V, ×2.3 plus souvent
- [[Winter's Approach]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 67% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 62% V

**Face à (même poste)** : [[Darius]] 67% (3)

### Support : 17 parties · 41% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 8 | 47% | 25% |
| 1er objet : [[Titanic Hydra]] | 5 | 29% | 40% |
| 1er objet : [[Protoplasm Harness]] | 2 | 12% | 50% |
| Core : [[Zeke's Convergence]] → [[Protoplasm Harness]] → [[Locket of the Iron Solari]] | 1 | 6% | 100% |
| Core : [[Titanic Hydra]] → [[Zeke's Convergence]] → [[Heartsteel]] | 1 | 6% | 0% |
| Bottes : [[Boots of Swiftness]] | 7 | 41% | 57% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 29% | 40% |
| Bottes : [[Plated Steelcaps]] | 2 | 12% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 9 | 53% | 44% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] + [[Oracle Lens]] | 4 | 24% | 50% |
| Sorts : Flash + Heal | 11 | 65% | 46% |
| Sorts : Flash + Ignite | 6 | 35% | 33% |
| Compétences : Q>W>E (QEWQQRQWQWRWW) | 11 | 65% | 46% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 3 | 18% | 33% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health | 1 | 6% | 0% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Deep Ward]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Adaptive Force, Adaptive Force, Health | 1 | 6% | 0% |

**Objets les plus achetés** : [[Zeke's Convergence]] 53% (22% V) · [[Titanic Hydra]] 29% (40% V) · [[Locket of the Iron Solari]] 24% (75% V) · [[Protoplasm Harness]] 24% (50% V) · [[Knight's Vow]] 18% (33% V) · [[Heartsteel]] 12% (50% V) · [[Dead Man's Plate]] 6% (100% V) · [[Mikael's Blessing]] 6% (0% V) · [[Bandlepipes]] 6% (0% V) · [[Spirit Visage]] 6% (0% V)

**Face à (même poste)** : [[Alistar]] 50% (4)

## Conseils
**Avec :**
- Basic attacks apply Quaking. Stick to your target and re-apply it for maximum damage.
- Capturing Crystal Spires before attempting neutral objectives or team fights around them improves Skarner's performance in said fights dramatically.
- Impale is extremely powerful when you use it to position an enemy so your allies can attack them.

**Contre :**
- Ixtal's Impact can be stopped by any stun, root, or knock-up. Save a key cooldown if he's coming for a gank!
- Impale can be dodged. Use Flash or another ability to get out of reach.
- Skarner's sustained damage can eventually take you down. Be careful not to ignore him.
