---
type: champion
id: Ahri
key: 103
patch: "16.23.1"
classes: [Mage, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 4
magic: 8
difficulty: 5
---
# Ahri, the Nine-Tailed Fox

Classes : [[Mage]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 561 apparitions : **90% de dégâts magiques**, soins 218/min, contrôle 0.7 s/min, encaisse 1129/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 104 |
| Régén PV | 2.5 | 0.6 |
| Mana | 418 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 21 | 4.2 |
| RM | 30 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.668 | 2.2% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Essence Theft
After killing 9 minions or monsters, Ahri heals.
After taking down an enemy champion, Ahri heals for a greater amount.

- **Cooldown** : 0 s
- **Portée** : 0
- `ChampionHeal` = 75→165 (niv. 1→18) + 30% AP
- `MinionHeal` = 35→95 (niv. 1→18) + 20% AP
- Valeurs : `TakedownWindow` 3 · `MaxStacks` 9

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Orb of Deception
Ahri sends out and pulls back her orb, dealing magic damage on the way out and true damage on the way back.

**Infobulle** : Ahri throws then pulls back her orb, dealing {{ totaldamage }} magic damage on the way out and {{ totaldamage }} true damage on the way back.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 55 / 65 / 75 / 85 / 95
- **Portée** : 970
- `TotalDamage` = 35 / 60 / 85 / 110 / 135 + 50% AP
- Valeurs : `BaseDamage` 35 / 60 / 85 / 110 / 135

### W · Fox-Fire
Ahri gains a brief burst of Move Speed and releases three fox-fires, that lock onto and attack nearby enemies.

**Infobulle** : Ahri releases 3 fox-fires that seek nearby enemies and deal {{ singlefiredamage }} magic damage, reduced to {{ multifiredamage }} damage beyond the first. She also gains {{ movementspeed*100 }}% Move Speed decaying over {{ movementspeedduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 30
- **Portée** : 700
- `SingleFireDamage` = 40 / 60 / 80 / 100 / 120 + 40% AP
- Valeurs : `MovementSpeed` 0.4 · `MovementSpeedDuration` 2 · `MinionBonusDamageMultiplier` 2 · `MinionBonusDamageThreshold` 0.2 · `BaseDamage` 40 / 60 / 80 / 100 / 120 · `RepeatDamageMod` 0.4 · `AcquisitionRange` 550 · `BonusAcquisitionRange` 725 · `InitialDelay` 0.25 · `SecondaryDelay` 0.4 · `FlameDuration` 2.5 · `OrbitRadius` 150 · `APRatio` 0.4

### E · Charm
Ahri blows a kiss that damages and charms an enemy it encounters, instantly stopping movement abilities and causing them to walk harmlessly towards her.

**Infobulle** : Ahri blows a kiss that Charms the first enemy hit for {{ charmduration }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60
- **Portée** : 975
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 85% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowPercent` -0.65 · `CharmDuration` 1.2 / 1.35 / 1.5 / 1.65 / 1.8 · `APRatio` 0.85

### R · Spirit Rush
Ahri dashes forward and fires essence bolts, damaging nearby enemies. Spirit Rush can be cast up to three times before going on cooldown, and gains additional recasts when taking down enemy champions.

**Infobulle** : Ahri nimbly dashes, firing {{ rmaxtargetspercast }} essence bolts at nearby enemies, prioritizing champions. These bolts deal {{ rcalculateddamage }} magic damage each. Spirit Rush can be Recast up to 2 more times within {{ rrecastwindow }} seconds.

Consuming a champion's Essence with Essence Theft during this period extends the recast window by up to {{ pdurationextension }} seconds and grants an additional recast of Spirit Rush (up to {{ rmaxcasts }} stored).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 450
- `RCalculatedDamage` = 75 / 125 / 175 + rAPCoefficient × AP
- Valeurs : `RBaseDamage` 75 / 125 / 175 · `RMaxTargetsPerCast` 3 · `RMaxCasts` 3 · `RDashDistance` 500 · `RBaseDashSpeed` 1200 · `RRecastWindow` 15 · `RAcquisitionRange` 600 · `RDashCooldown` 1 · `RAPCoefficient` 0.35 · `RResetCasts` 1 · `PDurationExtension` 10

## Builds observés (haut niveau)
Source : 310 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 300 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 178 | 59% | 55% |
| 1er objet : [[Blackfire Torch]] | 112 | 37% | 48% |
| 1er objet : [[Luden's Echo]] | 4 | 1% | 25% |
| Core : [[Malignance]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 18 | 6% | 67% |
| Core : [[Malignance]] → [[Rabadon's Deathcap]] → [[Lich Bane]] | 17 | 6% | 53% |
| Core : [[Malignance]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 14 | 5% | 57% |
| Bottes : [[Ionian Boots of Lucidity]] | 168 | 56% | 51% |
| Bottes : [[Sorcerer's Shoes]] | 90 | 30% | 51% |
| Bottes : [[Mercury's Treads]] | 33 | 11% | 61% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 151 | 50% | 51% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 143 | 48% | 50% |
| Sorts : Flash + Ignite | 162 | 54% | 47% |
| Sorts : Flash + Teleport | 134 | 45% | 56% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEER) | 285 | 95% | 50% |
| Compétences : Q>E>W (WQEQQRQEQEREEWWR) | 14 | 5% | 86% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 59 | 20% | 49% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 30 | 10% | 53% |

**Objets les plus achetés** : [[Malignance]] 59% (55% V) · [[Lich Bane]] 46% (55% V) · [[Blackfire Torch]] 38% (47% V) · [[Shadowflame]] 25% (49% V) · [[Zhonya's Hourglass]] 22% (59% V) · [[Rabadon's Deathcap]] 17% (58% V) · [[Cosmic Drive]] 10% (63% V) · [[Banshee's Veil]] 4% (69% V) · [[Hextech Rocketbelt]] 4% (77% V) · [[Cryptbloom]] 4% (55% V) · [[Void Staff]] 3% (78% V) · [[Stormsurge]] 2% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 AP ennemis : vs magic damage, 26 parties, 50% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 21 parties, 43% V

**Face à (même poste)** : [[Sylas]] 67% (21) · [[Syndra]] 50% (18) · [[Orianna]] 58% (12) · [[Zed]] 46% (11) · [[Yone]] 36% (11) · [[Twisted Fate]] 40% (10) · [[Yasuo]] 50% (10) · [[Lissandra]] 70% (10) · [[Aurora]] 56% (9) · [[Akali]] 100% (9)

### Top : 10 parties · 60% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 6 | 60% | 67% |
| 1er objet : [[Malignance]] | 4 | 40% | 50% |
| Core : [[Blackfire Torch]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 1 | 10% | 100% |
| Core : [[Malignance]] → [[Banshee's Veil]] → [[Cosmic Drive]] | 1 | 10% | 100% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Cosmic Drive]] | 1 | 10% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 80% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 1 | 10% | 0% |
| Bottes : [[Boots of Swiftness]] | 1 | 10% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 7 | 70% | 71% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 30% | 33% |
| Sorts : Flash + Ignite | 6 | 60% | 50% |
| Sorts : Flash + Teleport | 2 | 20% | 50% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEEREE) | 7 | 70% | 57% |
| Compétences : Q>E>W (WQEQQRQEQEREWE) | 2 | 20% | 100% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 30% | 33% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 1 | 10% | 100% |

**Objets les plus achetés** : [[Blackfire Torch]] 60% (67% V) · [[Lich Bane]] 60% (67% V) · [[Malignance]] 40% (50% V) · [[Zhonya's Hourglass]] 20% (100% V) · [[Cosmic Drive]] 20% (100% V) · [[Banshee's Veil]] 20% (50% V) · [[Shadowflame]] 10% (0% V) · [[Rabadon's Deathcap]] 10% (0% V) · [[Cryptbloom]] 10% (100% V)

## Conseils
**Avec :**
- Use Charm to set up your combos, it will make landing Orb of Deception and Fox-Fire dramatically easier.
- Initiate team fights using Charm, and chase down stragglers with Spirit Rush.
- Spirit Rush enables Ahri's abilities, it opens up paths for Charm, helps double hitting with Orb of Deception, and closes to make use of Fox-Fire.

**Contre :**
- Ahri's survivability is dramatically reduced when her Ultimate, Spirit Rush, is down.
- Stay behind minions to make Charm difficult to land, this will reduce Ahri's damage potential significantly.
