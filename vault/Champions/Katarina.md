---
type: champion
id: Katarina
key: 55
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: None
attack: 4
defense: 3
magic: 9
difficulty: 8
---
# Katarina, the Sinister Blade

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 351 apparitions : **74% de dégâts magiques**, soins 185/min, contrôle 0.1 s/min, encaisse 1505/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 672 | 108 |
| Régén PV | 7.5 | 0.7 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.7 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 2.74% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Voracity
Whenever an enemy champion dies that Katarina has damaged recently, her remaining ability cooldowns are dramatically reduced.

If Katarina picks up a Dagger, she uses it to slash through all nearby enemies, dealing magic damage.

- **Portée** : 340
- `TotalDamage` = ByCharLevelFormula + 60% bonus AD + StatBySubPart
- `{e1ba6b0f}` = ByCharLevelBreakpoints
- Valeurs : `ResetWindow` 3 · `ResetCDR` 15 · `DaggerRadius` 340 · `DaggerDuration` 4 · `BonusADRatio` 0.6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bouncing Blade
Katarina throws a Dagger at the target that then bounces to nearby enemies before ricocheting onto the ground.

**Infobulle** : Katarina throws a Dagger, dealing {{ totaldamage }} magic damage to the target and {{ maxbounces }} nearby enemies. The Dagger then ricochets onto the ground behind the primary target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 625
- `TotalDamage` = 80 / 115 / 150 / 185 / 220 + 40% AP
- Valeurs : `BaseDamage` 80 / 115 / 150 / 185 / 220 · `BounceOffset` 350 · `BounceRadius` 450 · `MaxBounces` 2 · `QAPRatio` 0.4

### W · Preparation
Katarina gains a burst of Move Speed, tossing a Dagger into the air directly above herself.

**Infobulle** : Katarina tosses a Dagger into the air and gains {{ movespeedamount }}% Move Speed decaying over {{ movespeedduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- Valeurs : `MovespeedDuration` 1.25 · `MovespeedAmount` 50 / 60 / 70 / 80 / 90

### E · Shunpo
Katarina blinks to the target, striking it if its an enemy, or striking the nearest enemy otherwise.

**Infobulle** : Katarina blinks in the wink of an eye to the target ally, enemy, or Dagger. If it is an enemy, Katarina strikes for {{ totaldamage }} magic damage - otherwise she strikes the nearest enemy in range.

Picking up a Dagger will reduce this Ability's Cooldown by {{ daggercooldownreduction }} seconds ({{ tooltipdaggerreduction }}). Katarina can blink to any location near the target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 725
- `TotalDamage` = 20 / 30 / 40 / 50 / 60 + 25% AP + 40% AD
- `{016cd4b3}` = ByCharLevelBreakpoints
- `TooltipDaggerReduction` = ByCharLevelBreakpoints
- Valeurs : `BaseDamage` 20 / 30 / 40 / 50 / 60 · `DataCooldown` 12 / 11 / 10 / 9 / 8 · `EADRatio` 0.4 · `EAPRatio` 0.25

### R · Death Lotus
Katarina becomes a flurry of blades, dealing massive magic damage while she channels to the 3 nearest enemy champions.

**Infobulle** : Katarina becomes a flurry of blades, rapidly attacking the three nearest enemy champions with a flurry of knives. Each knife deals {{ damagecalc }} magic damage and {{ addamagecalc }} physical damage, and applies {{ grievousamount*100 }}% Grievous Wounds for {{ grievousduration }} seconds.

Total over {{ duration }} seconds to each enemy: {{ totaldamagecalc }} magic damage and {{ totaladdamagecalc }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 75 / 60 / 45 s
- **Portée** : 550
- `DamageCalc` = 25 / 37.5 / 50 + 19% AP
- `ADDamageCalc` = StatBySubPart
- Valeurs : `DamagePerTick` 25 / 37.5 / 50 · `TicksPerSecond` 6 · `Duration` 2.5 · `GrievousDuration` 3 · `GrievousAmount` 0.4 · `OnHitRatio` 0.25 / 0.3 / 0.35 · `RAPRatio` 0.19

## Builds observés (haut niveau)
Source : 222 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 165 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 81 | 49% | 54% |
| 1er objet : [[Kraken Slayer]] | 55 | 33% | 42% |
| 1er objet : [[Hextech Gunblade]] | 10 | 6% | 50% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 32 | 19% | 59% |
| Core : [[Kraken Slayer]] → [[Terminus]] → [[Death's Dance]] | 13 | 8% | 69% |
| Core : [[Kraken Slayer]] → [[Blade of The Ruined King]] → [[Terminus]] | 12 | 7% | 42% |
| Bottes : [[Sorcerer's Shoes]] | 91 | 55% | 54% |
| Bottes : [[Mercury's Treads]] | 28 | 17% | 46% |
| Bottes : [[Plated Steelcaps]] | 15 | 9% | 47% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 36 | 22% | 42% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] + [[Stealth Ward]] | 22 | 13% | 46% |
| Sorts : Flash + Ignite | 146 | 88% | 49% |
| Sorts : Flash + Teleport | 13 | 8% | 23% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 133 | 81% | 51% |
| Compétences : E>Q>W (QEWQQREEEERQQWWRWW) | 32 | 19% | 31% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Triumph]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health | 16 | 10% | 31% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Coup de Grace]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health Scaling | 16 | 10% | 62% |

**Objets les plus achetés** : [[Lich Bane]] 51% (55% V) · [[Shadowflame]] 51% (52% V) · [[Kraken Slayer]] 36% (39% V) · [[Zhonya's Hourglass]] 25% (54% V) · [[Terminus]] 24% (50% V) · [[Blade of The Ruined King]] 16% (31% V) · [[Rabadon's Deathcap]] 12% (45% V) · [[Death's Dance]] 12% (60% V) · [[Nashor's Tooth]] 8% (36% V) · [[Hextech Gunblade]] 7% (50% V) · [[Void Staff]] 7% (36% V) · [[Stormsurge]] 6% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 62% V, ×3.4 plus souvent
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 60% V, ×2.9 plus souvent
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 25% V, ×1.7 plus souvent

**Face à (même poste)** : [[Syndra]] 46% (11) · [[Zed]] 62% (8) · [[Ekko]] 57% (7) · [[Yone]] 43% (7) · [[Locke]] 50% (6) · [[Akali]] 33% (6) · [[Akshan]] 40% (5) · [[Zoe]] 60% (5) · [[Orianna]] 80% (5) · [[Fizz]] 40% (5)

### ADC : 46 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 36 | 78% | 50% |
| 1er objet : [[Stridebreaker]] | 7 | 15% | 57% |
| 1er objet : [[Lich Bane]] | 2 | 4% | 50% |
| Core : [[Kraken Slayer]] → [[Terminus]] → [[Death's Dance]] | 10 | 22% | 60% |
| Core : [[Kraken Slayer]] → [[Blade of The Ruined King]] → [[Terminus]] | 9 | 20% | 67% |
| Core : [[Stridebreaker]] → [[Experimental Hexplate]] → [[Kraken Slayer]] | 4 | 9% | 75% |
| Bottes : [[Plated Steelcaps]] | 15 | 33% | 60% |
| Bottes : [[Gluttonous Greaves]] | 13 | 28% | 38% |
| Bottes : [[Mercury's Treads]] | 5 | 11% | 40% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 17 | 37% | 71% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 20% | 56% |
| Sorts : Flash + Barrier | 16 | 35% | 44% |
| Sorts : Flash + Ignite | 13 | 28% | 69% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 24 | 52% | 46% |
| Compétences : E>Q>W (QEWQQREEEEQRQWWW) | 20 | 44% | 65% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cash Back]] · [[Triple Tonic]] · Adaptive Force, Adaptive Force, Health | 7 | 15% | 43% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cash Back]] · [[Biscuit Delivery]] · Adaptive Force, Adaptive Force, Health | 5 | 11% | 60% |

**Objets les plus achetés** : [[Kraken Slayer]] 91% (52% V) · [[Terminus]] 67% (52% V) · [[Death's Dance]] 35% (69% V) · [[Blade of The Ruined King]] 30% (57% V) · [[Experimental Hexplate]] 30% (57% V) · [[Stridebreaker]] 22% (50% V) · [[Jak'Sho, The Protean]] 13% (67% V) · [[Lich Bane]] 6% (67% V) · [[Shadowflame]] 6% (67% V) · [[Kaenic Rookern]] 2% (100% V) · [[Zhonya's Hourglass]] 2% (0% V) · [[Nashor's Tooth]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 55% V, ×2.1 plus souvent
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 73% V, ×1.8 plus souvent
- [[Experimental Hexplate]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 56% V, ×1.5 plus souvent
- [[Blade of The Ruined King]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 67% V, ×1.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 69% V
- [[Gluttonous Greaves]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V

**Face à (même poste)** : [[Kai'Sa]] 33% (9) · [[Ezreal]] 75% (4) · [[Xayah]] 33% (3) · [[Yunara]] 67% (3) · [[Yasuo]] 33% (3)

### Top : 11 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 3 | 27% | 67% |
| 1er objet : [[Hextech Gunblade]] | 2 | 18% | 50% |
| 1er objet : [[Lich Bane]] | 2 | 18% | 50% |
| Core : [[Kraken Slayer]] → [[Terminus]] → [[Death's Dance]] | 2 | 18% | 50% |
| Core : [[Stridebreaker]] → [[Terminus]] → [[Kraken Slayer]] | 1 | 9% | 100% |
| Core : [[Kraken Slayer]] → [[Blade of The Ruined King]] → [[Terminus]] | 1 | 9% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 4 | 36% | 25% |
| Bottes : [[Gluttonous Greaves]] | 3 | 27% | 67% |
| Bottes : [[Plated Steelcaps]] | 2 | 18% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 3 | 27% | 100% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] + [[Stealth Ward]] | 2 | 18% | 50% |
| Sorts : Flash + Ignite | 8 | 73% | 50% |
| Sorts : Exhaust + Flash | 1 | 9% | 100% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 8 | 73% | 25% |
| Compétences : E>Q>W (QEWQQREEEERQQWWR) | 3 | 27% | 100% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 2 | 18% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Triumph]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health Scaling | 1 | 9% | 0% |

**Objets les plus achetés** : [[Kraken Slayer]] 36% (75% V) · [[Terminus]] 36% (75% V) · [[Nashor's Tooth]] 36% (25% V) · [[Shadowflame]] 36% (25% V) · [[Rabadon's Deathcap]] 27% (33% V) · [[Titanic Hydra]] 18% (50% V) · [[Hextech Gunblade]] 18% (50% V) · [[Death's Dance]] 18% (50% V) · [[Lich Bane]] 18% (50% V) · [[Void Staff]] 18% (50% V) · [[Stridebreaker]] 9% (100% V) · [[Blade of The Ruined King]] 9% (100% V)

**Face à (même poste)** : [[Renekton]] 0% (3)

## Conseils
**Avec :**
- Picking up Daggers will significantly reduce Shunpo's cooldown.
- Try waiting until the other team is distracted with fighting your team, and use Shunpo to teleport into the fray and unleash a devastating Death Lotus.
- Using Shunpo on an allied Champion, Dagger, or minion can be a great escape tactic.

**Contre :**
- Katarina's abilities deal magic damage, so even if she's building Attack Damage items, get magic resistance to counter her.
- Try to save a disable for when Katarina uses her Death Lotus.
