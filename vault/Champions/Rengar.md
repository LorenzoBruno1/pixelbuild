---
type: champion
id: Rengar
key: 107
patch: "16.23.1"
classes: [Assassin, Fighter]
profile: [AD, Healer, Assassin]
resource: Ferocity
attack: 7
defense: 4
magic: 2
difficulty: 8
---
# Rengar, the Pridestalker

Classes : [[Classe Assassin]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1996 apparitions : **6% de dégâts magiques**, soins 475/min, contrôle 0.6 s/min, encaisse 1655/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 104 |
| Régén PV | 6 | 0.5 |
| Ferocity | 4 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.667 | 3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Unseen Predator
While in Brush, Rengar leaps at his target with his basic attack.

Rengar generates Ferocity whenever he casts an ability. At Max Ferocity, his next ability is empowered.

Killing enemy champions awards trophies on Rengar's Bonetooth Necklace, granting bonus attack damage.

- `EmpoweredMS` = ByCharLevelBreakpoints
- Valeurs : `MaxFerocity` 4 · `InCombatTimer` 10 · `InCombatTimerVisual` 10 · `EmpoweredMSDuration` 1.5 · `RengarPassiveRangeIncrease` 620 · `LeapFerocityGeneration` 1 · `BonusLeapRange` 620

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Savagery
Rengar's next Attack brutally stabs his target for bonus damage.

Ferocity effect: deals increased damage and grants Attack Speed.

**Infobulle** : Rengar's next 2 Attacks gain {{ asbonus }}% Attack Speed. The first Attack deals {{ qtotaldamage }} physical damage.

Max Ferocity: The first Attack deals {{ empoweredqtotaldamage }} physical damage and grants Rengar {{ empoweredqas }} Attack Speed for {{ asduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 450
- `EmpoweredQAS` = ByCharLevelBreakpoints
- `QBonusDamage` = 20 / 55 / 90 / 125 / 160 + 5% AD
- `{d4a43abe}` = ByCharLevelBreakpoints + 20% AD
- `{95c7ca04}` = SumOfSubParts
- `{f2ca2500}` = SumOfSubParts
- `QTotalDamage` = 20 / 55 / 90 / 125 / 160 + 100% AD + 5% AD
- `EmpoweredQTotalDamage` = ByCharLevelBreakpoints + 100% AD + 20% AD
- Valeurs : `BaseDamage` 20 / 55 / 90 / 125 / 160 · `BaseADRatio` 0.05 · `BaseADRatioTooltip` 5 · `EmpoweredADRatio` 0.2 · `TowerMod` 0.6 · `ASDuration` 5 · `ASBonus` 40 · `BuffDuration` 3

### W · Battle Roar
Rengar lets out a battle roar, damaging enemies and healing for some of the recent damage he has taken.

Ferocity effect: additionally breaks crowd control effects.

**Infobulle** : Rengar roars, dealing {{ totaldamage }} magic damage to nearby enemies and restoring {{ damagepercentagehealed }}% of the damage taken in the last {{ healingwindow }} seconds as Health.

Max Ferocity: Deals {{ totaldamageempowered }} magic damage and additionally cleanses Rengar of crowd control.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 450
- `BonusMonsterDamage` = 65→130 (niv. 1→18)
- `TotalDamage` = 50 / 80 / 110 / 140 / 170 + 80% AP
- `TotalDamageEmpowered` = ByCharLevelFormula + 80% AP
- Valeurs : `BaseDamage` 50 / 80 / 110 / 140 / 170 · `DamagePercentageHealed` 50 · `APRatio` 0.8 · `EmpoweredAPRatio` 0.8 · `HealingWindow` 1.5 · `CCImmuneDuration` 1.5 · `MonsterHealingMod` 100

### E · Bola Strike
Rengar throws a bola, slowing the first target hit for a short duration.

Ferocity effect: roots the target.

**Infobulle** : Rengar throws a bola, dealing {{ totaldamage }} physical damage to the first enemy hit, revealing and Slowing them by {{ slowamount }}% for {{ ccduration }} seconds.

Max Ferocity: Deals {{ totalempowereddamage }} physical damage and Roots for {{ ccduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 1000
- `TotalDamage` = 55 / 100 / 145 / 190 / 235 + 80% bonus AD
- `TotalEmpoweredDamage` = ByCharLevelBreakpoints + 80% bonus AD
- Valeurs : `RevealDuration` 2 · `BaseDamage` 55 / 100 / 145 / 190 / 235 · `SlowAmount` 30 / 45 / 60 / 75 / 90 · `CCDuration` 1.75 · `BonusADRatio` 0.8

### R · Thrill of the Hunt
Rengar's predatory instincts take over, Camouflaging him and revealing the nearest enemy champion in a large radius around him. During Thrill of the Hunt, Rengar gains Move Speed and he can leap to the tracked enemy without being in brush, reducing their armor.

**Infobulle** : Passive: Rengar will also leap Attack when Camouflaged.

Active: Rengar gains {{ stealthms }}% Move Speed and True Sight in a small area around the nearest enemy champion for {{ stealthduration }} seconds.

After {{ fadetime }} seconds, Rengar becomes Camouflaged and can leap without being in Brush. Leaping to the nearest champion deals an additional {{ bonusdamage }} physical damage, shreds {{ armorshred }} Armor for {{ armorshredduration }} seconds, and ends this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Portée** : 2500 / 3000 / 3500
- `BonusDamage` = 100% AD
- Valeurs : `StealthDuration` 12 / 16 / 20 · `EnemyDetectionRange` 1600 · `SelfVisionRange` 2500 / 3000 / 3500 · `SelfRevealRange` 750 · `StealthMS` 40 / 50 / 60 · `FadeTime` 2 · `ArmorShred` 15 / 20 / 25 · `ArmorShredDuration` 4 · `LeapRange` 725

## Builds observés (haut niveau)
Source : 1320 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Rengar Jungle]] : 1182 parties · 48% de victoires · 1er objet [[Umbral Glaive]]
- [[Rengar Top]] : 81 parties · 54% de victoires · 1er objet [[Ravenous Hydra]]
- [[Rengar Support]] : 42 parties · 40% de victoires · 1er objet [[Umbral Glaive]]
- [[Rengar ADC]] : 15 parties · 67% de victoires · 1er objet [[Hubris]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Use Rengar's ultimate to find and assassinate high priority targets in team fights and skirmishes.
- A lot of Rengar's power comes from empowered abilities he uses at the right moment - choose wisely!
- Make sure to take paths through brush when chasing opponents to take advantage of Rengar's passive.

**Contre :**
- Rengar gains an empowered ability when his resource bar is full. Try to confront him when it's low.
- Rengar's passive enables him to leap out of brush, so avoid fighting him when near bushes.
- Rengar puts an indicator over the nearest enemy champion when he is camouflaged during his ultimate.
