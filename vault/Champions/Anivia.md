---
type: champion
id: Anivia
key: 34
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 4
magic: 10
difficulty: 10
---
# Anivia, the Cryophoenix

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 309 apparitions : **91% de dégâts magiques**, soins 176/min, contrôle 1.6 s/min, encaisse 1501/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 550 | 92 |
| Régén PV | 5.5 | 0.55 |
| Mana | 495 | 45 |
| Régén ressource | 8 | 0.8 |
| Armure | 19 | 4.1 |
| RM | 30 | 1.3 |
| AD | 51 | 0 |
| Vitesse d'attaque | 0.658 | 1.68% |
| Portée | 600 | |
| Vitesse | 325 | |

## Passif · Rebirth
Upon taking fatal damage, Anivia reverts to an egg and is reborn with full health.

- **Cooldown** : 0 s
- **Portée** : 0
- `BonusResists` = ByCharLevelBreakpoints
- Valeurs : `Cooldown` 240

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Flash Frost
Anivia brings her wings together and summons a sphere of ice that flies towards her opponents, chilling and damaging anyone in its path. When the sphere explodes it does moderate damage in a radius, stunning anyone in the area.

**Infobulle** : Anivia fires a massive chunk of ice, dealing {{ totalpassthroughdamage }} magic damage and Chilling enemies for {{ slowduration }} seconds, Slowing them by {{ spell.glacialstorm:slowamount }}%. At the end of its range, the ice detonates, Stunning enemies for {{ stunduration }} seconds and dealing {{ totalexplosiondamage }} magic damage.

Anivia can Recast this ability while the ice flies to detonate it early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 1075
- `TotalPassthroughDamage` = 50 / 70 / 90 / 110 / 130 + 25% AP
- `TotalExplosionDamage` = 60 / 95 / 130 / 165 / 200 + 45% AP
- Valeurs : `PassthroughBaseDamage` 50 / 70 / 90 / 110 / 130 · `ExplosionBaseDamage` 60 / 95 / 130 / 165 / 200 · `StunDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `SlowDuration` 3

### W · Crystallize
Anivia condenses the moisture in the air into an impassable wall of ice to block all movement. The wall only lasts a short duration before it melts.

**Infobulle** : Anivia summons a wall of ice {{ wallwidth }} units wide. The wall lasts for {{ wallduration }} seconds before it melts.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 s
- **Coût** : 70
- **Portée** : 1000
- Valeurs : `WallDuration` 5 · `WallWidth` 400 / 500 / 600 / 700 / 800 · `WallChunks` 4 / 5 / 6 / 7 / 8 · `ChampPushDistance` 120 · `NonChampPushDistance` 250

### E · Frostbite
With a flap of her wings, Anivia blasts a freezing gust of wind at her target, dealing damage. If the target was recently hit by Flash Frost or damaged by a fully formed Glacial Storm, the damage they take is doubled.

**Infobulle** : Anivia blasts an enemy with a freezing wind, dealing {{ totaldamage }} magic damage. Against Chilled enemies, Anivia deals {{ empowereddamage }} magic damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 55 / 80 / 105 / 130 / 155 + 55% AP
- Valeurs : `BaseDamage` 55 / 80 / 105 / 130 / 155

### R · Glacial Storm
Anivia summons a driving rain of ice and hail to damage her enemies and slow their advance.

**Infobulle** : Toggle: Anivia calls forth a driving rain of ice and hail that Slows enemies by {{ slowamount }}% and deals {{ totaldamagepersecond }} magic damage per second. The storm increases in size over {{ growthtime }} seconds.

When the storm is fully formed, it Chills, Slows by {{ slowpercentempoweredtt }}%, and does {{ empowereddamagepersecondtooltiponly }} magic damage per second instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 / 3 / 2 s
- **Coût** : 60
- **Portée** : 750
- `TotalDamagePerSecond` = 30 / 45 / 60 + 12.5% AP
- `EnhancedSlow` = 20 / 30 / 40
- Valeurs : `DamagePerSecond` 30 / 45 / 60 · `BonusMultiplier` 300 · `ManaCostPerSecond` 35 / 45 / 55 · `TickRate` 0.5 · `SlowAmount` 20 / 30 / 40 · `ChillDuration` 1 · `GrowthTime` 1.5 · `AdditionalSlowPercentAtMax` 0.5 · `SlowDurationAtMaxMultiplier` 1.5 · `LeashWarning` 1000 · `LeashBreak` 1000 · `SlowPercentEmpoweredTT` 30 / 45 / 60 · `MinCooldown` 1

## Builds observés (haut niveau)
Source : 232 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 111 parties · 41% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 104 | 94% | 41% |
| 1er objet : [[Malignance]] | 5 | 4% | 40% |
| 1er objet : [[Archangel's Staff]] | 2 | 2% | 50% |
| Core : [[Rod of Ages]] → [[Malignance]] → [[Zhonya's Hourglass]] | 19 | 17% | 58% |
| Core : [[Rod of Ages]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 13 | 12% | 46% |
| Core : [[Rod of Ages]] → [[Malignance]] → [[Liandry's Torment]] | 5 | 4% | 40% |
| Bottes : [[Sorcerer's Shoes]] | 51 | 46% | 39% |
| Bottes : [[Boots of Swiftness]] | 31 | 28% | 42% |
| Bottes : [[Mercury's Treads]] | 18 | 16% | 44% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 72 | 65% | 46% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 33 | 30% | 36% |
| Sorts : Flash + Teleport | 92 | 83% | 42% |
| Sorts : Flash + Ignite | 18 | 16% | 39% |
| Compétences : E>Q>W (QEEWEREQEQRQQWWRWW) | 58 | 52% | 38% |
| Compétences : E>W>Q (QEWEEREQEWRWWWQ) | 51 | 46% | 45% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Presence of Mind]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 22 | 20% | 50% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health Scaling | 11 | 10% | 46% |

**Objets les plus achetés** : [[Rod of Ages]] 95% (41% V) · [[Malignance]] 48% (45% V) · [[Zhonya's Hourglass]] 35% (54% V) · [[Liandry's Torment]] 30% (39% V) · [[Archangel's Staff]] 17% (32% V) · [[Bloodletter's Curse]] 6% (57% V) · [[Void Staff]] 4% (25% V) · [[Rabadon's Deathcap]] 4% (75% V) · [[Shurelya's Battlesong]] 1% (100% V) · [[Banshee's Veil]] 1% (0% V) · [[Hextech Rocketbelt]] 1% (0% V) · [[Shadowflame]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Archangel's Staff]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 22% V, ×2.0 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 20 parties, 45% V, ×1.8 plus souvent
- [[Liandry's Torment]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 31% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 50% V

**Face à (même poste)** : [[Syndra]] 29% (7) · [[Ryze]] 60% (5) · [[Akali]] 20% (5) · [[Orianna]] 60% (5) · [[Xerath]] 25% (4) · [[Annie]] 25% (4) · [[Aurora]] 50% (4) · [[Fizz]] 75% (4) · [[Ahri]] 50% (4) · [[Locke]] 50% (4)

### Support : 61 parties · 57% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 51 | 84% | 55% |
| 1er objet : [[Winter's Approach]] | 2 | 3% | 50% |
| 1er objet : [[Imperial Mandate]] | 2 | 3% | 100% |
| Core : [[Rod of Ages]] → [[Knight's Vow]] → [[Zhonya's Hourglass]] | 5 | 8% | 80% |
| Core : [[Dead Man's Plate]] → [[Knight's Vow]] → [[Force of Nature]] | 1 | 2% | 100% |
| Core : [[Imperial Mandate]] → [[Archangel's Staff]] → [[Rod of Ages]] | 1 | 2% | 100% |
| Bottes : [[Boots of Swiftness]] | 56 | 92% | 55% |
| Bottes : [[Sorcerer's Shoes]] | 3 | 5% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 3% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 42 | 69% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 10 | 16% | 60% |
| Sorts : Exhaust + Flash | 45 | 74% | 56% |
| Sorts : Flash + Heal | 11 | 18% | 73% |
| Compétences : E>W>Q (QWEEEREWEWRWWQ) | 42 | 69% | 55% |
| Compétences : W>E>Q (QEWWWRWEWEREEQQ) | 6 | 10% | 67% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Presence of Mind]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 42 | 69% | 55% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 5% | 67% |

**Objets les plus achetés** : [[Rod of Ages]] 85% (56% V) · [[Zhonya's Hourglass]] 41% (64% V) · [[Knight's Vow]] 16% (70% V) · [[Imperial Mandate]] 5% (100% V) · [[Archangel's Staff]] 5% (33% V) · [[Liandry's Torment]] 5% (67% V) · [[Winter's Approach]] 3% (50% V) · [[Mikael's Blessing]] 3% (100% V) · [[Malignance]] 2% (0% V) · [[Dead Man's Plate]] 2% (100% V) · [[Force of Nature]] 2% (100% V) · [[Shurelya's Battlesong]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Knight's Vow]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 62% V, ×3.9 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 58% V, ×1.5 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 57% V, ×1.5 plus souvent

**Face à (même poste)** : [[Rakan]] 20% (5) · [[Lulu]] 80% (5) · [[Bard]] 60% (5) · [[Camille]] 0% (4) · [[Leona]] 75% (4) · [[Alistar]] 25% (4) · [[Renata Glasc]] 50% (4) · [[Nami]] 100% (3) · [[Pyke]] 33% (3) · [[Nautilus]] 100% (3)

### Top : 40 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 38 | 95% | 47% |
| 1er objet : [[Frozen Heart]] | 1 | 2% | 100% |
| 1er objet : [[Malignance]] | 1 | 2% | 0% |
| Core : [[Rod of Ages]] → [[Malignance]] → [[Liandry's Torment]] | 6 | 15% | 17% |
| Core : [[Rod of Ages]] → [[Malignance]] → [[Zhonya's Hourglass]] | 4 | 10% | 50% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Zhonya's Hourglass]] | 3 | 8% | 67% |
| Bottes : [[Boots of Swiftness]] | 27 | 68% | 52% |
| Bottes : [[Sorcerer's Shoes]] | 7 | 18% | 29% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 8% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 22 | 55% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 38% | 33% |
| Sorts : Flash + Teleport | 30 | 75% | 53% |
| Sorts : Flash + Ignite | 7 | 18% | 29% |
| Compétences : E>Q>W (QEEWEREQEQRQQWWRW) | 28 | 70% | 50% |
| Compétences : E>W>Q (EQEWEREQEWRWWWQR) | 12 | 30% | 42% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health | 4 | 10% | 75% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health | 4 | 10% | 50% |

**Objets les plus achetés** : [[Rod of Ages]] 95% (47% V) · [[Malignance]] 50% (40% V) · [[Liandry's Torment]] 25% (40% V) · [[Archangel's Staff]] 25% (90% V) · [[Zhonya's Hourglass]] 25% (50% V) · [[Void Staff]] 8% (67% V) · [[Bloodletter's Curse]] 8% (33% V) · [[Winter's Approach]] 5% (0% V) · [[Imperial Mandate]] 2% (0% V) · [[Cryptbloom]] 2% (100% V) · [[Hextech Rocketbelt]] 2% (100% V) · [[Frozen Heart]] 2% (100% V)

**Face à (même poste)** : [[Teemo]] 25% (4) · [[Gnar]] 67% (3) · [[Sion]] 100% (3) · [[Jayce]] 67% (3) · [[K'Sante]] 100% (3)

### ADC : 20 parties · 60% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 19 | 95% | 63% |
| 1er objet : [[Malignance]] | 1 | 5% | 0% |
| Core : [[Rod of Ages]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 3 | 15% | 67% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Liandry's Torment]] | 1 | 5% | 100% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Malignance]] | 1 | 5% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 12 | 60% | 42% |
| Bottes : [[Boots of Swiftness]] | 7 | 35% | 86% |
| Bottes : [[Plated Steelcaps]] | 1 | 5% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 18 | 90% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 2 | 10% | 100% |
| Sorts : Flash + Teleport | 19 | 95% | 63% |
| Sorts : Flash + Ignite | 1 | 5% | 0% |
| Compétences : E>W>Q (QWEEEREQEWRWWWQ) | 15 | 75% | 73% |
| Compétences : E>Q>W (QEWEEREQEQRQQWW) | 5 | 25% | 20% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Presence of Mind]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 4 | 20% | 50% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Presence of Mind]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 20% | 25% |

**Objets les plus achetés** : [[Rod of Ages]] 95% (63% V) · [[Liandry's Torment]] 35% (86% V) · [[Zhonya's Hourglass]] 30% (67% V) · [[Archangel's Staff]] 20% (75% V) · [[Malignance]] 15% (33% V) · [[Rabadon's Deathcap]] 15% (67% V) · [[Bloodletter's Curse]] 15% (67% V) · [[Cryptbloom]] 5% (100% V) · [[Luden's Echo]] 5% (100% V) · [[Shurelya's Battlesong]] 5% (0% V) · [[Hextech Rocketbelt]] 5% (100% V) · [[Banshee's Veil]] 5% (100% V)

**Face à (même poste)** : [[Jhin]] 67% (3)

## Conseils
**Avec :**
- Timing Flash Frost with Frostbite can lead to devastating combinations.
- Anivia is extremely reliant on Mana for Glacial Storm. Try getting items with Mana or going for a Crest of the Ancient Golem buff on Summoner's Rift.
- It can be very difficult for enemy champions to kill her egg early in game. Seize the advantage by playing aggressively.

**Contre :**
- Try to gank Anivia when she's laning. With multiple people, it is easier to ensure that her egg dies.
- If you're playing a ranged champion, stay far enough away from Anivia so you can dodge Flash Frost more easily.
- Try to fight Anivia in the lanes. In the jungle she can block pathways with lower ranks of Crystallize.
