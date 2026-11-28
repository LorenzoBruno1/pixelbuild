---
type: champion
id: Briar
key: 233
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Fury
attack: 9
defense: 5
magic: 3
difficulty: 3
---
# Briar, the Restrained Hunger

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2044 apparitions : **10% de dégâts magiques**, soins 947/min, contrôle 1.0 s/min, encaisse 2186/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 95 |
| Régén PV | 0 | 0 |
| Fury | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 30 | 4.5 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.644 | 2% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Crimson Curse
Briar's attacks and abilities apply a stacking bleed that heals her for a portion of the damage it deals. Perpetually hungry, she gains increased healing based on her missing Health, but lacks innate Health Regeneration.

- **Portée** : 0
- `{15da76ad}` = 2→10 (niv. 1→18) + 10% bonus AD
- `{b38f3487}` = 0.4 + 0.025% bonus Current HP
- Valeurs : `BleedDuration` 5 · `BleedTickRate` 0.5 · `HealPercent` 0.25 · `HealShieldPerMissingHPPercent` 0.4 · `CurrentHealthPercentCost` 0.05 · `BleedPercentAdd` 0.25 · `MaxBleedStacks` 5 · `PercentOfBleedHealedOnKill` 1.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Head Rush
Briar leaps to a unit and hits enemies with The Heel Wheel (of Pain), stunning them and breaking their Armor.

**Infobulle** : Briar leaps to a target, Stunning it for {{ stunduration }} seconds, dealing {{ totaldamage }} physical damage and reducing {{ shredpercent*100 }}% Armor and Magic Resist for {{ shredduration }} seconds.

Briar will stop prioritizing champions if she casts this Ability on a minion or monster during Blood Frenzy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Portée** : 475
- `TotalDamage` = 60 / 85 / 110 / 135 / 160 + 60% AP + 80% bonus AD
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `DashSpeedBase` 600 · `ExtraDashSpeedBasedOnDistance` 300 · `StunDuration` 0.85 · `ShredPercent` 0.1 / 0.125 / 0.15 / 0.175 / 0.2 · `ShredDuration` 5

### W · Blood Frenzy / Snack Attack
Briar leaps forward and shatters her pillory, entering a Blood Frenzy that causes her to relentlessly pursue the nearest enemy (prioritizing champions). While frenzied, she gains increased Attack Speed and Move Speed, and her attacks deal damage in an area around her target.

Briar can reactivate this ability while frenzied to take a CHOMP out of her target on her next attack, dealing additional damage based on their missing Health, and healing Briar based on the damage she deals.

**Infobulle** : Briar leaps and enters a Blood Frenzy, self-taunting to the nearest enemy for {{ berserkduration }} seconds, prioritizing Champions. While in Blood Frenzy she gains {{ berserkas*100 }}% Attack Speed and {{ berserkms*100 }}% Move Speed, and her Attacks deal {{ totalaoedamage }} physical damage to enemies surrounding her target.

Briar can Recast this Ability to empower her next Attack. It deals {{ totalattackbonusdamage }} + {{ totalattackpercentmissinghealth }}% missing Health physical damage and heals Briar for {{ attackmaxhpheal }} + {{ attackhealpercent*100 }}% of the damage dealt.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Portée** : 350
- `TotalAttackBonusDamage` = 5 / 20 / 35 / 50 / 65 + 105% AD
- `TotalAoEDamage` = 60% / 70% / 80% / 90% / 100% AD
- `TotalAttackPercentMissingHealth` = 9 + 2.5% bonus AD
- `AttackMaxHPHeal` = 5% Current HP
- Valeurs : `TauntRange` 1000 · `MinDashDistance` 75 · `MaxDashDistance` 300 · `MaxRangeOverWalls` 650 · `DashSpeed` 1200 · `BerserkDuration` 5 · `BerserkAS` 0.55 / 0.65 / 0.75 / 0.85 / 0.95 · `BerserkMS` 0.24 / 0.33 / 0.42 / 0.51 / 0.6 · `AttackBonusDamage` 5 / 20 / 35 / 50 / 65 · `AttackPercentMissingHealth` 9 · `AttackHealPercent` 0.24 / 0.28 / 0.32 / 0.36 / 0.4 · `MaxMonsterDamage` 400 · `AoEAttackRadius` 275 · `AoEAttackDamagePercent` 0.6 / 0.7 / 0.8 / 0.9 / 1 · `MonsterAndMinionPercentMod` 0.1

### E · Chilling Scream
Briar refocuses her mind, removing Blood Frenzy and channeling energy into a powerful scream that damages and slows enemies. While charging, she takes reduced damage and heals for a portion of her max Health. A fully charged scream knocks foes back, dealing additional damage and stunning those who collide with a wall.

**Infobulle** : Begin Charging: Briar removes Blood Frenzy and gathers energy, gaining {{ drpercent }}% damage reduction and restoring {{ percentmaxhpheal }} Health over 1 second.

Release: Briar unleashes a scream that deals up to {{ damage }} magic damage based on time charged, and Slows by {{ slowpercent*100 }}% for {{ slowduration }} seconds. When fully charged, the scream Knocks Back enemies, dealing {{ wallhitdamage }} magic damage to those who hit a wall and Stunning them for {{ wallstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- `Damage` = 80 / 115 / 150 / 185 / 220 + 100% bonus AD + 100% AP
- `WallHitDamage` = 140 / 215 / 290 / 365 / 440 + 240% bonus AD + 240% AP
- `PercentMaxHPHeal` = 10% / 11.5% / 13% / 14.5% / 16% Current HP
- Valeurs : `MaxBaseDamage` 80 / 115 / 150 / 185 / 220 · `WallHitBaseDamage` 140 / 215 / 290 / 365 / 440 · `MinMissileRange` 400 · `MaxMissileRange` 600 · `Width` 380 · `RectangleDistanceBehindCaster` 100 · `RectangleDistanceInFrontOfCaster` 10 · `RKnockupHeight` 2 · `RKnockupDuration` 0.5 · `RKnockTowardsSpeed` 1800 · `WallStunDuration` 1.5 · `KnockbackDistance` 575 · `SlowPercent` 0.8 · `SlowDuration` 0.5 · `DRPercent` 35 · `HealHPPercent` 0.1 / 0.115 / 0.13 / 0.145 / 0.16

### R · Certain Death
Briar kicks her pillory's hemolith gemstone, marking the first champion it hits as her prey. She then beelines straight to them, fearing other surrounding enemies upon arriving at her target, and enters a state of complete hemomania. She will pursue her prey until death, gaining the benefits of Blood Frenzy as well as additional Armor, Magic Resistance, Life Steal, and Move Speed.

**Infobulle** : Briar kicks her pillory's hemolith gemstone and flies to the location of the first champion it hits, marking them as her prey. On landing, she deals {{ damage }} magic damage to everything nearby and causes enemies who are not her prey to Flee for {{ fearduration }} seconds. She then enters an empowered Blood Frenzy and will pursue her prey until death. During this time, she gains {{ totalresists }} Armor and Magic Resist, {{ lifestealpercent*100 }}% Lifesteal, and an additional {{ extramovespeedpercent*100 }}% Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Portée** : 12000
- `Damage` = 150 / 250 / 350 + 130% AP
- `TotalResists` = 20% AD
- Valeurs : `BaseDamage` 150 / 250 / 350 · `HuntDuration` 25000 · `FearDuration` 1.5 · `FleeSlowPercent` 0.35 · `AoERadius` 575 · `MinDashSpeed` 2500 · `MaxDashSpeed` 5000 · `IdealDashTime` 0.5 · `LifestealPercent` 0.1 / 0.15 / 0.2 · `ResistADRatio` 0.2 · `ExtraMoveSpeedPercent` 0.1 / 0.2 / 0.3

## Builds observés (haut niveau)
Source : 1383 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Briar Jungle]] : 1226 parties · 52% de victoires · 1er objet [[The Collector]]
- [[Briar Top]] : 79 parties · 37% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Briar Mid]] : 54 parties · 50% de victoires · 1er objet [[The Collector]]
- [[Briar Support]] : 24 parties · 42% de victoires · 1er objet [[The Collector]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
