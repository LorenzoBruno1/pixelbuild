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

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 621 apparitions : **2% de dégâts magiques**, soins 281/min, contrôle 0.4 s/min, encaisse 2180/min.
Profils : [[Profil AD]] · [[Profil Tank]] · [[Profil Assassin]]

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

- [[Ambessa Top]] : 330 parties · 48% de victoires · 1er objet [[Eclipse]]
- [[Ambessa Jungle]] : 83 parties · 49% de victoires · 1er objet [[Profane Hydra]]
- [[Ambessa Mid]] : 24 parties · 46% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
