---
type: champion
id: Xerath
key: 101
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 1
defense: 3
magic: 10
difficulty: 8
---
# Xerath, the Magus Ascendant

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 330 apparitions : **97% de dégâts magiques**, soins 70/min, contrôle 0.9 s/min, encaisse 812/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 575 | 106 |
| Régén PV | 5.5 | 0.55 |
| Mana | 400 | 22 |
| Régén ressource | 6.85 | 0.8 |
| Armure | 22 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 1.36% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Mana Surge
Xerath's basic attacks periodically restore Mana. Whenever Xerath kills a unit, this cooldown is reduced.

- **Portée** : 0
- `MinionManaRestoreTT` = ByCharLevelBreakpoints
- Valeurs : `CooldownKillRefund` 3.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Arcanopulse
Fires a long-range beam of energy, dealing magic damage to all targets hit.

**Infobulle** : Begin Charging: Xerath begins charging an arcane beam, Slowing himself gradually up to 50%. 

Release: Xerath fires the beam, dealing {{ tooltiptotaldamage }} magic damage. The range increases with time charged.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 750
- `TooltipTotalDamage` = 70 / 110 / 150 / 190 / 230 + 90% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `ChargeTime` 4 · `RectangleWidth` 145 · `ManaRefundFail` 0.5 · `StartingSelfSlow` -0.2 · `RampingSlow` 0.1 · `StartRangePercent` 0.5 · `RangeGrowthMult` 1.5

### W · Eye of Destruction
Calls down a barrage of arcane energy, slowing and dealing magic damage to all enemies in an area. Targets in the middle receive additional damage and a stronger slow.

**Infobulle** : Xerath calls down a blast of arcane energy, dealing {{ totaldamage }} magic damage and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds. Enemies in the center take {{ sweetspottotaldamage }} magic damage instead and are Slowed by {{ sweetspotslowamount*100 }}%, decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 1000
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 65% AP
- Valeurs : `BaseDamage` 50 / 85 / 120 / 155 / 190 · `SweetSpotMultiplier` 1.67 · `SlowAmount` 0.25 · `SweetSpotSlowAmount` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `MultiplicativeSlowDecayRate` 0.8 · `SlowDuration` 2.5 · `DamageDelay` 0.5

### E · Shocking Orb
Deals magic damage to an enemy and stuns them.

**Infobulle** : Xerath fires an orb of raw magic, Stunning the first enemy hit for up to {{ maxstunduration }} seconds based on distance travelled, and dealing {{ tooltiptotaldamage }} magic damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1050
- `TooltipTotalDamage` = 70 / 100 / 130 / 160 / 190 + 45% AP
- Valeurs : `MinStunDuration` 0.75 · `MaxStunDuration` 2.25 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `Range` 1125 · `StunScaling_RoughAverageWillBeThisNumber_Every100RangeForTheAdditionalStun_AddedTo_5_` 0.17

### R · Rite of the Arcane
Xerath immobilizes himself and gains numerous long-range barrages.

**Infobulle** : Xerath ascends to his true form and channels for {{ duration }} seconds. During this time he may Recast up to {{ numberofshots }} times.

Recast: Xerath launches a magical artillery, dealing {{ tooltiptotaldamage }} magic damage. For each champion hit, the artillery deals an additional {{ rampdamagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 5000
- `TooltipTotalDamage` = 170 / 220 / 270 + 45% AP
- `RampDamageCalc` = 20 / 25 / 30 + 5% AP
- Valeurs : `RampBaseDamage` 20 / 25 / 30 · `BaseDamage` 170 / 220 / 270 · `Duration` 10 · `NumberOfShots` 4 / 5 / 6 · `AoESize` 200 · `CDPerShot` 0.6 · `FailCastRefund` 0.5

## Builds observés (haut niveau)
Source : 191 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 113 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 80 | 71% | 41% |
| 1er objet : [[Malignance]] | 20 | 18% | 55% |
| 1er objet : [[Blackfire Torch]] | 11 | 10% | 36% |
| Core : [[Luden's Echo]] → [[Horizon Focus]] → [[Shadowflame]] | 14 | 12% | 43% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 10 | 9% | 40% |
| Core : [[Luden's Echo]] → [[Void Staff]] → [[Shadowflame]] | 6 | 5% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 104 | 92% | 42% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 4% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 58 | 51% | 38% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 52 | 46% | 48% |
| Sorts : Flash + Teleport | 80 | 71% | 48% |
| Sorts : Flash + Barrier | 18 | 16% | 50% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 113 | 100% | 43% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 19 | 17% | 37% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 13 | 12% | 46% |

**Objets les plus achetés** : [[Luden's Echo]] 72% (42% V) · [[Shadowflame]] 67% (45% V) · [[Rabadon's Deathcap]] 25% (39% V) · [[Horizon Focus]] 20% (61% V) · [[Void Staff]] 18% (40% V) · [[Malignance]] 18% (55% V) · [[Stormsurge]] 12% (57% V) · [[Blackfire Torch]] 10% (36% V) · [[Zhonya's Hourglass]] 9% (60% V) · [[Banshee's Veil]] 5% (67% V) · [[Rylai's Crystal Scepter]] 4% (20% V) · [[Morellonomicon]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 33% V, ×3.2 plus souvent
- [[Void Staff]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 33% V, ×3.2 plus souvent
- [[Stormsurge]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 40% V, ×2.9 plus souvent
- [[Horizon Focus]] si ≥ 2 assassins ennemis : vs burst, 17 parties, 59% V, ×2.7 plus souvent
- [[Stormsurge]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V, ×1.8 plus souvent
- [[Malignance]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 54% V, ×1.8 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Viktor]] 80% (10) · [[Syndra]] 70% (10) · [[Sylas]] 20% (5) · [[Anivia]] 75% (4) · [[Ahri]] 25% (4) · [[Yone]] 50% (4) · [[Annie]] 50% (4) · [[LeBlanc]] 50% (4) · [[Zoe]] 25% (4) · [[Malzahar]] 100% (3)

### ADC : 51 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 32 | 63% | 59% |
| 1er objet : [[Blackfire Torch]] | 16 | 31% | 31% |
| 1er objet : [[Malignance]] | 2 | 4% | 50% |
| Core : [[Luden's Echo]] → [[Horizon Focus]] → [[Shadowflame]] | 6 | 12% | 83% |
| Core : [[Blackfire Torch]] → [[Horizon Focus]] → [[Shadowflame]] | 5 | 10% | 20% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Horizon Focus]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 49 | 96% | 51% |
| Bottes : [[Boots of Swiftness]] | 1 | 2% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 28 | 55% | 54% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 23 | 45% | 48% |
| Sorts : Flash + Teleport | 44 | 86% | 46% |
| Sorts : Flash + Barrier | 5 | 10% | 80% |
| Compétences : Q>W>E (QWEQQRQWQWWRWEEERE) | 51 | 100% | 51% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cash Back]] · [[Triple Tonic]] · Adaptive Force, Adaptive Force, Health | 10 | 20% | 40% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 12% | 50% |

**Objets les plus achetés** : [[Luden's Echo]] 63% (59% V) · [[Horizon Focus]] 57% (52% V) · [[Shadowflame]] 39% (60% V) · [[Blackfire Torch]] 31% (31% V) · [[Rabadon's Deathcap]] 26% (77% V) · [[Void Staff]] 24% (83% V) · [[Stormsurge]] 16% (38% V) · [[Zhonya's Hourglass]] 10% (40% V) · [[Rylai's Crystal Scepter]] 8% (75% V) · [[Liandry's Torment]] 8% (75% V) · [[Banshee's Veil]] 4% (100% V) · [[Malignance]] 4% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 75% V, ×2.2 plus souvent
- [[Horizon Focus]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 45% V, ×1.7 plus souvent
- [[Blackfire Torch]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 17% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Kai'Sa]] 33% (6) · [[Corki]] 50% (4) · [[Jhin]] 25% (4) · [[Miss Fortune]] 33% (3) · [[Zeri]] 33% (3) · [[Yasuo]] 100% (3) · [[Mel]] 67% (3) · [[Ezreal]] 100% (3) · [[Yunara]] 67% (3)

### Support : 27 parties · 33% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 26 | 96% | 31% |
| 1er objet : [[Blackfire Torch]] | 1 | 4% | 100% |
| Core : [[Luden's Echo]] → [[Horizon Focus]] → [[Stormsurge]] | 1 | 4% | 0% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 1 | 4% | 100% |
| Core : [[Luden's Echo]] → [[Horizon Focus]] → [[Shadowflame]] | 1 | 4% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 21 | 78% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 7% | 0% |
| Bottes : [[Boots of Swiftness]] | 1 | 4% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 14 | 52% | 36% |
| Départ : [[Health Potion]] + [[Health Potion]] | 5 | 18% | 40% |
| Sorts : Flash + Heal | 22 | 82% | 36% |
| Sorts : Exhaust + Flash | 4 | 15% | 25% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEE) | 22 | 82% | 32% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEER) | 4 | 15% | 50% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 18% | 60% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 18% | 60% |

**Objets les plus achetés** : [[Luden's Echo]] 96% (31% V) · [[Horizon Focus]] 33% (33% V) · [[Shadowflame]] 26% (57% V) · [[Stormsurge]] 18% (40% V) · [[Rabadon's Deathcap]] 4% (100% V) · [[Zhonya's Hourglass]] 4% (0% V) · [[Blackfire Torch]] 4% (100% V) · [[Liandry's Torment]] 4% (100% V) · [[Morellonomicon]] 4% (0% V)

**Face à (même poste)** : [[Nami]] 0% (3) · [[Lulu]] 0% (3) · [[Tahm Kench]] 100% (3)

## Conseils
**Avec :**
- It's easier to land Arcanopulse on an enemy when they're moving toward or away from you, rather than side to side.
- Eye of Destruction will make landing Arcanopulse easier as the target will be slowed.
- If you stun an enemy with Shocking Orb, follow up with a guaranteed center hit on Eye of Destruction.

**Contre :**
- Xerath's range can be intimidating, but most champions who close distance with him can trade favorably.
- Xerath takes a long time to engage Rite of the Arcane. Watch for his spellcast animation and start dodging.
- Banshee's Veil will make it much harder for Xerath to land Shocking Orb on you.
