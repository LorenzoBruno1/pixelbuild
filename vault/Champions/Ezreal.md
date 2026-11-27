---
type: champion
id: Ezreal
key: 81
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 7
defense: 2
magic: 6
difficulty: 7
---
# Ezreal, the Prodigal Explorer

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 1199 apparitions : **33% de dégâts magiques**, soins 188/min, contrôle 0.1 s/min, encaisse 1171/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 102 |
| Régén PV | 4 | 0.65 |
| Mana | 375 | 70 |
| Régén ressource | 8.5 | 1 |
| Armure | 24 | 4.2 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Rising Spell Force
Ezreal gains increasing Attack Speed each time he successfully hits a spell, stacking up to 5 times.

- **Portée** : 0
- Valeurs : `AttackSpeedPerStack` 0.1 · `StackDuration` 6 · `MaxStacks` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Mystic Shot
Ezreal fires a damaging bolt of energy which reduces all of his cooldowns slightly if it strikes an enemy unit.

**Infobulle** : Ezreal fires a bolt of energy, dealing {{ damage }} physical damage to the first enemy hit and reducing his Ability Cooldowns by {{ cdrefund }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5.5 / 5.25 / 5 / 4.75 / 4.5 s
- **Coût** : 28 / 31 / 34 / 37 / 40
- **Portée** : 1150
- `Damage` = 20 / 45 / 70 / 95 / 120 + 130% AD + 40% AP
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `CDRefund` 1.5 · `BaseDamageADRatio` 1.3 · `BaseDamageAPRatio` 0.4

### W · Essence Flux
Ezreal fires an orb that sticks to the first champion or objective hit. If Ezreal hits an enemy with the orb, it detonates and deals damage.

**Infobulle** : Ezreal fires a magical orb that sticks to the first champion, structure, or epic jungle monster hit for {{ detonationtimeout }} seconds. If Ezreal hits that target with an Attack or Ability, it detonates, dealing {{ damage }} magic damage. Detonating with an Ability refunds the Mana cost of that Ability plus {{ manareturn }} Mana.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 50
- **Portée** : 1150
- `Damage` = 80 / 135 / 190 / 245 / 300 + 115% bonus AD + 100% AP
- Valeurs : `BaseDamage` 80 / 135 / 190 / 245 / 300 · `ManaReturn` 60 · `DetonationTimeout` 4 · `APRatio` 1

### E · Arcane Shift
Ezreal teleports to a target nearby location and fires a homing bolt which strikes the nearest enemy unit. Prioritizes enemies stuck with Essence Flux.

**Infobulle** : Ezreal teleports then fires a bolt at the nearest enemy, dealing {{ damage }} magic damage. The bolt prioritizes enemies affected by Essence Flux.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 23 / 20 / 17 / 14 s
- **Coût** : 70
- **Portée** : 475
- `Damage` = 80 / 130 / 180 / 230 / 280 + 60% bonus AD + 75% AP
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `MissileRange` 750 · `CherryBonusHaste` 15 · `EAPRatio` 0.75

### R · Trueshot Barrage
Ezreal winds up before firing a powerful barrage of energy that deals massive damage to each unit it passes through (damage is reduced for minions and non-epic monsters).

**Infobulle** : Ezreal fires a massive energy arc that deals {{ damage }} magic damage. Damage to minions and non-epic jungle monsters is reduced to {{ damageminionmonster }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- `Damage` = 350 / 600 / 850 + 110% bonus AD + 120% AP
- `DamageMinionMonster` = 150 / 225 / 300 + 100% bonus AD + 110% AP
- Valeurs : `BaseDamage` 350 / 600 / 850 · `DamageReductionPerHit` 0.1 · `MinimumDamagePercent` 0.3 · `RAPRatio` 1.2 · `BaseDamageMinionMonster` 150 / 225 / 300

## Builds observés (haut niveau)
Source : 757 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 717 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 676 | 94% | 45% |
| 1er objet : [[Essence Reaver]] | 31 | 4% | 55% |
| 1er objet : [[Hextech Gunblade]] | 3 | 0% | 0% |
| Core : [[Trinity Force]] → [[Manamune]] → [[Spear of Shojin]] | 206 | 29% | 57% |
| Core : [[Trinity Force]] → [[Endless Hunger]] → [[Manamune]] | 183 | 26% | 52% |
| Core : [[Trinity Force]] → [[Manamune]] → [[Serylda's Grudge]] | 24 | 3% | 46% |
| Bottes : [[Ionian Boots of Lucidity]] | 489 | 68% | 47% |
| Bottes : [[Gluttonous Greaves]] | 141 | 20% | 50% |
| Bottes : [[Plated Steelcaps]] | 19 | 3% | 47% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 305 | 42% | 45% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 242 | 34% | 43% |
| Sorts : Exhaust + Flash | 348 | 48% | 46% |
| Sorts : Flash + Barrier | 300 | 42% | 44% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 705 | 98% | 46% |
| Compétences : Q>W>E (QEWQQRQWQWWRW) | 5 | 1% | 20% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Haste]] · [[Cut Down]] / [[Cash Back]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health | 187 | 26% | 48% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 72 | 10% | 44% |

**Objets les plus achetés** : [[Trinity Force]] 94% (45% V) · [[Manamune]] 90% (48% V) · [[Spear of Shojin]] 40% (54% V) · [[Endless Hunger]] 36% (55% V) · [[Serylda's Grudge]] 17% (47% V) · [[Lord Dominik's Regards]] 5% (44% V) · [[Essence Reaver]] 4% (55% V) · [[Maw of Malmortius]] 4% (54% V) · [[Frozen Heart]] 3% (65% V) · [[Hextech Gunblade]] 2% (47% V) · [[Mortal Reminder]] 2% (44% V) · [[Horizon Focus]] 2% (33% V)

**Face à (même poste)** : [[Kai'Sa]] 47% (108) · [[Jhin]] 45% (83) · [[Yunara]] 35% (48) · [[Corki]] 52% (40) · [[Zeri]] 32% (31) · [[Kalista]] 43% (30) · [[Lucian]] 59% (27) · [[Sivir]] 40% (25) · [[Xayah]] 30% (23) · [[Caitlyn]] 44% (23)

### Mid : 40 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Gunblade]] | 31 | 78% | 52% |
| 1er objet : [[Trinity Force]] | 6 | 15% | 33% |
| 1er objet : [[Lich Bane]] | 2 | 5% | 50% |
| Core : [[Hextech Gunblade]] → [[Lich Bane]] → [[Stormsurge]] | 4 | 10% | 75% |
| Core : [[Hextech Gunblade]] → [[Manamune]] → [[Lich Bane]] | 3 | 8% | 33% |
| Core : [[Hextech Gunblade]] → [[Lich Bane]] → [[Shadowflame]] | 3 | 8% | 33% |
| Bottes : [[Sorcerer's Shoes]] | 29 | 72% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 15% | 17% |
| Bottes : [[Gluttonous Greaves]] | 2 | 5% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 17 | 42% | 53% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 32% | 54% |
| Sorts : Flash + Ignite | 23 | 57% | 48% |
| Sorts : Flash + Teleport | 9 | 22% | 56% |
| Compétences : E>W>Q (QEWEEREWEWRW) | 15 | 38% | 73% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 13 | 32% | 15% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 5% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Absolute Focus]] · [[Gathering Storm]] · Adaptive Force, Adaptive Force, Health | 2 | 5% | 0% |

**Objets les plus achetés** : [[Hextech Gunblade]] 85% (50% V) · [[Lich Bane]] 50% (50% V) · [[Manamune]] 32% (46% V) · [[Stormsurge]] 25% (60% V) · [[Trinity Force]] 15% (33% V) · [[Rabadon's Deathcap]] 12% (60% V) · [[Shadowflame]] 10% (50% V) · [[Mortal Reminder]] 5% (50% V) · [[Cryptbloom]] 2% (100% V) · [[Serylda's Grudge]] 2% (100% V) · [[Archangel's Staff]] 2% (0% V) · [[Maw of Malmortius]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lich Bane]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 43% V, ×1.9 plus souvent
- [[Manamune]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 33% V, ×1.8 plus souvent

**Face à (même poste)** : [[Locke]] 33% (3) · [[Sylas]] 33% (3) · [[Syndra]] 0% (3)

## Conseils
**Avec :**
- Use Arcane Shift to help line up your other skill shots.
- You can play Ezreal either as a Attack Damage carry or Ability Power carry depending on how you build him.
- You can line up Trueshot Barrage to hit multiple minion waves or even Monsters.

**Contre :**
- Ezreal is a very fragile champion so take the fight to him.
- Ezreal is completely skill shot based, so make sure to keep minions in between you.
- Mystic Shot applies on-hit effects including the Crest of Cinders.
