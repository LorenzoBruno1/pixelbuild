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

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 223 apparitions : **11% de dégâts magiques**, soins 1090/min, contrôle 1.1 s/min, encaisse 2381/min.
Tags : #AD · #Healer · #Tank · #Assassin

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
Source : 98 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 98 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Titanic Hydra]] | 35 | 36% | 51% |
| 1er objet : [[The Collector]] | 28 | 29% | 57% |
| 1er objet : [[Sundered Sky]] | 13 | 13% | 54% |
| Core : [[Titanic Hydra]] → [[Black Cleaver]] → [[Death's Dance]] | 17 | 17% | 71% |
| Core : [[The Collector]] → [[Lord Dominik's Regards]] → [[Titanic Hydra]] | 7 | 7% | 29% |
| Core : [[Sundered Sky]] → [[Blade of The Ruined King]] → [[Death's Dance]] | 7 | 7% | 57% |
| Bottes : [[Plated Steelcaps]] | 45 | 46% | 56% |
| Bottes : [[Mercury's Treads]] | 28 | 29% | 54% |
| Bottes : [[Gluttonous Greaves]] | 3 | 3% | 67% |
| Départ : [[Mosstomper Seedling]] + [[Stealth Ward]] | 18 | 18% | 67% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 16 | 16% | 44% |
| Sorts : Flash + Smite | 96 | 98% | 52% |
| Sorts : Smite + Ignite | 1 | 1% | 100% |
| Compétences : W>Q>E (WEQWWRWQWQRQQEEREE) | 96 | 98% | 51% |
| Compétences : W>E>Q (WEQWWRWEWEREEQQR) | 2 | 2% | 100% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 23 | 24% | 56% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 13 | 13% | 54% |

**Objets les plus achetés** : [[Titanic Hydra]] 59% (48% V) · [[Death's Dance]] 50% (63% V) · [[Black Cleaver]] 48% (55% V) · [[The Collector]] 36% (51% V) · [[Blade of The Ruined King]] 21% (52% V) · [[Lord Dominik's Regards]] 20% (60% V) · [[Sundered Sky]] 15% (53% V) · [[Spirit Visage]] 13% (38% V) · [[Guardian Angel]] 13% (69% V) · [[Profane Hydra]] 13% (77% V) · [[Endless Hunger]] 11% (55% V) · [[Infinity Edge]] 7% (43% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Guardian Angel]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 78% V, ×3.0 plus souvent
- [[Spirit Visage]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 44% V, ×2.5 plus souvent
- [[Sundered Sky]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 70% V, ×2.1 plus souvent, **acheté en 1er**
- [[Guardian Angel]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 75% V, ×1.8 plus souvent
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 46% V, ×1.7 plus souvent
- [[The Collector]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 42% V, ×1.6 plus souvent, **acheté en 1er**
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 29 parties, 62% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 56% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 26 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 18 parties, 50% V

**Face à (même poste)** : [[Taliyah]] 50% (6) · [[Lee Sin]] 17% (6) · [[Cho'Gath]] 100% (5) · [[Graves]] 80% (5) · [[Naafiri]] 50% (4) · [[Bel'Veth]] 25% (4) · [[Udyr]] 100% (4) · [[Nidalee]] 33% (3) · [[Trundle]] 33% (3) · [[Diana]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
