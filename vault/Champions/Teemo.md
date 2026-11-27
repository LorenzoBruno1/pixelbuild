---
type: champion
id: Teemo
key: 17
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 5
defense: 3
magic: 7
difficulty: 6
---
# Teemo, the Swift Scout

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 263 apparitions : **83% de dégâts magiques**, soins 146/min, contrôle 1.4 s/min, encaisse 1158/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 615 | 104 |
| Régén PV | 5.5 | 0.65 |
| Mana | 334 | 25 |
| Régén ressource | 9.6 | 0.45 |
| Armure | 24 | 4.5 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.69 | 3.38% |
| Portée | 500 | |
| Vitesse | 330 | |

## Passif · Guerrilla Warfare
If Teemo stands still and takes no actions for a short duration, he becomes Invisible indefinitely. If he's in brush, Teemo can enter and maintain his Invisibility while moving. After leaving Invisibility, Teemo gains the Element of Surprise, increasing his Attack Speed for a few seconds.

- **Portée** : 0
- `BonusAttackSpeed` = ByCharLevelBreakpoints
- Valeurs : `AttackSpeedDuration` 5 · `StealthCooldownDuration` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blinding Dart
Obscures an enemy's vision with a powerful venom, dealing damage to the target unit and blinding it for the duration.

**Infobulle** : Teemo fires a dart, Blinding the target for {{ blindduration }} seconds and dealing {{ calculateddamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 680
- `CalculatedDamage` = 80 / 125 / 170 / 215 / 260 + 70% AP
- `{0f87e4ba}` = 2 / 2.25 / 2.5 / 2.75 / 3
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.7 · `BlindDuration` 2 / 2.25 / 2.5 / 2.75 / 3 · `MissChance` 1 · `MinionMonsterDurationMod` 2

### W · Move Quick
Teemo scampers around, passively increasing his Move Speed until he is struck by an enemy champion or turret. Teemo can sprint to gain bonus Move Speed that isn't stopped by being struck for a short time.

**Infobulle** : Passive: Teemo gains {{ passivemovespeedbonus*100 }}% Move Speed while he hasn't been damaged by a champion or turret in the last {{ passivecooldownondamagetaken }} seconds.

Active: Teemo sprints, gaining {{ activemovespeedbonus*100 }}% Move Speed that is not lost when struck for {{ activemovespeedbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 40
- **Portée** : 20
- Valeurs : `PassiveMoveSpeedBonus` 0.12 / 0.16 / 0.2 / 0.24 / 0.28 · `ActiveMoveSpeedBuffDuration` 3 · `ActiveMoveSpeedBonus` 0.24 / 0.32 / 0.4 / 0.48 / 0.56 · `PassiveCooldownOnDamageTaken` 5

### E · Toxic Shot
Each of Teemo's attacks will poison the target %i:OnHit% On-Hit, dealing damage on impact and each second after for 4 seconds.

**Infobulle** : Passive: Teemo's Attacks apply poison %i:OnHit% On-Hit, dealing an additional {{ impactcalculateddamage }} magic damage plus {{ totaldotdamage }} magic damage over {{ poisonduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 680
- `TickCalculatedDamage` = 6 / 12 / 18 / 24 / 30 + 10% AP + 2.5% bonus AD
- `ImpactCalculatedDamage` = 9 / 23 / 37 / 51 / 65 + 30% AP + 5% bonus AD
- Valeurs : `TickBaseDamage` 6 / 12 / 18 / 24 / 30 · `TickAPRatio` 0.1 · `ImpactBaseDamage` 9 / 23 / 37 / 51 / 65 · `ImpactAPRatio` 0.3 · `PoisonDuration` 4 · `TickFrequency` 1 · `MonsterMod` 1.6 · `TickBonusADRatio` 0.025 · `ImpactBonusADRatio` 0.05

### R · Noxious Trap
Teemo throws an explosive poisonous trap using one of the mushrooms stored in his pack. If an enemy steps on the trap, it will release a poisonous cloud, slowing enemies and damaging them over time. If Teemo throws a mushroom onto another mushroom it will bounce, gaining additional range.

**Infobulle** : Teemo tosses a mushroom trap that detonates when stepped on. The traps Slow by {{ slowamount }}% and deal {{ totaldamage }} magic damage over {{ debuffduration }} seconds. Enemies are revealed for the same duration.

Traps last {{ mushroomduration }} minutes and are stealthed. A mushroom tossed onto another mushroom bounces before landing at its position. This Ability has {{ maxammo }} charges ({{ ammorechargetime }} second refresh).
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Coût** : 75 / 55 / 35
- **Portée** : 600 / 750 / 900
- `TotalDamage` = 200 / 325 / 450 + 50% AP
- Valeurs : `TriggerRadius` 160 · `MaxAmmo` 3 / 4 / 5 · `MaxBounceDistance` 360 / 440 / 550 · `ArmTime` 1 · `MushroomDuration` 5 · `BaseDamage` 200 / 325 / 450 · `SlowAmount` 30 / 40 / 50 · `DebuffDuration` 4 · `APRatioPerTick` 0.5 · `ExplosionRadius` 450 · `MaxTraps` 25000 · `MinTossDistanceBounceThreshold` 220 / 500 / 500 · `VisionRadius` 210

## Builds observés (haut niveau)
Source : 136 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 136 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 117 | 86% | 57% |
| 1er objet : [[Liandry's Torment]] | 7 | 5% | 71% |
| 1er objet : [[Nashor's Tooth]] | 4 | 3% | 25% |
| Core : [[Statikk Shiv]] → [[Malignance]] → [[Liandry's Torment]] | 55 | 40% | 55% |
| Core : [[Liandry's Torment]] → [[Statikk Shiv]] → [[Malignance]] | 2 | 2% | 100% |
| Core : [[Statikk Shiv]] → [[Nashor's Tooth]] → [[Liandry's Torment]] | 2 | 2% | 100% |
| Bottes : [[Boots of Swiftness]] | 53 | 39% | 55% |
| Bottes : [[Plated Steelcaps]] | 38 | 28% | 58% |
| Bottes : [[Sorcerer's Shoes]] | 14 | 10% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 99 | 73% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 11% | 47% |
| Sorts : Flash + Ignite | 131 | 96% | 54% |
| Sorts : Flash + Ghost | 3 | 2% | 67% |
| Compétences : E>Q>W (EQWEEREQEQRQQWWRWW) | 75 | 55% | 59% |
| Compétences : E>W>Q (EQEWEREWEWRWWQQRQQ) | 59 | 43% | 49% |
| Runes : [[Press the Attack]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health | 13 | 10% | 46% |
| Runes : [[Press the Attack]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Health Scaling, Health | 10 | 7% | 60% |

**Objets les plus achetés** : [[Statikk Shiv]] 88% (58% V) · [[Liandry's Torment]] 69% (57% V) · [[Malignance]] 49% (51% V) · [[Cryptbloom]] 11% (73% V) · [[Shadowflame]] 9% (42% V) · [[Nashor's Tooth]] 7% (70% V) · [[Bloodletter's Curse]] 5% (43% V) · [[Rabadon's Deathcap]] 5% (57% V) · [[Zhonya's Hourglass]] 5% (71% V) · [[Dusk and Dawn]] 4% (20% V) · [[Morellonomicon]] 2% (50% V) · [[Randuin's Omen]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 75% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 28 parties, 61% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 54% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 17 parties, 59% V

**Face à (même poste)** : [[Fiora]] 44% (9) · [[Rumble]] 22% (9) · [[K'Sante]] 25% (8) · [[Gangplank]] 71% (7) · [[Ambessa]] 50% (6) · [[Pantheon]] 40% (5) · [[Sion]] 40% (5) · [[Tryndamere]] 60% (5) · [[Darius]] 100% (5) · [[Kennen]] 100% (5)

## Conseils
**Avec :**
- Teemo's mushrooms can be used to farm creep waves very effectively.
- Place your mushrooms at key locations on the map, such as by the Dragon or Baron Nashor, to reveal when your enemies might be attempting to kill them.

**Contre :**
- Teemo's Toxic Shot punishes players who get hit and back out, so stay at a safe range until you're ready to commit.
- It can be valuable to use Oracle's Lens(Trinket) to destroy mushrooms around key locations.
