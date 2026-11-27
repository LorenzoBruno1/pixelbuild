---
type: champion
id: Ziggs
key: 115
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 4
magic: 9
difficulty: 4
---
# Ziggs, the Hexplosives Expert

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 169 apparitions : **96% de dégâts magiques**, soins 65/min, contrôle 0.6 s/min, encaisse 903/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 606 | 106 |
| Régén PV | 6.5 | 0.6 |
| Mana | 480 | 23.5 |
| Régén ressource | 8 | 0.8 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.656 | 2% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Short Fuse
Periodically, Ziggs' next basic attack deals bonus magic damage. This cooldown is reduced whenever Ziggs uses an ability.

- **Cooldown** : 12 s
- **Portée** : 0
- `TotalDamage` = ByCharLevelBreakpoints + 50% AP
- `SpellCdr` = ByCharLevelBreakpoints
- Valeurs : `APRatio` 0.5 · `StructureDamageRatio` 1.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bouncing Bomb
Ziggs throws a bouncing bomb that deals magic damage.

**Infobulle** : Ziggs throws a bouncing bomb that deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `TotalDamage` = 80 / 130 / 180 / 230 / 280 + 60% / 65% / 70% / 75% / 80% AP
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `APRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `MaxRange` 850 · `MaxRangeFirstBounce` 325 · `MaxRangeSecondBounce` 225 · `BombTriggerRange` 180 · `ExplosionRadius` 240 · `BoundingBoxTrigger` 70

### W · Satchel Charge
Ziggs flings an explosive charge that detonates after a delay, or when this ability is activated again. The explosion deals magic damage to enemies, knocking them away. Ziggs is also knocked away, but takes no damage. 

Ziggs can use the Satchel to hexplode vulnerable enemy turrets.

**Infobulle** : Ziggs flings an explosive charge that detonates after {{ bombduration }} seconds, or when this ability is Recast. It deals {{ totaldamage }} magic damage to enemies and Knocks them Back. Ziggs is also knocked away, but takes no damage.

Satchel Charge will automatically destroy towers below {{ turretdestroypercent*100 }}% of their Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 80
- **Portée** : 1000
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 50% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `BombDuration` 4 · `TurretDestroyPercent` 0.25 / 0.275 / 0.3 / 0.325 / 0.35 · `KnockbackSpeed` 600 · `KnockbackGravity` 50 · `KnockbackDistance` 500 · `ExplosionRadius` 325 · `KnockbackDistanceAlly` 775 · `PerceptionBubbleRadius` 400 · `PerceptionBubbleDuration` 6 · `CherryBonusHaste` 30

### E · Hexplosive Minefield
Ziggs scatters proximity mines that detonate on enemy contact, dealing magic damage and slowing. Successive mine detonations on the same target deal reduced damage.

**Infobulle** : Ziggs scatters proximity mines that detonate on enemy contact, dealing {{ totaldamage }} magic damage and Slows by {{ slow*-100 }}% for {{ slowduration }} seconds. Mines last {{ mineduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 900
- `TotalDamage` = 30 / 70 / 110 / 150 / 190 + 25% / 30% / 35% / 40% / 45% AP
- Valeurs : `APRatioPerMine` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `Slow` -0.1 / -0.2 / -0.3 / -0.4 / -0.5 · `DamagePerMine` 30 / 70 / 110 / 150 / 190 · `MineDuration` 10 · `SlowDuration` 1.5 · `SubsequentMineDamageMod` 0.4 · `TriggerRange` 135 · `MinePerceptionBubbleSize` 150

### R · Mega Inferno Bomb
Ziggs deploys his ultimate creation, the Mega Inferno Bomb, hurling it an enormous distance. Enemies in the primary blast zone take more damage than those farther away.

**Infobulle** : Ziggs hurls his ultimate creation, dealing {{ empowereddamage }} magic damage in the center of the blast radius, or {{ blastdamage }} magic damage at the edge.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 95 / 70 s
- **Coût** : 100
- **Portée** : 5000
- `EmpoweredDamage` = 300 / 500 / 700 + 100% AP
- Valeurs : `BaseDamage` 300 / 500 / 700 · `APRatio` 1 · `OuterRingModifier` 0.65 · `MaximumRadius` 525 · `EmpoweredRadius` 250

## Builds observés (haut niveau)
Source : 117 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 97 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 64 | 66% | 47% |
| 1er objet : [[Blackfire Torch]] | 31 | 32% | 45% |
| 1er objet : [[Archangel's Staff]] | 2 | 2% | 50% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 19 | 20% | 58% |
| Core : [[Blackfire Torch]] → [[Horizon Focus]] → [[Shadowflame]] | 5 | 5% | 80% |
| Core : [[Luden's Echo]] → [[Horizon Focus]] → [[Shadowflame]] | 5 | 5% | 20% |
| Bottes : [[Sorcerer's Shoes]] | 82 | 84% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 7 | 7% | 29% |
| Bottes : [[Plated Steelcaps]] | 1 | 1% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 56 | 58% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 38 | 39% | 40% |
| Sorts : Flash + Teleport | 96 | 99% | 47% |
| Sorts : Cleanse + Flash | 1 | 1% | 0% |
| Compétences : Q>E>W (QWEQQRQEQEREE) | 92 | 95% | 48% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 4 | 4% | 25% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 15 | 16% | 33% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 6 | 6% | 67% |

**Objets les plus achetés** : [[Shadowflame]] 75% (45% V) · [[Luden's Echo]] 67% (46% V) · [[Rabadon's Deathcap]] 37% (53% V) · [[Blackfire Torch]] 32% (45% V) · [[Void Staff]] 18% (47% V) · [[Horizon Focus]] 18% (41% V) · [[Zhonya's Hourglass]] 16% (53% V) · [[Liandry's Torment]] 9% (22% V) · [[Cryptbloom]] 8% (25% V) · [[Archangel's Staff]] 8% (75% V) · [[Stormsurge]] 5% (40% V) · [[Morellonomicon]] 4% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 58% V, ×2.8 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 60% V, ×2.2 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 70% V, ×2.0 plus souvent
- [[Blackfire Torch]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 44% V, ×1.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Ezreal]] 23% (13) · [[Kai'Sa]] 40% (10) · [[Jhin]] 50% (8) · [[Kalista]] 71% (7) · [[Yunara]] 83% (6) · [[Zeri]] 67% (6) · [[Draven]] 50% (4) · [[Caitlyn]] 67% (3) · [[Xayah]] 67% (3) · [[Smolder]] 0% (3)

### Mid : 20 parties · 45% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 11 | 55% | 36% |
| 1er objet : [[Blackfire Torch]] | 9 | 45% | 56% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 4 | 20% | 50% |
| Core : [[Blackfire Torch]] → [[Archangel's Staff]] → [[Rabadon's Deathcap]] | 2 | 10% | 100% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 2 | 10% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 17 | 85% | 47% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 10% | 0% |
| Bottes : [[Plated Steelcaps]] | 1 | 5% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 10 | 50% | 40% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 9 | 45% | 56% |
| Sorts : Flash + Teleport | 20 | 100% | 45% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWR) | 20 | 100% | 45% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 15% | 67% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 15% | 100% |

**Objets les plus achetés** : [[Shadowflame]] 65% (46% V) · [[Luden's Echo]] 55% (36% V) · [[Blackfire Torch]] 45% (56% V) · [[Zhonya's Hourglass]] 35% (43% V) · [[Liandry's Torment]] 20% (50% V) · [[Archangel's Staff]] 20% (75% V) · [[Rabadon's Deathcap]] 15% (67% V) · [[Horizon Focus]] 10% (50% V) · [[Morellonomicon]] 5% (100% V) · [[Stormsurge]] 5% (0% V)

**Face à (même poste)** : [[Katarina]] 33% (3)

## Conseils
**Avec :**
- Even if you're far from a fight you can still help from afar with Mega Inferno Bomb.
- Slowing your enemies with Hexplosive Minefield makes it easier to land other abilities.
- Knocking yourself over walls with Satchel Charge can be great when chasing after or escaping from enemies.

**Contre :**
- Don't step on Ziggs' mines! They'll slow you and make it much easier for him to hit you with his other abiltiies.
- Many of Ziggs' abilities have long cooldowns. Try catching him just after he's used his abilities.
- Ziggs' ultimate, Mega Inferno Bomb, deals more damage in the center of the explosion.
