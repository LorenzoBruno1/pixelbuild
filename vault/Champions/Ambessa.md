---
type: champion
id: Ambessa
key: 799
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Tank, Assassin]
resource: Energy
attack: 9
defense: 2
magic: 0
difficulty: 10
---
# Ambessa, Matriarch of War

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 621 apparitions : **2% de dégâts magiques**, soins 281/min, contrôle 0.4 s/min, encaisse 2180/min.
Tags : #AD · #Tank · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 110 |
| Régén PV | 8.5 | 0.75 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 35 | 4.9 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Drakehound's Step
Entering an attack or movement command while casting an ability will cause Ambessa to dash a short distance once the ability is cast, granting her next attack bonus range, damage, and attack speed, and refunding energy.

- **Cooldown** : 0 s
- **Portée** : 350
- `{57d26a55}` = ByCharLevelBreakpoints + 100% Crit
- `Calc_OnHit_Damage_Flat` = 5→25 (niv. 1→18) + 20% bonus AD
- `Calc_OnHit_Energy_Refund` = ByCharLevelBreakpoints
- `Calc_Attack_Speed` = 0.5
- `{d87d470b}` = 0→0 (niv. 1→18)
- Valeurs : `Buffer_Dash_Time` 0.3 · `Buffer_Dash_Distance` 350 · `Buffer_Dash_Min_Distance` 175 · `Buffer_Dash_Forgiveness_Window` 0.275 · `Buffer_Dash_W_Forgiveness_Window` 0.25 · `Buffer_Dash_Wall_Forgiveness` 500 · `Attack_Range_Amount` 75 · `Attack_Range_Total` 200 · `Attack_Buff_Max_Stacks` 3 · `Attack_Buff_Duration` 4 · `Attack_Speed` 0.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Cunning Sweep / Sundering Slam
Ambessa sweeps her twin drakehounds in a semicircle in front of her, dealing bonus damage to enemies hit by the blades. Striking an enemy will transform the next cast of this ability for a short period of time, causing her to slam her twin drakehounds down in a line in front of her, dealing bonus damage to the first enemy hit.

**Infobulle** : Cunning Sweep: Ambessa sweeps her blades forward, dealing {{ calc_damage_1_max }} + {{ calc_damage_1_percent_max }} max Health physical damage to enemies at the edge of the strike. All other enemies take {{ calc_damage_1_min_ratio }} damage. Striking an enemy readies a Sundering Slam.

Sundering Slam: Ambessa slams her blades down, dealing {{ calc_damage_2_max }} + {{ calc_damage_2_percent_max }} max Health physical damage against the first enemy hit. All other enemies take {{ calc_damage_2_min_ratio }} damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 70
- **Portée** : 650
- `Calc_Damage_1_Max` = 40 / 60 / 80 / 100 / 120 + 60% bonus AD
- `Calc_Damage_1_Percent_Max` = 0.04 / 0.045 / 0.05 / 0.055 / 0.06 + 0.03% bonus AD
- `Calc_Damage_2_Max` = 50 / 75 / 100 / 125 / 150 + 90% bonus AD
- `Calc_Damage_2_Percent_Max` = 0.04 / 0.045 / 0.05 / 0.055 / 0.06 + 0.04% bonus AD
- `Calc_Damage_1_Min_Ratio` = 0.5
- `Calc_Damage_2_Min_Ratio` = 0.5
- `Calc_Damage_Monster_Flat_Bonus` = 75
- `Calc_Damage_Monster_Percent_Cap` = 100→300 (niv. 1→18)
- Valeurs : `Swap_Duration` 4 · `Swap_Static_Cooldown` 0.5 · `Damage_1_Base` 40 / 60 / 80 / 100 / 120 · `Damage_1_Percent` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `Damage_2_Base` 50 / 75 / 100 / 125 / 150 · `Damage_2_Percent` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `Damage_1_Min_Ratio` 0.5 · `Damage_2_Min_Ratio` 0.5 · `Damage_1_BAD_Ratio` 0.6 · `Damage_2_BAD_Ratio` 0.9

### W · Repudiation
Ambessa gains a shield, briefly braces herself, and then slams the ground to damage nearby enemies. If she blocked any non-minion damage while bracing herself, this ability will deal increased damage.

**Infobulle** : Ambessa gains {{ calc_shield }} Shield for {{ shield_duration }} seconds and braces herself for {{ buff_duration }} seconds. She then slams the ground, dealing {{ calc_damage_low }} physical damage to nearby enemies, which increases to {{ calc_damage_high }} physical damage if she braced herself from damage from an enemy champion, large monster, or structure.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 70
- **Portée** : 325
- `Calc_Shield` = 50→320 (niv. 1→18) + 150% bonus AD
- `Calc_Damage_Low` = 50 / 75 / 100 / 125 / 150 + 50% bonus AD
- Valeurs : `Dash_Delay` 0.225 · `Buff_Duration` 0.5 · `Shield_Duration` 1.5 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `HighDamageMultiplier` 1.5 · `DamageADRatio` 0.5

### E · Lacerate
Ambessa whips her twin drakehounds around herself, damaging and slowing nearby enemies. Initiating Drakehound's Step from this ability causes her to strike a second time at the end of its dash.

**Infobulle** : Ambessa whips her chains around, dealing {{ calc_damage_flat }} physical damage and Slowing enemies by {{ slow_amount*100 }}%, which decays over {{ slow_duration }} second. Initiating Drakehound's Step from this Ability will trigger an additional strike.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 70
- **Portée** : 325
- `Calc_Damage_Flat` = 40 / 60 / 80 / 100 / 120 + 50% bonus AD
- Valeurs : `Slow_Duration` 1 · `Slow_Amount` 0.99 · `Damage_Flat_Base` 40 / 60 / 80 / 100 / 120 · `ADRatio` 0.5

### R · Public Execution
Ambessa blinks to the farthest enemy champion in a line of her choosing and suppresses them upon her arrival. She then slams the enemy into the ground where they take damage and are stunned.

**Infobulle** : Passive: Ambessa gains {{ armor_penetration*100 }}% %i:scaleAPen% Armor Penetration and her Abilities heal her for {{ calc_omnivamp }} of the damage she dealt.

Active: Ambessa becomes Unstoppable and blinks to the farthest enemy champion in a line, Suppressing the target for {{ suppress_duration }} seconds and then slamming them into the ground, dealing {{ calc_damage }} physical damage and Stunning them for {{ stun_duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Portée** : 1250
- `Calc_Damage` = 150 / 250 / 350 + 80% bonus AD
- `Calc_Omnivamp` = 0.15 / 0.175 / 0.2 + 50% Lethality
- Valeurs : `Damage` 150 / 250 / 350 · `ADRatio` 0.8 · `Suppress_Duration` 0.75 · `Stun_Duration` 0.4 · `Armor_Penetration` 0.1 / 0.2 / 0.3 · `Omnivamp` 0.15 / 0.175 / 0.2 · `Omnivamp_LifeStealScaling` 0.5 · `Omnivamp_MinionMod` 0.25 · `Omnivamp_MonsterMod` 0.25

## Builds observés (haut niveau)
Source : 437 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 330 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 261 | 79% | 46% |
| 1er objet : [[Profane Hydra]] | 23 | 7% | 35% |
| 1er objet : [[Voltaic Cyclosword]] | 21 | 6% | 52% |
| Core : [[Eclipse]] → [[Spear of Shojin]] → [[Death's Dance]] | 40 | 12% | 45% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 32 | 10% | 62% |
| Core : [[Eclipse]] → [[Death's Dance]] → [[Voltaic Cyclosword]] | 10 | 3% | 60% |
| Bottes : [[Plated Steelcaps]] | 144 | 44% | 46% |
| Bottes : [[Mercury's Treads]] | 94 | 28% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 2% | 50% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 73 | 22% | 44% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 61 | 18% | 51% |
| Sorts : Flash + Teleport | 199 | 60% | 48% |
| Sorts : Flash + Ignite | 125 | 38% | 47% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 319 | 97% | 49% |
| Compétences : Q>W>E (QWEQQRQWQWRWEEW) | 9 | 3% | 22% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health | 36 | 11% | 28% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health | 23 | 7% | 39% |

**Objets les plus achetés** : [[Eclipse]] 81% (47% V) · [[Death's Dance]] 41% (57% V) · [[Spear of Shojin]] 32% (45% V) · [[Black Cleaver]] 22% (57% V) · [[Voltaic Cyclosword]] 18% (53% V) · [[Maw of Malmortius]] 10% (62% V) · [[Endless Hunger]] 9% (48% V) · [[Profane Hydra]] 8% (37% V) · [[Serpent's Fang]] 7% (55% V) · [[Bastionbreaker]] 3% (60% V) · [[Axiom Arc]] 3% (56% V) · [[Lord Dominik's Regards]] 2% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 70% V, ×2.2 plus souvent
- [[Black Cleaver]] si ≥ 2 tanks ennemis : vs tanks, 38 parties, 66% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 61 parties, 61% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 98 parties, 46% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 42% V

**Face à (même poste)** : [[Renekton]] 33% (15) · [[Jax]] 40% (15) · [[K'Sante]] 50% (14) · [[Gnar]] 50% (14) · [[Jayce]] 43% (14) · [[Yone]] 38% (13) · [[Camille]] 33% (12) · [[Fiora]] 60% (10) · [[Mordekaiser]] 56% (9) · [[Pantheon]] 44% (9)

### Jungle : 83 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 48 | 58% | 52% |
| 1er objet : [[Hubris]] | 23 | 28% | 44% |
| 1er objet : [[Voltaic Cyclosword]] | 9 | 11% | 56% |
| Core : [[Profane Hydra]] → [[Endless Hunger]] → [[Death's Dance]] | 21 | 25% | 57% |
| Core : [[Hubris]] → [[Endless Hunger]] → [[Death's Dance]] | 7 | 8% | 43% |
| Core : [[Profane Hydra]] → [[Death's Dance]] → [[Voltaic Cyclosword]] | 6 | 7% | 50% |
| Bottes : [[Mercury's Treads]] | 30 | 36% | 50% |
| Bottes : [[Plated Steelcaps]] | 17 | 20% | 59% |
| Bottes : [[Gluttonous Greaves]] | 4 | 5% | 50% |
| Départ : [[Mosstomper Seedling]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 11% | 44% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] | 9 | 11% | 56% |
| Sorts : Flash + Smite | 83 | 100% | 49% |
| Compétences : Q>E>W (QEWQQRQEQEEREWWWRW) | 82 | 99% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health | 9 | 11% | 78% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 6% | 60% |

**Objets les plus achetés** : [[Death's Dance]] 81% (52% V) · [[Profane Hydra]] 61% (51% V) · [[Endless Hunger]] 49% (58% V) · [[Voltaic Cyclosword]] 32% (52% V) · [[Hubris]] 28% (44% V) · [[Axiom Arc]] 11% (56% V) · [[Lord Dominik's Regards]] 10% (50% V) · [[Spirit Visage]] 10% (50% V) · [[Serpent's Fang]] 10% (62% V) · [[Guardian Angel]] 8% (57% V) · [[Maw of Malmortius]] 4% (67% V) · [[Black Cleaver]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Voltaic Cyclosword]] si ≥ 3 AD ennemis : vs physical damage, 17 parties, 53% V, ×1.6 plus souvent
- [[Voltaic Cyclosword]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 53% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 64% V

**Face à (même poste)** : [[Qiyana]] 57% (7) · [[Taliyah]] 67% (6) · [[Lee Sin]] 60% (5) · [[Kha'Zix]] 0% (4) · [[Jayce]] 25% (4) · [[Shyvana]] 0% (3) · [[Morgana]] 100% (3) · [[Nocturne]] 33% (3) · [[Locke]] 67% (3) · [[Ivern]] 33% (3)

### Mid : 24 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 11 | 46% | 36% |
| 1er objet : [[Profane Hydra]] | 5 | 21% | 80% |
| 1er objet : [[Voltaic Cyclosword]] | 5 | 21% | 40% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 2 | 8% | 0% |
| Core : [[Hubris]] → [[Death's Dance]] → [[Profane Hydra]] | 1 | 4% | 0% |
| Core : [[Eclipse]] → [[Endless Hunger]] → [[Spear of Shojin]] | 1 | 4% | 100% |
| Bottes : [[Mercury's Treads]] | 11 | 46% | 46% |
| Bottes : [[Plated Steelcaps]] | 4 | 17% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 17% | 75% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 21% | 20% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 21% | 40% |
| Sorts : Flash + Ignite | 17 | 71% | 47% |
| Sorts : Flash + Teleport | 7 | 29% | 43% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWR) | 20 | 83% | 45% |
| Compétences : Q>W>E (QWEQQRQWQWRWEW) | 3 | 12% | 67% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health | 3 | 12% | 33% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Shield Bash]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health | 2 | 8% | 50% |

**Objets les plus achetés** : [[Eclipse]] 54% (38% V) · [[Voltaic Cyclosword]] 46% (55% V) · [[Death's Dance]] 42% (30% V) · [[Profane Hydra]] 38% (67% V) · [[Endless Hunger]] 17% (25% V) · [[Hubris]] 12% (33% V) · [[Spear of Shojin]] 12% (33% V) · [[Serpent's Fang]] 12% (100% V) · [[Black Cleaver]] 8% (0% V) · [[Serylda's Grudge]] 4% (0% V) · [[Mortal Reminder]] 4% (100% V) · [[Lord Dominik's Regards]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Eclipse]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Galio]] 67% (3)

## Conseils
**Avec :**
-

**Contre :**
-
