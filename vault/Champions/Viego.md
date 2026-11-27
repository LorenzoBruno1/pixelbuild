---
type: champion
id: Viego
key: 234
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Assassin]
resource: None
attack: 6
defense: 4
magic: 2
difficulty: 5
---
# Viego, The Ruined King

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 387 apparitions : **9% de dégâts magiques**, soins 456/min, contrôle 0.6 s/min, encaisse 1680/min.
Tags : #AD · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 109 |
| Régén PV | 7 | 0.7 |
| None | 10000 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 34 | 4.6 |
| RM | 32 | 2.05 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.658 | 2.75% |
| Portée | 200 | |
| Vitesse | 345 | |

## Passif · Sovereign's Domination
Enemies who fall before Viego become wraiths. By attacking a wraith, Viego temporarily seizes control of the dead enemy's body, healing for a percentage of his target's max health and gaining access to their basic abilities and items. He replaces their Ultimate with a free cast of his own.

- **Portée** : 0
- `PercentHealthHeal` = 2 + 2.5% bonus AD + 2% AP + 500% bonus stat4 + 0.4% bonus Current HP
- Valeurs : `MoveSpeedPercent` 0.1 · `TransformDuration` 10 · `BaseHealPercent` 2 · `TakedownWindow` 3 · `InvulnTimeWhileAttackingSoul` 1 · `SoulDuration` 8

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blade of the Ruined King
Viego's spectral blade passively deals bonus percent current Health damage On-Hit and strikes twice vs. enemies he recently hit with an Ability, stealing Health.

Viego can activate this Ability to thrust his zweihander forward, impaling enemies in front of him.

**Infobulle** : Passive: Viego's Attacks deal an additional {{ totalpercenthealthonhit }} current Health physical damage. His first Attack against an enemy he has recently damaged with an Ability hits a second time, dealing {{ secondattackdamage }} physical damage and restoring {{ healmodvschamps*100 }}% of damage dealt as Health. These bonuses are kept during Possession.

Active: Viego stabs forward, dealing {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 / 4.5 / 4 / 3.5 / 3 s
- **Portée** : 600
- `TotalDamage` = 25 / 40 / 55 / 70 / 85 + 70% AD
- `SecondAttackDamage` = 20% AD + 15% AP
- `TotalPercentHealthOnHit` = 2 / 3 / 4 / 5 / 6
- `HealthCritDamage` = 1 + ProductOfSubParts
- Valeurs : `Damage` 25 / 40 / 55 / 70 / 85 · `ActiveADRatio` 0.7 · `ActiveCritMod` 0.6 · `PercentHealthOnHit` 2 / 3 / 4 / 5 / 6 · `MinDamageOnHit` 10 / 15 / 20 / 25 / 30 · `MonsterCapOnHit` 80 · `RectangleRange` 600 · `RectangleWidth` 125 · `HealModVsMinions` 1 · `HealModVsMonsters` 1.25 · `HealModVsChamps` 1.5 · `MarkDuration` 4 · `HealthCritMod` 0.7 · `SecondAttackAPRatio` 0.15

### W · Spectral Maw
Viego charges up before dashing forward, releasing a ball of concentrated Black Mist that stuns the first enemy hit.

**Infobulle** : Begin Charging: Viego begins gathering Mist, Slowing himself by {{ selfslowpercent*100 }}%.

Release: Viego dashes forward and hurls the gathered Mist. Deals {{ totaldamage }} magic damage and Stuns the first enemy hit for {{ stunduration }} to {{ maxstuntt }} seconds based on charge time.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- `TotalDamage` = 80 / 135 / 190 / 245 / 300 + 100% AP
- Valeurs : `Damage` 80 / 135 / 190 / 245 / 300 · `StunMultPercent` 4 · `StunDuration` 0.25 · `MaxStunTT` 1.25 · `DashDistance` 300 · `DashSpeed` 1000 · `MinMissileRange` 500 · `MaxBonusMissileRange` 400 · `SelfSlowPercent` 0.1 · `MaxChargeTime` 3 · `CDWheninterrupted` 3 · `APRatio` 1

### E · Harrowed Path
Viego commands the Black Mist to haunt and surround a piece of terrain. Viego can hide in the Mist as a wraith, gaining camouflage, Move Speed, and Attack Speed.

**Infobulle** : Viego sends forth a spectre to haunt the first terrain hit, surrounding it with Mist for {{ mistduration }} seconds. Viego gains Camouflage, {{ totalmovespeed }} Move Speed, and {{ attackspeed*100 }}% Attack Speed while inside the Mist.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- **Portée** : 750
- `TotalMovespeed` = 0.25 / 0.275 / 0.3 / 0.325 / 0.35 + 0.04% AP
- Valeurs : `MistDuration` 8 · `MoveSpeed` 0.25 / 0.275 / 0.3 / 0.325 / 0.35 · `AttackSpeed` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `CamoRadius` 450 · `RestealthTime` 0.6 · `RestealthTimeAfterHittingLargeMonster` 1.5 · `MSAPRatio` 0.0004

### R · Heartbreaker
Viego teleports to a nearby location and executes an enemy champion on arrival, piercing their heart and causing a destructive shockwave around them that knocks away their allies.

**Infobulle** : Viego discards any souls he is currently Possessing and teleports. On arrival he Attacks the champion with the lowest percent Health, briefly Slowing them by {{ slowpercent*100 }}% and dealing {{ totaldamage }} + {{ totalpercenthealth }}% missing Health physical damage. Other nearby enemies are Knocked Back and take {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 500
- `TotalDamage` = 120% AD
- `TotalPercentHealth` = 12 / 16 / 20 + 5% bonus AD
- Valeurs : `MaxHealthDamage` 12 / 16 / 20 · `SlowDuration` 0.25 · `SlowPercent` 0.99 · `LockoutTime` 1.5 · `KnockbackBonusRange` 100 · `KnockbackSpeed` 1000 · `KnockbackGravity` 15 · `ADRatio` 1.2 · `CritMod` 0.7

## Builds observés (haut niveau)
Source : 244 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 231 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 168 | 73% | 46% |
| 1er objet : [[The Collector]] | 36 | 16% | 56% |
| 1er objet : [[Hubris]] | 14 | 6% | 29% |
| Core : [[Kraken Slayer]] → [[Immortal Shieldbow]] → [[The Collector]] | 51 | 22% | 61% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[The Collector]] | 35 | 15% | 49% |
| Core : [[The Collector]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 13 | 6% | 54% |
| Bottes : [[Mercury's Treads]] | 75 | 32% | 57% |
| Bottes : [[Plated Steelcaps]] | 58 | 25% | 52% |
| Bottes : [[Berserker's Greaves]] | 4 | 2% | 0% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 60 | 26% | 47% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 30 | 13% | 47% |
| Sorts : Flash + Smite | 231 | 100% | 47% |
| Compétences : Q>E>W (QWQEQRQEQEREEWWRWW) | 215 | 93% | 47% |
| Compétences : Q>W>E (QWEQQRQWQERWE) | 16 | 7% | 44% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 65 | 28% | 46% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 34 | 15% | 53% |

**Objets les plus achetés** : [[The Collector]] 87% (47% V) · [[Kraken Slayer]] 75% (46% V) · [[Immortal Shieldbow]] 46% (56% V) · [[Lord Dominik's Regards]] 39% (50% V) · [[Infinity Edge]] 11% (54% V) · [[Mortal Reminder]] 10% (62% V) · [[Death's Dance]] 10% (50% V) · [[Guardian Angel]] 9% (70% V) · [[Hubris]] 6% (29% V) · [[Trinity Force]] 4% (56% V) · [[Black Cleaver]] 2% (50% V) · [[Kaenic Rookern]] 2% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 62% V, ×1.7 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 47 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 37 parties, 57% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 30 parties, 47% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 36 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 60% V

**Face à (même poste)** : [[Lee Sin]] 44% (23) · [[Kha'Zix]] 42% (12) · [[Jayce]] 50% (10) · [[Hecarim]] 20% (10) · [[Taliyah]] 50% (10) · [[Graves]] 50% (10) · [[Wukong]] 44% (9) · [[Nidalee]] 44% (9) · [[Rengar]] 75% (8) · [[Xin Zhao]] 50% (8)

### Mid : 13 parties · 54% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 7 | 54% | 43% |
| 1er objet : [[Kraken Slayer]] | 3 | 23% | 33% |
| 1er objet : [[Immortal Shieldbow]] | 2 | 15% | 100% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 1 | 8% | 100% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 1 | 8% | 0% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[The Collector]] | 1 | 8% | 0% |
| Bottes : [[Berserker's Greaves]] | 4 | 31% | 50% |
| Bottes : [[Gluttonous Greaves]] | 4 | 31% | 50% |
| Bottes : [[Mercury's Treads]] | 3 | 23% | 67% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 6 | 46% | 67% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 23% | 33% |
| Sorts : Flash + Ignite | 7 | 54% | 71% |
| Sorts : Flash + Teleport | 5 | 38% | 20% |
| Compétences : Q>E>W (QWEQQRQEQEREEW) | 13 | 100% | 54% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Tenacity & Slow Resist | 1 | 8% | 0% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Coup de Grace]] · [[Legend Alacrity]] · Attack Speed, Adaptive Force, Health Scaling | 1 | 8% | 100% |

**Objets les plus achetés** : [[The Collector]] 77% (40% V) · [[Immortal Shieldbow]] 69% (67% V) · [[Infinity Edge]] 23% (33% V) · [[Kraken Slayer]] 23% (33% V) · [[Lord Dominik's Regards]] 23% (67% V) · [[Blade of The Ruined King]] 8% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Immortal Shieldbow]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 67% V, ×75.0 plus souvent

## Conseils
**Avec :**
-

**Contre :**
-
