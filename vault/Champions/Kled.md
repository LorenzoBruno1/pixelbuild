---
type: champion
id: Kled
key: 240
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Tank]
resource: Courage
attack: 8
defense: 2
magic: 2
difficulty: 7
---
# Kled, the Cantankerous Cavalier

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 149 apparitions : **6% de dégâts magiques**, soins 247/min, contrôle 0.4 s/min, encaisse 2567/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 410 | 84 |
| Régén PV | 6 | 0.75 |
| Courage | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 35 | 5.2 |
| RM | 28 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Skaarl, the Cowardly Lizard
Kled rides his trusty steed, Skaarl, who takes damage for him. When Skaarl's health depletes, Kled dismounts.

While dismounted, Kled's abilities change and he deals less damage to champions. Kled can restore Skaarl's courage by fighting enemies. At maximum courage, Kled remounts with a portion of Skaarl's health.

- **Cooldown** : 0 s
- **Portée** : 0
- `DismountedMS` = ByCharLevelBreakpoints
- `SkaarlHealth` = 400→1400 (niv. 1→18)
- `SkaarlRemountHealth` = ByCharLevelBreakpoints
- `DismountedResistBonus` = 4 + 1% bonus Current HP
- `MountCooldown` = 30
- `DismountedAttackPenalty` = ByCharLevelBreakpoints
- Valeurs : `CourageVsChamps` 15 · `CourageVsOther` 5 · `CourageLastHit` 5 · `DismountedResistRatio` 0.01 · `DismountedMSPenalty` 40 · `RemountDashDuration` 0.25 · `MountReturnTime` 0.25 · `DismountInvulnWindow` 0.5 · `DismountDistanceBase` 200 · `DismountSpeedRadius` 1200 · `ResistBonusPerEnemy` 0.3 · `ResistBonusRange` 1400 · `MountCD` 30

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bear Trap on a Rope
Kled throws a bear trap that damages and hooks an enemy champion. If shackled for a short duration, the target takes additional physical damage and is yanked toward Kled.

When dismounted, this ability is replaced by Pocket Pistol, a ranged gun blast that knocks back Kled and restores courage.

**Infobulle** : Mounted: Kled throws a bear trap that deals {{ totaldamage }} physical damage and hooks onto the first enemy champion or large jungle monster hit.

If Kled stays near a hooked enemy for {{ tetherpoptime }} seconds, he yanks out the trap, dealing {{ totalyankdamage }} physical damage, Pulling them, and Slowing by {{ slowamount*-100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 800
- `TotalDamage` = 30 / 55 / 80 / 105 / 130 + 60% bonus AD
- `DismountedQDamage` = 35 / 50 / 65 / 80 / 95 + 65% bonus AD
- Valeurs : `GrievousAmount` 0.4 · `GrievousDuration` 5 · `SlowAmount` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `SlowDuration` 2.5 · `CouragePerPellet` 5 · `DismountedBaseDamage` 35 / 50 / 65 / 80 / 95 · `FirstHitBaseDamage` 30 / 55 / 80 / 105 / 130 · `TetherPopTime` 1.75 · `TetherPopDamageMultiplier` 2 · `MinionDamageMultiplier` 1.5 · `MissileSpawnCheckRadius` 60

### W · Violent Tendencies
Kled gains massive attack speed for four attacks. The fourth attack deals more damage.

**Infobulle** : Passive: Kled's next Attack grants {{ attackspeed*100 }}% Attack Speed for four Attacks or {{ activeduration }} seconds.

The fourth hit deals an additional {{ baseflatdamage }} plus {{ percentdamage }} max Health physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Portée** : 0
- `PercentDamage` = 4.5 / 5 / 5.5 / 6 / 6.5 + 2% bonus AD + 0.4% bonus Current HP
- Valeurs : `WCooldown` 13 / 12 / 11 / 10 / 9 · `ChampCooldownRefund` 1.5 · `NonChampCooldownRefund` 0.5 · `AttackSpeed` 1.5 · `4HitMaxHealthDamage` 4.5 / 5 / 5.5 / 6 / 6.5 · `BaseFlatDamage` 20 / 30 / 40 / 50 / 60 · `ActiveDuration` 4 · `MonsterCap` 200

### E · Jousting
Kled dashes, dealing physical damage and gaining a short burst of speed. Kled can cast this ability again to dash back through his initial target, dealing the same damage.

**Infobulle** : Kled dashes, dealing {{ totaldamage }} physical damage to enemies he passes through, pulling minions and small monsters towards him.

If this Ability hits an enemy champion or large jungle monster, Kled gains {{ movespeed*100 }}% Move Speed for {{ movespeedduration }} second(s) and can Recast within {{ recastwindow }} seconds to dash back through the same target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Portée** : 550
- `TotalDamage` = 35 / 60 / 85 / 110 / 135 + 55% bonus AD
- Valeurs : `DashSpeed` 600 · `BaseDamage` 35 / 60 / 85 / 110 / 135 · `MoveSpeed` 0.5 · `MoveSpeedDuration` 1 · `RecastWindow` 3 · `PassthroughDistance` 350 · `TetherRange` 700

### R · Chaaaaaaaarge!!!
Kled and Skaarl charge to a location, leaving a speed-granting trail behind them and gaining a shield. Skaarl locks onto and rams the first enemy champion encountered.

**Infobulle** : Kled charges toward an area, leaving a trail that grants allies increasing Move Speed. While charging and for 2 seconds after Kled gains up to {{ maximumshield }} Shield. Skaarl rams the first enemy champion encountered, dealing {{ minimumdamagetooltip }} to {{ maximumchargedamage }} max Health magic damage (based on distance travelled) and briefly Knocking Back.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 125 / 110 s
- **Portée** : 3500 / 4000 / 4500
- `{31b91b32}` = 300% bonus AD
- `{598e3ed3}` = 4 / 6 / 8 + 3% bonus AD
- `MaximumShield` = 200 / 300 / 400 + 300% bonus AD
- `MaximumChargeDamage` = 4 / 6 / 8 + 3% bonus AD
- `MinimumDamageTooltip` = 4 / 6 / 8 + 3% bonus AD
- Valeurs : `ShieldCapBase` 200 / 300 / 400 · `PercentHPBase` 4 / 6 / 8 · `DashAreaRange` 700 · `BackwardsCheckRange` 150 · `AreaTriggerRadius` 500 · `TOOLTIPRange` 3500 / 4000 / 4500 · `SecondsToMaxPower` 3

## Builds observés (haut niveau)
Source : 103 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 103 parties · 41% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Titanic Hydra]] | 67 | 65% | 45% |
| 1er objet : [[Profane Hydra]] | 18 | 18% | 39% |
| 1er objet : [[Ravenous Hydra]] | 3 | 3% | 33% |
| Core : [[Titanic Hydra]] → [[Overlord's Bloodmail]] → [[Hullbreaker]] | 9 | 9% | 78% |
| Core : [[Titanic Hydra]] → [[Sterak's Gage]] → [[Black Cleaver]] | 6 | 6% | 50% |
| Core : [[Titanic Hydra]] → [[Black Cleaver]] → [[Hullbreaker]] | 4 | 4% | 75% |
| Bottes : [[Plated Steelcaps]] | 60 | 58% | 52% |
| Bottes : [[Mercury's Treads]] | 19 | 18% | 32% |
| Bottes : [[Boots of Swiftness]] | 4 | 4% | 25% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 33 | 32% | 30% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 31 | 30% | 42% |
| Sorts : Flash + Ignite | 66 | 64% | 39% |
| Sorts : Exhaust + Flash | 14 | 14% | 36% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEER) | 97 | 94% | 42% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 3 | 3% | 33% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Demolish]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 21 | 20% | 38% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Demolish]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 8% | 50% |

**Objets les plus achetés** : [[Titanic Hydra]] 67% (44% V) · [[Black Cleaver]] 37% (50% V) · [[Hullbreaker]] 30% (45% V) · [[Profane Hydra]] 19% (35% V) · [[Overlord's Bloodmail]] 16% (59% V) · [[Lord Dominik's Regards]] 15% (40% V) · [[Sterak's Gage]] 11% (36% V) · [[Serpent's Fang]] 10% (30% V) · [[Voltaic Cyclosword]] 7% (43% V) · [[Death's Dance]] 5% (0% V) · [[Mortal Reminder]] 5% (60% V) · [[Eclipse]] 5% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 33% V, ×3.4 plus souvent
- [[Overlord's Bloodmail]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 42% V, ×2.0 plus souvent
- [[Overlord's Bloodmail]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 40% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 44 parties, 46% V

**Face à (même poste)** : [[Yorick]] 50% (8) · [[Olaf]] 50% (8) · [[Garen]] 67% (6) · [[Zaahen]] 0% (5) · [[Renekton]] 20% (5) · [[Urgot]] 40% (5) · [[Darius]] 50% (4) · [[K'Sante]] 0% (4) · [[Jayce]] 50% (4) · [[Yone]] 50% (4)

## Conseils
**Avec :**
- Kled generates some courage by killing minions, but gets much more from fighting Champions.
- The last hit of Violent Tendencies deals more damage than the first three - make sure you hit it!
- Chaaaaaaaarge!!! can be cast at a great range. Try and predict where the enemy team will be by the time you reach them.

**Contre :**
- Kled generates courage by damaging enemies with his Pocket Pistol and basic attacks, killing minions, and attacking structures or epic monsters.
- Watch Kled's courage bar when he's off his mount - when it reaches 100%, he will remount and regain a significant amount of health.
- Kled is much more threatening when he has Violent Tendencies ready.
