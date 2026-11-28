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

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3204 apparitions : **10% de dégâts magiques**, soins 465/min, contrôle 0.6 s/min, encaisse 1767/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Assassin]]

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
Source : 2157 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Viego Jungle]] : 2054 parties · 51% de victoires · 1er objet [[Kraken Slayer]]
- [[Viego Mid]] : 57 parties · 49% de victoires · 1er objet [[Kraken Slayer]]
- [[Viego Top]] : 36 parties · 50% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Viego ADC]] : 10 parties · 30% de victoires · 1er objet [[Kraken Slayer]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
