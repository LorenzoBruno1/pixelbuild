---
type: champion
id: Akali
key: 84
patch: "16.23.1"
classes: [Assassin]
profile: [AP, Assassin]
resource: Energy
attack: 5
defense: 3
magic: 8
difficulty: 7
---
# Akali, the Rogue Assassin

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 726 apparitions : **93% de dégâts magiques**, soins 203/min, contrôle 0.1 s/min, encaisse 1508/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 119 |
| Régén PV | 9 | 0.9 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 23 | 4.7 |
| RM | 37 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 3.2% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Assassin's Mark
Dealing spell damage to a champion creates a ring of energy around them. Exiting that ring empowers Akali's next Attack with bonus range and damage.

- **Portée** : 0
- `EnergyRestore` = ByCharLevelBreakpoints
- `Damage` = ByCharLevelBreakpoints + 60% bonus AD + 55% AP
- `PassiveSpeedBonus` = {4ce08984}
- Valeurs : `PassiveAPRatio` 0.55 · `PassiveBADRatio` 0.6 · `Level1MS` 0.3 · `MSAdditionalBonusAtThreshold` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Five Point Strike
Akali throws out five kunai, dealing damage based on her bonus Attack Damage and Ability Power and slowing.

**Infobulle** : Akali slings kunai in an arc, dealing {{ damage }} magic damage and Slowing enemies at the tip by {{ slowpercentage*100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 110 / 100 / 90 / 80 / 70
- **Portée** : 550
- `Damage` = 45 / 70 / 95 / 120 / 145 + 65% AD + 60% AP
- Valeurs : `BaseDamageNamed` 45 / 70 / 95 / 120 / 145 · `tADRatio` 0.65 · `SlowDuration` 0.5 · `SlowPercentage` 0.5 · `BonusDamageToMinions` 1 · `APRatio` 0.6

### W · Twilight Shroud
Akali drops a cover of smoke and briefly gains Move Speed. While inside the shroud, Akali becomes invisible and unable to be selected by enemy spells and attacks. Attacking or using abilities will briefly reveal her.

**Infobulle** : Akali drops a smoke bomb, unleashing a spreading cover of smoke lasting {{ baseduration }} seconds and granting herself {{ movementspeed }}% Move Speed decaying over {{ movementspeedduration }} seconds.

Akali increases her max Energy by {{ energyrestore }} while the shroud is active. 

While inside the smoke, Akali is Invisible.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Portée** : 350
- `{955fbaa3}` = ByCharLevelBreakpoints
- Valeurs : `MovementSpeed` 30 / 35 / 40 / 45 / 50 · `EnergyRestore` 100 · `BaseDuration` 5 / 5.5 / 6 / 6.5 / 7 · `MaxDuration` 7 / 7.5 / 8 / 8.5 / 9 · `CloudRadius` 140 · `MovementSpeedDuration` 2 · `CherryBonusHaste` 30

### E · Shuriken Flip
Flip backward and fire a shuriken forward, dealing magic damage. The first enemy or smoke cloud hit is marked. Re-cast to dash to the marked target, dealing additional damage.

**Infobulle** : Akali flips backwards as she throws a shuriken, dealing {{ e1damage }} magic damage and marking the first enemy or smoke cloud hit. Akali can Recast this once to dash to the marked target, dealing {{ e2damagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 30
- **Portée** : 825
- `E1Damage` = 70 / 140 / 210 / 280 / 350 + 100% AD + 110% AP
- `E2DamageCalc` = 70 / 140 / 210 / 280 / 350 + 100% AD + 110% AP
- Valeurs : `BaseDamage` 70 / 140 / 210 / 280 / 350 · `SelfKnockbackRange` 400 · `E1PercentageOfTotal` 0.3 · `TotalADRatio` 1 · `TotalAPRatio` 1.1 · `E2PercentageOfTotal` 0.7

### R · Perfect Execution
Akali leaps in a direction, damaging enemies she strikes. Re-cast: Akali dashes in a direction, executing all enemies she strikes.

**Infobulle** : Akali vaults over an enemy champion, dealing {{ cast1damage }} magic damage to all enemies in her path. 

Akali can Recast after {{ cooldownbetweencasts }} seconds to execute a piercing thrust, dashing and dealing {{ cast2damagemin }} to {{ cast2damagemax }} magic damage based on missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Portée** : 675
- `Cast1Damage` = 110 / 220 / 330 + 50% bonus AD + 30% AP
- `Cast2DamageMin` = 70 / 140 / 210 + 30% AP
- Valeurs : `BaseDamage` 110 / 220 / 330 · `R2BaseDamage` 70 / 140 / 210 · `R1ADRatio` 0.5 · `R1APRatio` 0.3 · `R2APRatio` 0.3 · `MaxExecuteThreshold` 0.3 · `CooldownBetweenCasts` 2.5 · `DashDistance` 715

## Builds observés (haut niveau)
Source : 449 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 317 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Gunblade]] | 272 | 86% | 50% |
| 1er objet : [[Hextech Rocketbelt]] | 25 | 8% | 60% |
| 1er objet : [[Stormsurge]] | 15 | 5% | 53% |
| Core : [[Hextech Gunblade]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 64 | 20% | 55% |
| Core : [[Hextech Gunblade]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 20 | 6% | 70% |
| Core : [[Hextech Gunblade]] → [[Void Staff]] → [[Shadowflame]] | 12 | 4% | 42% |
| Bottes : [[Sorcerer's Shoes]] | 232 | 73% | 55% |
| Bottes : [[Mercury's Treads]] | 72 | 23% | 47% |
| Bottes : [[Plated Steelcaps]] | 1 | 0% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 87 | 27% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 80 | 25% | 54% |
| Sorts : Flash + Ignite | 189 | 60% | 52% |
| Sorts : Flash + Teleport | 124 | 39% | 52% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRW) | 316 | 100% | 51% |
| Compétences : Q>W>E (QWEQQRQWQERWWEWR) | 1 | 0% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health Scaling | 38 | 12% | 42% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 20 | 6% | 60% |

**Objets les plus achetés** : [[Hextech Gunblade]] 88% (51% V) · [[Shadowflame]] 68% (52% V) · [[Zhonya's Hourglass]] 31% (57% V) · [[Rabadon's Deathcap]] 15% (51% V) · [[Stormsurge]] 13% (54% V) · [[Hextech Rocketbelt]] 10% (68% V) · [[Void Staff]] 10% (57% V) · [[Banshee's Veil]] 5% (67% V) · [[Liandry's Torment]] 2% (62% V) · [[Riftmaker]] 2% (60% V) · [[Lich Bane]] 1% (100% V) · [[Bloodletter's Curse]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 healers ennemis : Anti-heal, 22 parties, 50% V, ×1.9 plus souvent
- [[Stormsurge]] si ≥ 2 assassins ennemis : vs burst, 25 parties, 52% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 43 parties, 42% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 50% V

**Face à (même poste)** : [[Syndra]] 50% (24) · [[Yone]] 50% (20) · [[Locke]] 63% (19) · [[Twisted Fate]] 53% (15) · [[Yasuo]] 43% (14) · [[Viktor]] 43% (14) · [[Sylas]] 73% (11) · [[Zed]] 46% (11) · [[Ekko]] 60% (10) · [[Ahri]] 0% (9)

### Top : 132 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Gunblade]] | 108 | 82% | 53% |
| 1er objet : [[Liandry's Torment]] | 7 | 5% | 43% |
| 1er objet : [[Stormsurge]] | 6 | 4% | 50% |
| Core : [[Hextech Gunblade]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 22 | 17% | 64% |
| Core : [[Hextech Gunblade]] → [[Void Staff]] → [[Shadowflame]] | 7 | 5% | 57% |
| Core : [[Hextech Gunblade]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 6 | 4% | 33% |
| Bottes : [[Sorcerer's Shoes]] | 104 | 79% | 51% |
| Bottes : [[Mercury's Treads]] | 14 | 11% | 64% |
| Bottes : [[Plated Steelcaps]] | 3 | 2% | 33% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 50 | 38% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 45 | 34% | 58% |
| Sorts : Flash + Ignite | 102 | 77% | 52% |
| Sorts : Flash + Teleport | 19 | 14% | 58% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 132 | 100% | 51% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Nimbus Cloak]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health Scaling | 11 | 8% | 18% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health Scaling | 10 | 8% | 30% |

**Objets les plus achetés** : [[Hextech Gunblade]] 82% (53% V) · [[Shadowflame]] 61% (50% V) · [[Zhonya's Hourglass]] 31% (63% V) · [[Void Staff]] 14% (58% V) · [[Stormsurge]] 13% (76% V) · [[Rabadon's Deathcap]] 9% (50% V) · [[Liandry's Torment]] 8% (60% V) · [[Lich Bane]] 6% (50% V) · [[Hextech Rocketbelt]] 6% (50% V) · [[Riftmaker]] 5% (43% V) · [[Banshee's Veil]] 2% (100% V) · [[Cryptbloom]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 heavy CC ennemis : vs crowd control, 11 parties, 64% V, ×2.2 plus souvent
- [[Stormsurge]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 82% V, ×1.8 plus souvent
- [[Stormsurge]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 60% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 75% V

**Face à (même poste)** : [[Olaf]] 62% (8) · [[Jax]] 33% (6) · [[Ambessa]] 33% (6) · [[Jayce]] 50% (6) · [[Yone]] 67% (6) · [[Irelia]] 60% (5) · [[Gnar]] 50% (4) · [[Cassiopeia]] 50% (4) · [[Garen]] 75% (4) · [[Galio]] 25% (4)

## Conseils
**Avec :**
- Akali excels at killing fragile champions. Let your team initiate and then strike at the people in the back.
- Twilight Shroud offers safety in even the most dangerous situations. Use that time to save up energy for a quick strike later.

**Contre :**
- Akali can still be hit by area effect spells while obscured inside Twilight Shroud. Doing so will briefly reveal her position.
- Akali's Five Point Strike is powerful when used at maximum range and energy. Engage on her when she has low energy to maximize your chance of winning trades.
- Return to base if your Health is low and Akali has her ultimate available.
