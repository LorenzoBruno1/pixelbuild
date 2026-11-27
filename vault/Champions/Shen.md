---
type: champion
id: Shen
key: 98
patch: "16.23.1"
classes: [Tank]
profile: [Tank]
resource: Energy
attack: 3
defense: 9
magic: 3
difficulty: 4
---
# Shen, the Eye of Twilight

Classes : [[Tank]]

## Profil mesuré en partie
Mesuré sur 251 apparitions : **44% de dégâts magiques**, soins 175/min, contrôle 1.1 s/min, encaisse 2204/min.
Tags : #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 99 |
| Régén PV | 8.5 | 0.75 |
| Energy | 400 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.751 | 3% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Ki Barrier
After casting a spell, Shen gets a shield. Affecting other champions reduces the cooldown of this effect.

- **Cooldown** : 11 s
- **Portée** : 0
- `{58a09e24}` = 47→120 (niv. 1→18) + 13% bonus Current HP
- `ShieldCooldownReduction` = ByCharLevelBreakpoints
- `{87290189}` = 47→101 (niv. 1→18) + 7% bonus Current HP
- `{7e912bc4}` = {f3cbe7b2}
- `{a7305d7f}` = {f3cbe7b2}
- Valeurs : `ShieldDuration` 2.5 · `LeashDistanceThreshold` 3500 · `LeashPreferredResultDistance` 2250 · `DirectionIndicatorMinimumDistance` 150 · `PassiveCDFlexAmount` 0.125 · `ShieldCooldown` 11 · `ShenZedQuestShieldMultiplier` 1.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Twilight Assault
Shen recalls his spirit blade to attack with it, dealing damage based on the target's max health. The attacks are greatly empowered if it collides with an enemy champion, and all collided enemies are slowed while running away from Shen.

**Infobulle** : Shen recalls his Spirit Blade. Enemies hit by the pull are Slowed by {{ slowpercent }}% while moving away from Shen for the next {{ slowduration }} seconds.

Additionally, Shen's next {{ numenhancedattacks }} Attacks deal an additional {{ baseflatdamage }} plus {{ basepercenthealth }} max Health magic damage. If Shen hit an enemy champion with the Spirit Blade, the damage is increased to {{ baseflatdamage }} plus {{ emppercenthealth }} max Health magic damage and he gains {{ steroidas }}% Attack Speed for those Attacks.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.25 / 6.5 / 5.75 / 5 s
- **Coût** : 140 / 130 / 120 / 110 / 100
- `BaseFlatDamage` = ByCharLevelBreakpoints
- `BasePercentHealth` = 2 / 2.5 / 3 / 3.5 / 4 + 1.5% AP
- `EmpPercentHealth` = 5 / 5.5 / 6 / 6.5 / 7 + 2% AP
- Valeurs : `QBaseOnHitDamage` 10 · `QPerLevelOnHitDamage` 6 · `QTowerDamageModifier` 1 · `QCollisionRadiusStart` 110 · `QCollisionRadiusEnd` 130 · `MonsterAmp` 1 · `BasePercentDamage` 2 / 2.5 / 3 / 3.5 / 4 · `NumEnhancedAttacks` 3 · `SlowPercent` 25 / 30 / 35 / 40 / 45 · `SlowDuration` 2 · `EnhancedPercentDamage` 5 / 5.5 / 6 / 6.5 / 7 · `MinionDamageCap` 120 / 140 / 160 / 180 / 200 · `AttackBuffDuration` 8 · `SteroidAS` 50 · `SteroidDuration` 75

### W · Spirit's Refuge
Attacks that would hit Shen or his allies near his spirit blade are blocked.

**Infobulle** : Shen creates a defensive zone at his Spirit Blade for {{ zoneduration }} seconds. Attacks against allied champions in the zone are blocked. 

If there are no champions to protect in the zone when it starts, it will wait for up to {{ zonedelay }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 40
- Valeurs : `ZoneDuration` 1.75 · `ZoneDelay` 2

### E · Shadow Dash
Shen dashes in a direction, taunting enemies in his path.

**Infobulle** : Passive: Dealing damage with Twilight Assault or this Ability recovers {{ energyrefund }} Energy.

Active: Shen dashes, Taunting champions and jungle monsters for {{ ccduration }} seconds and dealing {{ tauntdamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Coût** : 150
- **Portée** : 600
- `energyrefund` = ByCharLevelBreakpoints
- `TauntDamage` = 60 / 85 / 110 / 135 / 160 + 11% bonus Current HP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `BonusHPRatio` 0.11 · `CCDuration` 1.5 · `CollisionPadding` 25 · `DepartureCollisionRadius` 125 · `ArrivalCollisionRadius` 150 · `DashBonusSpeed` 800 · `MinimumDistance` 300

### R · Stand United
Shen shields target allied champion from incoming damage, and soon after teleports to their location.

**Infobulle** : Shen grants an allied champion anywhere on the map between {{ shield }} and {{ maxshield }} Shield based on their missing Health for {{ shieldduration }} seconds (max Shield at 60% missing Health). After channeling for {{ channelduration }} seconds, Shen teleports to his ally's location with his Spirit Blade.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 200 / 180 / 160 s
- `Shield` = 120 / 220 / 320 + 15% bonus Current HP + 135% AP
- Valeurs : `ArrivalPersonalSpace` 175 · `ArrivalCheckRadiusVisible` 2000 · `ArrivalCheckRadiusInvisible` 600 · `BaseShieldAmount` 120 / 220 / 320 · `ShieldAPRatio` 1.35 · `MaxShieldThreshold` 0.4 · `MaxShieldMult` 1.6 · `ShieldDuration` 5 · `ChannelDuration` 3

## Builds observés (haut niveau)
Source : 153 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 110 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Titanic Hydra]] | 97 | 88% | 56% |
| 1er objet : [[Sunfire Aegis]] | 3 | 3% | 67% |
| 1er objet : [[Kaenic Rookern]] | 2 | 2% | 50% |
| Core : [[Titanic Hydra]] → [[Dusk and Dawn]] → [[Randuin's Omen]] | 4 | 4% | 75% |
| Core : [[Titanic Hydra]] → [[Dusk and Dawn]] → [[Bandlepipes]] | 3 | 3% | 67% |
| Core : [[Titanic Hydra]] → [[Kaenic Rookern]] → [[Dusk and Dawn]] | 3 | 3% | 0% |
| Bottes : [[Plated Steelcaps]] | 62 | 56% | 60% |
| Bottes : [[Mercury's Treads]] | 22 | 20% | 41% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 60% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 41 | 37% | 56% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 36 | 33% | 56% |
| Sorts : Flash + Teleport | 60 | 55% | 50% |
| Sorts : Flash + Ignite | 47 | 43% | 60% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 109 | 99% | 55% |
| Compétences : E>Q>W (QEWQQREEEERQQWWRW) | 1 | 1% | 0% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Approach Velocity]] · [[Biscuit Delivery]] · Attack Speed, Health Scaling, Health Scaling | 22 | 20% | 41% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Approach Velocity]] · [[Triple Tonic]] · Attack Speed, Health Scaling, Health | 11 | 10% | 73% |

**Objets les plus achetés** : [[Titanic Hydra]] 90% (57% V) · [[Dusk and Dawn]] 38% (62% V) · [[Kaenic Rookern]] 10% (55% V) · [[Randuin's Omen]] 8% (78% V) · [[Thornmail]] 7% (100% V) · [[Sunfire Aegis]] 7% (62% V) · [[Knight's Vow]] 6% (14% V) · [[Dead Man's Plate]] 6% (71% V) · [[Force of Nature]] 4% (50% V) · [[Bandlepipes]] 4% (50% V) · [[Jak'Sho, The Protean]] 4% (50% V) · [[Hollow Radiance]] 3% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Kaenic Rookern]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×3.7 plus souvent
- [[Dusk and Dawn]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 54% V, ×1.9 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 19 parties, 42% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 38 parties, 53% V

**Face à (même poste)** : [[Warwick]] 67% (6) · [[Zaahen]] 60% (5) · [[Dr. Mundo]] 60% (5) · [[Yorick]] 0% (4) · [[Jayce]] 50% (4) · [[Ornn]] 25% (4) · [[Sion]] 50% (4) · [[Aatrox]] 75% (4) · [[Irelia]] 75% (4) · [[Camille]] 33% (3)

### Support : 31 parties · 42% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 12 | 39% | 42% |
| 1er objet : [[Protoplasm Harness]] | 6 | 19% | 50% |
| 1er objet : [[Locket of the Iron Solari]] | 5 | 16% | 20% |
| Core : [[Protoplasm Harness]] → [[Redemption]] → [[Locket of the Iron Solari]] | 1 | 3% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Abyssal Mask]] | 1 | 3% | 0% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 1 | 3% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 12 | 39% | 58% |
| Bottes : [[Mercury's Treads]] | 10 | 32% | 30% |
| Bottes : [[Plated Steelcaps]] | 5 | 16% | 40% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 16 | 52% | 44% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 6 | 19% | 50% |
| Sorts : Flash + Heal | 20 | 64% | 50% |
| Sorts : Flash + Ignite | 8 | 26% | 38% |
| Compétences : E>Q>W (EQWEEREQEQRQ) | 18 | 58% | 44% |
| Compétences : Q>E>W (EQWQQRQEQER) | 9 | 29% | 44% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Second Wind]] · [[Revitalize]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 10% | 33% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Move Speed, Health | 2 | 6% | 0% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 45% (57% V) · [[Zeke's Convergence]] 42% (38% V) · [[Protoplasm Harness]] 32% (50% V) · [[Knight's Vow]] 29% (67% V) · [[Bandlepipes]] 10% (33% V) · [[Heartsteel]] 10% (33% V) · [[Thornmail]] 6% (0% V) · [[Mikael's Blessing]] 6% (0% V) · [[Redemption]] 3% (100% V) · [[Abyssal Mask]] 3% (0% V) · [[Titanic Hydra]] 3% (0% V) · [[Force of Nature]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Knight's Vow]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×5.8 plus souvent
- [[Protoplasm Harness]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V, ×2.9 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Lulu]] 0% (3) · [[Alistar]] 33% (3)

### Jungle : 12 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Protoplasm Harness]] | 8 | 67% | 38% |
| 1er objet : [[Heartsteel]] | 1 | 8% | 100% |
| 1er objet : [[Dusk and Dawn]] | 1 | 8% | 100% |
| Core : [[Protoplasm Harness]] → [[Zeke's Convergence]] → [[Titanic Hydra]] | 1 | 8% | 100% |
| Core : [[Protoplasm Harness]] → [[Knight's Vow]] → [[Titanic Hydra]] | 1 | 8% | 0% |
| Core : [[Protoplasm Harness]] → [[Unending Despair]] → [[Abyssal Mask]] | 1 | 8% | 100% |
| Bottes : [[Plated Steelcaps]] | 4 | 33% | 25% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 25% | 67% |
| Bottes : [[Mercury's Treads]] | 2 | 17% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 3 | 25% | 33% |
| Départ : [[Gustwalker Hatchling]] | 2 | 17% | 50% |
| Sorts : Flash + Smite | 12 | 100% | 50% |
| Compétences : Q>E>W (QEQWQRQEQE) | 12 | 100% | 50% |
| Runes : [[Guardian]] · [[Shield Bash]] · [[Conditioning]] · [[Revitalize]] / [[Magical Footwear]] · [[Cosmic Insight]] · Ability Haste, Health Scaling, Health Scaling | 3 | 25% | 33% |
| Runes : [[Guardian]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Axiom Arcanist]] · [[Transcendence]] · Ability Haste, Health Scaling, Health | 2 | 17% | 50% |

**Objets les plus achetés** : [[Protoplasm Harness]] 75% (44% V) · [[Dusk and Dawn]] 33% (75% V) · [[Titanic Hydra]] 25% (67% V) · [[Unending Despair]] 25% (67% V) · [[Knight's Vow]] 17% (50% V) · [[Zeke's Convergence]] 8% (100% V) · [[Heartsteel]] 8% (100% V) · [[Abyssal Mask]] 8% (100% V) · [[Bandlepipes]] 8% (100% V) · [[Sunfire Aegis]] 8% (0% V) · [[Frozen Heart]] 8% (100% V)

**Face à (même poste)** : [[Nidalee]] 33% (3)

## Conseils
**Avec :**
- Keep an eye on allies and be ready to save them with your teleport.
- Leverage your Energy to get a long-term advantage over Mana users.

**Contre :**
- Be ready to dodge Shen's taunt and punish him if he misses.
- Once Shen reaches level 6, watch out for his global-range ultimate, which can turn fights quickly.
