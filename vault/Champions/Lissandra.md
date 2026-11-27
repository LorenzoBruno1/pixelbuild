---
type: champion
id: Lissandra
key: 127
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 5
magic: 8
difficulty: 6
---
# Lissandra, the Ice Witch

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 349 apparitions : **94% de dégâts magiques**, soins 145/min, contrôle 1.7 s/min, encaisse 1231/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 110 |
| Régén PV | 7 | 0.55 |
| Mana | 475 | 30 |
| Régén ressource | 8 | 0.4 |
| Armure | 22 | 4.2 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.656 | 1.5% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Iceborn Subjugation
When an enemy champion dies near Lissandra they become a Frozen Thrall. Frozen Thralls slow nearby enemies and then, after a delay, shatter from the intense cold, dealing magic damage to nearby targets.

- **Portée** : 0
- `TotalDamage` = ByCharLevelBreakpoints + 50% AP
- Valeurs : `MoveSpeedMod` -0.25 · `ExplosionDelay` 4 · `Range` 1350 · `Radius` 450

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ice Shard
Throws a spear of ice that shatters when it hits an enemy, dealing magic damage and slowing Move Speed. Shards pass through the target, dealing the same damage to other enemies hit.

**Infobulle** : Lissandra throws a spear of ice that shatters on the first enemy hit, dealing {{ totaldamage }} magic damage, Slowing them by {{ slowpercentage*-100 }}% for {{ slowduration }} seconds, and also damaging and slowing the enemies behind them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 725
- `TotalDamage` = Damage + 75% AP
- Valeurs : `damage` 80 / 115 / 150 / 185 / 220 · `slowDuration` 1.5 · `slowPercentage` -0.2 / -0.24 / -0.28 / -0.32 / -0.36 · `SlowDuration` 1.5 · `SlowPercentage` -0.2 / -0.24 / -0.28 / -0.32 / -0.36

### W · Ring of Frost
Freezes nearby enemies in ice, dealing magic damage and rooting them.

**Infobulle** : Lissandra creates an ice field, Rooting nearby enemies for {{ snareduration }} seconds and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 40
- **Portée** : 450
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 70% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SnareDuration` 1.25 / 1.35 / 1.45 / 1.55 / 1.65 · `TargetsToHit` 3 · `FreeCastCD` 8

### E · Glacial Path
Lissandra creates an ice claw that deals magic damage. Reactivating this ability transports Lissandra to the claw's current location.

**Infobulle** : Lissandra casts forth an ice claw that deals {{ totaldamage }} magic damage. Lissandra can Recast while the claw travels to teleport to its location.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 21 / 18 / 15 / 12 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 1050
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 60% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210

### R · Frozen Tomb
If cast on an enemy champion, the target is frozen solid, stunning it. If cast on Lissandra, she encases herself in dark ice, healing herself while becoming untargetable and invulnerable. Dark ice then emanates from the target dealing magic damage to enemies and slowing Move Speed.

**Infobulle** : Lissandra encases herself or an enemy champion in ice. Enemies are Stunned for {{ enemycastduration }} seconds. When self cast, Lissandra enters Stasis for {{ selfcastduration }} seconds and restores {{ healamount }} Health, increased by {{ selfcastmissinghpratio }}% for each {{ selfcastmissinghpperabove }}% missing Health.

In either case, dark ice eminates from the target, dealing {{ calculateddamage }} magic damage. The ice persists for {{ slowduration }} seconds, Slowing enemies by {{ slowamount*-100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 550
- `CalculatedDamage` = 150 / 250 / 350 + 75% AP
- `HealAmount` = 100 / 150 / 200 + 55% AP
- Valeurs : `APRatio` 0.75 · `BaseDamage` 150 / 250 / 350 · `SlowAmount` -0.45 / -0.6 / -0.75 · `SlowDuration` 3 · `EnemyCastDuration` 1.5 · `SelfCastDuration` 2.5 · `SelfCastFlatHeal` 100 / 150 / 200 · `SelfCastMissingHPRatio` 1 · `SelfCastMissingHPPerAbove` 1 · `StartingAoESize` 292 · `PercentMissingHPRatio` 0.55

## Builds observés (haut niveau)
Source : 200 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 178 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 98 | 55% | 60% |
| 1er objet : [[Blackfire Torch]] | 56 | 32% | 52% |
| 1er objet : [[Stormsurge]] | 11 | 6% | 64% |
| Core : [[Malignance]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 23 | 13% | 52% |
| Core : [[Malignance]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 5 | 3% | 60% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 5 | 3% | 60% |
| Bottes : [[Sorcerer's Shoes]] | 96 | 54% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 45 | 25% | 58% |
| Bottes : [[Mercury's Treads]] | 34 | 19% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 88 | 49% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 85 | 48% | 54% |
| Sorts : Flash + Teleport | 120 | 67% | 52% |
| Sorts : Flash + Ignite | 55 | 31% | 60% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 166 | 93% | 54% |
| Compétences : Q>E>W (WQEQQRQEQEEREWWWRW) | 12 | 7% | 50% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 28 | 16% | 46% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 23 | 13% | 56% |

**Objets les plus achetés** : [[Malignance]] 55% (60% V) · [[Shadowflame]] 41% (60% V) · [[Zhonya's Hourglass]] 36% (57% V) · [[Blackfire Torch]] 32% (52% V) · [[Hextech Rocketbelt]] 25% (50% V) · [[Rabadon's Deathcap]] 11% (63% V) · [[Imperial Mandate]] 10% (71% V) · [[Stormsurge]] 9% (69% V) · [[Void Staff]] 5% (67% V) · [[Bloodletter's Curse]] 4% (86% V) · [[Cryptbloom]] 4% (57% V) · [[Luden's Echo]] 3% (20% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 67% V, ×2.1 plus souvent
- [[Hextech Rocketbelt]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 50% V, ×1.6 plus souvent
- [[Malignance]] si ≥ 3 AD ennemis : vs physical damage, 64 parties, 56% V, ×1.5 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 19 parties, 42% V

**Face à (même poste)** : [[Ahri]] 30% (10) · [[Fizz]] 70% (10) · [[Sylas]] 44% (9) · [[Syndra]] 89% (9) · [[Zed]] 62% (8) · [[Yone]] 62% (8) · [[Twisted Fate]] 29% (7) · [[Viktor]] 50% (6) · [[Akali]] 67% (6) · [[Ekko]] 60% (5)

### Top : 22 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 12 | 55% | 33% |
| 1er objet : [[Malignance]] | 5 | 23% | 40% |
| 1er objet : [[Hextech Rocketbelt]] | 5 | 23% | 40% |
| Core : [[Malignance]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 1 | 4% | 0% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 1 | 4% | 0% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Bloodletter's Curse]] | 1 | 4% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 50% | 27% |
| Bottes : [[Sorcerer's Shoes]] | 9 | 41% | 44% |
| Bottes : [[Mercury's Treads]] | 1 | 4% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 12 | 55% | 33% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 9 | 41% | 33% |
| Sorts : Flash + Teleport | 18 | 82% | 39% |
| Sorts : Flash + Ignite | 4 | 18% | 25% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEERE) | 22 | 100% | 36% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 4 | 18% | 75% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Transcendence]] · [[Gathering Storm]] · Ability Haste, Adaptive Force, Health Scaling | 2 | 9% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 55% (33% V) · [[Zhonya's Hourglass]] 50% (36% V) · [[Hextech Rocketbelt]] 32% (57% V) · [[Malignance]] 27% (33% V) · [[Shadowflame]] 18% (0% V) · [[Imperial Mandate]] 14% (67% V) · [[Void Staff]] 14% (67% V) · [[Bloodletter's Curse]] 4% (0% V) · [[Banshee's Veil]] 4% (0% V) · [[Cryptbloom]] 4% (0% V)

## Conseils
**Avec :**
- You can instantly use your ultimate on yourself by pressing the self cast key and the ultimate key at once (alt+R by default).
- Casting Glacial Path and then running in the opposite direction will leave your enemies uncertain which way you will actually go.
- Lissandra's abilities are shorter range than those of many mages. As a result, buying items that offer both ability power and defense, like Zhonya's Hourglass and Banshee's Veil, can be a great choice to help her both survive and deal damage.

**Contre :**
- The best way to stop Lissandra from moving using her Glacial Path is to immobilize her before she reactivates it.
- Lissandra's Ring of Frost has a long cooldown at early ranks; engage her while it's on cooldown.
- Lissandra's Ice Shard only slows the first unit it hits. Approach Lissandra from behind your team's minions to avoid being slowed.
