---
type: champion
id: Elise
key: 60
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 6
defense: 5
magic: 7
difficulty: 9
---
# Elise, the Spider Queen

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 315 apparitions : **91% de dégâts magiques**, soins 317/min, contrôle 1.0 s/min, encaisse 1280/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 109 |
| Régén PV | 5.5 | 0.6 |
| Mana | 324 | 50 |
| Régén ressource | 6 | 0.8 |
| Armure | 30 | 4.5 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 1.75% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Spider Queen
Human Form: When Elise's abilities hit an enemy, she gains a dormant Spiderling.

Spider Form: Basic attacks deal bonus magic damage and restore health to Elise.

- **Portée** : 0
- `{38943004}` = ByCharLevelBreakpoints
- Valeurs : `SpiderlingAPRatio` 0.15 · `SpiderlingAoEReduction` 0.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Neurotoxin / Venomous Bite
Human Form: Deals damage based upon how high the target's Health is.

Spider Form: Lunges at an enemy and deals damage based upon how low their Health is.

**Infobulle** : Human Form: Elise injects neurotoxin, dealing {{ basedamage }} plus {{ humanpercenthealth }} current Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 615
- `HumanPercentHealth` = 4 + 3% AP
- `MonsterDamageCapCalc` = 65 / 85 / 105 / 125 / 145 + 90% AP
- Valeurs : `BaseDamage` 40 / 70 / 100 / 130 / 160 · `MonsterCapDamage` 65 / 85 / 105 / 125 / 145 · `APRatio` 0.03 · `TargetHPDamage` 4 · `SpiderBaseDamage` 50 / 80 / 110 / 140 / 170

### W · Volatile Spiderling / Skittering Frenzy
Human Form: Releases a venom-gorged Spiderling that explodes when it nears a target.

Spider Form: Elise and her Spiderlings gain Attack Speed.

**Infobulle** : Human Form: Elise summons an explosive spider that moves to a location and explodes when it nears an enemy or after 3 seconds. The spider deals {{ spell.elisehumanw:totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 950
- `TotalDamage` = 60 / 100 / 140 / 180 / 220 + 75% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `APRatio` 0.75 · `TimeToExplode` 3 · `ExplosionSize` 275

### E · Cocoon / Rappel
Human Form: Stuns the first enemy unit hit and reveals them if they are not stealthed.

Spider Form: Elise and her Spiderlings ascend into the air and then descend upon target enemy. After descending on an enemy target, Elise's bonus damage and healing from Spider Queen is increased.

**Infobulle** : Human Form: Elise fires a cocoon, Stunning and revealing the first enemy hit for {{ totalstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50
- **Portée** : 1075
- `TotalStunDuration` = 1.6 / 1.8 / 2 / 2.2 / 2.4
- Valeurs : `BaseStunDuration` 1.6 / 1.8 / 2 / 2.2 / 2.4 · `VisionRadius` 250 · `RappelCooldown` 22 / 21 / 20 / 19 / 18 · `RappelDamageAmp` 40 / 55 / 70 / 85 / 100

### R · Spider Form
Transforms into a menacing spider, reducing her attack range in exchange for Move Speed, new abilities, and a Spiderling swarm that will attack her foes.

**Infobulle** : Human Form: Elise transforms into a menacing spider, becoming melee, gaining access to Spider Form Abilities and summons all dormant Spiderlings.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Portée** : 20
- `PassiveTotalDamage` = 14 / 24 / 34 + 15% AP
- `PassiveTotalHealing` = 6 / 8 / 10 + 8% AP
- `SpiderlingTotalDamage` = 10 / 20 / 30 + 15% AP
- Valeurs : `PassiveBonusDamage` 14 / 24 / 34 · `PassiveHealing` 6 / 8 / 10 · `PassiveMSOnHit` 0.1 · `BaseSpiderlingsStored` 2 / 3 / 4 · `SpiderlingBaseDamage` 10 / 20 / 30 · `SpiderlingAPRatio` 0.15 · `SpiderlingBonusResist` 0 / 20 / 40 · `SpiderlingArmor` 30 / 50 / 70 · `SpiderlingsStoredCap` 20 · `SpiderlingMagicResist` 50 / 70 / 90

## Builds observés (haut niveau)
Source : 225 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 124 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 93 | 75% | 55% |
| 1er objet : [[Stormsurge]] | 27 | 22% | 48% |
| 1er objet : [[Shadowflame]] | 1 | 1% | 0% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 16 | 13% | 75% |
| Core : [[Lich Bane]] → [[Void Staff]] → [[Shadowflame]] | 15 | 12% | 60% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 7 | 6% | 43% |
| Bottes : [[Sorcerer's Shoes]] | 109 | 88% | 53% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 40% |
| Bottes : [[Mercury's Treads]] | 1 | 1% | 0% |
| Départ : [[Scorchclaw Pup]] + [[Oracle Lens]] | 26 | 21% | 42% |
| Départ : [[Scorchclaw Pup]] | 22 | 18% | 59% |
| Sorts : Flash + Smite | 124 | 100% | 52% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEERE) | 123 | 99% | 52% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Waterwalking]] / [[Legend Alacrity]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health Scaling | 24 | 19% | 42% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Triumph]] · [[Coup de Grace]] · Attack Speed, Adaptive Force, Health | 7 | 6% | 71% |

**Objets les plus achetés** : [[Lich Bane]] 78% (55% V) · [[Shadowflame]] 68% (55% V) · [[Stormsurge]] 32% (48% V) · [[Rabadon's Deathcap]] 28% (69% V) · [[Void Staff]] 27% (58% V) · [[Zhonya's Hourglass]] 21% (38% V) · [[Banshee's Veil]] 8% (40% V) · [[Liandry's Torment]] 6% (14% V) · [[Cryptbloom]] 3% (50% V) · [[Morellonomicon]] 1% (100% V) · [[Rylai's Crystal Scepter]] 1% (0% V) · [[Hextech Rocketbelt]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 tanks ennemis : vs tanks, 23 parties, 70% V, ×1.7 plus souvent

**Face à (même poste)** : [[Lee Sin]] 50% (10) · [[Jarvan IV]] 43% (7) · [[Qiyana]] 43% (7) · [[Wukong]] 50% (6) · [[Vi]] 60% (5) · [[Graves]] 80% (5) · [[Kha'Zix]] 50% (4) · [[Rengar]] 75% (4) · [[Naafiri]] 75% (4) · [[Bel'Veth]] 33% (3)

### Support : 91 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 56 | 62% | 50% |
| 1er objet : [[Hextech Rocketbelt]] | 19 | 21% | 42% |
| 1er objet : [[Locket of the Iron Solari]] | 3 | 3% | 33% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Shadowflame]] | 4 | 4% | 0% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 4 | 4% | 75% |
| Core : [[Hextech Rocketbelt]] → [[Locket of the Iron Solari]] → [[Stormsurge]] | 1 | 1% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 64 | 70% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 21 | 23% | 48% |
| Bottes : [[Mercury's Treads]] | 2 | 2% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 34 | 37% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 28% | 48% |
| Sorts : Flash + Ignite | 84 | 92% | 49% |
| Sorts : Flash + Heal | 5 | 6% | 20% |
| Compétences : Q>W>E (EQWQQRQWQWRWWE) | 48 | 53% | 46% |
| Compétences : Q>E>W (EQWQQRQEQERE) | 19 | 21% | 63% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Coup de Grace]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health | 12 | 13% | 58% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Celerity]] · [[Waterwalking]] · Ability Haste, Move Speed, Health | 8 | 9% | 50% |

**Objets les plus achetés** : [[Stormsurge]] 64% (52% V) · [[Shadowflame]] 45% (56% V) · [[Hextech Rocketbelt]] 24% (41% V) · [[Zhonya's Hourglass]] 12% (64% V) · [[Locket of the Iron Solari]] 9% (50% V) · [[Imperial Mandate]] 6% (20% V) · [[Knight's Vow]] 6% (60% V) · [[Void Staff]] 4% (0% V) · [[Bandlepipes]] 3% (33% V) · [[Rabadon's Deathcap]] 2% (50% V) · [[Mikael's Blessing]] 2% (50% V) · [[Morellonomicon]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shadowflame]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 44% V, ×1.7 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 43% V

**Face à (même poste)** : [[Alistar]] 40% (10) · [[Bard]] 86% (7) · [[Lulu]] 50% (6) · [[Karma]] 67% (6) · [[Janna]] 40% (5) · [[Pyke]] 0% (5) · [[Nami]] 40% (5) · [[Braum]] 25% (4) · [[Seraphine]] 75% (4) · [[Leona]] 50% (4)

### Top : 10 parties · 40% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 2 | 20% | 50% |
| 1er objet : [[Stormsurge]] | 2 | 20% | 0% |
| 1er objet : [[Hextech Rocketbelt]] | 1 | 10% | 0% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Liandry's Torment]] | 1 | 10% | 100% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 10% | 0% |
| Core : [[Dusk and Dawn]] → [[Nashor's Tooth]] → [[Shadowflame]] | 1 | 10% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 5 | 50% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 30% | 33% |
| Bottes : [[Plated Steelcaps]] | 1 | 10% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 50% | 20% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 2 | 20% | 50% |
| Sorts : Flash + Ignite | 8 | 80% | 25% |
| Sorts : Exhaust + Flash | 1 | 10% | 100% |
| Compétences : Q>W>E (QEWQQRQWQEREWWWR) | 6 | 60% | 50% |
| Compétences : Q>E>W (EQWQQEQEQEERRWW) | 3 | 30% | 0% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Haste]] · [[Cut Down]] / [[Nimbus Cloak]] · [[Transcendence]] · Ability Haste, Move Speed, Health Scaling | 2 | 20% | 0% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 2 | 20% | 0% |

**Objets les plus achetés** : [[Shadowflame]] 50% (40% V) · [[Lich Bane]] 20% (50% V) · [[Liandry's Torment]] 20% (100% V) · [[Imperial Mandate]] 20% (50% V) · [[Stormsurge]] 20% (0% V) · [[Cosmic Drive]] 20% (50% V) · [[Nashor's Tooth]] 20% (50% V) · [[Hextech Rocketbelt]] 10% (0% V) · [[Rabadon's Deathcap]] 10% (0% V) · [[Dusk and Dawn]] 10% (0% V) · [[Rylai's Crystal Scepter]] 10% (100% V) · [[Dead Man's Plate]] 10% (100% V)

## Conseils
**Avec :**
- Spider Form is most effective at finishing off enemies with low health; Human Form's Neurotoxin does more damage to healthy foes. 
- When in Spider Form, Spiderlings will attack the target that Elise uses Venomous Bite on. 
- Elise's Spider Form and Spider Form abilities do not cost mana and can be prioritized when you are trying to conserve mana.

**Contre :**
- Elise's Spider Form is more dangerous when you are at low health, and her Human Form more potent when you are at high health.
- Rappel will only move Elise straight up and down unless she can descend upon an enemy unit.
- Rappel has a long cooldown. Elise is vulnerable after she has used it.
