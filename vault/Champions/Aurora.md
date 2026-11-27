---
type: champion
id: Aurora
key: 893
patch: "16.23.1"
classes: [Mage, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 4
magic: 8
difficulty: 5
---
# Aurora, the Witch Between Worlds

Classes : [[Mage]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 321 apparitions : **93% de dégâts magiques**, soins 165/min, contrôle 0.3 s/min, encaisse 1127/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 607 | 110 |
| Régén PV | 6 | 0.55 |
| Mana | 475 | 30 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4.5 |
| RM | 32 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.668 | 2% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Spirit Abjuration
Aurora's spells and attacks exorcise spirits from the enemies she damages. Exorcised spirits follow Aurora around and heal her.

- **Portée** : 0
- `ProcDamage` = 0.01 + 0.027% AP
- `MoveSpeedCalc` = ByCharLevelBreakpoints + 0.03% AP
- `HealCalc` = 3→20 (niv. 1→18) + 2% AP
- `{394d1781}` = ByCharLevelBreakpoints + 90
- `BonusMSCalc` = 0.02 + 0.015% AP
- `CooldownDuration` = 5→5 (niv. 1→18)
- `{406b6e3e}` = StatBySubPart
- Valeurs : `DebuffDuration` 4 · `SpiritModeDuration` 4 · `BaseHPDamage` 0.01 · `MonsterMaxDamage` 90 · `MSIncrease` 5 · `BonusMsIncrease` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Twofold Hex
Aurora sends out a missile that curses any enemies it hits. She can then recast the ability to draw active curses back toward herself, damaging foes who are hit along the way.

**Infobulle** : Fire cursed energy in a direction, dealing {{ damage }} magic damage to enemies and cursing them for {{ markduration }} seconds.

Recast: End the curse, drawing back part of the enemy's spirit to Aurora, dealing up to {{ q2damagemax }} magic damage to enemies passed through based on their missing Health. Damage beyond the first hit is reduced to 20%.

If the duration runs out, Aurora will automatically Recast the Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 60
- **Portée** : 900
- `Damage` = 45 / 70 / 95 / 120 / 145 + 40% AP
- `{f7c018c7}` = 45 / 70 / 95 / 120 / 145 + 40% AP
- `Q2DamageMax` = 45 / 70 / 95 / 120 / 145 + 40% AP
- Valeurs : `BaseDamage` 45 / 70 / 95 / 120 / 145 · `DamageReduction` 0.2 · `Q2BaseDamage` 45 / 70 / 95 / 120 / 145 · `MarkDuration` 3.5 · `MinionDamageReduction` 0.1 · `MissingHealthPercentMod` 0.5 · `Q2MinionMod` 0.4

### W · Across the Veil
Aurora leaps in a direction of her choosing, entering the spirit realm upon landing, becoming invisible, and gaining Move Speed for a short duration of time.

**Infobulle** : Hop in a direction. Upon landing, enter the spirit realm, becoming Invisible for {{ invisduration }} seconds and entering Realm Hopper, gaining {{ movespeedbonus }}% Move Speed.

Scoring a takedown on an enemy champion resets this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 80
- **Portée** : 700
- Valeurs : `InvisDuration` 1 / 1.15 / 1.3 / 1.45 / 1.6 · `DashBonusSpeed` 350 · `JumpDistance` 300 · `WallCheatDistance` 450 · `MoveSpeedBonus` 20 / 25 / 30 / 35 / 40

### E · The Weirding
Aurora converges the realms, sending out a blast of spirit magic that damages and slows enemies before Aurora hops backward to safety.

**Infobulle** : Converge the realms, sending out a blast of spirit magic dealing {{ damagecalc }} magic damage to enemies in the area and Slowing them by {{ slowpercent*-100 }}% decaying over {{ slowduration }} second.

Aurora hops backwards a short distance after casting.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 80
- **Portée** : 825
- `DamageCalc` = 80 / 120 / 160 / 200 / 240 + 70% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowPercent` -0.8 · `SelfKnockBackDistance` 250 · `AoELength` 825 · `AoEWidth` 175 · `SlowDecay` 0.85 · `SlowDuration` 1

### R · Between Worlds
Aurora leaps in a direction of her choosing, releasing a shockwave that damages and slows any enemies it hits. Afterward, she creates an area that slows enemies within it and allows Aurora to teleport from one side of the area to the other.

**Infobulle** : Leap in a direction. Upon landing, Aurora converges the realms, sending out a pulse of spirit energy that deals {{ damagecalc }} magic damage and Slows enemies hit by {{ slowpercent*-100 }}% for 2 seconds.

The area of convergence stays active for {{ areaduration }} seconds, granting Aurora Realm Hopper for {{ areaduration }} seconds, allowing her to jump from one edge of the area to another.

Enemies attempting to enter or leave the area are Slowed by {{ exitslowpercent*-100 }}% for {{ stunduration }} seconds.

Aurora can Recast this Ability to end the effect early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 250
- `DamageCalc` = 175 / 275 / 375 + 70% AP
- Valeurs : `BaseDamage` 175 / 275 / 375 · `SlowPercent` -0.3 · `ExitBaseDamage` 50 / 100 / 150 · `ExitSlowPercent` -0.5 · `AreaDuration` 3 / 3.5 / 4 · `AoESize` 700 · `StunDuration` 1.5 / 1.75 / 2 · `MSMultiplier` 2 · `JumpMaxDistance` 250 · `JumpMinDistance` 25

## Builds observés (haut niveau)
Source : 232 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 172 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 109 | 63% | 50% |
| 1er objet : [[Luden's Echo]] | 30 | 17% | 53% |
| 1er objet : [[Blackfire Torch]] | 17 | 10% | 47% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 31 | 18% | 55% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 7 | 4% | 86% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Shadowflame]] | 6 | 4% | 17% |
| Bottes : [[Sorcerer's Shoes]] | 152 | 88% | 49% |
| Bottes : [[Mercury's Treads]] | 11 | 6% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 2% | 25% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 94 | 55% | 48% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 71 | 41% | 45% |
| Sorts : Flash + Teleport | 96 | 56% | 48% |
| Sorts : Flash + Ignite | 73 | 42% | 45% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 169 | 98% | 47% |
| Compétences : E>Q>W (EQEWEREQEQRQQW) | 3 | 2% | 33% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 29 | 17% | 48% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 19 | 11% | 63% |

**Objets les plus achetés** : [[Stormsurge]] 72% (50% V) · [[Shadowflame]] 69% (52% V) · [[Rabadon's Deathcap]] 37% (58% V) · [[Luden's Echo]] 18% (52% V) · [[Horizon Focus]] 13% (64% V) · [[Zhonya's Hourglass]] 11% (53% V) · [[Blackfire Torch]] 10% (47% V) · [[Void Staff]] 10% (41% V) · [[Cryptbloom]] 5% (50% V) · [[Hextech Rocketbelt]] 5% (38% V) · [[Malignance]] 4% (14% V) · [[Liandry's Torment]] 2% (25% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 57% V, ×4.1 plus souvent, **acheté en 1er**
- [[Luden's Echo]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 50% V, ×1.9 plus souvent, **acheté en 1er**
- [[Horizon Focus]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 64% V, ×1.8 plus souvent

**Face à (même poste)** : [[Ekko]] 40% (10) · [[Ahri]] 44% (9) · [[Syndra]] 67% (9) · [[Sylas]] 44% (9) · [[Akali]] 62% (8) · [[Yone]] 25% (8) · [[Viktor]] 38% (8) · [[Orianna]] 25% (8) · [[Locke]] 71% (7) · [[Fizz]] 67% (6)

### Top : 45 parties · 33% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 25 | 56% | 40% |
| 1er objet : [[Luden's Echo]] | 7 | 16% | 14% |
| 1er objet : [[Liandry's Torment]] | 7 | 16% | 29% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 8 | 18% | 50% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 3 | 7% | 33% |
| Core : [[Luden's Echo]] → [[Shadowflame]] → [[Stormsurge]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 33 | 73% | 30% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 9% | 50% |
| Bottes : [[Mercury's Treads]] | 3 | 7% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 23 | 51% | 30% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 22 | 49% | 36% |
| Sorts : Flash + Teleport | 23 | 51% | 35% |
| Sorts : Flash + Ignite | 20 | 44% | 35% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 45 | 100% | 33% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 11 | 24% | 18% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 9% | 25% |

**Objets les plus achetés** : [[Stormsurge]] 62% (39% V) · [[Shadowflame]] 53% (38% V) · [[Rabadon's Deathcap]] 22% (40% V) · [[Void Staff]] 22% (30% V) · [[Liandry's Torment]] 20% (33% V) · [[Luden's Echo]] 16% (14% V) · [[Zhonya's Hourglass]] 16% (29% V) · [[Bloodletter's Curse]] 11% (40% V) · [[Hextech Rocketbelt]] 9% (50% V) · [[Blackfire Torch]] 9% (50% V) · [[Banshee's Veil]] 7% (33% V) · [[Cryptbloom]] 2% (0% V)

**Face à (même poste)** : [[Renekton]] 67% (3) · [[Mordekaiser]] 0% (3)

### ADC : 15 parties · 67% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 11 | 73% | 55% |
| 1er objet : [[Luden's Echo]] | 3 | 20% | 100% |
| 1er objet : [[Blackfire Torch]] | 1 | 7% | 100% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 2 | 13% | 100% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Shadowflame]] | 2 | 13% | 50% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 2 | 13% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 14 | 93% | 64% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 7% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 7 | 47% | 71% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 27% | 50% |
| Sorts : Flash + Teleport | 7 | 47% | 71% |
| Sorts : Exhaust + Flash | 4 | 27% | 75% |
| Compétences : Q>E>W (QEQWQRQEQEREEWW) | 15 | 100% | 67% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 4 | 27% | 75% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 2 | 13% | 50% |

**Objets les plus achetés** : [[Stormsurge]] 73% (55% V) · [[Shadowflame]] 67% (60% V) · [[Rabadon's Deathcap]] 67% (60% V) · [[Void Staff]] 27% (50% V) · [[Luden's Echo]] 20% (100% V) · [[Horizon Focus]] 20% (67% V) · [[Cryptbloom]] 7% (100% V) · [[Liandry's Torment]] 7% (0% V) · [[Zhonya's Hourglass]] 7% (100% V) · [[Blackfire Torch]] 7% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Stormsurge]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 56% V, ×2.2 plus souvent, **acheté en 1er**

## Conseils
**Avec :**
-

**Contre :**
-
