---
type: champion
id: MasterYi
key: 11
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 10
defense: 4
magic: 2
difficulty: 4
---
# Master Yi, the Wuju Bladesman

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 264 apparitions : **3% de dégâts magiques**, soins 329/min, contrôle 0.2 s/min, encaisse 1643/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 105 |
| Régén PV | 7.5 | 0.65 |
| Mana | 251 | 42 |
| Régén ressource | 7.25 | 0.45 |
| Armure | 33 | 5 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.679 | 2.5% |
| Portée | 175 | |
| Vitesse | 355 | |

## Passif · Double Strike
Every few consecutive basic attack, Master Yi strikes twice.

- **Portée** : 0
- `TotalDamage` = 50% AD
- Valeurs : `StackDuration` 4 · `AttackCount` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Alpha Strike
Master Yi teleports across the battlefield with blinding speed, dealing physical damage to multiple units in his path, while simultaneously becoming untargetable. Alpha Strike can critically strike and deals bonus physical damage to monsters. Basic attacks reduce Alpha Strike's cooldown.

**Infobulle** : Master Yi becomes Untargetable and teleports to rapidly strike enemies near his target, dealing {{ totaldamage }} physical damage to all enemies hit after {{ alphastrikebounces }} hits. 

This Ability can strike the same enemy repeatedly if there are no other targets, dealing {{ subsequenthitmultiplier*100 }}% damage for subsequent hits ({{ subesquentdamage }}), for a maximum single target total of {{ singletotaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19.5 / 19 / 18.5 / 18 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 600
- `TotalDamage` = 20 / 40 / 60 / 80 / 100 + 60% AD
- `SubesquentDamage` = SumOfSubParts
- `SingleCritTotalDamage` = ProductOfSubParts
- Valeurs : `SubsequentHitMultiplier` 0.25 · `BaseDamage` 20 / 40 / 60 / 80 / 100 · `BonusMonsterDamage` 60 / 85 / 110 / 135 / 160 · `AttackDamageRatio` 0.6 · `BonusCritDamageRatio` 1 · `BasicAttackCDR` 1 · `AlphaStrikeBounces` 4 · `BaseOnHitMultiplier` 0.75

### W · Meditate
Master Yi rejuvenates his body by focus of mind, restoring Health and taking reduced damage for a short time. In addition, Master Yi will gain stacks of Double Strike and pause the remaining duration on Wuju Style and Highlander for each second he channels.

**Infobulle** : Master Yi channels, restoring {{ totalheal }} Health over {{ healduration }} seconds. This healing is increased by up to {{ maxmissinghealthpercent*100 }}% based on Master Yi's missing Health.

While channeling and for {{ drlinger }} seconds afterwards, he takes {{ initialdr }} reduced damage, decreased to {{ damagereduction*100 }}% after the first {{ initialextradrduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Coût** : 40
- **Portée** : 20
- `TotalHeal` = 120 / 200 / 280 / 360 / 440 + 100% AP
- `InitialDR` = SumOfSubParts
- Valeurs : `BaseHeal` 120 / 200 / 280 / 360 / 440 · `HealDuration` 4 · `MaxMissingHealthPercent` 1 · `TickFrequency` 0.5 · `DamageReduction` 0.45 / 0.475 / 0.5 / 0.525 / 0.55 · `DamageReductionTowerMod` 0.5 · `BaseManaCost` 40 · `PercentManaCostPerSecond` 0.06 · `InitialExtraDR` 0.25 / 0.225 / 0.2 / 0.175 / 0.15 · `InitialExtraDRDuration` 0.5 · `DRLinger` 0.5

### E · Wuju Style
Grants bonus true damage on basic attacks.

**Infobulle** : Master Yi's Attacks deal an additional {{ totaldamage }} true damage for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Portée** : 20
- `TotalDamage` = 20 / 25 / 30 / 35 / 40 + 35% bonus AD
- Valeurs : `BaseDamage` 20 / 25 / 30 / 35 / 40 · `ADRatio` 0.35 · `Duration` 5 · `LegacySwordVFXDuration` 3

### R · Highlander
Master Yi moves with unparalleled agility, temporarily increasing his Move Speed and Attack Speed as well as making him immune to all slowing effects. While active, Champion kills or assists extend Highlander's duration. Passively reduces cooldown for his other abilities on a kill or assist.

**Infobulle** : Passive: Champion takedowns reduce the remaining Cooldown of Master Yi's basic Abilities by {{ rcooldownrefund*100 }}%.

Active: Master Yi enters a trance, gaining {{ rmsbonus }}% Move Speed, {{ rasbonus }}% Attack Speed, and immunity to Slows for {{ rduration }} seconds. Champion takedowns extend the duration of this Ability by {{ rkillassistextension }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 85 s
- **Coût** : 100
- **Portée** : 1
- Valeurs : `RDuration` 7 · `RASBonus` 25 / 45 / 65 · `RMSBonus` 40 / 50 / 60 · `RKillAssistExtension` 7 · `RCooldownRefund` 0.7

## Builds observés (haut niveau)
Source : 151 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 137 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 123 | 90% | 48% |
| 1er objet : [[Yun Tal Wildarrows]] | 4 | 3% | 50% |
| 1er objet : [[The Collector]] | 3 | 2% | 67% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[The Collector]] | 20 | 15% | 50% |
| Core : [[Kraken Slayer]] → [[Guinsoo's Rageblade]] → [[Death's Dance]] | 10 | 7% | 50% |
| Core : [[Kraken Slayer]] → [[Blade of The Ruined King]] → [[Death's Dance]] | 9 | 7% | 56% |
| Bottes : [[Plated Steelcaps]] | 30 | 22% | 53% |
| Bottes : [[Mercury's Treads]] | 25 | 18% | 68% |
| Bottes : [[Berserker's Greaves]] | 24 | 18% | 42% |
| Départ : [[Gustwalker Hatchling]] | 37 | 27% | 43% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 17 | 12% | 41% |
| Sorts : Flash + Smite | 128 | 93% | 49% |
| Sorts : Ghost + Smite | 8 | 6% | 50% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 128 | 93% | 49% |
| Compétences : E>Q>W (QEWEEREQQERQQWWRWW) | 5 | 4% | 40% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 19 | 14% | 58% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Triumph]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health | 9 | 7% | 44% |

**Objets les plus achetés** : [[Kraken Slayer]] 91% (48% V) · [[The Collector]] 37% (47% V) · [[Guinsoo's Rageblade]] 34% (53% V) · [[Death's Dance]] 28% (63% V) · [[Blade of The Ruined King]] 26% (46% V) · [[Lord Dominik's Regards]] 21% (59% V) · [[Immortal Shieldbow]] 11% (67% V) · [[Experimental Hexplate]] 9% (83% V) · [[Terminus]] 7% (70% V) · [[Guardian Angel]] 7% (80% V) · [[Endless Hunger]] 7% (89% V) · [[Infinity Edge]] 6% (62% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Immortal Shieldbow]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 64% V, ×2.4 plus souvent
- [[Guinsoo's Rageblade]] si ≥ 2 tanks ennemis : vs tanks, 31 parties, 58% V, ×1.7 plus souvent
- [[Blade of The Ruined King]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 47% V, ×1.6 plus souvent
- [[Gluttonous Greaves]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 79% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 50% V
- [[Berserker's Greaves]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 38% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 65% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 20 parties, 55% V
- [[Gluttonous Greaves]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 75% V

**Face à (même poste)** : [[Hecarim]] 67% (9) · [[Graves]] 86% (7) · [[Nidalee]] 17% (6) · [[Lee Sin]] 67% (6) · [[Vi]] 33% (6) · [[Talon]] 0% (6) · [[Qiyana]] 67% (6) · [[Kha'Zix]] 80% (5) · [[Kindred]] 40% (5) · [[Naafiri]] 20% (5)

### Top : 14 parties · 43% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 4 | 29% | 25% |
| 1er objet : [[Titanic Hydra]] | 4 | 29% | 50% |
| 1er objet : [[Blade of The Ruined King]] | 3 | 21% | 67% |
| Core : [[Blade of The Ruined King]] → [[Guinsoo's Rageblade]] → [[Kraken Slayer]] | 2 | 14% | 50% |
| Core : [[Titanic Hydra]] → [[Experimental Hexplate]] → [[Maw of Malmortius]] | 2 | 14% | 100% |
| Core : [[Kraken Slayer]] → [[Guinsoo's Rageblade]] → [[Titanic Hydra]] | 1 | 7% | 100% |
| Bottes : [[Plated Steelcaps]] | 4 | 29% | 50% |
| Bottes : [[Mercury's Treads]] | 4 | 29% | 50% |
| Bottes : [[Gluttonous Greaves]] | 2 | 14% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 5 | 36% | 20% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 29% | 75% |
| Sorts : Flash + Ignite | 12 | 86% | 50% |
| Sorts : Exhaust + Ignite | 1 | 7% | 0% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 8 | 57% | 50% |
| Compétences : E>Q>W (QEWEEREQEQRQQWWRWW) | 4 | 29% | 0% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Triumph]] · [[Legend Alacrity]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 14% | 100% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Overgrowth]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 2 | 14% | 100% |

**Objets les plus achetés** : [[Kraken Slayer]] 50% (43% V) · [[Titanic Hydra]] 50% (43% V) · [[Guinsoo's Rageblade]] 36% (40% V) · [[Death's Dance]] 29% (25% V) · [[Blade of The Ruined King]] 21% (67% V) · [[Experimental Hexplate]] 21% (67% V) · [[Terminus]] 14% (0% V) · [[The Collector]] 14% (0% V) · [[Maw of Malmortius]] 14% (100% V) · [[Ravenous Hydra]] 7% (0% V) · [[Serpent's Fang]] 7% (0% V) · [[Infinity Edge]] 7% (0% V)

## Conseils
**Avec :**
- If you're in a lane against ranged players, leveling up Meditate can allow you to stay in the lane longer and gain levels faster than they will.
- Wuju Style is very strong early for last hitting minions.
- Try using Alpha Strike on a minion in front of an enemy champion so you are placed at a safe distance at the end of the spell.

**Contre :**
- Meditate is an effective method of healing damage over time, but Master Yi is susceptible to coordinated team ganks early in the game.
- If Master Yi tries to farm with Alpha Strike, hit him a few times so he has to use mana with Meditate to heal.
- Although Master Yi cannot be slowed while using Highlander, other disables can stop him in his tracks.
