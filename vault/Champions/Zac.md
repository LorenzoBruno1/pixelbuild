---
type: champion
id: Zac
key: 154
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AP, Healer, HeavyCC, Tank]
resource: None
attack: 3
defense: 7
magic: 7
difficulty: 8
---
# Zac, the Secret Weapon

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 239 apparitions : **93% de dégâts magiques**, soins 1741/min, contrôle 1.5 s/min, encaisse 2794/min.
Tags : #AP · #Healer · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 109 |
| Régén PV | 5 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 5.2 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.736 | 1.6% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Cell Division
Each time Zac hits an enemy with an ability, he sheds a chunk of himself that can be reabsorbed to restore Health. Upon taking fatal damage, Zac splits into 4 bloblets that attempt to recombine. If any bloblets remain, he will revive with an amount of Health depending on the Health of the surviving bloblets. Each bloblet has a percentage of Zac's maximum Health, Armor and Magic Resistance. This ability has a 5 minute cooldown.

- **Cooldown** : 300 s
- `HealPercent` = 0.04→0.08 (niv. 1→18)
- `ReviveBlobletDuration` = ByCharLevelBreakpoints
- Valeurs : `ReviveCooldown` 300

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Stretching Strikes
Zac stretches an arm, grabbing an enemy. Attacking a different enemy will cause him to throw both targets towards each other.

**Infobulle** : Zac stretches his arm out, attaching it to the first enemy hit to deal {{ totaldamage }} magic damage and briefly Slow them. Zac's next Attack gains increased range and applies the same damage and Slow. 

If Zac hits a different enemy with this Attack, he Knocks Up both towards each other. If they collide, they and surrounding enemies take {{ totaldamage }} magic damage and are briefly Slowed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12.5 / 11 / 9.5 / 8 s
- **Portée** : 800
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 30% AP + 3% bonus Current HP
- `MaxDamageTooltip` = ProductOfSubParts
- `HealthCostTooltip` = ProductOfSubParts
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `APRatio` 0.3 · `HealthRatio` 0.03 · `HPCost` 0.08 · `MissileRange` 800 · `SlowAmount` -0.4 · `SlowDuration` 0.5 · `TetherDuration` 2.5 · `TetherFalloffDistance` 900 · `MaxSlamDistance` 700 · `YankDistance` 300 · `CollisionAoE` 300

### W · Unstable Matter
Zac explodes outward towards nearby enemies, dealing a percentage of their maximum health as magic damage.

**Infobulle** : Zac's body erupts, dealing {{ basedamage }} + {{ displaypercentdamage }} max Health magic damage to nearby enemies.

Absorbing Goo reduces this Ability's Cooldown by 1 second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Portée** : 350
- `DisplayPercentDamage` = 4 / 5 / 6 / 7 / 8 + 3% AP
- `TooltipHealthCost` = ProductOfSubParts
- Valeurs : `BaseDamage` 40 / 50 / 60 / 70 / 80 · `APRatioToPercentDamage` 0.03 · `BaseMaxHealthDamage` 0.04 / 0.05 / 0.06 / 0.07 / 0.08 · `HealthPercentTooltip` 4 / 5 / 6 / 7 / 8 · `HPCost` 0.04 · `PercentHealthDamage` 0.04 / 0.05 / 0.06 / 0.07 / 0.08 · `RefundOnBlobPickup` 1 · `MaxMinionDamage` 200

### E · Elastic Slingshot
Zac attaches his arms to the ground and stretches back, launching himself forward.

**Infobulle** : Begin Charging: Zac pulls himself taut, charging up a dash over {{ channeltime }} seconds.

Release: Zac launches himself and Knocks Up enemies where he lands for up to {{ maxstun }} second (based on charge time), dealing them {{ damage }} magic damage. Zac spawns an extra chunk of Goo for each enemy champion hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19 / 16 / 13 / 10 s
- **Portée** : 300
- `MaxStun` = ProductOfSubParts
- `Damage` = 60 / 105 / 150 / 195 / 240 + 80% AP
- `HealthCostTooltip` = ProductOfSubParts
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `HPCost` 0.04 · `MaxRange` 1200 / 1350 / 1500 / 1650 / 1800 · `ChannelTime` 0.9 / 1 / 1.1 / 1.2 / 1.3 · `MinimumStun` 0.5 · `MinimumSpeed` 500 · `MaximumSpeed` 1350 · `DistanceToSpeedRatio` 0.6 · `KnockupRadius` 265 · `VFXWarningTime` 1

### R · Let's Bounce!
Zac bounces four times, knocking up enemies hit and slowing them.

**Infobulle** : Zac bounces {{ bounces }} times. The first bounce to hit each enemy Knocks them back and deals {{ damageperbounce }} magic damage. Subsequent bounces deal {{ damagepersubsequentbounce }} magic damage and Slow by {{ slowamount*100 }}% for {{ slowduration }} second.

Zac gains up to {{ endingms*100 }}% Move Speed over time and can cast Unstable Matter while bouncing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Portée** : 300
- `DamagePerBounce` = 120 / 190 / 260 + 40% AP
- `DurationTooltip` = ProductOfSubParts
- `MaxDamageTooltip` = 40% AP + 120 / 190 / 260 + ProductOfSubParts
- Valeurs : `Bounces` 4 · `TimeBetweenBounces` 1 · `KnockupDuration` 1 · `BaseDamageBounce` 120 / 190 / 260 · `DamageReductionBounce` 0.5 · `KnockbackDistance` 250 · `KnockbackRange` 300 · `BeginningMS` 0.2 · `EndingMS` 0.5 · `SlowAmount` 0.2 · `SlowDuration` 1 · `BounceAPRatioTooltip` 0.4

## Builds observés (haut niveau)
Source : 118 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 94 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 49 | 52% | 55% |
| 1er objet : [[Sunfire Aegis]] | 30 | 32% | 43% |
| 1er objet : [[Spirit Visage]] | 4 | 4% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Spirit Visage]] → [[Sunfire Aegis]] | 19 | 20% | 63% |
| Core : [[Sunfire Aegis]] → [[Spirit Visage]] → [[Thornmail]] | 6 | 6% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Sunfire Aegis]] → [[Randuin's Omen]] | 5 | 5% | 40% |
| Bottes : [[Ionian Boots of Lucidity]] | 55 | 58% | 49% |
| Bottes : [[Mercury's Treads]] | 20 | 21% | 55% |
| Bottes : [[Plated Steelcaps]] | 12 | 13% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 26 | 28% | 46% |
| Départ : [[Scorchclaw Pup]] | 21 | 22% | 38% |
| Sorts : Flash + Smite | 94 | 100% | 50% |
| Compétences : E>W>Q (WQEEEREWEWRWWQ) | 93 | 99% | 50% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Revitalize]] / [[Legend Haste]] · [[Triumph]] · Ability Haste, Adaptive Force, Health Scaling | 21 | 22% | 67% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cosmic Insight]] · [[Magical Footwear]] · Ability Haste, Adaptive Force, Health Scaling | 18 | 19% | 72% |

**Objets les plus achetés** : [[Sunfire Aegis]] 80% (51% V) · [[Hextech Rocketbelt]] 58% (56% V) · [[Spirit Visage]] 52% (53% V) · [[Thornmail]] 16% (53% V) · [[Randuin's Omen]] 15% (29% V) · [[Liandry's Torment]] 8% (50% V) · [[Hollow Radiance]] 8% (62% V) · [[Jak'Sho, The Protean]] 8% (25% V) · [[Bloodletter's Curse]] 4% (25% V) · [[Unending Despair]] 4% (75% V) · [[Protoplasm Harness]] 4% (50% V) · [[Riftmaker]] 3% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 33% V, ×6.8 plus souvent
- [[Thornmail]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 56% V, ×1.7 plus souvent
- [[Spirit Visage]] si ≥ 3 AP ennemis : vs magic damage, 29 parties, 55% V, ×1.6 plus souvent
- [[Randuin's Omen]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 33% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 58% V

**Face à (même poste)** : [[Lee Sin]] 50% (12) · [[Lillia]] 20% (5) · [[Jarvan IV]] 60% (5) · [[Cho'Gath]] 25% (4) · [[Fiddlesticks]] 75% (4) · [[Kha'Zix]] 33% (3) · [[Hecarim]] 67% (3) · [[Jayce]] 67% (3) · [[Naafiri]] 33% (3) · [[Skarner]] 0% (3)

### Support : 14 parties · 29% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 5 | 36% | 60% |
| 1er objet : [[Locket of the Iron Solari]] | 5 | 36% | 0% |
| 1er objet : [[Spirit Visage]] | 1 | 7% | 0% |
| Core : [[Zeke's Convergence]] → [[Spirit Visage]] → [[Locket of the Iron Solari]] | 1 | 7% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Zeke's Convergence]] | 1 | 7% | 0% |
| Core : [[Zeke's Convergence]] → [[Protoplasm Harness]] → [[Thornmail]] | 1 | 7% | 100% |
| Bottes : [[Plated Steelcaps]] | 5 | 36% | 40% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 29% | 0% |
| Bottes : [[Mercury's Treads]] | 3 | 21% | 67% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 43% | 33% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] + [[Oracle Lens]] | 3 | 21% | 33% |
| Sorts : Flash + Ignite | 7 | 50% | 29% |
| Sorts : Flash + Heal | 5 | 36% | 20% |
| Compétences : E>W>Q (QEWEEREWEWRWW) | 8 | 57% | 25% |
| Compétences : E>Q>W (QEWEEREQEQRQ) | 3 | 21% | 33% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Revitalize]] / [[Triumph]] · [[Legend Haste]] · Ability Haste, Health Scaling, Health Scaling | 4 | 29% | 0% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Conditioning]] · [[Revitalize]] / [[Nimbus Cloak]] · [[Waterwalking]] · Ability Haste, Adaptive Force, Health Scaling | 1 | 7% | 100% |

**Objets les plus achetés** : [[Zeke's Convergence]] 64% (33% V) · [[Locket of the Iron Solari]] 50% (14% V) · [[Protoplasm Harness]] 29% (50% V) · [[Spirit Visage]] 14% (50% V) · [[Frozen Heart]] 7% (0% V) · [[Knight's Vow]] 7% (0% V) · [[Thornmail]] 7% (100% V)

### Top : 10 parties · 60% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hollow Radiance]] | 4 | 40% | 50% |
| 1er objet : [[Sunfire Aegis]] | 3 | 30% | 100% |
| 1er objet : [[Riftmaker]] | 1 | 10% | 100% |
| Core : [[Sunfire Aegis]] → [[Unending Despair]] → [[Spirit Visage]] | 1 | 10% | 100% |
| Core : [[Spirit Visage]] → [[Unending Despair]] → [[Jak'Sho, The Protean]] | 1 | 10% | 0% |
| Core : [[Hollow Radiance]] → [[Unending Despair]] → [[Spirit Visage]] | 1 | 10% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 50% | 80% |
| Bottes : [[Plated Steelcaps]] | 2 | 20% | 100% |
| Bottes : [[Mercury's Treads]] | 2 | 20% | 0% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 4 | 40% | 50% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 30% | 67% |
| Sorts : Flash + Ignite | 6 | 60% | 83% |
| Sorts : Flash + Teleport | 4 | 40% | 25% |
| Compétences : W>E>Q (WQEWWRWEWEREEQQR) | 6 | 60% | 50% |
| Compétences : E>W>Q (WQEEEREWEWRWWQQ) | 4 | 40% | 75% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Revitalize]] / [[Last Stand]] · [[Legend Haste]] · Attack Speed, Health Scaling, Health Scaling | 4 | 40% | 75% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Revitalize]] / [[Legend Haste]] · [[Last Stand]] · Attack Speed, Health Scaling, Health | 2 | 20% | 50% |

**Objets les plus achetés** : [[Spirit Visage]] 40% (50% V) · [[Hollow Radiance]] 40% (50% V) · [[Sunfire Aegis]] 30% (100% V) · [[Unending Despair]] 30% (33% V) · [[Hextech Rocketbelt]] 20% (50% V) · [[Riftmaker]] 10% (100% V) · [[Imperial Mandate]] 10% (100% V) · [[Liandry's Torment]] 10% (100% V) · [[Jak'Sho, The Protean]] 10% (0% V) · [[Zeke's Convergence]] 10% (100% V) · [[Rabadon's Deathcap]] 10% (100% V)

## Conseils
**Avec :**
- Picking up goo chunks is very important to staying alive.
- When Cell Division is ready, try to die in a position that makes it difficult for the enemy team to kill your bloblets.
- Charging Elastic Slingshot from the fog of war will give opponents less time to react.

**Contre :**
- Zac heals from the goo that separates from him. You can crush the goo pieces by stepping on them.
- Kill all of Zac's bloblets when he splits apart to stop him from reforming.
- Silences, stuns, roots and knockups will all interrupt Zac when he is charging Elastic Slingshot.
