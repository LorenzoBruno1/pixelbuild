---
type: champion
id: Viktor
key: 112
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 4
magic: 10
difficulty: 9
---
# Viktor, the Herald of the Arcane

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 605 apparitions : **98% de dégâts magiques**, soins 74/min, contrôle 0.9 s/min, encaisse 1284/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 105 |
| Régén PV | 8 | 0.65 |
| Mana | 405 | 45 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4.4 |
| RM | 30 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.658 | 2.11% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Glorious Evolution
Viktor gains Hex Fragments whenever he kills an enemy. With every 100 Hex Fragments he obtains, Viktor permanently augments an active ability. After upgrading all of his basic abilities, he can gather 100 Hex Fragments to augment his ultimate ability.

- **Portée** : 0
- Valeurs : `MinionStacks` 1 · `CannonStacks` 10 · `ChampionStacks` 20 · `EvolutionStackBreakpoint` 100 · `ARAMStacksoverTime` 1 · `ARAMStackCadence` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Siphon Power
Viktor blasts an enemy unit with magic damage, which grants him a shield and empowers his next basic attack.

Augment: Siphon Power's shield is increased by 60% and Viktor gains bonus move speed after casting the Ability.

**Infobulle** : Viktor blasts an enemy, dealing {{ totalmissiledamage }} magic damage and granting Viktor {{ shieldlevelscaling }} Shield for {{ buffduration }} seconds.

Viktor's next Attack within 4 seconds deals {{ attacktotaldmg }} magic damage.

Upgraded: Grants {{ totalaugmentedshieldvalue }} Shield and Viktor additionally gains {{ augmentmovespeedbonus }}% Move Speed for {{ buffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 600
- `TotalMissileDamage` = 60 / 75 / 90 / 105 / 120 + 40% AP
- `AttackTotalDMG` = 20 / 45 / 70 / 95 / 120 + 50% AP + 100% AD
- `{147c7de9}` = 100% AD
- `ShieldLevelScaling` = 30→130 (niv. 1→18) + 20% AP
- Valeurs : `MissileDamage` 60 / 75 / 90 / 105 / 120 · `AABonusDamage` 20 / 45 / 70 / 95 / 120 · `BuffDuration` 2.5 · `MissileAPRatio` 0.4 · `HitAPRatio` 0.5 · `ShieldManaRatio` 0.08 · `ShieldAPRatio` 0.2 · `AugmentShieldBonus` 1.6 · `AugmentMoveSpeedBonus` 30 · `TurretDamageMod` 1

### W · Gravity Field
Viktor conjures a heavy gravitational field that slows enemies caught within its radius. Enemies who stay in the field for too long become stunned.

Augment: Viktor's spells apply a slow to enemies.

**Infobulle** : Viktor deploys a gravitational imprisonment device for {{ fieldduration }} seconds, Slowing enemies inside it by {{ slowpotency*-1 }}%. Enemies who remain within its radius for 1.25 seconds are Stunned for {{ stunduration }} seconds.

Upgraded Passive: Viktor's Abilities Slow by {{ augmentslow }}% for 1 second.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16 / 15 / 14 / 13 s
- **Coût** : 65
- **Portée** : 800
- Valeurs : `SlowPotency` -33 / -36 / -39 / -42 / -45 · `StunDuration` 1.5 · `FieldDuration` 4 · `StackCadence` 0.5 · `StacksForStun` 6 · `SlowDuration` 1 · `AugmentSlow` 20 · `Size` 275

### E · Hextech Ray
Viktor uses his biomechanical arm to fire a Hextech Ray that cuts across the field in a line, dealing damage to all enemies in its path.

Augment: An explosion follows in the Hextech Ray's wake, dealing magic damage.

**Infobulle** : Viktor fires a hextech ray in a chosen direction, dealing {{ laserdamage }} magic damage to any enemies it hits.

Upgraded: An aftershock follows Hextech Ray, dealing {{ aftershockdamage }} magic damage.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 525
- `LaserDamage` = 70 / 110 / 150 / 190 / 230 + 50% AP
- `AftershockDamage` = 20 / 50 / 80 / 110 / 140 + 80% AP
- `{86b88e5d}` = 20 / 50 / 80 / 110 / 140 + 80% AP
- Valeurs : `LaserRange` 700 · `BaseDamageLaser` 70 / 110 / 150 / 190 / 230 · `BaseDamageAftershock` 20 / 50 / 80 / 110 / 140 · `Delay` 1 · `LaserAPRatio` 0.5 · `AftershockAPRatio` 0.8 · `AftershockMinionMulti` 0.5

### R · Arcane Storm
Viktor conjures an Arcane Storm on the field, dealing magic damage and interrupting enemy channels. The storm periodically does magic damage to all nearby enemies and can be redirected by Viktor.

Augment: The Arcane Storm moves 25% faster, and whenever champions die after taking damage from it, the storm grows and increases in its duration.

**Infobulle** : Viktor conjures an Arcane Storm in an area for {{ stormduration }} seconds, which instantly deals {{ initialburstdamage }} magic damage followed by {{ subsequentburstdamage }} magic damage per second to surrounding enemies. The storm automatically follows champions it has recently damaged.

Recast: Viktor can manually move the storm.

Upgraded: The storm moves {{ augmentboost*100 }}% faster. If a champion that the storm has damaged dies, the storm increases its size and its duration by {{ tooltip_durationextension }} seconds (up to {{ maxgrowths }} times).

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 700
- `InitialBurstDamage` = 100 / 175 / 250 + 60% AP
- `SubsequentBurstDamage` = 65 / 105 / 145 + 35% AP
- `{d3c6a7eb}` = 3
- Valeurs : `InitialBurstBaseDamage` 100 / 175 / 250 · `SubsequentBurstBaseDamage` 65 / 105 / 145 · `StormDuration` 6.5 · `TickCadence` 1 · `MaxTicks` 6 · `MaxStormSpeed` 275 · `MinStormSpeed` 200 · `MinDistance` 300 · `MaxDistance` 1000 · `AugmentBoost` 0.25 · `StormRadius` 325 · `EnhancedSizeMult` 0.4 · `EnhancedSlow` 40 · `EnhancedSlowDuration` 2 · `MaxGrowths` 6 · `SubsequentBurstAPRaio` 0.35 · `InitialBurstAPRatio` 0.6 · `Tooltip_DurationExtension` 3

## Builds observés (haut niveau)
Source : 383 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 289 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 237 | 82% | 54% |
| 1er objet : [[Luden's Echo]] | 36 | 12% | 47% |
| 1er objet : [[Liandry's Torment]] | 8 | 3% | 75% |
| Core : [[Blackfire Torch]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 19 | 7% | 53% |
| Core : [[Blackfire Torch]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 18 | 6% | 61% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Lich Bane]] | 9 | 3% | 56% |
| Bottes : [[Sorcerer's Shoes]] | 109 | 38% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 89 | 31% | 51% |
| Bottes : [[Mercury's Treads]] | 60 | 21% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 141 | 49% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 139 | 48% | 51% |
| Sorts : Flash + Teleport | 242 | 84% | 55% |
| Sorts : Flash + Ghost | 24 | 8% | 42% |
| Compétences : E>Q>W (QEEWEREQEQRQQWWR) | 288 | 100% | 53% |
| Compétences : Q>E>W (QEWQERQQQEREEWWR) | 1 | 0% | 100% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Shield Bash]] · Attack Speed, Adaptive Force, Health Scaling | 55 | 19% | 44% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Move Speed, Health | 18 | 6% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 82% (54% V) · [[Zhonya's Hourglass]] 29% (58% V) · [[Lich Bane]] 26% (57% V) · [[Hextech Rocketbelt]] 23% (57% V) · [[Liandry's Torment]] 23% (59% V) · [[Shadowflame]] 22% (53% V) · [[Rabadon's Deathcap]] 15% (51% V) · [[Luden's Echo]] 12% (47% V) · [[Void Staff]] 9% (60% V) · [[Cryptbloom]] 5% (50% V) · [[Cosmic Drive]] 3% (67% V) · [[Bloodletter's Curse]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 46% V, ×1.6 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 49 parties, 55% V, ×1.6 plus souvent
- [[Liandry's Torment]] si ≥ 2 healers ennemis : Anti-heal, 29 parties, 62% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 35 parties, 54% V

**Face à (même poste)** : [[Syndra]] 52% (23) · [[Akali]] 57% (14) · [[Locke]] 50% (14) · [[Yone]] 42% (12) · [[Galio]] 42% (12) · [[Orianna]] 64% (11) · [[Xerath]] 20% (10) · [[Yasuo]] 60% (10) · [[Kassadin]] 50% (10) · [[Zed]] 40% (10)

### ADC : 82 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 73 | 89% | 42% |
| 1er objet : [[Luden's Echo]] | 5 | 6% | 40% |
| 1er objet : [[Rod of Ages]] | 2 | 2% | 50% |
| Core : [[Blackfire Torch]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 6 | 7% | 67% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 5 | 6% | 80% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Hextech Rocketbelt]] | 3 | 4% | 67% |
| Bottes : [[Sorcerer's Shoes]] | 42 | 51% | 45% |
| Bottes : [[Ionian Boots of Lucidity]] | 20 | 24% | 35% |
| Bottes : [[Boots of Swiftness]] | 11 | 13% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 42 | 51% | 45% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 37 | 45% | 40% |
| Sorts : Flash + Teleport | 67 | 82% | 46% |
| Sorts : Exhaust + Flash | 8 | 10% | 25% |
| Compétences : E>Q>W (QEEWEREQEQRQQ) | 81 | 99% | 43% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health | 12 | 15% | 42% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 10 | 12% | 20% |

**Objets les plus achetés** : [[Blackfire Torch]] 89% (42% V) · [[Zhonya's Hourglass]] 29% (67% V) · [[Hextech Rocketbelt]] 26% (57% V) · [[Lich Bane]] 23% (47% V) · [[Shadowflame]] 22% (28% V) · [[Rabadon's Deathcap]] 18% (53% V) · [[Liandry's Torment]] 18% (33% V) · [[Void Staff]] 10% (12% V) · [[Cryptbloom]] 7% (33% V) · [[Stormsurge]] 7% (50% V) · [[Luden's Echo]] 6% (40% V) · [[Banshee's Veil]] 5% (25% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hextech Rocketbelt]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 57% V, ×2.2 plus souvent
- [[Liandry's Torment]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 40% V, ×2.1 plus souvent
- [[Hextech Rocketbelt]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V, ×1.7 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 33% V

**Face à (même poste)** : [[Jhin]] 67% (9) · [[Kai'Sa]] 38% (8) · [[Ezreal]] 33% (6) · [[Kalista]] 20% (5) · [[Karthus]] 40% (5) · [[Yunara]] 50% (4) · [[Aphelios]] 50% (4) · [[Zeri]] 67% (3) · [[Aurelion Sol]] 0% (3)

### Top : 12 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 7 | 58% | 71% |
| 1er objet : [[Luden's Echo]] | 2 | 17% | 50% |
| 1er objet : [[Rod of Ages]] | 1 | 8% | 0% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 1 | 8% | 100% |
| Core : [[Blackfire Torch]] → [[Lich Bane]] → [[Hextech Rocketbelt]] | 1 | 8% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 33% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 3 | 25% | 100% |
| Bottes : [[Boots of Swiftness]] | 2 | 17% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 58% | 71% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 5 | 42% | 40% |
| Sorts : Flash + Teleport | 10 | 83% | 70% |
| Sorts : Flash + Ghost | 1 | 8% | 0% |
| Compétences : E>Q>W (QEEWEREQEQRQQWWR) | 11 | 92% | 64% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 2 | 17% | 50% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health | 2 | 17% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 58% (71% V) · [[Lich Bane]] 33% (50% V) · [[Liandry's Torment]] 17% (50% V) · [[Luden's Echo]] 17% (50% V) · [[Shadowflame]] 17% (100% V) · [[Hextech Rocketbelt]] 17% (100% V) · [[Rod of Ages]] 8% (0% V) · [[Stormsurge]] 8% (100% V) · [[Rabadon's Deathcap]] 8% (100% V) · [[Zhonya's Hourglass]] 8% (100% V) · [[Cosmic Drive]] 8% (0% V)

## Conseils
**Avec :**
- Hextech Ray is a powerful poke and a strong area of denial tool. Use it in combination with Gravity Field to control your enemy's position.
- Make sure you choose the right augment at the right time.

**Contre :**
- Be careful about how close you let Viktor get to you. Viktor's control of the battlefield increases with his proximity to his opponent.
- Be aware of how many augments Viktor has upgraded by looking at the color of the light on his staff (purple, yellow, blue, red).
