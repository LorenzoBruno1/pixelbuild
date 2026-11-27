---
type: champion
id: Swain
key: 50
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 2
defense: 6
magic: 9
difficulty: 8
---
# Swain, the Noxian Grand General

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 276 apparitions : **92% de dégâts magiques**, soins 432/min, contrôle 1.8 s/min, encaisse 1935/min.
Tags : #AP · #Healer · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 595 | 99 |
| Régén PV | 3 | 0.5 |
| Mana | 400 | 29 |
| Régén ressource | 10 | 0.8 |
| Armure | 23 | 4.7 |
| RM | 34 | 1.55 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Ravenous Flock
Swain's ravens collect Soul Fragments that heal him and permanently increase his maximum health.

- **Portée** : 1150
- `PassiveHealPercent` = 0.06→0.06 (niv. 1→18)
- `MaxHealthGained` = BuffCounterByNamedDataValue
- Valeurs : `SoulCollectionRange` 1100 · `HealthIncrement` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Death's Hand
Swain unleashes several bolts of eldritch power that pierce through enemies. Enemies hit take more damage for each bolt they are struck by.

**Infobulle** : Swain unleashes 5 eldritch bolts, dealing {{ initialdamage }} magic damage plus {{ extraboltdamage }} magic damage per bolt past the first (max {{ maxdamage }} magic damage).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 750
- `InitialDamage` = 60 / 90 / 120 / 150 / 180 + 45% AP
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `FirstBoltAPRatio` 0.45 · `ExtraBoltRatio` 0.25 · `BoundaryCheckRange` 725 · `MaxDamageMultiTOOLTIP` 2

### W · Vision of Empire
Swain opens a demon eye that deals damage and slows enemies. Champions hit are revealed and also grant Swain a Soul Fragment.

**Infobulle** : Swain opens a demon eye, revealing a location for 1.5 seconds, then deals {{ totaldamage }} magic damage and Slows by {{ slow*-100 }}% for {{ slowduration }} seconds.

Champions hit grant Swain a Soul Fragment and are revealed for {{ revealduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 5500 / 6000 / 6500 / 7000 / 7500
- `TotalDamage` = 70 / 115 / 160 / 205 / 250 + 60% AP
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `APRatio` 0.6 · `MinionMod` 0.5 · `Slow` -0.5 · `SlowDuration` 1.5 · `RevealDuration` 6 · `EffectRadius` 325 · `VisionRadius` 420

### E · Nevermove
Swain launches a wave of demonic power forward. It then returns to Swain and roots enemies it hits. Swain can then choose to pull all rooted champions closer. This ability has a shorter cooldown during Demonic Ascension.

**Infobulle** : Swain launches a wave of demonic power that returns, detonating on the first enemy hit to deal {{ secondarydamage }} magic damage and Root enemies in the area for {{ rootduration }} seconds.

Rooting a champion allows Swain to reactivate this ability to pull all champions Rooted by Nevermove toward him, gaining a Soul Fragment for each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `SecondaryDamage` = 90 / 130 / 170 / 210 / 250 + 70% AP
- Valeurs : `E2Damage` 90 / 130 / 170 / 210 / 250 · `E2Ratio` 0.7 · `RootDuration` 1.5 · `PullDistance` 290 · `CooldownRefund` 0.2 · `ExplosionRadius` 205

### R · Demonic Ascension
Swain transforms into a demon and drains health from nearby enemy champions, minions, and neutral monsters. Swain can cast Demonflare to decimate and slow nearby enemies with a nova of soulfire. This form is indefinite as long as Swain drains enemy champions.

**Infobulle** : Swain frees the demon, which deals {{ damagecalc }} magic damage and drains {{ healingcalc }} Health per second from nearby enemies. His Demonic Energy depletes over time but can be recharged indefinitely by draining enemy Champions and is fully restored on Champion takedowns.

After {{ demonflarecastdelay }} seconds and every {{ demonflarecooldowntooltip }} seconds thereafter, Swain can cast Demonflare while transformed, which deals {{ demonflaredamagetotal }} magic damage and Slows enemies by {{ demonflareslowamount*100 }}%, decaying over {{ demonflareslowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Coût** : 100
- **Portée** : 650
- `DamageCalc` = 15 / 25 / 35 + 4% AP
- `HealingCalc` = 15 / 30 / 45 + 5% AP + 1.5% bonus Current HP
- `DemonflareDamageTotal` = 150 / 250 / 350 + 40% AP
- Valeurs : `DamagePerSecond` 15 / 25 / 35 · `DamageAPRatio` 0.04 · `HealPerSecond` 15 / 30 / 45 · `HealAPRatio` 0.05 · `HealHPRatio` 0.015 · `MinionMonsterHealReduction` 0.1 · `DemonPowerMax` 50 · `DemonPowerDegen` 10 · `DemonPowerRegen` 20 · `DemonflareDamageBase` 150 / 250 / 350 · `DemonflareDamageRatio` 0.4 · `DemonflareSlowAmount` 0.5 · `DemonflareSlowDuration` 1.5 · `AmpTime` 5 · `DegenAmpAmount` 15 · `DemonflareCastDelay` 2 · `MaxDemonflareCast` 100 · `TimeBetweenTicks` 0.5 · `DemonflareCooldownTooltip` 8

## Builds observés (haut niveau)
Source : 171 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 71 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 25 | 35% | 52% |
| 1er objet : [[Blackfire Torch]] | 24 | 34% | 46% |
| 1er objet : [[Rylai's Crystal Scepter]] | 15 | 21% | 60% |
| Core : [[Malignance]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 8 | 11% | 38% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 6 | 8% | 67% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 4 | 6% | 75% |
| Bottes : [[Plated Steelcaps]] | 25 | 35% | 52% |
| Bottes : [[Mercury's Treads]] | 21 | 30% | 52% |
| Bottes : [[Sorcerer's Shoes]] | 8 | 11% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 41% | 41% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 27 | 38% | 63% |
| Sorts : Flash + Ghost | 33 | 46% | 42% |
| Sorts : Exhaust + Flash | 28 | 39% | 61% |
| Compétences : Q>W>E (EQWQQRQWQWRWWE) | 56 | 79% | 48% |
| Compétences : Q>E>W (EQWQQRQEQEREEW) | 15 | 21% | 60% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Axiom Arcanist]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 13% | 33% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Coup de Grace]] / [[Axiom Arcanist]] · [[Gathering Storm]] · Ability Haste, Adaptive Force, Tenacity & Slow Resist | 4 | 6% | 50% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 76% (54% V) · [[Zhonya's Hourglass]] 51% (61% V) · [[Malignance]] 44% (55% V) · [[Blackfire Torch]] 34% (46% V) · [[Liandry's Torment]] 24% (41% V) · [[Spirit Visage]] 14% (60% V) · [[Bloodletter's Curse]] 8% (67% V) · [[Frozen Heart]] 7% (20% V) · [[Riftmaker]] 6% (75% V) · [[Morellonomicon]] 4% (67% V) · [[Winter's Approach]] 4% (67% V) · [[Heartsteel]] 4% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Malignance]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 56% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 44% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 18 parties, 39% V

**Face à (même poste)** : [[Ezreal]] 33% (9) · [[Kai'Sa]] 57% (7) · [[Yunara]] 50% (6) · [[Jhin]] 25% (4) · [[Zeri]] 25% (4) · [[Aphelios]] 50% (4) · [[Samira]] 75% (4)

### Support : 61 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 57 | 93% | 44% |
| 1er objet : [[Heartsteel]] | 2 | 3% | 50% |
| 1er objet : [[Liandry's Torment]] | 1 | 2% | 0% |
| Core : [[Rylai's Crystal Scepter]] → [[Malignance]] → [[Zhonya's Hourglass]] | 2 | 3% | 50% |
| Core : [[Rylai's Crystal Scepter]] → [[Spirit Visage]] → [[Frozen Heart]] | 2 | 3% | 50% |
| Core : [[Heartsteel]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 1 | 2% | 100% |
| Bottes : [[Plated Steelcaps]] | 18 | 30% | 28% |
| Bottes : [[Mercury's Treads]] | 16 | 26% | 50% |
| Bottes : [[Boots of Swiftness]] | 16 | 26% | 56% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 30 | 49% | 53% |
| Départ : [[Health Potion]] + [[Health Potion]] | 16 | 26% | 25% |
| Sorts : Flash + Ignite | 32 | 52% | 38% |
| Sorts : Flash + Heal | 17 | 28% | 59% |
| Compétences : Q>W>E (EWQQQRQWQWRWW) | 36 | 59% | 33% |
| Compétences : Q>E>W (EWQQQRQEQEREEWW) | 18 | 30% | 56% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Conditioning]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health Scaling | 12 | 20% | 42% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 10% | 33% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 95% (45% V) · [[Zhonya's Hourglass]] 28% (41% V) · [[Frozen Heart]] 16% (70% V) · [[Spirit Visage]] 10% (50% V) · [[Liandry's Torment]] 7% (50% V) · [[Knight's Vow]] 7% (25% V) · [[Kaenic Rookern]] 3% (50% V) · [[Heartsteel]] 3% (50% V) · [[Abyssal Mask]] 3% (0% V) · [[Malignance]] 3% (50% V) · [[Zeke's Convergence]] 3% (50% V) · [[Unending Despair]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 46% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 23% V

**Face à (même poste)** : [[Nautilus]] 29% (7) · [[Rakan]] 17% (6) · [[Alistar]] 60% (5) · [[Thresh]] 25% (4) · [[Leona]] 0% (3) · [[Nami]] 100% (3) · [[Rell]] 33% (3) · [[Bard]] 33% (3)

### Mid : 24 parties · 42% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 8 | 33% | 12% |
| 1er objet : [[Rylai's Crystal Scepter]] | 7 | 29% | 57% |
| 1er objet : [[Malignance]] | 5 | 21% | 40% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 4 | 17% | 0% |
| Core : [[Malignance]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 2 | 8% | 0% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Bloodletter's Curse]] | 1 | 4% | 100% |
| Bottes : [[Mercury's Treads]] | 9 | 38% | 44% |
| Bottes : [[Plated Steelcaps]] | 7 | 29% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 17% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 17 | 71% | 53% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 29% | 14% |
| Sorts : Flash + Teleport | 11 | 46% | 27% |
| Sorts : Flash + Ghost | 9 | 38% | 67% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEE) | 20 | 83% | 45% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 4 | 17% | 25% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Axiom Arcanist]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 8% | 0% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Conditioning]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 8% | 100% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 79% (37% V) · [[Liandry's Torment]] 46% (46% V) · [[Zhonya's Hourglass]] 42% (40% V) · [[Blackfire Torch]] 33% (12% V) · [[Malignance]] 29% (57% V) · [[Spirit Visage]] 17% (0% V) · [[Randuin's Omen]] 12% (100% V) · [[Frozen Heart]] 4% (100% V) · [[Bloodletter's Curse]] 4% (100% V) · [[Luden's Echo]] 4% (0% V) · [[Force of Nature]] 4% (100% V) · [[Abyssal Mask]] 4% (100% V)

**Face à (même poste)** : [[Galio]] 100% (3)

### Top : 15 parties · 47% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 6 | 40% | 33% |
| 1er objet : [[Frozen Heart]] | 4 | 27% | 25% |
| 1er objet : [[Blackfire Torch]] | 3 | 20% | 67% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Rylai's Crystal Scepter]] | 1 | 7% | 100% |
| Core : [[Liandry's Torment]] → [[Zhonya's Hourglass]] → [[Bloodletter's Curse]] | 1 | 7% | 100% |
| Core : [[Rylai's Crystal Scepter]] → [[Frozen Heart]] → [[Liandry's Torment]] | 1 | 7% | 100% |
| Bottes : [[Plated Steelcaps]] | 10 | 67% | 50% |
| Bottes : [[Mercury's Treads]] | 2 | 13% | 50% |
| Bottes : [[Boots of Swiftness]] | 2 | 13% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 8 | 53% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 33% | 60% |
| Sorts : Flash + Teleport | 8 | 53% | 38% |
| Sorts : Flash + Ghost | 6 | 40% | 67% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEEREE) | 14 | 93% | 50% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 1 | 7% | 0% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Conditioning]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 20% | 33% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Legend Haste]] · Ability Haste, Move Speed, Health | 2 | 13% | 50% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 80% (50% V) · [[Frozen Heart]] 40% (33% V) · [[Zhonya's Hourglass]] 33% (40% V) · [[Blackfire Torch]] 20% (67% V) · [[Liandry's Torment]] 20% (67% V) · [[Abyssal Mask]] 13% (0% V) · [[Bloodletter's Curse]] 13% (50% V) · [[Kaenic Rookern]] 13% (50% V) · [[Randuin's Omen]] 13% (0% V) · [[Rabadon's Deathcap]] 7% (100% V) · [[Rod of Ages]] 7% (100% V) · [[Jak'Sho, The Protean]] 7% (100% V)

## Conseils
**Avec :**
- If you're having trouble rooting an enemy with Nevermove, try throwing it at opponents when they are near their minions so the explosion surprises them.
- While laning, try to use Death's Hand's piercing damage to damage opponents from a safe distance.
- Vision of Empire is quite difficult to land on its own, look for skirmishes around the map where enemies may be distracted or crowd controlled so you can land it more easily.
- Demonic Ascension may make Swain very hard to kill but he's pretty easy to get away from. Try building items that can slow opponents to keep them in range if their mobility is overwhelming.

**Contre :**
- Swain's passive is very potent if you are immobilized. Make sure to be extra careful around enemies who have immobilizing effects.
- High mobility counters all of Swain's basic abilities: Death's Hand does more damage the closer he is, Vision of Empire has a very long delay and Nevermove must start returning back to him to be dangerous.
- Buying an item with Grievous Wounds will make Swain much easier to kill during his Demonic Ascension.
