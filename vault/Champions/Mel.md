---
type: champion
id: Mel
key: 800
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 2
defense: 4
magic: 9
difficulty: 5
---
# Mel, the Soul's Reflection

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 248 apparitions : **93% de dégâts magiques**, soins 90/min, contrôle 1.1 s/min, encaisse 1143/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 107 |
| Régén PV | 6 | 0.55 |
| Mana | 455 | 38 |
| Régén ressource | 9 | 0.9 |
| Armure | 21 | 5.4 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.625 | 2.75% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Searing Brilliance
Whenever Mel uses an ability, she gains three bonus projectiles (up to nine maximum) on her next attack.

When Mel deals damage through an ability or attack, she applies Overwhelm, which can stack infinitely. If the enemy is hit by Mel with enough Overwhelm damage, the stacks are consumed to execute the target.

- **Portée** : 0
- `PassiveBonusMissileDamage` = 4→30 (niv. 1→18) + 4% AP
- Valeurs : `OverwhelmDuration` 5 · `BonusAttackDuration` 5 · `PassiveBonusMissiles` 3 · `MaxPassiveBonusMissiles` 9

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Radiant Barrage
Mel unleashes a volley of projectiles that deal magic damage. Hitting an enemy champion reduces this ability's cooldown.

**Infobulle** : Mel unleashes a barrage of {{ count }} missiles that explode at the target location. The first time an enemy is struck, they take {{ initialdamage }} magic damage, with subsequent hits dealing {{ subsequentdamage }} magic damage each, for a maximum of {{ totaldamagett }} magic damage.

If the volley hits an enemy champion at least once, this ability's cooldown is reduced by {{ cdrefundchamphit }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 950
- `InitialDamage` = 60 + 25% AP
- `TotalDamageTT` = SumOfSubParts + StatBySubPart
- `{b7b202ec}` = 0.5→1 (niv. 1→18)
- `{1baafc99}` = 6 / 11 / 16 / 21 / 26 + 9% AP
- Valeurs : `Count` 6 / 7 / 8 / 9 / 10 · `BaseDamageInitial` 60 · `BaseDamageSubsequent` 6 / 11 / 16 / 21 / 26 · `APRatioInitial` 0.25 · `APRatioSubsuquent` 0.09 · `Radius` 200 · `PostCastTime` 0.5

### W · Rebuttal
Mel unleashes a refraction nova that destroys enemy projectiles it collides with, retaliating with magic missiles.

The nova also shields and grants move speed to Mel and her allies.

**Infobulle** : Mel unleashes a refraction nova that destroys enemy projectiles it collides with, retaliating for {{ initialdamage }} magic damage. Subsequent retaliations against the same enemy deal {{ subsequentdamage }} magic damage instead.

The nova also grants {{ totalshield }} Shield and {{ totalms }} Move Speed for {{ buffduration }} seconds to Mel and her allies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 38 / 35 / 33 / 29 / 26 s
- **Coût** : 80 / 60 / 40 / 20 / 0
- **Portée** : 250
- `TotalShield` = 50 / 90 / 130 / 170 / 210 + 50% AP
- `TotalMS` = 0.1→0.3 (niv. 1→18) + 0.04% AP
- `InitialDamage` = 35 / 45 / 55 / 65 / 75 + 10% AP
- `{1baafc99}` = 5 / 10 / 15 / 20 / 25 + 5% AP
- Valeurs : `Duration` 0.75 · `BuffDuration` 2 · `Radius` 400 · `BaseShield` 50 / 90 / 130 / 170 / 210 · `BaseDamageInitial` 35 / 45 / 55 / 65 / 75 · `BaseDamageSubsequent` 5 / 10 / 15 / 20 / 25 · `MaxRetaliation` 7

### E · Solar Snare
Mel fires a radiant orb forward, rooting those at its center while the area around it slows enemies and deals damage over time.

**Infobulle** : Mel fires a radiating orb, Rooting enemies at its center for {{ rootdurationmin }} to {{ rootdurationmax }} seconds (based on distance travelled) and dealing {{ damage }} magic damage.

The orb builds up a hostile area around it that Slows enemies by {{ areaslowamount*100 }}% and deals {{ areadamagepersecond }} magic damage per second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1000
- `Damage` = 60 / 105 / 150 / 195 / 240 + 70% AP
- `AreaDamagePerSecond` = 16 / 28 / 40 / 52 / 64 + 8% AP
- `MinionModTooltip` = SumOfSubParts
- Valeurs : `RootDurationMin` 0.8 / 0.85 / 0.9 / 0.95 / 1 · `RootDurationMax` 1.6 / 1.75 / 1.9 / 2.05 / 2.2 · `BaseDamage` 60 / 105 / 150 / 195 / 240 · `BaseAreaDamage` 16 / 28 / 40 / 52 / 64 · `AreaAPRatio` 0.08 · `AreaSlowAmount` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `AreaSlowDuration` 0.25 · `MinionMod` 0.5 · `MaxAreaRadius` 230 · `TimeToMaxRadius` 0.5 · `AreaTicksPerSecond` 8 · `DoTDuration` 0.5

### R · Golden Eclipse
Mel strikes all enemies marked with Overwhelm regardless of their distance from her, dealing additional damage for each stack of Overwhelm.

Ranks of Golden Eclipse increase Overwhelm's damage.

**Infobulle** : Passive: Overwhelm damage is increased to {{ passiveflatdamage }} magic damage plus {{ passivestackdamage }} magic damage per stack.

Active: Mel unleashes her power on all enemies affected by Overwhelm, dealing {{ ultflatdamage }} magic damage plus {{ ultstackdamage }} magic damage per Overwhelm stack.

Can only be cast when an enemy champion is affected by Overwhelm.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- `PassiveStackDamage` = 3 / 4 / 5 + 0.75% AP
- `PassiveFlatDamage` = 60 / 70 / 80 + 10% AP
- `UltStackDamage` = 4 / 7 / 10 + 4% AP
- `UltFlatDamage` = 125 / 200 / 275 + 30% AP
- Valeurs : `BasePassiveStackDamage` 3 / 4 / 5 · `BasePassiveFlatDamage` 60 / 70 / 80 · `BaseUltStackDamage` 4 / 7 / 10 · `BaseUltFlatDamage` 125 / 200 / 275 · `DisintegrateDelay` 0.9 · `FlatMinionMod` 0.55

## Builds observés (haut niveau)
Source : 141 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 87 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Archangel's Staff]] | 50 | 57% | 62% |
| 1er objet : [[Blackfire Torch]] | 25 | 29% | 24% |
| 1er objet : [[Luden's Echo]] | 11 | 13% | 27% |
| Core : [[Archangel's Staff]] → [[Horizon Focus]] → [[Cosmic Drive]] | 17 | 20% | 59% |
| Core : [[Archangel's Staff]] → [[Cryptbloom]] → [[Cosmic Drive]] | 16 | 18% | 75% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 6 | 7% | 33% |
| Bottes : [[Ionian Boots of Lucidity]] | 56 | 64% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 28% | 33% |
| Bottes : [[Boots of Swiftness]] | 5 | 6% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 50 | 57% | 44% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 34 | 39% | 50% |
| Sorts : Flash + Teleport | 73 | 84% | 44% |
| Sorts : Flash + Ghost | 7 | 8% | 43% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 87 | 100% | 46% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Cut Down]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health | 10 | 12% | 60% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Jack Of All Trades]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health | 6 | 7% | 33% |

**Objets les plus achetés** : [[Cosmic Drive]] 62% (61% V) · [[Archangel's Staff]] 60% (60% V) · [[Rabadon's Deathcap]] 44% (53% V) · [[Cryptbloom]] 42% (62% V) · [[Blackfire Torch]] 29% (24% V) · [[Horizon Focus]] 29% (52% V) · [[Shadowflame]] 21% (22% V) · [[Luden's Echo]] 14% (25% V) · [[Zhonya's Hourglass]] 14% (75% V) · [[Liandry's Torment]] 13% (46% V) · [[Void Staff]] 8% (43% V) · [[Rylai's Crystal Scepter]] 7% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shadowflame]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 29% V, ×3.0 plus souvent
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×2.3 plus souvent
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 17% V, ×2.1 plus souvent
- [[Luden's Echo]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×1.7 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 42% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 29% V

**Face à (même poste)** : [[Jhin]] 43% (7) · [[Ezreal]] 43% (7) · [[Yunara]] 40% (5) · [[Caitlyn]] 100% (5) · [[Zeri]] 50% (4) · [[Corki]] 25% (4) · [[Lucian]] 25% (4) · [[Sivir]] 25% (4) · [[Kai'Sa]] 25% (4) · [[Kog'Maw]] 67% (3)

### Mid : 54 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 24 | 44% | 42% |
| 1er objet : [[Blackfire Torch]] | 24 | 44% | 54% |
| 1er objet : [[Archangel's Staff]] | 5 | 9% | 60% |
| Core : [[Luden's Echo]] → [[Shadowflame]] → [[Liandry's Torment]] | 4 | 7% | 25% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 2 | 4% | 50% |
| Core : [[Blackfire Torch]] → [[Hextech Rocketbelt]] → [[Shadowflame]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 28 | 52% | 46% |
| Bottes : [[Ionian Boots of Lucidity]] | 23 | 43% | 56% |
| Bottes : [[Mercury's Treads]] | 1 | 2% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 29 | 54% | 45% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 46% | 56% |
| Sorts : Flash + Teleport | 43 | 80% | 44% |
| Sorts : Flash + Ghost | 9 | 17% | 89% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 50 | 93% | 48% |
| Compétences : Q>W>E (QEWQQRQEQERWWWWREE) | 3 | 6% | 67% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Ability Haste, Adaptive Force, Health Scaling | 8 | 15% | 38% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 7 | 13% | 71% |

**Objets les plus achetés** : [[Shadowflame]] 57% (48% V) · [[Luden's Echo]] 44% (42% V) · [[Blackfire Torch]] 44% (54% V) · [[Rabadon's Deathcap]] 24% (62% V) · [[Cosmic Drive]] 17% (67% V) · [[Horizon Focus]] 15% (62% V) · [[Hextech Rocketbelt]] 13% (29% V) · [[Zhonya's Hourglass]] 13% (57% V) · [[Archangel's Staff]] 13% (57% V) · [[Cryptbloom]] 11% (50% V) · [[Liandry's Torment]] 11% (33% V) · [[Void Staff]] 9% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 56% V, ×2.8 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 64% V

**Face à (même poste)** : [[Hwei]] 60% (5) · [[Syndra]] 50% (4) · [[Zoe]] 75% (4) · [[Akali]] 25% (4) · [[Ahri]] 50% (4)

## Conseils
**Avec :**
- Mel can destroy enemy projectiles, including powerful spells. Wait until she casts Rebuttal before throwing powerful projectiles her way.
- The more Mel hits you, the more Overwhelm stacks she applies. If your health drops too low her next hit will kill you, so back off for a couple seconds to let the Overwhelm stacks fall off.

**Contre :**
- Mel can destroy enemy projectiles, including powerful spells. Wait until she casts Rebuttal before throwing powerful projectiles her way.
- The more Mel hits you, the more Overwhelm stacks she applies. If your health drops too low her next hit will kill you, so back off for a couple seconds to let the Overwhelm stacks fall off.
