---
type: champion
id: Karthus
key: 30
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Karthus, the Deathsinger

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 254 apparitions : **99% de dégâts magiques**, soins 171/min, contrôle 0.7 s/min, encaisse 1274/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 110 |
| Régén PV | 6.5 | 0.55 |
| Mana | 467 | 31 |
| Régén ressource | 8 | 0.8 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 46 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 450 | |
| Vitesse | 335 | |

## Passif · Death Defied
Upon dying, Karthus enters a spirit form that allows him to continue casting spells.

- **Portée** : 0
- Valeurs : `PassiveDuration` 7

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Lay Waste
Karthus unleashes a delayed blast at a location, dealing damage to nearby enemies. Deals increased damage to isolated enemies.

**Infobulle** : Karthus creates a blast of magic, dealing {{ qdamage }} magic damage. If the blast hits only one enemy, it instead deals {{ qsingletargetdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 20 / 25 / 30 / 35 / 40
- **Portée** : 875
- `QDamage` = 40 / 59 / 78 / 97 / 116 + 35% AP
- Valeurs : `MonsterMod` 1 · `BaseDamage` 40 / 59 / 78 / 97 / 116 · `APRatio` 0.35

### W · Wall of Pain
Karthus creates a passable screen of leeching energy. Any enemy units that walk through the screen have their Move Speed and Magic Resist reduced for a period.

**Infobulle** : Karthus creates a wall that lasts for {{ wallduration }} seconds. Enemies that pass through lose {{ magicresistshred }}% Magic Resist for {{ debuffduration }} seconds and are Slowed by {{ slowpercent }}% decaying over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 70
- **Portée** : 1000
- Valeurs : `MagicResistShred` 25 · `TT_WallWidth` 800 / 900 / 1000 / 1100 / 1200 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `WallDuration` 5 · `DebuffDuration` 5

### E · Defile
Karthus passively steals energy from his victims, gaining Mana on each kill. Alternatively, Karthus can surround himself in the souls of his prey, dealing damage to nearby enemies, but quickly draining his own Mana.

**Infobulle** : Passive: When Karthus kills a unit, he restores {{ manarestoreonkill }} Mana.

Toggle: Karthus creates a necrotic aura, dealing {{ totaldps }} magic damage per second to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 30 / 42 / 54 / 66 / 78
- **Portée** : 550
- `TotalDPS` = 30 / 50 / 70 / 90 / 110 + 20% AP
- Valeurs : `DamagePerSecond` 30 / 50 / 70 / 90 / 110 · `APRatioPerSecond` 0.2 · `ManaRestoreOnKill` 10 / 20 / 30 / 40 / 50

### R · Requiem
After channeling for 3 seconds, Karthus deals damage to all enemy champions.

**Infobulle** : Karthus channels for 3 seconds, then deals {{ totaldamage }} magic damage to enemy champions, regardless of distance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 200 / 180 / 160 s
- **Coût** : 100
- **Portée** : 10000
- `TotalDamage` = 200 / 350 / 500 + 70% AP
- Valeurs : `BaseDamage` 200 / 350 / 500 · `APRatio` 0.7

## Builds observés (haut niveau)
Source : 173 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 87 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 87 | 100% | 56% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Stormsurge]] | 18 | 21% | 61% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 14 | 16% | 43% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 12 | 14% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 78 | 90% | 59% |
| Bottes : [[Boots of Swiftness]] | 1 | 1% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 53 | 61% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 23 | 26% | 56% |
| Sorts : Exhaust + Flash | 85 | 98% | 55% |
| Sorts : Flash + Teleport | 2 | 2% | 100% |
| Compétences : Q>E>W (QEQWQRQEQEREEWW) | 86 | 99% | 57% |
| Compétences : E>Q>W (QEQWQREEEERQQWW) | 1 | 1% | 0% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 30 | 34% | 50% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 7 | 8% | 71% |

**Objets les plus achetés** : [[Blackfire Torch]] 100% (56% V) · [[Shadowflame]] 80% (59% V) · [[Liandry's Torment]] 44% (55% V) · [[Stormsurge]] 28% (71% V) · [[Rabadon's Deathcap]] 25% (68% V) · [[Void Staff]] 21% (78% V) · [[Zhonya's Hourglass]] 21% (61% V) · [[Bloodletter's Curse]] 3% (67% V) · [[Malignance]] 1% (100% V) · [[Rylai's Crystal Scepter]] 1% (0% V) · [[Archangel's Staff]] 1% (0% V) · [[Cryptbloom]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 62% V, ×2.5 plus souvent
- [[Stormsurge]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 64% V, ×1.8 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 82% V, ×1.8 plus souvent
- [[Void Staff]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 73% V, ×1.8 plus souvent
- [[Liandry's Torment]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 56% V, ×1.5 plus souvent

**Face à (même poste)** : [[Jhin]] 78% (9) · [[Yunara]] 43% (7) · [[Sivir]] 57% (7) · [[Ezreal]] 83% (6) · [[Viktor]] 60% (5) · [[Corki]] 40% (5) · [[Kai'Sa]] 50% (4) · [[Miss Fortune]] 100% (4) · [[Ashe]] 50% (4) · [[Lucian]] 25% (4)

### Jungle : 71 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 68 | 96% | 43% |
| 1er objet : [[Malignance]] | 3 | 4% | 67% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 11 | 16% | 46% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 10 | 14% | 30% |
| Core : [[Blackfire Torch]] → [[Void Staff]] → [[Shadowflame]] | 5 | 7% | 40% |
| Bottes : [[Sorcerer's Shoes]] | 66 | 93% | 46% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 24 | 34% | 46% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 23 | 32% | 22% |
| Sorts : Flash + Smite | 48 | 68% | 52% |
| Sorts : Exhaust + Smite | 21 | 30% | 24% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRWW) | 70 | 99% | 43% |
| Compétences : Q>W>E (QEQWQRQWQWR) | 1 | 1% | 100% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Gathering Storm]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 13% | 44% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Triumph]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 8 | 11% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 96% (43% V) · [[Shadowflame]] 65% (50% V) · [[Liandry's Torment]] 44% (45% V) · [[Void Staff]] 27% (58% V) · [[Rabadon's Deathcap]] 27% (47% V) · [[Zhonya's Hourglass]] 25% (56% V) · [[Stormsurge]] 14% (40% V) · [[Malignance]] 8% (83% V) · [[Cryptbloom]] 3% (50% V) · [[Morellonomicon]] 1% (100% V) · [[Cosmic Drive]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 40% V, ×1.7 plus souvent

**Face à (même poste)** : [[Hecarim]] 60% (5) · [[Talon]] 20% (5) · [[Jarvan IV]] 25% (4) · [[Kindred]] 33% (3) · [[Naafiri]] 33% (3) · [[Nocturne]] 33% (3) · [[Rammus]] 100% (3) · [[Rengar]] 33% (3)

### Mid : 15 parties · 67% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 13 | 87% | 69% |
| 1er objet : [[Malignance]] | 2 | 13% | 50% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Stormsurge]] | 4 | 27% | 100% |
| Core : [[Blackfire Torch]] → [[Stormsurge]] → [[Liandry's Torment]] | 3 | 20% | 67% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 7% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 15 | 100% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 8 | 53% | 75% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 33% | 40% |
| Sorts : Exhaust + Flash | 13 | 87% | 69% |
| Sorts : Flash + Teleport | 2 | 13% | 50% |
| Compétences : Q>E>W (QEQEQRQWQEREEWW) | 15 | 100% | 67% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 9 | 60% | 78% |
| Runes : [[Deathfire Touch]] · [[Axiom Arcanist]] · [[Transcendence]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 1 | 7% | 100% |

**Objets les plus achetés** : [[Blackfire Torch]] 87% (69% V) · [[Stormsurge]] 60% (89% V) · [[Shadowflame]] 40% (100% V) · [[Rabadon's Deathcap]] 33% (80% V) · [[Liandry's Torment]] 33% (60% V) · [[Zhonya's Hourglass]] 20% (67% V) · [[Void Staff]] 20% (100% V) · [[Malignance]] 13% (50% V)

## Conseils
**Avec :**
- Ask your allies to help point out when you should use Requiem to get kills in different lanes.
- Lay Waste is very strong at farming minions and harassing enemy champions.

**Contre :**
- Karthus can cast spells for a short duration after he is killed. Move away from his corpse to be safe.
- Make sure you always have enough health to survive Requiem, even if you have to go back to the base more frequently to heal.
