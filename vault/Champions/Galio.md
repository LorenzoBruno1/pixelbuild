---
type: champion
id: Galio
key: 3
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 1
defense: 10
magic: 6
difficulty: 5
---
# Galio, the Colossus

Classes : [[Tank]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 531 apparitions : **98% de dégâts magiques**, soins 123/min, contrôle 1.4 s/min, encaisse 2138/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 126 |
| Régén PV | 8 | 0.8 |
| Mana | 410 | 40 |
| Régén ressource | 9.5 | 0.7 |
| Armure | 24 | 4.7 |
| RM | 32 | 2.05 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.625 | 1.5% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · Colossal Smash
Every few seconds, Galio's next basic attack deals bonus magic damage in an area.

- **Portée** : 0
- `TotalDamage` = 15→115 (niv. 1→18) + 100% AD + 40% AP + 60% bonus MS
- `PassiveCooldownModified` = ProductOfSubParts
- Valeurs : `ChargeRatePerHit` 3 · `PassiveCooldown` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Winds of War
Galio fires two windblasts that converge into a large tornado that deals damage over time.

**Infobulle** : Galio fires two windblasts that deal {{ qmissiledamage }} magic damage each. When the windblasts meet, they combine into a tornado that deals {{ percentsuperqdamagett }}% max Health magic damage over {{ superqduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 825
- `QMissileDamage` = 70 / 105 / 140 / 175 / 210 + 70% AP
- `{85f4c0e9}` = 2 + 1% AP
- `SuperQMonsterMaxDamageTotal` = ProductOfSubParts
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SuperQDuration` 2 · `SuperQMonsterMaxDamage` 50 · `SuperQBasePercentage` 2 · `TornadoTicks` 4

### W · Shield of Durand
Galio charges a defensive stance, moving slowly. Upon releasing the charge, Galio will taunt and damage nearby enemies.

**Infobulle** : Passive: Galio gains a {{ totalpassiveshield }} Magic Shield after not taking damage for {{ passiveshieldooctimer }} seconds.

Begin Charging: Galio reduces incoming magic damage by {{ magicdamagereduction }} and incoming physical damage by {{ physicaldamagereduction }} and Slows himself by {{ selfslowpercent }}%.

Release: Galio Taunts enemy champions for between {{ ccdurationmin }} to {{ ccdurationmax }} seconds, deals between {{ mintotaldamage }} and {{ maxtotaldamage }} magic damage, and refreshes the damage reduction for {{ drlingerduration }} seconds. Taunt duration, damage, and range increase with charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 50
- **Portée** : 275
- `TotalPassiveShield` = 8% / 11% / 14% / 17% / 20% Current HP
- `MagicDamageReduction` = 0.25 / 0.3 / 0.35 / 0.4 / 0.45 + APRatio × AP + 0.08% bonus MS + HPRatio × bonus Current HP
- `MinTotalDamage` = 20 / 30 / 40 / 50 / 60 + 30% AP
- `PassiveShieldOOCTimer` = ByCharLevelBreakpoints
- Valeurs : `MinimumWBaseDamage` 20 / 30 / 40 / 50 / 60 · `MaximumWBaseDamage` 60 / 90 / 120 / 150 / 180 · `PassiveShieldHealthRatio` 0.08 / 0.11 / 0.14 / 0.17 / 0.2 · `MRRatio` 0.0008 · `PhysicalDRPercent` 0.5 · `DamageReductionBase` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `MaxChargeDuration` 2 · `SelfSlowPercent` 15 · `CCDurationMin` 0.5 · `HpRatio` 0.0001 · `CCDurationMax` 1.5 · `DRLingerDuration` 2 · `ApRatio` 0.0004

### E · Justice Punch
Galio will briefly step back and charge, knocking up the first enemy champion he encounters.

**Infobulle** : Galio lunges forward with a mighty blow, Knocking Up for {{ knockupduration }} seconds and dealing {{ totaldamage }} magic damage to the first champion hit. Other enemies in the way take {{ pvedamage }} magic damage.

Galio's dash stops on hitting terrain.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 100 / 135 / 170 / 205 / 240 + 100% AP
- Valeurs : `BaseDamage` 100 / 135 / 170 / 205 / 240 · `KnockupDuration` 0.75 · `MinRange` 250

### R · Hero's Entrance
Galio designates an ally's position as his landing spot, granting all allies in the area a magic shield. After a delay Galio smashes down location, knocking up nearby enemies.

**Infobulle** : Galio designates an allied champion's position as his landing spot, granting all allied champions in the area Shield of Durand's passive Shield for {{ temporarywshieldduration }} seconds. Galio then flies to his landing zone.

When Galio lands, he Knocks Up for {{ stundurationouter }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 160 / 140 s
- **Coût** : 100
- **Portée** : 4000 / 4750 / 5500
- `TotalDamage` = 150 / 250 / 350 + 70% AP + 100% bonus MS
- Valeurs : `BaseDamage` 150 / 250 / 350 · `StunDurationOuter` 0.75 · `TemporaryWShieldDuration` 5

## Builds observés (haut niveau)
Source : 353 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 259 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 102 | 39% | 53% |
| 1er objet : [[Hollow Radiance]] | 55 | 21% | 51% |
| 1er objet : [[Kaenic Rookern]] | 40 | 15% | 45% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 20 | 8% | 60% |
| Core : [[Kaenic Rookern]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 9 | 4% | 44% |
| Core : [[Hollow Radiance]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 5 | 2% | 40% |
| Bottes : [[Mercury's Treads]] | 102 | 39% | 55% |
| Bottes : [[Sorcerer's Shoes]] | 70 | 27% | 49% |
| Bottes : [[Plated Steelcaps]] | 65 | 25% | 48% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 119 | 46% | 52% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 116 | 45% | 53% |
| Sorts : Flash + Teleport | 176 | 68% | 49% |
| Sorts : Flash + Ignite | 61 | 24% | 57% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 224 | 86% | 53% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 32 | 12% | 34% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health | 51 | 20% | 47% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 28 | 11% | 61% |

**Objets les plus achetés** : [[Imperial Mandate]] 56% (56% V) · [[Hextech Rocketbelt]] 43% (53% V) · [[Zhonya's Hourglass]] 27% (52% V) · [[Hollow Radiance]] 23% (51% V) · [[Kaenic Rookern]] 17% (47% V) · [[Stormsurge]] 14% (58% V) · [[Riftmaker]] 7% (72% V) · [[Shadowflame]] 6% (50% V) · [[Abyssal Mask]] 5% (62% V) · [[Frozen Heart]] 4% (70% V) · [[Rabadon's Deathcap]] 4% (40% V) · [[Cryptbloom]] 3% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hollow Radiance]] si ≥ 3 AP ennemis : vs magic damage, 36 parties, 47% V, ×2.4 plus souvent, **acheté en 1er**
- [[Kaenic Rookern]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 50% V, ×1.7 plus souvent, **acheté en 1er**
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 47 parties, 57% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 61 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 67% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 43 parties, 44% V

**Face à (même poste)** : [[Locke]] 38% (21) · [[Ekko]] 29% (14) · [[Sylas]] 85% (13) · [[Zed]] 50% (12) · [[Syndra]] 67% (12) · [[Viktor]] 58% (12) · [[Twisted Fate]] 30% (10) · [[Orianna]] 70% (10) · [[LeBlanc]] 44% (9) · [[Yone]] 12% (8)

### Support : 56 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 36 | 64% | 44% |
| 1er objet : [[Knight's Vow]] | 6 | 11% | 67% |
| 1er objet : [[Zeke's Convergence]] | 4 | 7% | 0% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Imperial Mandate]] | 2 | 4% | 50% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Frozen Heart]] | 1 | 2% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Kaenic Rookern]] → [[Imperial Mandate]] | 1 | 2% | 0% |
| Bottes : [[Plated Steelcaps]] | 21 | 38% | 52% |
| Bottes : [[Mercury's Treads]] | 18 | 32% | 44% |
| Bottes : [[Boots of Swiftness]] | 7 | 12% | 71% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 20 | 36% | 55% |
| Départ : [[Health Potion]] + [[Health Potion]] | 16 | 29% | 62% |
| Sorts : Flash + Heal | 43 | 77% | 46% |
| Sorts : Flash + Ignite | 9 | 16% | 44% |
| Compétences : W>E>Q (WEQWWRWEWERE) | 37 | 66% | 46% |
| Compétences : Q>W>E (QWEQQRQWQWR) | 6 | 11% | 50% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Nimbus Cloak]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 12 | 21% | 42% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Nimbus Cloak]] · [[Celerity]] · Ability Haste, Adaptive Force, Health | 2 | 4% | 50% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 70% (46% V) · [[Imperial Mandate]] 27% (47% V) · [[Knight's Vow]] 27% (73% V) · [[Frozen Heart]] 9% (100% V) · [[Zeke's Convergence]] 9% (0% V) · [[Thornmail]] 7% (0% V) · [[Kaenic Rookern]] 5% (67% V) · [[Hextech Rocketbelt]] 5% (67% V) · [[Bandlepipes]] 5% (33% V) · [[Mikael's Blessing]] 4% (50% V) · [[Randuin's Omen]] 4% (0% V) · [[Abyssal Mask]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Knight's Vow]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 73% V, ×2.2 plus souvent
- [[Imperial Mandate]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 60% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 50% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 60% V
- [[Mercury's Treads]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 50% V

**Face à (même poste)** : [[Alistar]] 33% (6) · [[Nautilus]] 40% (5) · [[Senna]] 50% (4) · [[Seraphine]] 67% (3) · [[Thresh]] 100% (3)

### Top : 38 parties · 32% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 10 | 26% | 0% |
| 1er objet : [[Hollow Radiance]] | 9 | 24% | 56% |
| 1er objet : [[Kaenic Rookern]] | 6 | 16% | 33% |
| Core : [[Hollow Radiance]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 2 | 5% | 50% |
| Core : [[Stormsurge]] → [[Lich Bane]] → [[Shadowflame]] | 1 | 3% | 0% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 1 | 3% | 100% |
| Bottes : [[Plated Steelcaps]] | 14 | 37% | 43% |
| Bottes : [[Mercury's Treads]] | 10 | 26% | 30% |
| Bottes : [[Sorcerer's Shoes]] | 9 | 24% | 22% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 18 | 47% | 39% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 17 | 45% | 18% |
| Sorts : Flash + Teleport | 27 | 71% | 33% |
| Sorts : Flash + Ignite | 8 | 21% | 38% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 33 | 87% | 36% |
| Compétences : Q>E>W (QEWQQRQEQERWE) | 5 | 13% | 0% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Second Wind]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health | 9 | 24% | 22% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 4 | 10% | 50% |

**Objets les plus achetés** : [[Imperial Mandate]] 42% (31% V) · [[Hextech Rocketbelt]] 26% (0% V) · [[Hollow Radiance]] 24% (56% V) · [[Kaenic Rookern]] 16% (33% V) · [[Stormsurge]] 13% (20% V) · [[Randuin's Omen]] 10% (50% V) · [[Zhonya's Hourglass]] 10% (25% V) · [[Riftmaker]] 10% (75% V) · [[Shadowflame]] 8% (33% V) · [[Abyssal Mask]] 8% (67% V) · [[Lich Bane]] 5% (50% V) · [[Thornmail]] 5% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 22% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 33% V

**Face à (même poste)** : [[Yone]] 0% (4) · [[Akali]] 75% (4) · [[Rumble]] 50% (4)

## Conseils
**Avec :**
- You can release Shield of Durand even while crowd controlled.
- You can use the minimap ally icons to cast Hero's Entrance.
- You can use the step back from Justice Punch to dodge enemy spells.

**Contre :**
- Galio moves slower when he is charging Shield of Durand.
- Hero's Entrance can be interrupted before Galio jumps into the air.
- Galio cannot traverse walls with Justice Punch.
