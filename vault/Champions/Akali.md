---
type: champion
id: Akali
key: 84
patch: "16.23.1"
classes: [Assassin]
profile: [AP, Assassin]
resource: Energy
attack: 5
defense: 3
magic: 8
difficulty: 7
---
# Akali, the Rogue Assassin

Classes : [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5094 apparitions : **93% de dégâts magiques**, soins 199/min, contrôle 0.1 s/min, encaisse 1563/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 119 |
| Régén PV | 9 | 0.9 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 23 | 4.7 |
| RM | 37 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 3.2% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Assassin's Mark
Dealing spell damage to a champion creates a ring of energy around them. Exiting that ring empowers Akali's next Attack with bonus range and damage.

- **Portée** : 0
- `EnergyRestore` = ByCharLevelBreakpoints
- `Damage` = ByCharLevelBreakpoints + 60% bonus AD + 55% AP
- `PassiveSpeedBonus` = {4ce08984}
- Valeurs : `PassiveAPRatio` 0.55 · `PassiveBADRatio` 0.6 · `Level1MS` 0.3 · `MSAdditionalBonusAtThreshold` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Five Point Strike
Akali throws out five kunai, dealing damage based on her bonus Attack Damage and Ability Power and slowing.

**Infobulle** : Akali slings kunai in an arc, dealing {{ damage }} magic damage and Slowing enemies at the tip by {{ slowpercentage*100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 110 / 100 / 90 / 80 / 70
- **Portée** : 550
- `Damage` = 45 / 70 / 95 / 120 / 145 + 65% AD + 60% AP
- Valeurs : `BaseDamageNamed` 45 / 70 / 95 / 120 / 145 · `tADRatio` 0.65 · `SlowDuration` 0.5 · `SlowPercentage` 0.5 · `BonusDamageToMinions` 1 · `APRatio` 0.6

### W · Twilight Shroud
Akali drops a cover of smoke and briefly gains Move Speed. While inside the shroud, Akali becomes invisible and unable to be selected by enemy spells and attacks. Attacking or using abilities will briefly reveal her.

**Infobulle** : Akali drops a smoke bomb, unleashing a spreading cover of smoke lasting {{ baseduration }} seconds and granting herself {{ movementspeed }}% Move Speed decaying over {{ movementspeedduration }} seconds.

Akali increases her max Energy by {{ energyrestore }} while the shroud is active. 

While inside the smoke, Akali is Invisible.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Portée** : 350
- `{955fbaa3}` = ByCharLevelBreakpoints
- Valeurs : `MovementSpeed` 30 / 35 / 40 / 45 / 50 · `EnergyRestore` 100 · `BaseDuration` 5 / 5.5 / 6 / 6.5 / 7 · `MaxDuration` 7 / 7.5 / 8 / 8.5 / 9 · `CloudRadius` 140 · `MovementSpeedDuration` 2 · `CherryBonusHaste` 30

### E · Shuriken Flip
Flip backward and fire a shuriken forward, dealing magic damage. The first enemy or smoke cloud hit is marked. Re-cast to dash to the marked target, dealing additional damage.

**Infobulle** : Akali flips backwards as she throws a shuriken, dealing {{ e1damage }} magic damage and marking the first enemy or smoke cloud hit. Akali can Recast this once to dash to the marked target, dealing {{ e2damagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 30
- **Portée** : 825
- `E1Damage` = 70 / 140 / 210 / 280 / 350 + 100% AD + 110% AP
- `E2DamageCalc` = 70 / 140 / 210 / 280 / 350 + 100% AD + 110% AP
- Valeurs : `BaseDamage` 70 / 140 / 210 / 280 / 350 · `SelfKnockbackRange` 400 · `E1PercentageOfTotal` 0.3 · `TotalADRatio` 1 · `TotalAPRatio` 1.1 · `E2PercentageOfTotal` 0.7

### R · Perfect Execution
Akali leaps in a direction, damaging enemies she strikes. Re-cast: Akali dashes in a direction, executing all enemies she strikes.

**Infobulle** : Akali vaults over an enemy champion, dealing {{ cast1damage }} magic damage to all enemies in her path. 

Akali can Recast after {{ cooldownbetweencasts }} seconds to execute a piercing thrust, dashing and dealing {{ cast2damagemin }} to {{ cast2damagemax }} magic damage based on missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Portée** : 675
- `Cast1Damage` = 110 / 220 / 330 + 50% bonus AD + 30% AP
- `Cast2DamageMin` = 70 / 140 / 210 + 30% AP
- Valeurs : `BaseDamage` 110 / 220 / 330 · `R2BaseDamage` 70 / 140 / 210 · `R1ADRatio` 0.5 · `R1APRatio` 0.3 · `R2APRatio` 0.3 · `MaxExecuteThreshold` 0.3 · `CooldownBetweenCasts` 2.5 · `DashDistance` 715

## Builds observés (haut niveau)
Source : 3405 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Akali Mid]] : 2342 parties · 49% de victoires · 1er objet [[Hextech Gunblade]]
- [[Akali Top]] : 1053 parties · 47% de victoires · 1er objet [[Hextech Gunblade]]
- [[Akali Support]] : 10 parties · 50% de victoires · 1er objet [[Hextech Gunblade]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Akali excels at killing fragile champions. Let your team initiate and then strike at the people in the back.
- Twilight Shroud offers safety in even the most dangerous situations. Use that time to save up energy for a quick strike later.

**Contre :**
- Akali can still be hit by area effect spells while obscured inside Twilight Shroud. Doing so will briefly reveal her position.
- Akali's Five Point Strike is powerful when used at maximum range and energy. Engage on her when she has low energy to maximize your chance of winning trades.
- Return to base if your Health is low and Akali has her ultimate available.
