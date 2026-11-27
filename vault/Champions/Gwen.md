---
type: champion
id: Gwen
key: 887
patch: "16.23.1"
classes: [Fighter]
profile: [AP]
resource: Mana
attack: 7
defense: 4
magic: 5
difficulty: 5
---
# Gwen, The Hallowed Seamstress

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 260 apparitions : **84% de dégâts magiques**, soins 370/min, contrôle 0.3 s/min, encaisse 1981/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 115 |
| Régén PV | 9 | 0.9 |
| Mana | 330 | 40 |
| Régén ressource | 7.5 | 0.7 |
| Armure | 39 | 4.9 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.69 | 2.25% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · A Thousand Cuts
Gwen's attacks deal bonus magic damage based on the targets health. She heals for a portion of the damage dealt to champions by this effect.

- **Cooldown** : 0 s
- **Portée** : 0
- `HealingPercent` = 0.67
- `{540bce84}` = 1 + 0.6% AP
- `HealCap` = 12→40 (niv. 1→18) + 7% AP
- `MonsterDamageCap` = 3 + 5% AP
- `{5bade13c}` = BuffCounterByCoefficient
- `ExecuteDamage` = 8→30 (niv. 1→18)
- Valeurs : `ExecuteThreshold` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Snip Snip!
Gwen snips her scissors in a cone up to 6 times dealing magic damage. Gwen deals true damage to units in the center and applies her passive to them on each snip.

**Infobulle** : Passive: Gwen gains 1 stack when she hits an enemy with an attack (max 4, lasts {{ buffduration }} seconds).

Active: Consumes stacks. Gwen snips once for {{ miniswipedamage }} magic damage, snips again for each ammo consumed, and then snips a final time for {{ finalswipedamage }} magic damage. 

The center of each strikes converts {{ truedamageconversion*100 }}% of the damage into true damage instead and applies A Thousand Cuts to enemies hit.

Deals {{ minionmod*100 }}% damage to minions.
Minions below {{ executethreshold*100 }}% health take {{ executebonus }}% bonus damage instead of reduced damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6.5 / 5.75 / 5 / 4.25 / 3.5 s
- **Coût** : 40
- **Portée** : 450
- `FinalSwipeDamage` = 60 / 85 / 110 / 135 / 160 + 35% AP
- `MiniSwipeDamage` = 10 / 14 / 18 / 22 / 26 + 5% AP
- `MaxDamage` = SumOfSubParts
- Valeurs : `InitialArcLength` 475 · `SwipeDamageBase` 60 / 85 / 110 / 135 / 160 · `MiniDamageRatio` 0.2 · `APRatio` 0.35 · `BuffDuration` 6 · `MiniSwipeBaseDamage` 10 / 14 / 18 / 22 / 26 · `TrueDamageConversion` 0.5 · `ExecuteBonus` 1000 · `MinionMod` 0.8 · `ExecuteThreshold` 0.2 · `MiniSwipeAPRatio` 0.05

### W · Hallowed Mist
Gwen summons mist that protects her from enemies outside of it. She can only be targeted by enemies who enter the mist.

**Infobulle** : Gwen summons the Hallowed Mist, making her Untargetable to all enemies (except towers) outside the zone for {{ zoneduration }} seconds or until she leaves it. While in the Mist, Gwen gains {{ totalresists }} Armor and Magic Resist.

Gwen can Recast this Ability once to call the Mist to her. This will automatically Recast the first time Gwen attempts to leave the zone.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60
- **Portée** : 0
- `TotalResists` = 22 / 24 / 26 / 28 / 30 + 7% AP
- Valeurs : `ZoneDuration` 4 · `ZoneRadius` 370 · `ZonePullSpeed` 2000 · `PullOffset` 75 · `ZoneWallOffset` -100 · `NewDashCooldown` 2 · `RecastDelay` 0.5 · `BaseResists` 22 / 24 / 26 / 28 / 30 · `DashTargetForgiveness` 125

### E · Skip 'n Slash
Gwen dashes a short distance then gains Attack Speed, attack range, and magic damage On-Hit for a few seconds. If she hits an enemy during that time, this Ability's cooldown is partially refunded.

**Infobulle** : Gwen dashes and empowers her Attacks for {{ buffduration }} seconds.

Empowered Attacks gain {{ bonusattackspeed }} Attack Speed, {{ onhitdamage }} magic damage %i:OnHit% On-Hit, {{ bonusattackrange }} range, and the first one to hit an enemy refunds {{ cdrefund*100 }}% of this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 35
- `BonusAttackSpeed` = 30 / 42.5 / 55 / 67.5 / 80
- `OnHitDamage` = 15 + 20% AP
- Valeurs : `DashRange` 350 · `DashSpeed` 800 · `WallCheatDistance` 100 · `BuffDuration` 4 · `BaseAttackSpeed` 30 / 42.5 / 55 / 67.5 / 80 · `CDRefund` 0.25 / 0.35 / 0.45 / 0.55 / 0.65 · `BonusAttackRange` 75 · `BaseDamage` 15

### R · Needlework
Gwen hurls a needle that slows enemies hit, deals magic damage, and applies A Thousand Cuts to champions hit. 

This ability can be cast up to two more times, with each cast throwing additional needles and dealing more damage.

**Infobulle** : First Cast: Hurl a needle that deals {{ totaldamage }} magic damage, Slows by {{ initialslow*-100 }}% for {{ debuffduration }} seconds, and applies A Thousand Cuts to all enemies hit. Gwen can Recast this ability up to 2 additional times within 6 seconds ({{ lockouttime }}s cooldown between casts).

Second Cast: Fire three needles to deal {{ totaldamage3 }} magic damage
Third Cast: Fire five needles to deal {{ totaldamage5 }} magic damage{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1200
- `TotalDamage` = 30 / 50 / 70 + 10% AP
- Valeurs : `DebuffDuration` 1.5 · `SlowAmount` 0.15 · `BaseDamage` 30 / 50 / 70 · `InitialSlow` -0.4 / -0.5 / -0.6 · `SubsequentSlow` -0.15 / -0.2 / -0.25 · `LockoutTime` 1

## Builds observés (haut niveau)
Source : 162 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 105 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 69 | 66% | 45% |
| 1er objet : [[Riftmaker]] | 24 | 23% | 46% |
| 1er objet : [[Nashor's Tooth]] | 8 | 8% | 62% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 15 | 14% | 53% |
| Core : [[Dusk and Dawn]] → [[Riftmaker]] → [[Shadowflame]] | 4 | 4% | 25% |
| Core : [[Dusk and Dawn]] → [[Void Staff]] → [[Shadowflame]] | 4 | 4% | 50% |
| Bottes : [[Plated Steelcaps]] | 42 | 40% | 40% |
| Bottes : [[Sorcerer's Shoes]] | 25 | 24% | 60% |
| Bottes : [[Mercury's Treads]] | 13 | 12% | 69% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 56 | 53% | 41% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 31 | 30% | 61% |
| Sorts : Flash + Ignite | 41 | 39% | 51% |
| Sorts : Flash + Teleport | 35 | 33% | 40% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRWW) | 104 | 99% | 48% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 13% | 43% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health | 7 | 7% | 57% |

**Objets les plus achetés** : [[Dusk and Dawn]] 76% (48% V) · [[Shadowflame]] 50% (49% V) · [[Riftmaker]] 37% (49% V) · [[Rabadon's Deathcap]] 32% (62% V) · [[Nashor's Tooth]] 24% (56% V) · [[Void Staff]] 11% (67% V) · [[Zhonya's Hourglass]] 10% (60% V) · [[Lich Bane]] 5% (80% V) · [[Cryptbloom]] 2% (50% V) · [[Morellonomicon]] 1% (0% V) · [[Jak'Sho, The Protean]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 60% V, ×5.3 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 80% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 32 parties, 34% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 20 parties, 40% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 25 parties, 40% V

**Face à (même poste)** : [[Yorick]] 71% (7) · [[Ambessa]] 29% (7) · [[Ornn]] 40% (5) · [[Yone]] 40% (5) · [[Dr. Mundo]] 20% (5) · [[Jax]] 25% (4) · [[Renekton]] 75% (4) · [[K'Sante]] 50% (4) · [[Sion]] 75% (4) · [[Jayce]] 25% (4)

### Mid : 29 parties · 55% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 19 | 66% | 53% |
| 1er objet : [[Lich Bane]] | 9 | 31% | 56% |
| 1er objet : [[Nashor's Tooth]] | 1 | 3% | 100% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 12 | 41% | 50% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 3 | 10% | 67% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Malignance]] | 3 | 10% | 67% |
| Bottes : [[Sorcerer's Shoes]] | 23 | 79% | 48% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 7% | 100% |
| Bottes : [[Mercury's Treads]] | 2 | 7% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 8 | 28% | 62% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 7 | 24% | 57% |
| Sorts : Flash + Teleport | 22 | 76% | 50% |
| Sorts : Flash + Ignite | 4 | 14% | 100% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 29 | 100% | 55% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Cash Back]] · [[Jack Of All Trades]] · Adaptive Force, Adaptive Force, Health | 4 | 14% | 25% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Biscuit Delivery]] · [[Jack Of All Trades]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 14% | 50% |

**Objets les plus achetés** : [[Shadowflame]] 76% (55% V) · [[Dusk and Dawn]] 66% (53% V) · [[Rabadon's Deathcap]] 66% (53% V) · [[Void Staff]] 41% (67% V) · [[Lich Bane]] 31% (56% V) · [[Malignance]] 21% (33% V) · [[Stormsurge]] 10% (67% V) · [[Nashor's Tooth]] 7% (100% V) · [[Zhonya's Hourglass]] 7% (50% V) · [[Riftmaker]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sorcerer's Shoes]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 53% V

**Face à (même poste)** : [[LeBlanc]] 50% (4) · [[Yone]] 67% (3)

### Jungle : 28 parties · 43% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 22 | 79% | 46% |
| 1er objet : [[Nashor's Tooth]] | 5 | 18% | 20% |
| 1er objet : [[Lich Bane]] | 1 | 4% | 100% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 11 | 39% | 73% |
| Core : [[Dusk and Dawn]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 1 | 4% | 100% |
| Core : [[Nashor's Tooth]] → [[Rabadon's Deathcap]] → [[Bloodletter's Curse]] | 1 | 4% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 36% | 60% |
| Bottes : [[Mercury's Treads]] | 4 | 14% | 50% |
| Bottes : [[Plated Steelcaps]] | 3 | 11% | 33% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] | 5 | 18% | 60% |
| Départ : [[Scorchclaw Pup]] | 4 | 14% | 75% |
| Sorts : Ghost + Smite | 26 | 93% | 46% |
| Sorts : Flash + Smite | 2 | 7% | 0% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRWW) | 27 | 96% | 44% |
| Compétences : Q>W>E (QEWWQRQQQ) | 1 | 4% | 0% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 11% | 67% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 3 | 11% | 33% |

**Objets les plus achetés** : [[Dusk and Dawn]] 86% (42% V) · [[Shadowflame]] 75% (52% V) · [[Rabadon's Deathcap]] 54% (73% V) · [[Riftmaker]] 21% (33% V) · [[Zhonya's Hourglass]] 18% (80% V) · [[Nashor's Tooth]] 18% (20% V) · [[Void Staff]] 11% (67% V) · [[Lich Bane]] 7% (50% V) · [[Bloodletter's Curse]] 4% (100% V) · [[Banshee's Veil]] 4% (100% V) · [[Zeke's Convergence]] 4% (0% V)

**Face à (même poste)** : [[Hecarim]] 67% (3) · [[Rek'Sai]] 33% (3)

## Conseils
**Avec :**
- Always be Attacking - In addition to dealing bonus damage, Gwen's Attacks empower or reset many of her Abilities.
- Gwen can still damage enemies outside her Hallowed Mists, especially with her Ultimate's range.
- Some of Gwen's Abilities can apply her passive to multiple enemies, so aim them at groups to get maximum damage and healing.

**Contre :**
- Gwen's Hallowed Mist shroud will only follow her once, after that it will dissipate when she leaves.
- Gwen must hit something to recast her Ultimate, try to evade her between casts.
- Gwen needs to attack a few times to set up her damage, so try to get the jump on her.
