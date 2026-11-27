---
type: champion
id: Shyvana
key: 102
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [Tank]
resource: Fury
attack: 8
defense: 6
magic: 3
difficulty: 4
---
# Shyvana, the Half-Dragon

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 209 apparitions : **44% de dégâts magiques**, soins 323/min, contrôle 0.5 s/min, encaisse 2293/min.
Profils : [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 95 |
| Régén PV | 7 | 0.65 |
| Fury | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 35 | 4 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.638 | 2% |
| Portée | 150 | |
| Vitesse | 350 | |

## Passif · Scalemail
Takedowns on enemy champions, large minions, and large monsters grant Shyvana Scalemail stacks, improving her defenses.

- **Portée** : 0
- `Calc_Bonus_Armor` = BuffCounterByNamedDataValue
- `Calc_Bonus_MR` = BuffCounterByNamedDataValue
- Valeurs : `BonusArmor` 0.3 · `BonusMagicResist` 0.3 · `PassiveScale` 0.3 · `Stacks_Per_Epic_Monster` 3 · `Stacks_Per_Champion` 3 · `Stacks_Per_Buff_Monster` 1 · `Stacks_Per_Large_Monster` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Emberstrike
Shyvana's next attack strikes both the target and the surrounding area. This Ability can be recast. While in Dragon Form, it gains an additional recast, dealing massive damage to a single target.

**Infobulle** : Passive: Shyvana's Attacks deal {{ calc_max_health_damage }} max Health magic damage %i:OnHit% On-Hit and reduce this Ability's Cooldown by {{ cooldown_reduction }} seconds.

Active: Shyvana's next Attack strikes the target and the surrounding area dealing {{ calc_damage }} physical damage. This Ability may be Recast after an Attack or short delay within the next {{ recastduration }} seconds.

Dragon Form: Shyvana gains an additional Recast, causing her to bite the target of her next Attack dealing {{ calc_dragon_form_damage }} true damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- `Calc_Max_Health_Damage` = 0.01 + 0.011% bonus AD
- `Calc_Damage` = BASE_DAMAGE + 110% AD + 30% AP
- `Calc_Max_Health_Monster_Minimum` = 10
- `Calc_Max_Health_Monster_Maximum` = 200
- `Calc_Monster_Bonus` = 10
- `{aee2a1e8}` = 1
- Valeurs : `EnhanceDuration` 6 · `RecastDuration` 4 · `LockoutDuration` 1.5 · `Q1Length` 450 · `Q2Radius` 275 · `Cooldown_Reduction` 0.5 · `Max_Health_Damage` 0.01 · `Max_Health_AD_Ratio` 0.00011 · `Base_Damage` 10 / 15 / 20 / 25 / 30 · `Damage_AD_Ratio` 1.1 · `Bonus_Attack_Range` 50 · `Damage_Monster_Bonus` 10

### W · Inferno Aegis
Shyvana gains a shield, movement speed, and after a short delay, the area around her detonates.  While in Dragon Form, the explosion will heal her if it strikes an enemy champion.

**Infobulle** : Shyvana wraps herself in flames for {{ duration }} seconds, gaining {{ calc_shield }} Shield, increased by {{ calc_shield_per_nearby_champion }} per nearby enemy champion and {{ movespeed }} Move Speed, increased to {{ movespeedtowardsenemies }} when moving towards enemy champions.

When the effect ends, the Shield is broken, or upon Recast the area around her detonates, dealing {{ damage }} magic damage.

Dragon Form: If the detonation hits an enemy champion Shyvana heals for  {{ calc_base_heal }} + {{ calc_missing_health_heal }} Missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.2 / 11.5 / 10.8 / 10 s
- **Portée** : 350
- `Damage` = 80 / 100 / 120 / 140 / 160 + 65% AP
- `MoveSpeed` = 0.25
- `Calc_Shield` = 60 / 80 / 100 / 120 / 140 + 12% bonus Current HP
- `Calc_Heal_Min` = 75→200 (niv. 1→18) + 10% bonus AD + 5% AP
- `Calc_Missing_Health_Heal` = 0.04→0.08 (niv. 1→18)
- `Calc_Base_Heal` = 60→100 (niv. 1→18)
- Valeurs : `Duration` 2.5 · `Radius` 350 · `Shield` 60 / 80 / 100 / 120 / 140 · `Shield_Radius` 600 · `BaseMoveSpeed` 0.25 · `BaseDamage` 80 / 100 / 120 / 140 / 160 · `MissingHealthHealMultiplier` 2 · `MoveSpeedAmpTowardsEnemies` 1.75 · `ShieldMaxHealth` 0.12

### E · Molten Burst
Shyvana launches a fireball that explodes upon striking a large target and slows them. In Dragon Form, it passes through and explodes upon striking large enemies, leaving behind a trail of fire.

**Infobulle** : Shyvana launches a fireball at the target location dealing {{ damage }} + {{ calc_max_health_damage }} Max health magic damage and Slowing by {{ calc_slow }} for {{ slowduration }} seconds. It explodes upon striking an enemy or reaching its terminus.

Dragon Form: Shyvana's fireball is larger and pierces through enemies. Upon striking a champion, large monster, or reaching its terminus it triggers a pulse of fire that deals {{ calc_dragon_damage }}  + {{ calc_max_health_dragon_damage }} Max Health magic damage and Slows by {{ calc_slow_dragon }} for {{ slowduration }} seconds. The fireball leaves behind a trail for {{ groundlingerduration }} seconds that deals {{ damagepersecond }} magic damage per second. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 800
- `Damage` = 50 / 65 / 80 / 95 / 110 + 60% / 65% / 70% / 75% / 80% AP
- `DamagePerSecond` = ByCharLevelBreakpoints + 5% AP
- `Calc_Multihit_Efficacy` = 0.4
- `Calc_Slow` = 0.3
- `Calc_Max_Health_Damage` = 0.05
- `Calc_Max_Health_Monster_Minimum` = 0
- `Calc_Max_Health_Monster_Maximum` = 200
- Valeurs : `BaseDamage` 50 / 65 / 80 / 95 / 110 · `BaseDamagePerSecond` 10 / 20 / 30 / 40 / 50 · `GroundLingerDuration` 2 · `GroundRadius` 150 · `TrailRadius` 75 · `SlowDuration` 2 · `SlowAmount` 0.3 · `DragonGroundRadius` 300 · `DragonTrailRadius` 100 · `DragonCastRangeScale` 0.4 · `RepeatExplosionDelay` 0.25 · `DamageAPRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `MaxHealthDamage` 0.05 · `DamageDragonMod` 1.25

### R · Dragon's Descent
Shyvana transforms into a Dragon and leaps forward causing enemies along her path to flee. While in Dragon form she becomes larger and her basic abilities are empowered.

**Infobulle** : Passive: Shyvana generates {{ fury_generation }} Dragon Fury by striking enemies with Attacks and Abilities, increased by {{ tt_fury_mult }} while in Dragon Form, and reduced {{ tt_fury_aoe_penalty }} by when striking in an area against non-champions.

Active: Shyvana transforms into her Dragon Form, becoming Unstoppable, and flying to the target location breathing fire on enemies below dealing {{ damage }} magic damage and causing them Flee for {{ fearduration }} seconds.

While transformed, Shyvana's basic Abilities are upgraded, she gains {{ calc_bonus_health }} bonus Health, size, and Attack Range. Shyvana loses Dragon Fury over time and her transformation ends when she has no Dragon Fury remaining.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 1050
- `Damage` = 150 / 250 / 350 + 100% AP
- `Calc_Bonus_Health` = 150 / 250 / 350
- `{57d26a55}` = 1050
- `TT_Fury_Mult` = 3 + -1
- `TT_Fury_AoE_Penalty` = 1 + ProductOfSubParts
- Valeurs : `MinCastRange` 400 · `JumpDelay` 0.15 · `JumpDampening` 70 · `JumpGravity` 25 · `JumpForwardMultiplier` 100 · `Width` 225 · `FuryGain` 0.5 / 0.75 / 1 · `FuryDrainPerSecond` 6.67 · `Fury_Generation` 1.25 · `FuryDragonFormMult` 3 · `Fury_AoE_Efficacy` 0.25 · `FearDuration` 0.75 · `BaseDamage` 150 / 250 / 350 · `BonusHealth` 150 / 250 / 350 · `SizeScaling` 0.05 / 0.125 / 0.2 · `BonusAttackRange` 25 / 50 / 75 · `FuryGainPerUltHaste` 0.01

## Builds observés (haut niveau)
Source : 127 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Shyvana Jungle]] : 112 parties · 43% de victoires · 1er objet [[Trinity Force]]
- [[Shyvana Top]] : 15 parties · 47% de victoires · 1er objet [[Experimental Hexplate]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Shyvana's abilities all benefit from attacking units. As a result, Attack Speed items are more valuable on her than most champions.
- Flame Breath is great to level-up against difficult lane opponents.
- Burnout is an ideal choice for jungling. Monsters will be hit by the full duration, and the speed boost improves her ganking potential.
- It can be valuable to purchase one of the items that can slow enemies: Frozen Mallet, Dead Man's Plate, or Entropy.

**Contre :**
- A significant portion of Shyvana's power is generated through aggression, making her weak against opponents who are able to keep their distance.
- All of Shyvana's basic abilities hit multiple enemies in dragon form. It's important for opposing champions to not cluster while fighting her.
- Shyvana's Fury Bar indicate her ultimate can be activated. Harassing her when she's low on Fury can be very effective.
