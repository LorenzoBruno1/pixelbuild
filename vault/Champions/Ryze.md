---
type: champion
id: Ryze
key: 13
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Ryze, the Rune Mage

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 200 apparitions : **95% de dégâts magiques**, soins 199/min, contrôle 0.9 s/min, encaisse 1597/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 124 |
| Régén PV | 8 | 0.8 |
| Mana | 300 | 70 |
| Régén ressource | 8 | 1 |
| Armure | 22 | 4.7 |
| RM | 32 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 2.11% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Arcane Mastery
Ryze's spells deal extra damage based on his Bonus Mana, and he gains a percentage increase to his maximum Mana based on his Ability Power.

- **Cooldown** : 0 s
- **Portée** : 625
- `{92bc0080}` = 5% AP
- `PassiveManaCalcTooltip` = 1000% AP
- Valeurs : `PercentManaIncrease` 10 · `APAmount` 100

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Overload
Passively, Ryze's other basic abilities reset the cooldown of Overload and charge a rune. When Ryze casts Overload with 2 runes charged, he gains a brief burst of Move Speed.

On cast, Ryze throws a charge of pure energy in a line, dealing damage to the first enemy struck. If the target has Flux on it, Overload deals extra damage and bounces to nearby enemies with Flux.

**Infobulle** : Passive: Rune Prison and Spell Flux refresh this Ability's Cooldown and charge a rune for {{ runeduration }} seconds (max {{ maximumrunes }} runes).

Active: Ryze unleashes a blast, dealing {{ qdamagecalc }} magic damage to the first enemy hit. If the target has Flux on it, it is consumed, causing this Ability to deal {{ spell.ryzer:overloaddamagebonus }}% increased damage and bounces to nearby enemies with Flux.

Ryze also discharges all runes, granting Ryze {{ movementspeedamount }}% Move Speed for {{ movementspeedduration }} seconds if {{ maximumrunes }} runes were charged.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 40 / 38 / 36 / 34 / 32
- **Portée** : 1000
- `QDamageCalc` = 75 / 95 / 115 / 135 / 155 + 55% AP + AbilityResourceByCoefficient
- Valeurs : `BaseDamage` 75 / 95 / 115 / 135 / 155 · `DamageAmp` 40 / 50 / 60 / 70 / 80 · `MovementSpeedAmount` 30 / 35 / 40 / 45 / 50 · `MovementSpeedDuration` 2 · `MaximumRunes` 2 · `RuneDuration` 4

### W · Rune Prison
Ryze traps a target in a cage of runes, damaging them and slowing their movement. If the target has Flux on it, they are instead rooted.

**Infobulle** : Ryze deals {{ wdamagecalc }} magic damage and Slows by {{ slowamount*100 }}% for {{ ccduration }} seconds. If the target has Flux, it is consumed and this Ability Roots instead of Slowing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 615
- `WDamageCalc` = 60 / 90 / 120 / 150 / 180 + 70% AP + AbilityResourceByCoefficient
- Valeurs : `SlowAmount` 0.5 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `CCDuration` 1.5

### E · Spell Flux
Ryze releases an orb of pure magical power that damages an enemy and debuffs all nearby enemies. Ryze's spells have additional effects against the debuffed enemy.

**Infobulle** : Ryze fires an orb, dealing {{ edamagecalc }} magic damage and applies Flux for {{ debuffduration }} seconds to the target and nearby enemies. Enemies already afflicted with Flux will cause it to spread further.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 / 3.25 / 3 / 2.75 / 2.5 s
- **Coût** : 40 / 50 / 60 / 70 / 80
- **Portée** : 615
- `EDamageCalc` = 60 / 90 / 120 / 150 / 180 + 50% AP + AbilityResourceByCoefficient
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `DebuffDuration` 4 · `BounceRadius` 350 · `DamageAmp` 10 / 20 / 30 / 40 / 50 · `BounceRadiusLargeUnit` 400 · `BounceRadiusQSmallUnit` 350 · `BounceRadiusQLargeUnit` 500

### R · Realm Warp
Passively, Overload deals even more damage against targets with Flux.

On cast, Ryze creates a portal to a nearby location. After a few seconds, allies standing near the portal are teleported to the target location.

**Infobulle** : Passive: Overload damage bonus against targets with Flux increased to {{ overloaddamagebonus }}%.

Active: Ryze opens a portal to another location. After {{ chargetimetooltip }} seconds, all allies near the portal are teleported to that location.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 160 / 140 s
- **Coût** : 100
- **Portée** : 3000
- Valeurs : `ChargeTime` 2.1 · `TeleportTime` 0.65 · `AllyIndicatorBuffDuration` 0.75 · `ChargeTimeTooltip` 2 · `OverloadDamageBonus` 40 / 70 / 100 · `OverloadHealPercent` 20 / 25 / 30 · `HealPercentMinionMod` 0.33 · `MinimumCastRange` 1000

## Builds observés (haut niveau)
Source : 128 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 111 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 108 | 97% | 48% |
| 1er objet : [[Archangel's Staff]] | 1 | 1% | 0% |
| Core : [[Rod of Ages]] → [[Actualizer]] → [[Archangel's Staff]] | 57 | 51% | 54% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Zhonya's Hourglass]] | 3 | 3% | 67% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Void Staff]] | 2 | 2% | 50% |
| Bottes : [[Mercury's Treads]] | 37 | 33% | 49% |
| Bottes : [[Boots of Swiftness]] | 23 | 21% | 52% |
| Bottes : [[Sorcerer's Shoes]] | 19 | 17% | 58% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 56 | 50% | 43% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 49 | 44% | 51% |
| Sorts : Flash + Ghost | 69 | 62% | 49% |
| Sorts : Flash + Teleport | 36 | 32% | 47% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWR) | 110 | 99% | 47% |
| Compétences : E>Q>W (EQWQQREEEERQQW) | 1 | 1% | 0% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Move Speed, Health | 17 | 15% | 47% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Move Speed, Health | 8 | 7% | 50% |

**Objets les plus achetés** : [[Rod of Ages]] 97% (48% V) · [[Archangel's Staff]] 89% (48% V) · [[Actualizer]] 54% (55% V) · [[Zhonya's Hourglass]] 14% (75% V) · [[Rabadon's Deathcap]] 10% (73% V) · [[Void Staff]] 7% (50% V) · [[Riftmaker]] 1% (0% V) · [[Frozen Heart]] 1% (0% V) · [[Morellonomicon]] 1% (100% V) · [[Force of Nature]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 67% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 27 parties, 41% V
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 64% V
- [[Boots of Swiftness]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 50% V
- [[Ionian Boots of Lucidity]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 38% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 55% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 33% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 33% V

**Face à (même poste)** : [[Ekko]] 75% (8) · [[Twisted Fate]] 50% (6) · [[Yone]] 50% (6) · [[Locke]] 33% (6) · [[Anivia]] 40% (5) · [[Ahri]] 40% (5) · [[Akali]] 60% (5) · [[Cassiopeia]] 25% (4) · [[Sylas]] 50% (4) · [[Viktor]] 50% (4)

### Top : 17 parties · 71% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 15 | 88% | 73% |
| 1er objet : [[Blackfire Torch]] | 1 | 6% | 0% |
| 1er objet : [[Archangel's Staff]] | 1 | 6% | 100% |
| Core : [[Rod of Ages]] → [[Actualizer]] → [[Archangel's Staff]] | 11 | 65% | 91% |
| Core : [[Blackfire Torch]] → [[Actualizer]] → [[Archangel's Staff]] | 1 | 6% | 0% |
| Bottes : [[Boots of Swiftness]] | 5 | 29% | 80% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 29% | 100% |
| Bottes : [[Mercury's Treads]] | 3 | 18% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 10 | 59% | 80% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 18% | 67% |
| Sorts : Flash + Teleport | 12 | 71% | 67% |
| Sorts : Flash + Ghost | 5 | 29% | 80% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWRWW) | 17 | 100% | 71% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Overgrowth]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 2 | 12% | 100% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Cash Back]] · [[Cosmic Insight]] · Adaptive Force, Move Speed, Health Scaling | 1 | 6% | 100% |

**Objets les plus achetés** : [[Rod of Ages]] 88% (73% V) · [[Archangel's Staff]] 82% (86% V) · [[Actualizer]] 76% (85% V) · [[Rabadon's Deathcap]] 18% (67% V) · [[Zhonya's Hourglass]] 12% (100% V) · [[Stormsurge]] 6% (100% V) · [[Blackfire Torch]] 6% (0% V) · [[Randuin's Omen]] 6% (0% V) · [[Abyssal Mask]] 6% (0% V)

**Face à (même poste)** : [[Teemo]] 100% (3)

## Conseils
**Avec :**
- Use Overload's passive to optimize for maximum damage or maximum speed.
- Spell Flux's short cooldown allows it to be used to spread Flux to many enemies.
- Ryze can move and cast other spells while Realm Warp is charging without cancelling the portal.

**Contre :**
- Ryze is especially dangerous to opponents that are marked with Flux.
- Use Realm Warp's windup time to figure out how to deal with what may be coming out of the portal.
- Crowd controlling Ryze during Realm Warp's windup will cancel the portal.
