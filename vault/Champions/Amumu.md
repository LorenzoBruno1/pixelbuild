---
type: champion
id: Amumu
key: 32
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 2
defense: 6
magic: 8
difficulty: 3
---
# Amumu, the Sad Mummy

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 135 apparitions : **86% de dégâts magiques**, soins 165/min, contrôle 1.6 s/min, encaisse 1738/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 94 |
| Régén PV | 9 | 0.85 |
| Mana | 285 | 40 |
| Régén ressource | 7.4 | 0.55 |
| Armure | 33 | 4 |
| RM | 32 | 2.05 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.736 | 2.18% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Cursed Touch
Amumu's basic attacks Curse his enemies, causing them to take bonus true damage from incoming magic damage.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `DebuffDuration` 3 · `DamageAmp` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bandage Toss
Amumu tosses a sticky bandage at a target, stunning and damaging the target while he pulls himself to them.

**Infobulle** : Amumu launches a bandage, pulling himself to the first enemy hit, Stunning them for {{ stunduration }} second, and dealing {{ totaldamage }} magic damage.

This Ability has 2 charges.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 50
- **Portée** : 1100
- `TotalDamage` = 70 / 95 / 120 / 145 / 170 + 85% AP
- Valeurs : `BaseDamage` 70 / 95 / 120 / 145 / 170 · `StunDuration` 1 · `DashSpeed` 1800

### W · Despair
Overcome by anguish, nearby enemies lose a percentage of their maximum Health each second and have their Curses refreshed.

**Infobulle** : Toggle: Amumu begins crying, dealing {{ basedamage }} plus {{ totalhealthdamage }}% max Health magic damage to nearby enemies every second and refreshing Curse.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1 s
- **Coût** : 8
- **Portée** : 300
- `{c8e45bc3}` = 10
- `TotalHealthDamage` = 1 / 1.25 / 1.5 / 1.75 / 2 + 0.5% AP
- Valeurs : `BaseDamage` 10 · `HealthDamage` 1 / 1.25 / 1.5 / 1.75 / 2 · `APRatio` 0.005

### E · Tantrum
Permanently reduces the physical damage Amumu would take. Amumu can unleash his rage, dealing damage to surrounding enemies. Each time Amumu is hit, the cooldown on Tantrum is reduced.

**Infobulle** : Passive: Amumu takes {{ damagereduction }} reduced physical damage. Additionally, when Amumu is hit by an Attack, this Ability's Cooldown is reduced by {{ cdronhit }} seconds.

Active: Amumu throws a tantrum, dealing {{ tantrumdamage }} magic damage to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 35
- **Portée** : 350
- `DamageReduction` = 5 / 7 / 9 / 11 / 13 + 3% bonus Armor + 3% bonus MS
- `TantrumDamage` = 65 / 95 / 125 / 155 / 185 + 50% AP
- Valeurs : `FlatDamageReductionMax` 0.5 · `BaseDamage` 65 / 95 / 125 / 155 / 185 · `BaseDamageReduction` 5 / 7 / 9 / 11 / 13 · `CDROnHit` 0.75 · `PassiveScaling` 0.03

### R · Curse of the Sad Mummy
Amumu entangles surrounding enemy units in bandages, applying his Curse, damaging and stunning them.

**Infobulle** : Amumu flares out his bandages, Stunning for {{ rduration }} seconds, dealing {{ rcalculateddamage }} magic damage and applying Curse.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 150 / 125 / 100 s
- **Coût** : 100 / 150 / 200
- **Portée** : 550
- `RCalculatedDamage` = 200 / 300 / 400 + 80% AP
- Valeurs : `RDamage` 200 / 300 / 400 · `RDuration` 1.5 · `RCoefficient` 0.8

## Builds observés (haut niveau)
Source : 104 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 87 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 43 | 49% | 56% |
| 1er objet : [[Locket of the Iron Solari]] | 30 | 34% | 47% |
| 1er objet : [[Imperial Mandate]] | 3 | 3% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Zeke's Convergence]] | 7 | 8% | 43% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 6 | 7% | 50% |
| Core : [[Zeke's Convergence]] → [[Locket of the Iron Solari]] → [[Imperial Mandate]] | 3 | 3% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 52 | 60% | 46% |
| Bottes : [[Plated Steelcaps]] | 17 | 20% | 76% |
| Bottes : [[Mercury's Treads]] | 9 | 10% | 56% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 40% | 66% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 20 | 23% | 55% |
| Sorts : Flash + Ignite | 60 | 69% | 52% |
| Sorts : Flash + Heal | 14 | 16% | 71% |
| Compétences : Q>E>W (QEWQQRQEQERE) | 45 | 52% | 53% |
| Compétences : E>Q>W (QEWEEREQEQRQ) | 32 | 37% | 66% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 46 | 53% | 39% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health | 5 | 6% | 40% |

**Objets les plus achetés** : [[Zeke's Convergence]] 78% (54% V) · [[Locket of the Iron Solari]] 70% (54% V) · [[Knight's Vow]] 13% (55% V) · [[Protoplasm Harness]] 12% (50% V) · [[Thornmail]] 10% (56% V) · [[Abyssal Mask]] 8% (86% V) · [[Imperial Mandate]] 7% (50% V) · [[Frozen Heart]] 3% (33% V) · [[Bandlepipes]] 3% (100% V) · [[Malignance]] 1% (0% V) · [[Shadowflame]] 1% (0% V) · [[Force of Nature]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Protoplasm Harness]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V, ×3.0 plus souvent
- [[Knight's Vow]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 44% V, ×3.0 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 35 parties, 43% V

**Face à (même poste)** : [[Thresh]] 60% (10) · [[Alistar]] 29% (7) · [[Pyke]] 40% (5) · [[Karma]] 80% (5) · [[Lulu]] 75% (4) · [[Milio]] 33% (3) · [[Yuumi]] 67% (3) · [[Nautilus]] 67% (3) · [[Leona]] 33% (3) · [[Bard]] 33% (3)

### Jungle : 17 parties · 47% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 12 | 71% | 50% |
| 1er objet : [[Sunfire Aegis]] | 3 | 18% | 33% |
| 1er objet : [[Hollow Radiance]] | 2 | 12% | 50% |
| Core : [[Liandry's Torment]] → [[Sunfire Aegis]] → [[Abyssal Mask]] | 3 | 18% | 67% |
| Core : [[Liandry's Torment]] → [[Sunfire Aegis]] → [[Randuin's Omen]] | 1 | 6% | 0% |
| Core : [[Liandry's Torment]] → [[Frozen Heart]] → [[Abyssal Mask]] | 1 | 6% | 100% |
| Bottes : [[Mercury's Treads]] | 8 | 47% | 25% |
| Bottes : [[Plated Steelcaps]] | 8 | 47% | 62% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 6% | 100% |
| Départ : [[Mosstomper Seedling]] | 4 | 24% | 25% |
| Départ : [[Mosstomper Seedling]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 18% | 67% |
| Sorts : Flash + Smite | 17 | 100% | 47% |
| Compétences : E>Q>W (WEQEEREQEQRQQWWR) | 12 | 71% | 50% |
| Compétences : E>W>Q (EQWEEREQEWRWWWQRQ) | 4 | 24% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 47% | 50% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 29% | 40% |

**Objets les plus achetés** : [[Liandry's Torment]] 76% (46% V) · [[Sunfire Aegis]] 53% (44% V) · [[Abyssal Mask]] 35% (83% V) · [[Frozen Heart]] 18% (33% V) · [[Jak'Sho, The Protean]] 18% (33% V) · [[Randuin's Omen]] 12% (50% V) · [[Kaenic Rookern]] 12% (50% V) · [[Hollow Radiance]] 12% (50% V) · [[Zeke's Convergence]] 12% (50% V) · [[Knight's Vow]] 6% (100% V) · [[Locket of the Iron Solari]] 6% (100% V) · [[Thornmail]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 40% V, ×1.8 plus souvent, **acheté en 1er**

## Conseils
**Avec :**
- Amumu is highly dependent on teammates, so try laning with your friends for maximum effectiveness.
- Cooldown Reduction on Amumu is very strong, but it's often difficult to itemize for it. Grab the Golem buff whenever possible to gain Cooldown Reduction without sacrificing stats.
- Despair is very effective against other tanks, so make sure you're in range of opponents with the highest Health.

**Contre :**
- Avoid bunching up with other allies when Amumu has his ultimate available.
- Erratic movement, or hiding behind creep waves can make it difficult for Amumu to instigate a fight with Bandage Toss.
- Amumu's Despair makes purchasing primarily Health items a risky proposition.
