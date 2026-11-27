---
type: champion
id: Syndra
key: 134
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 8
---
# Syndra, the Dark Sovereign

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 792 apparitions : **96% de dégâts magiques**, soins 78/min, contrôle 1.4 s/min, encaisse 953/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 583 | 100 |
| Régén PV | 6.5 | 0.6 |
| Mana | 480 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 25 | 4 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Transcendent
Syndra collects Splinters of Wrath from gaining levels and damaging enemies which upgrade her abilities.

Dark Sphere: Syndra can hold an additional charge
Force of Will: Bonus true damage.
Scatter the Weak: Increased width and slows all targets
Unleashed Power: Executes low health targets

- **Portée** : 0
- `StacksPerProc` = ByCharLevelBreakpoints
- `ManaPerProc` = ByCharLevelBreakpoints
- Valeurs : `MarkDuration` 4 · `Q1UpgradeThreshold` 40 · `WUpgradeThreshold` 60 · `EUpgradeThreshold` 80 · `RUpgradeThreshold` 100 · `CapstoneAPPerc` 0.15 · `MaxStackAmount` 120 · `StackPerSiege` 1 · `PassiveMarkCooldown` 8 · `PassiveStacksPerLevel` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dark Sphere
Syndra conjures a Dark Sphere dealing magic damage. The sphere remains and can be manipulated by her other powers.

**Infobulle** : Syndra conjures a Dark Sphere, dealing {{ totaldamage }} magic damage. The Dark Sphere remains for {{ sphereduration }} seconds and can be manipulated by Syndra's other Abilities.

{{ spell.syndrapassive:q1upgradethreshold }} Splinters of Wrath: Syndra can store {{ upgrade1maxammo }} charges of Dark Sphere.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `TotalDamage` = 90 / 125 / 160 / 195 / 230 + 70% AP
- Valeurs : `Upgrade1MaxAmmo` 2 · `Upgrade2MaxAmmo` 3 · `SphereDuration` 6 · `BaseDamage` 90 / 125 / 160 / 195 / 230

### W · Force of Will
Syndra picks up and throws a Dark Sphere or enemy minion dealing magic damage and slowing the Move Speed of enemies.

**Infobulle** : Syndra grabs a Dark Sphere, enemy minion, or non-epic monster. She drags it with her and can Recast for up to 5 seconds.

Recast: Syndra hurls the object, dealing {{ throwdamage }} magic damage and Slowing by {{ totalslowamount }}% for {{ f2 }} seconds.

{{ spell.syndrapassive:wupgradethreshold }} Splinters of Wrath: This Ability deals an additional {{ tooltiponlypassivebonuspercent }} true damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 925
- `ThrowDamage` = 70 / 100 / 130 / 160 / 190 + 65% AP
- `TotalSlowAmount` = 25
- `TOOLTIPONLYPassiveBonusPercent` = 12 + 2% AP
- Valeurs : `BaseSlow` 25 · `SlowDuration` 1.5 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `ExtraSpherePickupRadius` 450

### E · Scatter the Weak
Syndra knocks enemies and Dark Spheres back dealing magic damage. Enemies hit by Dark Spheres become stunned.

**Infobulle** : Syndra projects a wave of force, Knocking Back enemies and Dark Spheres and dealing {{ totaldamage }} magic damage.

Dark Spheres that are pushed Stun enemies for {{ stunduration }} seconds and deal {{ totaldamage }} magic damage.

{{ spell.syndrapassive:eupgradethreshold }} Splinters of Wrath: This Ability's width is increased and Slows enemies by {{ upgradedslowamount*100 }}% for {{ upgradedslowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 60% AP
- Valeurs : `ConeAngle` 56 · `StunDuration` 1.25 · `UpgradedSlowDuration` 1.25 · `UpgradedSlowAmount` 0.7 · `UpgradedConeAngle` 84 · `BaseDamage` 60 / 95 / 130 / 165 / 200 · `APRatio` 0.6

### R · Unleashed Power
Syndra bombards an enemy Champion with all of her Dark Spheres.

**Infobulle** : Passive: Dark Sphere gains an additional {{ qhasteperrank }} Ability Haste for each rank of Unleashed Power.

Syndra draws on her full cataclysmic power, launching the 3 Dark Spheres orbiting her plus up to 4 more nearby at an enemy champion. Each Dark Sphere deals {{ damagecalc }} magic damage (max {{ maxdamagecalc }} magic damage).

{{ spell.syndrapassive:rupgradethreshold }} Splinters of Wrath: This Ability executes enemies below {{ upgradeexecutethreshold*100 }}% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 675
- `DamageCalc` = 80 / 120 / 160 + 20% AP
- Valeurs : `DamagePerSphere` 80 / 120 / 160 · `MaxSpheresToUse` 7 · `UpgradeExecuteThreshold` 0.15 · `QHastePerRank` 10 · `TOOLTIPONLYTotalQHaste` 10 / 20 / 30 · `MinSpheresToUse` 3 · `APRatio` 0.2

## Builds observés (haut niveau)
Source : 536 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 456 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 309 | 68% | 50% |
| 1er objet : [[Luden's Echo]] | 110 | 24% | 48% |
| 1er objet : [[Stormsurge]] | 30 | 7% | 53% |
| Core : [[Blackfire Torch]] → [[Cryptbloom]] → [[Cosmic Drive]] | 18 | 4% | 50% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Cosmic Drive]] | 17 | 4% | 59% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Hextech Rocketbelt]] | 16 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 231 | 51% | 47% |
| Bottes : [[Ionian Boots of Lucidity]] | 164 | 36% | 52% |
| Bottes : [[Boots of Swiftness]] | 35 | 8% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 243 | 53% | 48% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 177 | 39% | 52% |
| Sorts : Flash + Teleport | 404 | 89% | 50% |
| Sorts : Flash + Ghost | 32 | 7% | 50% |
| Compétences : Q>W>E (QWEQQRQWQWWRWEEERE) | 421 | 92% | 50% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 33 | 7% | 46% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cosmic Insight]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 63 | 14% | 56% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Triple Tonic]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 24 | 5% | 38% |

**Objets les plus achetés** : [[Blackfire Torch]] 68% (50% V) · [[Shadowflame]] 27% (49% V) · [[Rabadon's Deathcap]] 25% (54% V) · [[Luden's Echo]] 25% (48% V) · [[Hextech Rocketbelt]] 23% (53% V) · [[Cosmic Drive]] 20% (52% V) · [[Cryptbloom]] 18% (60% V) · [[Stormsurge]] 16% (55% V) · [[Zhonya's Hourglass]] 15% (48% V) · [[Imperial Mandate]] 11% (52% V) · [[Void Staff]] 9% (49% V) · [[Banshee's Veil]] 5% (52% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 45 parties, 53% V, ×2.1 plus souvent
- [[Cryptbloom]] si ≥ 2 tanks ennemis : vs tanks, 50 parties, 58% V, ×1.6 plus souvent
- [[Cryptbloom]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 60% V, ×1.6 plus souvent
- [[Stormsurge]] si ≥ 3 heavy CC ennemis : vs crowd control, 9 parties, 44% V, ×1.6 plus souvent, **acheté en 1er**
- [[Zhonya's Hourglass]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 25% V, ×1.6 plus souvent

**Face à (même poste)** : [[Locke]] 57% (28) · [[Akali]] 50% (24) · [[Yone]] 44% (23) · [[Viktor]] 48% (23) · [[Ahri]] 50% (18) · [[LeBlanc]] 50% (18) · [[Yasuo]] 67% (18) · [[Orianna]] 50% (18) · [[Ekko]] 47% (15) · [[Taliyah]] 47% (15)

### ADC : 68 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 48 | 71% | 48% |
| 1er objet : [[Luden's Echo]] | 13 | 19% | 69% |
| 1er objet : [[Stormsurge]] | 7 | 10% | 43% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Cosmic Drive]] | 12 | 18% | 42% |
| Core : [[Blackfire Torch]] → [[Void Staff]] → [[Cosmic Drive]] | 4 | 6% | 75% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 3 | 4% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 46 | 68% | 41% |
| Bottes : [[Ionian Boots of Lucidity]] | 16 | 24% | 62% |
| Bottes : [[Boots of Swiftness]] | 3 | 4% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 34 | 50% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 32 | 47% | 47% |
| Sorts : Flash + Teleport | 57 | 84% | 51% |
| Sorts : Flash + Ghost | 8 | 12% | 50% |
| Compétences : Q>W>E (QEWQQRQWQWWRWEEER) | 65 | 96% | 54% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 2 | 3% | 0% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Move Speed, Health Scaling | 7 | 10% | 43% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 6 | 9% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 72% (49% V) · [[Cosmic Drive]] 40% (41% V) · [[Rabadon's Deathcap]] 35% (50% V) · [[Zhonya's Hourglass]] 24% (50% V) · [[Shadowflame]] 22% (60% V) · [[Stormsurge]] 22% (40% V) · [[Luden's Echo]] 19% (69% V) · [[Void Staff]] 18% (58% V) · [[Imperial Mandate]] 15% (70% V) · [[Hextech Rocketbelt]] 12% (50% V) · [[Cryptbloom]] 12% (25% V) · [[Banshee's Veil]] 6% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 54% V, ×1.9 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V, ×1.8 plus souvent
- [[Stormsurge]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 36% V, ×1.8 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 54% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 88% V

**Face à (même poste)** : [[Jhin]] 33% (9) · [[Draven]] 40% (5) · [[Ezreal]] 20% (5) · [[Caitlyn]] 50% (4) · [[Kai'Sa]] 75% (4) · [[Riven]] 67% (3) · [[Kalista]] 100% (3)

### Top : 12 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 11 | 92% | 64% |
| 1er objet : [[Stormsurge]] | 1 | 8% | 0% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Hextech Rocketbelt]] | 1 | 8% | 100% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Cosmic Drive]] | 1 | 8% | 100% |
| Core : [[Blackfire Torch]] → [[Cryptbloom]] → [[Imperial Mandate]] | 1 | 8% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 5 | 42% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 42% | 60% |
| Bottes : [[Boots of Swiftness]] | 1 | 8% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 58% | 43% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 4 | 33% | 75% |
| Sorts : Flash + Teleport | 8 | 67% | 50% |
| Sorts : Flash + Ghost | 4 | 33% | 75% |
| Compétences : Q>W>E (QWEQQRQWQWWRWEEERE) | 12 | 100% | 58% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cosmic Insight]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 2 | 17% | 50% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Triple Tonic]] · [[Cosmic Insight]] · Attack Speed, Move Speed, Health | 1 | 8% | 100% |

**Objets les plus achetés** : [[Blackfire Torch]] 92% (64% V) · [[Cryptbloom]] 33% (75% V) · [[Cosmic Drive]] 33% (75% V) · [[Hextech Rocketbelt]] 25% (33% V) · [[Rabadon's Deathcap]] 17% (100% V) · [[Imperial Mandate]] 17% (50% V) · [[Stormsurge]] 17% (50% V) · [[Banshee's Veil]] 8% (100% V) · [[Zhonya's Hourglass]] 8% (100% V)

**Face à (même poste)** : [[Heimerdinger]] 33% (3)

## Conseils
**Avec :**
- To maximize your ultimate's damage use it when there are many spheres on the battlefield.
- After you hit an enemy champion with Force of Will follow up with Dark Sphere, they'll be slowed and have a hard time avoiding it.
- Get one of your spells to rank 5 as quickly as possible, they gain powerful bonus effects at max rank.

**Contre :**
- Get boots early when playing against Syndra, they'll help you avoid many of her spells.
- Attack Syndra after she's used Scatter the Weak, it has a long cooldown so she'll be vulnerable.
- At max rank Syndra's spells gain bonus effects and change in appearance.
