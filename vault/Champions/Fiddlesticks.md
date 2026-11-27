---
type: champion
id: Fiddlesticks
key: 9
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 9
---
# Fiddlesticks, the Ancient Fear

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 167 apparitions : **98% de dégâts magiques**, soins 471/min, contrôle 1.8 s/min, encaisse 1540/min.
Tags : #AP · #Healer · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 106 |
| Régén PV | 5.5 | 0.6 |
| Mana | 500 | 28 |
| Régén ressource | 8 | 0.8 |
| Armure | 34 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 480 | |
| Vitesse | 335 | |

## Passif · A Harmless Scarecrow
Fiddlesticks' trinket is replaced by scarecrow effigies.

- **Portée** : 0

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Terrify
Fiddlesticks damaging enemies with spells while unseen or targeting an enemy with Terrify's activation strikes a target unit with fear, causing it to flee in terror for a duration.

**Infobulle** : Passive: While unseen and out of combat or impersonating an Effigy, damaging an enemy with an ability Fears them for {{ fearduration }} second(s).

Active: Fear an enemy for {{ fearduration }} second(s) and deal {{ totalpercenthealthdamage }} current Health magic damage. If the target has recently been Feared by Fiddlesticks, instead deal {{ totalpercenthealthdamagefeared }} current Health magic damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14.5 / 14 / 13.5 / 13 s
- **Coût** : 65
- **Portée** : 575
- `TotalPercentHealthDamage` = 0.04 / 0.045 / 0.05 / 0.055 / 0.06 + 0.03% AP
- Valeurs : `MaxHealthDamage` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `FearDuration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `MinimumDamage` 40 / 60 / 80 / 100 / 120

### W · Bountiful Harvest
Fiddlesticks drains health from nearby enemies, dealing bonus execute damage at the end of the duration.

**Infobulle** : Fiddlesticks channels and drains the souls of nearby enemies, dealing {{ draindamagecalc }} magic damage per second for 2 seconds, plus {{ percentfortooltip }}% missing Health magic damage at the end. Fiddlesticks restores {{ vamppercentage }}% of damage as Health.

If Fiddlesticks ends the channel without interruption, the remaining Cooldown is reduced by 60%.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 650
- `DrainDamageCalc` = 60 / 90 / 120 / 150 / 180 + 45% AP
- Valeurs : `DamagePerSecond` 60 / 90 / 120 / 150 / 180 · `TicksPerSecond` 4 · `VampPercentage` 25 / 32.5 / 40 / 47.5 / 55 · `DrainDuration` 2 · `DrainLeashRange` 725 · `PercentMultiplier` 0.12 / 0.145 / 0.17 / 0.195 / 0.22 · `PercentForTooltip` 12 / 14.5 / 17 / 19.5 / 22 · `MonsterDamageMod` 1.35 · `MonsterHealingMod` 0.45 · `MinionDamageMod` 0.5 · `MinionHealingMod` 15 · `MonsterMaxDamage` 400

### E · Reap
Fiddlesticks slashes an area with its scythe, slowing all enemies hit and silencing enemies hit in the center of the slash.

**Infobulle** : Fiddlesticks unleashes dark magic, dealing {{ damage }} magic damage and Slowing by {{ slowamount*-100 }}% for {{ silenceduration }} seconds. Enemies in the center are also Silenced for the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 850
- `Damage` = 70 / 105 / 140 / 175 / 210 + 50% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SlowAmount` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `EmpoweredSlowAmount` -0.5 / -0.55 / -0.6 / -0.65 / -0.7 · `CastRange` 850 · `SilenceDuration` 1.25

### R · Crowstorm
A murder of crows flock wildly around Fiddlesticks, dealing damage per second to all enemy units in the area.

**Infobulle** : Fiddlesticks channels for {{ channeltime }} seconds, then teleports and unleashes a murder of crows, dealing {{ totaldamage }} magic damage over {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 110 / 80 s
- **Coût** : 100
- **Portée** : 800
- `DamageDone` = 150 / 250 / 350 + 50% AP
- `APRatioFullDuration` = 50% AP
- `APRatioTick` = 50% AP
- `{d0d3db7f}` = 150 / 250 / 350 + 50% AP
- Valeurs : `DamagePerSecond` 150 / 250 / 350 · `APRatio` 0.5 · `Duration` 5 · `ChannelTime` 1.5

## Builds observés (haut niveau)
Source : 100 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 85 parties · 59% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 36 | 42% | 61% |
| 1er objet : [[Stormsurge]] | 20 | 24% | 50% |
| 1er objet : [[Malignance]] | 14 | 16% | 43% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 9 | 11% | 78% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 7 | 8% | 57% |
| Core : [[Hextech Rocketbelt]] → [[Malignance]] → [[Zhonya's Hourglass]] | 4 | 5% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 82 | 96% | 57% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 2% | 100% |
| Départ : [[Gustwalker Hatchling]] | 64 | 75% | 62% |
| Départ : [[Scorchclaw Pup]] | 13 | 15% | 54% |
| Sorts : Flash + Smite | 85 | 100% | 59% |
| Compétences : W>Q>E (WEWQWRWQWQRQQEEREE) | 83 | 98% | 59% |
| Compétences : W>E>Q (WQEWWRWEWERQEQ) | 1 | 1% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Absolute Focus]] · Adaptive Force, Adaptive Force, Health | 25 | 29% | 64% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Axiom Arcanist]] · [[Absolute Focus]] · Adaptive Force, Adaptive Force, Health Scaling | 17 | 20% | 53% |

**Objets les plus achetés** : [[Zhonya's Hourglass]] 51% (65% V) · [[Shadowflame]] 49% (67% V) · [[Hextech Rocketbelt]] 45% (63% V) · [[Malignance]] 25% (38% V) · [[Stormsurge]] 25% (52% V) · [[Void Staff]] 21% (72% V) · [[Liandry's Torment]] 11% (89% V) · [[Banshee's Veil]] 8% (71% V) · [[Cryptbloom]] 7% (83% V) · [[Rabadon's Deathcap]] 6% (60% V) · [[Abyssal Mask]] 1% (100% V) · [[Bloodletter's Curse]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 100% V, ×14.7 plus souvent, **acheté en 1er**
- [[Void Staff]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 69% V, ×2.8 plus souvent
- [[Stormsurge]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 50% V, ×2.1 plus souvent, **acheté en 1er**
- [[Malignance]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 33% V, ×1.6 plus souvent, **acheté en 1er**
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 69% V, ×1.6 plus souvent
- [[Void Staff]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 80% V, ×1.5 plus souvent

**Face à (même poste)** : [[Zyra]] 50% (6) · [[Jarvan IV]] 67% (6) · [[Naafiri]] 50% (4) · [[Viego]] 50% (4) · [[Zac]] 25% (4) · [[Lee Sin]] 75% (4) · [[Cho'Gath]] 33% (3) · [[Kha'Zix]] 100% (3) · [[Talon]] 67% (3) · [[Qiyana]] 67% (3)

### Support : 15 parties · 33% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 6 | 40% | 50% |
| 1er objet : [[Dead Man's Plate]] | 3 | 20% | 33% |
| 1er objet : [[Hextech Rocketbelt]] | 2 | 13% | 50% |
| Core : [[Locket of the Iron Solari]] → [[Zhonya's Hourglass]] → [[Dead Man's Plate]] | 1 | 7% | 0% |
| Core : [[Shurelya's Battlesong]] → [[Banshee's Veil]] → [[Zhonya's Hourglass]] | 1 | 7% | 0% |
| Bottes : [[Boots of Swiftness]] | 7 | 47% | 29% |
| Bottes : [[Sorcerer's Shoes]] | 3 | 20% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 13% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] | 13 | 87% | 23% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Health Potion]] | 1 | 7% | 100% |
| Sorts : Flash + Heal | 8 | 53% | 38% |
| Sorts : Flash + Ignite | 6 | 40% | 33% |
| Compétences : Q>W>E (EQWQQRQWQWR) | 8 | 53% | 25% |
| Compétences : Q>E>W (EQWQQRQEQWREE) | 2 | 13% | 0% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 20% | 0% |
| Runes : [[Arcane Comet]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Grisly Mementos]] · [[Relentless Hunter]] · Ability Haste, Move Speed, Health | 2 | 13% | 50% |

**Objets les plus achetés** : [[Malignance]] 47% (43% V) · [[Dead Man's Plate]] 27% (25% V) · [[Zhonya's Hourglass]] 27% (25% V) · [[Hextech Rocketbelt]] 20% (33% V) · [[Bandlepipes]] 7% (0% V) · [[Locket of the Iron Solari]] 7% (0% V) · [[Cryptbloom]] 7% (0% V) · [[Void Staff]] 7% (0% V) · [[Zeke's Convergence]] 7% (0% V) · [[Knight's Vow]] 7% (0% V) · [[Liandry's Torment]] 7% (100% V) · [[Shurelya's Battlesong]] 7% (0% V)

**Face à (même poste)** : [[Janna]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
