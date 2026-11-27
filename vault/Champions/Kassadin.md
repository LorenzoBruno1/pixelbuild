---
type: champion
id: Kassadin
key: 38
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 5
magic: 8
difficulty: 8
---
# Kassadin, the Void Walker

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 186 apparitions : **92% de dégâts magiques**, soins 182/min, contrôle 0.2 s/min, encaisse 1719/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 646 | 113 |
| Régén PV | 6 | 0.5 |
| Mana | 400 | 87 |
| Régén ressource | 6 | 0.8 |
| Armure | 21 | 4 |
| RM | 30 | 1.3 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.64 | 3.7% |
| Portée | 150 | |
| Vitesse | 335 | |

## Passif · Void Stone
Kassadin takes reduced magic damage and ignores unit collision.

- **Portée** : 0
- Valeurs : `DamageReductionPercent` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Null Sphere
Kassadin fires an orb of void energy at a target, dealing damage and interrupting channels. The excess energy forms around himself, granting a temporary shield that absorbs magic damage.

**Infobulle** : Kassadin fires an orb of void energy, dealing {{ totaldamage }} magic damage and interrupting channels. Kassadin also gains {{ totalshield }} Magic Shield for 1.5 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 650
- `TotalShield` = 80 / 110 / 140 / 170 / 200 + 30% AP
- `TotalDamage` = 65 / 95 / 125 / 155 / 185 + 80% AP
- Valeurs : `BaseDamage` 65 / 95 / 125 / 155 / 185 · `ShieldAmount` 80 / 110 / 140 / 170 / 200 · `ShieldDuration` 1.5

### W · Nether Blade
Passive: Kassadin's basic attacks deal bonus magic damage. Active: Kassadin's next basic attack deals significant bonus magic damage and restores Mana.

**Infobulle** : Passive: Kassadin's Attacks deal an additional {{ onhitdamage }} magic damage.

Active: Kassadin charges his blade, causing his next Attack to deal {{ activedamage }} magic damage and restore {{ missingmanaratio }}% missing Mana, increased to {{ championmissingmanaratio }}% against champions.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 1
- **Portée** : 1
- `ActiveDamage` = 50 / 75 / 100 / 125 / 150 + 80% AP
- `OnHitDamage` = 25 + 10% AP
- Valeurs : `ActiveBaseDamage` 50 / 75 / 100 / 125 / 150 · `PassiveBaseDamage` 25 · `MissingManaRatio` 4 / 4.5 / 5 / 5.5 / 6 · `ChampionMissingManaRatio` 20 / 22.5 / 25 / 27.5 / 30

### E · Force Pulse
Kassadin draws energy from spells cast in his vicinity. Upon charging up, Kassadin can use Force Pulse to damage and slow enemies in a cone in front of him.

**Infobulle** : Passive: Force Pulse's Cooldown is reduced by {{ reductionperspellcast }} second whenever any Ability is used near Kassadin.

Active: Kassadin unleashes a void pulse, dealing {{ totaldamage }} magic damage and Slowing by {{ slowamount }}% for {{ slowduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 20 / 19 / 18 / 17 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- `TotalDamage` = 70 / 100 / 130 / 160 / 190 + 70% AP
- Valeurs : `ReductionPerSpellCast` 0.75 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `APRatio` 0.7 · `SlowAmount` 50 / 55 / 60 / 65 / 70 · `SlowDuration` 1

### R · Riftwalk
Kassadin teleports to a nearby location dealing damage to nearby enemy units. Multiple Riftwalks in a short period of time cost additional Mana but also deal additional damage.

**Infobulle** : Kassadin teleports to a nearby location, dealing {{ basedamage }} magic damage.

Each subsequent use of this Ability within the next {{ rstackduration }} seconds doubles the Mana cost and deals an additional {{ bonusdamage }} magic damage. The cost and damage increases can stack up to {{ maxstacks }} times.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 / 3.5 / 2 s
- **Coût** : 40
- **Portée** : 500
- `BaseDamage` = 80 / 95 / 110 + 50% AP + AbilityResourceByCoefficient
- `BonusDamage` = 35 / 45 / 55 + 7% AP + AbilityResourceByCoefficient
- Valeurs : `BaseCD` 5 / 3.5 / 2 · `RBaseCost` 40 · `RBaseDamage` 80 / 95 / 110 · `StackDamage` 35 / 45 / 55 · `APRatio` 0.5 · `APStackRatio` 0.07 · `RStackDuration` 15 · `MaxStacks` 4 · `RManaRatio` 2 · `RStackManaRatio` 1 · `RiftWalkBaseDamage` 70 / 90 / 110 · `CastRange` 500

## Builds observés (haut niveau)
Source : 115 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 115 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 65 | 56% | 55% |
| 1er objet : [[Rod of Ages]] | 48 | 42% | 56% |
| 1er objet : [[Frozen Heart]] | 2 | 2% | 50% |
| Core : [[Malignance]] → [[Archangel's Staff]] → [[Zhonya's Hourglass]] | 31 | 27% | 68% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Malignance]] | 18 | 16% | 67% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Manamune]] | 8 | 7% | 62% |
| Bottes : [[Sorcerer's Shoes]] | 63 | 55% | 64% |
| Bottes : [[Mercury's Treads]] | 24 | 21% | 50% |
| Bottes : [[Plated Steelcaps]] | 15 | 13% | 47% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] | 45 | 39% | 58% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] + [[Stealth Ward]] | 31 | 27% | 52% |
| Sorts : Flash + Teleport | 65 | 56% | 55% |
| Sorts : Flash + Ignite | 49 | 43% | 55% |
| Compétences : E>W>Q (EWQEEREWEWRWWQQRQQ) | 48 | 42% | 54% |
| Compétences : E>Q>W (QWEEEREQEQRQQWWRWW) | 33 | 29% | 64% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Health Scaling, Health Scaling | 18 | 16% | 72% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Adaptive Force, Health Scaling, Health Scaling | 18 | 16% | 56% |

**Objets les plus achetés** : [[Archangel's Staff]] 81% (58% V) · [[Malignance]] 78% (56% V) · [[Rod of Ages]] 44% (56% V) · [[Zhonya's Hourglass]] 37% (70% V) · [[Rabadon's Deathcap]] 13% (60% V) · [[Manamune]] 11% (62% V) · [[Void Staff]] 10% (46% V) · [[Frozen Heart]] 10% (82% V) · [[Shadowflame]] 6% (86% V) · [[Abyssal Mask]] 2% (50% V) · [[Banshee's Veil]] 2% (100% V) · [[Lich Bane]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Frozen Heart]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 89% V, ×5.5 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 30 parties, 73% V, ×1.8 plus souvent
- [[Rod of Ages]] si ≥ 3 AP ennemis : vs magic damage, 27 parties, 67% V, ×1.6 plus souvent, **acheté en 1er**
- [[Rod of Ages]] si ≥ 2 tanks ennemis : vs tanks, 28 parties, 57% V, ×1.5 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 56% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 40% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 67% V

**Face à (même poste)** : [[Viktor]] 50% (10) · [[Twisted Fate]] 33% (6) · [[Nasus]] 20% (5) · [[Yasuo]] 40% (5) · [[Ekko]] 80% (5) · [[Tristana]] 50% (4) · [[Galio]] 75% (4) · [[Hwei]] 100% (4) · [[Akali]] 50% (4) · [[Yone]] 50% (4)

## Conseils
**Avec :**
- Kassadin has multiple item paths; he can go caster via Mana and Ability Power or anti-caster with Cooldown Reduction and Magic Resist.
- Kassadin's ultimate has many uses and is on a shorter cooldown than most, use it often.
- Try to get the Ancient Golem buff to counteract Riftwalk's increasing Mana cost.

**Contre :**
- Kassadin deals mostly magic damage. If he's doing well consider buying magic resist items like Mercury's Treads and Banshee's Veil.
- Each time Kassadin consecutively uses Riftwalk, he pays more and more mana. Keep this in mind as you chase him.
- It takes 6 spell casts for Kassadin's slow, Force Pulse, to become castable. If he levels up that ability, judiciously use your own skills while laning against him.
