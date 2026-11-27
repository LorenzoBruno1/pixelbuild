---
type: champion
id: Veigar
key: 45
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Veigar, the Tiny Master of Evil

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 196 apparitions : **97% de dégâts magiques**, soins 123/min, contrôle 0.7 s/min, encaisse 1164/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 108 |
| Régén PV | 6.5 | 0.6 |
| Mana | 490 | 26 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 5.2 |
| RM | 32 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.625 | 2.24% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Phenomenal Evil Power
Veigar is the greatest Evil to ever strike at the hearts of Runeterra - and he's only getting bigger! Striking an enemy Champion with a spell or scoring a takedown grants Veigar permanently increased Ability Power.

- **Portée** : 0
- `APPerStack` = 1
- Valeurs : `dQKillStacks` 1 · `dAbilityStacks` 1 · `dTakedownStacks` 5 · `dQKillStacksLarge` 3 · `PStacksPerDarkMatterCDR` 50 · `DarkMatterCDRIncrement` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Baleful Strike
Veigar unleashes a bolt of dark energy that deals magic damage to the first two enemies hit. Units killed by this bolt grant Veigar some ability power permanently.

**Infobulle** : Veigar unleashes a bolt of dark energy, dealing {{ totaldamage }} magic damage to the first two enemies hit.

If Veigar kills an enemy with this Ability, he gains {{ spell.veigarpassive:dqkillstacks }} stack of Phenomenal Evil. Large minions and large monsters grant {{ spell.veigarpassive:dqkillstackslarge }} stacks instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 1000
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 50% / 55% / 60% / 65% / 70% AP
- Valeurs : `APRatio` 0.5 / 0.55 / 0.6 / 0.65 / 0.7 · `BaseDamage` 80 / 120 / 160 / 200 / 240

### W · Dark Matter
Veigar calls a great mass of dark matter to fall from the sky to the target location, dealing magic damage when it lands. Stacks of Phenomenal Evil reduce Dark Matter's cooldown.

**Infobulle** : Veigar summons dark matter from the sky, dealing {{ totaldamage }} magic damage.

Every {{ spell.veigarpassive:pstacksperdarkmattercdr }} stacks of Phenomenal Evil reduce this Ability's Cooldown by {{ spell.veigarpassive:darkmattercdrincrement*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 950
- `TotalDamage` = 85 / 140 / 195 / 250 / 305 + 70% / 80% / 90% / 100% / 110% AP
- Valeurs : `APRatio` 0.7 / 0.8 / 0.9 / 1 / 1.1 · `BaseDamage` 85 / 140 / 195 / 250 / 305 · `ImpactDelay` 1.2 · `BaseCooldown` 8

### E · Event Horizon
Veigar twists the edges of space, creating a cage that Stuns enemies that pass through.

**Infobulle** : Veigar twists the edges of space, creating a cage that Stuns enemies that pass through for {{ stunduration }} seconds. The cage lasts for 3 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18.5 / 17 / 15.5 / 14 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 725
- Valeurs : `StunDuration` 1.5 / 1.75 / 2 / 2.25 / 2.5 · `CageDelay` 0.5

### R · Primordial Burst
Blasts target enemy champion, dealing a large amount of magic damage, increasing based on the target's missing health.

**Infobulle** : Veigar blasts an enemy champion with primal magic to deal between {{ mindamage }} and {{ maxdamage }} magic damage, increasing with the target's missing Health. Damage is maximized against enemies below 33% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Coût** : 100
- **Portée** : 650
- `MinDamage` = 175 / 250 / 325 + 65% / 70% / 75% AP
- Valeurs : `APRatio` 0.65 / 0.7 / 0.75 · `BaseDamage` 175 / 250 / 325 · `MaxExecuteMult` 2

## Builds observés (haut niveau)
Source : 118 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 62 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 28 | 45% | 61% |
| 1er objet : [[Luden's Echo]] | 15 | 24% | 33% |
| 1er objet : [[Archangel's Staff]] | 9 | 14% | 33% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Rabadon's Deathcap]] | 4 | 6% | 100% |
| Core : [[Archangel's Staff]] → [[Rabadon's Deathcap]] → [[Cryptbloom]] | 2 | 3% | 0% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 2 | 3% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 27 | 44% | 48% |
| Bottes : [[Sorcerer's Shoes]] | 25 | 40% | 44% |
| Bottes : [[Mercury's Treads]] | 6 | 10% | 33% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 26 | 42% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 21 | 34% | 57% |
| Sorts : Flash + Teleport | 52 | 84% | 52% |
| Sorts : Flash + Barrier | 5 | 8% | 20% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 44 | 71% | 48% |
| Compétences : Q>E>W (QWQEQRQWQWEREEE) | 17 | 27% | 47% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 8 | 13% | 62% |
| Runes : [[First Strike]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health Scaling | 7 | 11% | 43% |

**Objets les plus achetés** : [[Archangel's Staff]] 52% (47% V) · [[Rabadon's Deathcap]] 47% (55% V) · [[Rod of Ages]] 47% (62% V) · [[Luden's Echo]] 26% (31% V) · [[Cryptbloom]] 19% (42% V) · [[Stormsurge]] 19% (33% V) · [[Zhonya's Hourglass]] 19% (50% V) · [[Void Staff]] 13% (75% V) · [[Hextech Rocketbelt]] 11% (29% V) · [[Shadowflame]] 8% (40% V) · [[Cosmic Drive]] 8% (60% V) · [[Banshee's Veil]] 6% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Cryptbloom]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 38% V, ×2.0 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 38% V, ×2.0 plus souvent
- [[Rabadon's Deathcap]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 50% V, ×1.8 plus souvent
- [[Luden's Echo]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 30% V, ×1.7 plus souvent, **acheté en 1er**
- [[Rod of Ages]] si ≥ 2 assassins ennemis : vs burst, 17 parties, 71% V, ×1.7 plus souvent, **acheté en 1er**
- [[Rod of Ages]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 67% V, ×1.5 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 38% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 47% V

**Face à (même poste)** : [[Viktor]] 50% (8) · [[Ahri]] 80% (5) · [[Lissandra]] 60% (5) · [[Locke]] 0% (3) · [[Twisted Fate]] 33% (3) · [[Kassadin]] 33% (3) · [[Syndra]] 33% (3)

### ADC : 41 parties · 61% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 15 | 37% | 60% |
| 1er objet : [[Luden's Echo]] | 15 | 37% | 67% |
| 1er objet : [[Hextech Rocketbelt]] | 4 | 10% | 75% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Stormsurge]] | 6 | 15% | 67% |
| Core : [[Archangel's Staff]] → [[Rabadon's Deathcap]] → [[Cryptbloom]] | 3 | 7% | 0% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Rabadon's Deathcap]] | 3 | 7% | 33% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 58% | 58% |
| Bottes : [[Ionian Boots of Lucidity]] | 13 | 32% | 62% |
| Bottes : [[Mercury's Treads]] | 1 | 2% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 22 | 54% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 32% | 69% |
| Sorts : Flash + Teleport | 38 | 93% | 66% |
| Sorts : Flash + Barrier | 1 | 2% | 0% |
| Compétences : Q>W>E (QWEQQRQWQWWRWEEE) | 34 | 83% | 62% |
| Compétences : Q>E>W (QWEQQRQEQWREEEWRW) | 7 | 17% | 57% |
| Runes : [[First Strike]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health Scaling | 10 | 24% | 50% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health Scaling | 7 | 17% | 71% |

**Objets les plus achetés** : [[Rabadon's Deathcap]] 73% (60% V) · [[Rod of Ages]] 37% (60% V) · [[Luden's Echo]] 37% (67% V) · [[Archangel's Staff]] 34% (50% V) · [[Stormsurge]] 34% (79% V) · [[Cryptbloom]] 29% (58% V) · [[Void Staff]] 20% (100% V) · [[Zhonya's Hourglass]] 17% (71% V) · [[Shadowflame]] 12% (40% V) · [[Hextech Rocketbelt]] 10% (75% V) · [[Dead Man's Plate]] 10% (25% V) · [[Kaenic Rookern]] 5% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Stormsurge]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 67% V, ×1.9 plus souvent
- [[Rod of Ages]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 60% V, ×1.6 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 59% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 60% V

**Face à (même poste)** : [[Jhin]] 60% (5) · [[Yunara]] 25% (4) · [[Kalista]] 100% (4) · [[Ezreal]] 33% (3)

### Support : 15 parties · 47% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 7 | 47% | 29% |
| 1er objet : [[Shurelya's Battlesong]] | 2 | 13% | 50% |
| 1er objet : [[Luden's Echo]] | 2 | 13% | 100% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 4 | 27% | 25% |
| Core : [[Luden's Echo]] → [[Archangel's Staff]] → [[Stormsurge]] | 1 | 7% | 100% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 1 | 7% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 67% | 30% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 27% | 75% |
| Bottes : [[Boots of Swiftness]] | 1 | 7% | 100% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 47% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] | 5 | 33% | 40% |
| Sorts : Flash + Ignite | 8 | 53% | 25% |
| Sorts : Flash + Heal | 4 | 27% | 100% |
| Compétences : Q>W>E (QWEQQRQWQERWW) | 9 | 60% | 44% |
| Compétences : Q>E>W (QEWQQRQEQERE) | 4 | 27% | 75% |
| Runes : [[Dark Harvest]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Transcendence]] · [[Manaflow Band]] · Adaptive Force, Adaptive Force, Health | 5 | 33% | 40% |
| Runes : [[First Strike]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Ability Haste, Adaptive Force, Health Scaling | 3 | 20% | 67% |

**Objets les plus achetés** : [[Stormsurge]] 53% (38% V) · [[Rabadon's Deathcap]] 47% (29% V) · [[Shadowflame]] 40% (50% V) · [[Shurelya's Battlesong]] 13% (50% V) · [[Hextech Rocketbelt]] 13% (100% V) · [[Luden's Echo]] 13% (100% V) · [[Void Staff]] 13% (0% V) · [[Protoplasm Harness]] 7% (100% V) · [[Locket of the Iron Solari]] 7% (100% V) · [[Archangel's Staff]] 7% (100% V) · [[Zhonya's Hourglass]] 7% (100% V) · [[Banshee's Veil]] 7% (0% V)

## Conseils
**Avec :**
- Use Event Horizon to increase your chances of landing Dark Matter.
- Veigar is extremely Mana and Cooldown Reduction dependent. Try buying items with these stats in order to increase the effectiveness of your passive and Baleful Strike.
- Veigar is very fragile. It is valuable to select at least one summoner spell that can be used defensively.

**Contre :**
- Dark Matter deals very high damage, but it can be avoided. Pay attention to the sound and visual indicator to be aware of when and where the spell will land.
- Event Horizon only stuns units on the edge. If you're inside the spell, you can still move and attack.
- Veigar's ultimate deals increased damage based on your missing health.
