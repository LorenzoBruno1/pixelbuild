---
type: champion
id: Camille
key: 164
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 6
magic: 3
difficulty: 4
---
# Camille, the Steel Shadow

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 511 apparitions : **8% de dégâts magiques**, soins 243/min, contrôle 0.8 s/min, encaisse 2038/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 99 |
| Régén PV | 8.5 | 0.8 |
| Mana | 375 | 52 |
| Régén ressource | 8.15 | 0.75 |
| Armure | 35 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.644 | 2.5% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Adaptive Defenses
Basic attacks on champions grant a shield equal to a percentage of Camille's maximum health against their damage type (Physical or Magic) for a brief duration.

- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `ShieldAmount` = StatBySubPart
- Valeurs : `ShieldDuration` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Precision Protocol
Camille's next attack deals bonus damage and grants bonus Move Speed. This spell can be recast for a short period of time, doing significantly increased bonus damage if Camille delays a period of time between the two attacks.

**Infobulle** : Camille's next Attack deals an additional {{ bonusdamage }} physical damage and grants her {{ msbonus*100 }}% Move Speed for {{ msduration }} second. This ability can be Recast in the next {{ qtotalrecasttime }} seconds.

If the Recast Attack hits at least {{ qrampuptime }} seconds after the first, the bonus damage is increased to {{ empoweredbonusdamage }} and {{ damageconversionpercentage }} of the Attack's damage is converted into true damage.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 25
- **Portée** : 325
- `DamageConversionPercentage` = ByCharLevelBreakpoints
- `BonusDamage` = tADRatio × AD
- Valeurs : `QRampUpTime` 1.5 · `BonusAARange` 50 · `TADRatio` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `MSBonus` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `MSDuration` 1 · `QEmpoweredAmp` 2 · `Q2Duration` 2 · `QTotalRecastTime` 3.5

### W · Tactical Sweep
Camille blasts in a cone after a delay, dealing damage. Enemies in the outer half are slowed and take extra damage, while also healing Camille.

**Infobulle** : Camille winds up and slices, dealing {{ basedamagetotal }} physical damage.

Enemies hit by the outer half are Slowed by {{ slowpercentage }}% decaying over {{ slowduration }} seconds, and they take an additional {{ outeredgetooltip }} max Health physical damage. Camille restores {{ outerconehealingratio }}% of the bonus damage dealt to champions as Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 610
- `OuterEdgeTooltip` = 0.07 / 0.075 / 0.08 / 0.085 / 0.09 + 0.025% bonus AD
- `BaseDamageTotal` = 60 / 85 / 110 / 135 / 160 + 60% bonus AD
- `MonsterHealthDamageCap` = 300
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `BADRatio` 0.6 · `SlowDuration` 2 · `ChargeDuration` 0.75 · `SlowPercentage` 80 · `OuterConeMaxHPDamage` 0.07 / 0.075 / 0.08 / 0.085 / 0.09 · `ADRequiredFor1PercentDamage` 40 · `ADRequiredTooltipOnly` 0.00025 · `MonsterDamageReduction` 50 · `OuterConeHealingRatio` 100 · `BlastLength` 650 · `ConeAngle` 35

### E · Hookshot
Camille pulls herself to a wall, leaping off and knocking up enemy champions upon landing.

**Infobulle** : Camille fires a hookshot that attaches to terrain, pulling her to it for 1 second and allowing this Ability to be Recast.

Recast: Camille dashes from the wall, colliding with the first enemy champion hit. Upon landing, she gains {{ asbuff*100 }}% Attack Speed for {{ asduration }} seconds, deals {{ totaldamage }} physical damage to nearby enemies, and Stuns enemy champions for {{ knockupduration }} seconds. Dashes towards enemy champions travel twice as far.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 70
- **Portée** : 800
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 75% bonus AD
- Valeurs : `EMinionMonsterGhostDuration` 3 · `KnockupDuration` 0.75 · `ASBuff` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `DashSpeed` 1050 · `ASDuration` 5 · `WallHangDuration` 1 · `E2LongDashRange` 800 · `E2ShortDashRange` 400 · `ECollisionRange` 130 · `BADRatio` 0.75

### R · The Hextech Ultimatum
Camille dashes to target champion, anchoring them to the area. She also deals bonus magic damage to the target with her basic attacks.

**Infobulle** : Camille briefly becomes Untargetable and leaps onto an enemy champion, interrupting channels and locking them into an area they cannot escape by any means for {{ rduration }} seconds. Other nearby enemies are Knocked Away. Her Attacks against the trapped enemy deal an additional {{ rpercentcurrenthpdamage }}% current Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 115 / 90 s
- **Coût** : 100
- **Portée** : 475
- Valeurs : `RPercentCurrentHPDamage` 4 / 6 / 8 · `RDuration` 2.5 / 3.25 / 4 · `RCircleRadius` 425

## Builds observés (haut niveau)
Source : 351 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 231 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 226 | 98% | 53% |
| 1er objet : [[Ravenous Hydra]] | 3 | 1% | 33% |
| Core : [[Trinity Force]] → [[Ravenous Hydra]] → [[Death's Dance]] | 29 | 13% | 66% |
| Core : [[Trinity Force]] → [[Ravenous Hydra]] → [[Spear of Shojin]] | 15 | 6% | 87% |
| Core : [[Trinity Force]] → [[Sterak's Gage]] → [[Ravenous Hydra]] | 14 | 6% | 43% |
| Bottes : [[Plated Steelcaps]] | 111 | 48% | 60% |
| Bottes : [[Mercury's Treads]] | 57 | 25% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 12 | 5% | 42% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 67 | 29% | 55% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 60 | 26% | 50% |
| Sorts : Flash + Ignite | 124 | 54% | 48% |
| Sorts : Flash + Teleport | 84 | 36% | 57% |
| Compétences : Q>E>W (WQEQQRQEQEREEWWRWW) | 219 | 95% | 54% |
| Compétences : Q>W>E (WEQQQRQWQERW) | 10 | 4% | 30% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 16 | 7% | 56% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 15 | 6% | 67% |

**Objets les plus achetés** : [[Trinity Force]] 99% (53% V) · [[Ravenous Hydra]] 66% (54% V) · [[Death's Dance]] 24% (66% V) · [[Sterak's Gage]] 13% (53% V) · [[Spear of Shojin]] 10% (73% V) · [[Guardian Angel]] 6% (67% V) · [[Maw of Malmortius]] 4% (70% V) · [[Stridebreaker]] 1% (67% V) · [[Titanic Hydra]] 1% (33% V) · [[Zeke's Convergence]] 0% (100% V) · [[Zhonya's Hourglass]] 0% (0% V) · [[Sundered Sky]] 0% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 38 parties, 50% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 80 parties, 59% V

**Face à (même poste)** : [[Olaf]] 53% (19) · [[Jayce]] 62% (13) · [[Ambessa]] 67% (12) · [[Garen]] 70% (10) · [[Malphite]] 56% (9) · [[Renekton]] 56% (9) · [[Mordekaiser]] 57% (7) · [[Yone]] 71% (7) · [[Aatrox]] 71% (7) · [[Irelia]] 67% (6)

### Support : 107 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Experimental Hexplate]] | 62 | 58% | 48% |
| 1er objet : [[Eclipse]] | 19 | 18% | 47% |
| 1er objet : [[Sundered Sky]] | 10 | 9% | 40% |
| Core : [[Experimental Hexplate]] → [[Zeke's Convergence]] → [[Sterak's Gage]] | 1 | 1% | 100% |
| Core : [[Umbral Glaive]] → [[Sterak's Gage]] → [[Eclipse]] | 1 | 1% | 0% |
| Core : [[Experimental Hexplate]] → [[Zeke's Convergence]] → [[Knight's Vow]] | 1 | 1% | 0% |
| Bottes : [[Mercury's Treads]] | 30 | 28% | 63% |
| Bottes : [[Plated Steelcaps]] | 27 | 25% | 44% |
| Bottes : [[Ionian Boots of Lucidity]] | 16 | 15% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 49 | 46% | 55% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 27 | 25% | 33% |
| Sorts : Flash + Ignite | 104 | 97% | 49% |
| Sorts : Flash + Heal | 2 | 2% | 100% |
| Compétences : Q>E>W (EWQQQRQEQEREE) | 74 | 69% | 50% |
| Compétences : E>Q>W (EWQEEREQEQR) | 22 | 21% | 55% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Deep Ward]] · [[Treasure Hunter]] / [[Bone Plating]] · [[Shield Bash]] · Adaptive Force, Adaptive Force, Health | 54 | 50% | 43% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Deep Ward]] · [[Treasure Hunter]] / [[Shield Bash]] · [[Bone Plating]] · Adaptive Force, Adaptive Force, Health | 24 | 22% | 58% |

**Objets les plus achetés** : [[Experimental Hexplate]] 60% (50% V) · [[Eclipse]] 26% (46% V) · [[Zeke's Convergence]] 20% (48% V) · [[Sterak's Gage]] 16% (65% V) · [[Sundered Sky]] 13% (36% V) · [[Voltaic Cyclosword]] 6% (29% V) · [[Umbral Glaive]] 6% (83% V) · [[Edge of Night]] 5% (60% V) · [[Abyssal Mask]] 4% (50% V) · [[Maw of Malmortius]] 4% (75% V) · [[Serpent's Fang]] 2% (100% V) · [[Locket of the Iron Solari]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zeke's Convergence]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 50% V, ×2.8 plus souvent
- [[Zeke's Convergence]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 46% V, ×1.7 plus souvent
- [[Eclipse]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 64% V, ×1.7 plus souvent, **acheté en 1er**
- [[Eclipse]] si ≥ 3 AD ennemis : vs physical damage, 17 parties, 35% V, ×1.6 plus souvent, **acheté en 1er**
- [[Sundered Sky]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 68% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 52% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 15 parties, 53% V

**Face à (même poste)** : [[Alistar]] 54% (13) · [[Leona]] 40% (10) · [[Rell]] 50% (8) · [[Lulu]] 43% (7) · [[Nautilus]] 83% (6) · [[Bard]] 33% (6) · [[Anivia]] 100% (4) · [[Pyke]] 50% (4) · [[Nami]] 0% (4) · [[Seraphine]] 25% (4)

### Mid : 13 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 13 | 100% | 46% |
| Core : [[Trinity Force]] → [[Ravenous Hydra]] → [[Death's Dance]] | 5 | 38% | 40% |
| Core : [[Trinity Force]] → [[Ravenous Hydra]] → [[Spear of Shojin]] | 1 | 8% | 0% |
| Bottes : [[Plated Steelcaps]] | 9 | 69% | 56% |
| Bottes : [[Mercury's Treads]] | 3 | 23% | 33% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 8% | 0% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 5 | 38% | 40% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 31% | 75% |
| Sorts : Flash + Ignite | 11 | 85% | 46% |
| Sorts : Flash + Barrier | 1 | 8% | 100% |
| Compétences : Q>E>W (WQEQQRQEQEREEWW) | 13 | 100% | 46% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Bone Plating]] · [[Overgrowth]] / [[Cosmic Insight]] · [[Biscuit Delivery]] · Adaptive Force, Adaptive Force, Health | 1 | 8% | 100% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 1 | 8% | 100% |

**Objets les plus achetés** : [[Trinity Force]] 100% (46% V) · [[Ravenous Hydra]] 77% (40% V) · [[Death's Dance]] 54% (29% V) · [[Sterak's Gage]] 15% (0% V) · [[Spear of Shojin]] 8% (0% V)

**Face à (même poste)** : [[Galio]] 33% (3)

## Conseils
**Avec :**
- Try waiting until the other team is distracted with fighting your team, and use Hookshot to pick off vulnerable targets.
- Use the CC from your abilities to land both of your Precision Protocol attacks on enemies.

**Contre :**
- Camille's shield only works against one damage type, so hit her when she's vulnerable to your damage.
- The Hextech Ultimatum has a very short range to cast, so try to flash away from her before she gets close.
