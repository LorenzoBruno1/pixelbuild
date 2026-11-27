---
type: champion
id: Velkoz
key: 161
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 8
---
# Vel'Koz, the Eye of the Void

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 319 apparitions : **97% de dégâts magiques**, soins 89/min, contrôle 1.0 s/min, encaisse 953/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 102 |
| Régén PV | 5.5 | 0.55 |
| Mana | 469 | 21 |
| Régén ressource | 8 | 0.8 |
| Armure | 22 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.643 | 1.59% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Organic Deconstruction
Vel'Koz's abilities apply Organic Deconstruction to enemies on hit. If 3 stacks are accumulated, the enemy will take a burst of true damage.

- `TotalDamage` = 65% AP + 35→205 (niv. 1→18)
- Valeurs : `Duration` 7 · `MaxStacks` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Plasma Fission
Vel'Koz shoots a bolt of plasma that splits in two on reactivation or upon hitting an enemy. The bolt slows and damages on hit.

**Infobulle** : Vel'Koz shoots a plasma bolt that deals {{ totaldamage }} magic damage and Slows by {{ slowamount*100 }}% decaying over {{ slowduration }} second(s). At the end of its range, on hitting a target, or on Recasting, the bolt splits and fires two new bolts at a 90 degree angle.

Killing a unit with this restores {{ tooltipmanarefund }} Mana.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 1050
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 90% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowAmount` 0.7 · `SlowDuration` 1 / 1.4 / 1.8 / 2.2 / 2.6 · `SplitTelegraphTime` 0.25 · `ManaRefund` 0.5 · `TooltipManaRefund` 20 / 22.5 / 25 / 27.5 / 30

### W · Void Rift
Vel'Koz opens a rift to the void that deals an initial burst of damage, then explodes for a second burst of damage after a delay.

**Infobulle** : Vel'Koz opens a rift to the void, dealing {{ initialdamage }} magic damage. The rift then erupts, dealing {{ secondarydamage }} magic damage.

This Ability has 2 charges ({{ ammorechargetime }} second refresh).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1050
- `InitialDamage` = 30 / 50 / 70 / 90 / 110 + 20% AP
- `SecondaryDamage` = 45 / 75 / 105 / 135 / 165 + 25% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseInitialDamage` 30 / 50 / 70 / 90 / 110 · `BaseSecondaryDamage` 45 / 75 / 105 / 135 / 165

### E · Tectonic Disruption
Vel'Koz causes an area to explode, knocking up enemies, and knocking close enemies slightly away.

**Infobulle** : Vel'Koz disrupts a nearby area, causing it to explode, Knocking Up for {{ stunduration }} seconds and dealing {{ totaldamage }} magic damage. Enemies close to Vel'Koz will be Knocked Back instead of Knocked Up.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 810
- `TotalDamage` = 70 / 100 / 130 / 160 / 190 + 30% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `StunDuration` 0.75 · `MoveDistance` 225 · `APRatio` 0.3 · `MaxDetonationTime` 0.55 · `MinDetonationTime` 0.25

### R · Life Form Disintegration Ray
Vel'Koz unleashes a channelled beam that follows the cursor for 2.5 seconds that deals magic damage. Organic Deconstruction Researches enemy champions causing them to take true damage instead.

**Infobulle** : Vel'Koz channels a ray of energy that follows the cursor, dealing a total of {{ totaldamage }} magic damage over 2.5 seconds and Slowing by {{ e3 }}%. Deals true damage instead to enemies recently damaged by Organic Deconstruction.

Enemies gain stacks of Deconstruction periodically while in the beam.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 1575
- `TotalDamage` = EffectValue + 125% AP
- Valeurs : `PassiveStacksToAddPerTick` 1

## Builds observés (haut niveau)
Source : 165 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 72 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 50 | 69% | 50% |
| 1er objet : [[Luden's Echo]] | 17 | 24% | 59% |
| 1er objet : [[Shurelya's Battlesong]] | 2 | 3% | 50% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 9 | 12% | 78% |
| Core : [[Blackfire Torch]] → [[Horizon Focus]] → [[Shadowflame]] | 3 | 4% | 33% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 3 | 4% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 32 | 44% | 53% |
| Bottes : [[Boots of Swiftness]] | 21 | 29% | 48% |
| Bottes : [[Sorcerer's Shoes]] | 17 | 24% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 36 | 50% | 58% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 32 | 44% | 53% |
| Sorts : Flash + Teleport | 41 | 57% | 61% |
| Sorts : Flash + Ghost | 12 | 17% | 42% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 68 | 94% | 52% |
| Compétences : W>Q>E (QWEWWRWQWQRQQEE) | 4 | 6% | 75% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 10 | 14% | 80% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 7 | 10% | 86% |

**Objets les plus achetés** : [[Blackfire Torch]] 71% (49% V) · [[Shadowflame]] 49% (54% V) · [[Horizon Focus]] 38% (52% V) · [[Rabadon's Deathcap]] 26% (63% V) · [[Zhonya's Hourglass]] 25% (56% V) · [[Luden's Echo]] 24% (59% V) · [[Liandry's Torment]] 12% (44% V) · [[Hextech Rocketbelt]] 8% (33% V) · [[Banshee's Veil]] 6% (50% V) · [[Shurelya's Battlesong]] 6% (75% V) · [[Stormsurge]] 4% (100% V) · [[Morellonomicon]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 50% V, ×1.9 plus souvent
- [[Shadowflame]] si ≥ 2 assassins ennemis : vs burst, 23 parties, 48% V, ×1.8 plus souvent
- [[Horizon Focus]] si ≥ 2 tanks ennemis : vs tanks, 15 parties, 73% V, ×1.7 plus souvent
- [[Luden's Echo]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 46% V, ×1.7 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 70% V
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 17% V

**Face à (même poste)** : [[Kai'Sa]] 62% (8) · [[Yunara]] 50% (8) · [[Jhin]] 57% (7) · [[Caitlyn]] 40% (5) · [[Xayah]] 60% (5) · [[Ezreal]] 40% (5) · [[Sivir]] 25% (4)

### Support : 51 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 18 | 35% | 50% |
| 1er objet : [[Blackfire Torch]] | 12 | 24% | 33% |
| 1er objet : [[Shurelya's Battlesong]] | 7 | 14% | 29% |
| Core : [[Luden's Echo]] → [[Shurelya's Battlesong]] → [[Liandry's Torment]] | 1 | 2% | 100% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Horizon Focus]] | 1 | 2% | 100% |
| Core : [[Luden's Echo]] → [[Kaenic Rookern]] → [[Cryptbloom]] | 1 | 2% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 18 | 35% | 50% |
| Bottes : [[Boots of Swiftness]] | 17 | 33% | 59% |
| Bottes : [[Sorcerer's Shoes]] | 14 | 28% | 21% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 30 | 59% | 37% |
| Départ : [[Health Potion]] + [[Health Potion]] | 12 | 24% | 58% |
| Sorts : Flash + Heal | 43 | 84% | 40% |
| Sorts : Exhaust + Flash | 5 | 10% | 40% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 47 | 92% | 45% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 18% | 33% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 4 | 8% | 25% |

**Objets les plus achetés** : [[Horizon Focus]] 35% (56% V) · [[Luden's Echo]] 35% (50% V) · [[Shadowflame]] 29% (33% V) · [[Blackfire Torch]] 24% (33% V) · [[Shurelya's Battlesong]] 20% (50% V) · [[Liandry's Torment]] 10% (40% V) · [[Zhonya's Hourglass]] 10% (20% V) · [[Stormsurge]] 4% (50% V) · [[Banshee's Veil]] 4% (50% V) · [[Hextech Rocketbelt]] 4% (50% V) · [[Cosmic Drive]] 4% (50% V) · [[Cryptbloom]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 22% V, ×3.1 plus souvent, **acheté en 1er**
- [[Luden's Echo]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 62% V, ×1.8 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 33% V
- [[Sorcerer's Shoes]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 11% V

**Face à (même poste)** : [[Thresh]] 50% (4) · [[Rell]] 25% (4) · [[Nautilus]] 67% (3) · [[Rakan]] 33% (3) · [[Shaco]] 67% (3)

### Mid : 42 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 25 | 60% | 48% |
| 1er objet : [[Luden's Echo]] | 12 | 29% | 50% |
| 1er objet : [[Malignance]] | 4 | 10% | 25% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 3 | 7% | 33% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 2 | 5% | 0% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 2% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 21 | 50% | 57% |
| Bottes : [[Ionian Boots of Lucidity]] | 12 | 29% | 42% |
| Bottes : [[Boots of Swiftness]] | 6 | 14% | 17% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 60% | 48% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 16 | 38% | 44% |
| Sorts : Flash + Barrier | 20 | 48% | 50% |
| Sorts : Flash + Teleport | 14 | 33% | 29% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 37 | 88% | 46% |
| Compétences : W>Q>E (WQEWWRWQWQRQQE) | 5 | 12% | 60% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 12% | 60% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 7% | 33% |

**Objets les plus achetés** : [[Blackfire Torch]] 60% (48% V) · [[Shadowflame]] 45% (37% V) · [[Rabadon's Deathcap]] 31% (46% V) · [[Luden's Echo]] 29% (50% V) · [[Zhonya's Hourglass]] 24% (40% V) · [[Horizon Focus]] 21% (56% V) · [[Stormsurge]] 10% (50% V) · [[Malignance]] 10% (25% V) · [[Banshee's Veil]] 7% (67% V) · [[Liandry's Torment]] 5% (0% V) · [[Morellonomicon]] 5% (50% V) · [[Hextech Rocketbelt]] 5% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 50% V, ×1.5 plus souvent, **acheté en 1er**
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 38% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 73% V

**Face à (même poste)** : [[Aurora]] 60% (5) · [[Syndra]] 40% (5)

## Conseils
**Avec :**
- When laning, use Void Rift to kill minions while building stacks of Organic Deconstruction on your opponent. You can then follow up with your other abilities.
- Shooting Plasma Fission diagonally and splitting at maximum range allows you to hit opponents that are out of the range of the initial missile, but is more challenging to pull off.
- Be very careful about when to use Life Form Disintegration Ray. Many champions have abilities that can interrupt the spell.

**Contre :**
- Vel'Koz is very dangerous if left alone in a fight. Try to focus him down early.
- Vel'Koz has fairly low mobility and is vulnerable to ganks.
- Life Form Disintegration Ray can be interrupted by stuns, silences and knockups.
