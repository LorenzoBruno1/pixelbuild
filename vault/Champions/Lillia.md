---
type: champion
id: Lillia
key: 876
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP, Healer]
resource: Mana
attack: 0
defense: 2
magic: 10
difficulty: 8
---
# Lillia, the Bashful Bloom

Classes : [[Fighter]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 235 apparitions : **95% de dégâts magiques**, soins 659/min, contrôle 1.0 s/min, encaisse 1940/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 605 | 105 |
| Régén PV | 2.5 | 0.55 |
| Mana | 410 | 50 |
| Régén ressource | 11.5 | 0.95 |
| Armure | 24 | 4.5 |
| RM | 32 | 1.55 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.625 | 2.7% |
| Portée | 325 | |
| Vitesse | 330 | |

## Passif · Dream-Laden Bough
Hitting a champion or monster with a skill will deal additional max Health damage over time.

- **Portée** : 0
- `DotPercentTotal` = 5 + 1.25% AP
- `MonsterDamageCap` = 70→180 (niv. 1→18)
- `{b5d0316f}` = 6.5 + 2.5% AP
- `ChampionHeal` = 1→15 (niv. 1→18) + 5% AP
- Valeurs : `Duration` 3 · `DotDamagePercent` 5 · `DotTicks` 6 · `MonsterHealingPercent` 0.25 · `ChampionHealingPercent` 1 · `LargeMonsterHealMod` 1.5 · `SmallMonsterHealMod` 0.25 · `MultiHealMod` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blooming Blows
Passively, Lillia gains stacking Move Speed when hitting enemies with spells. She can activate this to deal magic damage to nearby enemies, dealing extra true damage on the edge.

**Infobulle** : Passive: Lillia's Ability hits grant {{ prancespeed }} Move Speed for {{ pranceduration }} seconds, stacking up to {{ prancemaxstacks }} times.

Active: Lillia whirls her censer, dealing {{ totaldamage }} magic damage, plus an additional {{ bonustruedamage }} true damage at the outer edge.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 65
- **Portée** : 450
- `TotalDamage` = 35 / 45 / 55 / 65 / 75 + 35% AP
- `PranceSpeed` = 0.03 / 0.04 / 0.05 / 0.06 / 0.07 + 0.03% AP
- `BonusTrueDamage` = 35 / 45 / 55 / 65 / 75 + 35% AP
- Valeurs : `MinimumRadius` 225 · `MaximumRadius` 485 · `FlatDamageBase` 35 / 45 / 55 / 65 / 75 · `FlatDamageTrue` 35 / 45 / 55 / 65 / 75 · `MinionDamageMod` 1 · `PranceDuration` 6.5 · `PranceMaxStacks` 4 · `PranceFalloffTime` 1 · `PranceBonusPerStack` 0.03 / 0.04 / 0.05 / 0.06 / 0.07 · `APRatio` 0.35

### W · Watch Out! Eep!
Lillia deals damage in a nearby area, dealing heavy damage in the center.

**Infobulle** : Lillia winds up a huge strike, dealing {{ flatdamage }} magic damage. Enemies in the center take {{ flatdamagesweetspot }} damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50
- **Portée** : 500
- `FlatDamage` = 80 / 100 / 120 / 140 / 160 + 35% AP
- `FlatDamageSweetSpot` = 80 / 100 / 120 / 140 / 160 + 35% AP
- Valeurs : `FlatDamageBase` 80 / 100 / 120 / 140 / 160 · `MaximumDistance` 700 · `MaxSpeed` 500 · `MinimumDistance` 500 · `LandingOffset` 150 · `MaximumCastTime` 0.75 · `MinimumCastTime` 0.6 · `MinimumRadius` 250 · `SweetSpotRadius` 65 · `SweetSpotBonus` 3 · `AnimRangeCutoff` 300 · `MinionDamageMod` 0.5

### E · Swirlseed
Lillia hurls a seed that damages and slows those it lands on. If it doesn't hit anything, it will continue rolling until it hits a wall or target.

**Infobulle** : Lillia lobs a swirlseed overhead, dealing {{ impactdamagetotal }} magic damage where it lands and revealing and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds. If no enemies are hit, the seed rolls until it hits an enemy or collides with terrain.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 70
- **Portée** : 700
- `ImpactDamageTotal` = 60 / 85 / 110 / 135 / 160 + 50% AP
- Valeurs : `SlowAmount` 0.4 · `SlowDuration` 3 · `BounceRange` 25000 · `ImpactDamage` 60 / 85 / 110 / 135 / 160 · `ImpactRangeCheck` 115 · `HitboxWidth` 350 · `HitboxLength` 200 · `AnimCutoffRange` 350 · `APRatio` 0.5

### R · Lilting Lullaby
Lillia causes all enemies with Dream Dust on them to become Drowsy before falling asleep. Those enemies will take extra damage on being forcibly woken up.

**Infobulle** : Lillia causes all enemy champions with Dream Dust to become Drowsy for {{ drowsyduration }} seconds. Afterward, they fall Asleep for {{ sleepduration }} seconds.

When awakened by damage, they take an additional {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 150 / 130 / 110 s
- **Coût** : 50
- **Portée** : 1600
- `TotalDamage` = 100 / 150 / 200 + 40% AP
- Valeurs : `DrowsyDuration` 1.5 · `SleepDuration` 2.5 / 2.75 / 3 · `ImpactDamage` 25 · `BreakDamageBase` 100 / 150 / 200 · `InitialSlow` -0.1

## Builds observés (haut niveau)
Source : 139 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 139 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 129 | 93% | 48% |
| 1er objet : [[Blackfire Torch]] | 8 | 6% | 50% |
| 1er objet : [[Rylai's Crystal Scepter]] | 1 | 1% | 100% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 42 | 30% | 67% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Riftmaker]] | 6 | 4% | 83% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 4 | 3% | 25% |
| Bottes : [[Mercury's Treads]] | 45 | 32% | 49% |
| Bottes : [[Ionian Boots of Lucidity]] | 30 | 22% | 57% |
| Bottes : [[Sorcerer's Shoes]] | 25 | 18% | 40% |
| Départ : [[Mosstomper Seedling]] + [[Stealth Ward]] | 27 | 19% | 63% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 24 | 17% | 46% |
| Sorts : Flash + Smite | 139 | 100% | 48% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 130 | 94% | 48% |
| Compétences : Q>E>W (QWEQQRQEQERE) | 9 | 6% | 44% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 22 | 16% | 46% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Celerity]] · [[Waterwalking]] · Attack Speed, Adaptive Force, Health Scaling | 12 | 9% | 42% |

**Objets les plus achetés** : [[Liandry's Torment]] 96% (48% V) · [[Riftmaker]] 66% (48% V) · [[Zhonya's Hourglass]] 48% (61% V) · [[Rylai's Crystal Scepter]] 18% (60% V) · [[Rabadon's Deathcap]] 9% (58% V) · [[Bloodletter's Curse]] 7% (60% V) · [[Blackfire Torch]] 6% (50% V) · [[Banshee's Veil]] 4% (80% V) · [[Cosmic Drive]] 3% (75% V) · [[Stormsurge]] 2% (33% V) · [[Morellonomicon]] 2% (100% V) · [[Jak'Sho, The Protean]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 38% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 32 parties, 59% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 23% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 17 parties, 47% V

**Face à (même poste)** : [[Lee Sin]] 50% (10) · [[Cho'Gath]] 43% (7) · [[Jarvan IV]] 57% (7) · [[Nidalee]] 33% (6) · [[Naafiri]] 33% (6) · [[Kindred]] 50% (6) · [[Qiyana]] 67% (6) · [[Zac]] 80% (5) · [[Viego]] 60% (5) · [[Talon]] 20% (5)

## Conseils
**Avec :**
-

**Contre :**
-
