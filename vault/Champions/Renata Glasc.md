---
type: champion
id: Renata
key: 888
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 6
magic: 9
difficulty: 8
---
# Renata Glasc, the Chem-Baroness

Classes : [[Classe Support]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1145 apparitions : **78% de dégâts magiques**, soins 169/min, contrôle 1.0 s/min, encaisse 1379/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 545 | 94 |
| Régén PV | 5.5 | 0.55 |
| Mana | 350 | 50 |
| Régén ressource | 11.5 | 0.5 |
| Armure | 27 | 4.7 |
| RM | 30 | 1.3 |
| AD | 49 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Leverage
Renata's Attacks deal bonus damage and mark enemies. Renata's allies can damage marked enemies to deal bonus damage.

- **Cooldown** : 0 s
- **Portée** : 0
- `PercentAmpCalc` = ByCharLevelBreakpoints + 0.02% AP
- `PercentAmpCalcSelf` = ByCharLevelBreakpoints + 0.02% AP
- Valeurs : `PercentAmp` 0.1 · `APToPercentRatio` 0.0002 · `MonsterDamageCap` 150 · `PassiveDuration` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Handshake
Renata sends out a missile rooting the first enemy hit, and can recast the ability to throw the unit in a direction.

**Infobulle** : Renata sends out a missile from her arm, Rooting the first enemy hit for {{ rootduration }} second and dealing {{ totaldamage }} magic damage.

Recast: Renata Pulls the enemy in a direction, dealing {{ totaldamage }} magic damage to enemies they are thrown into and Stunning for {{ stunduration }} seconds if the thrown enemy is a champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 80
- **Portée** : 900
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 80% AP
- Valeurs : `Damage` 80 / 125 / 170 / 215 / 260 · `RootDuration` 1 · `SelfSlow` -0.3 · `StunDuration` 0.5 · `PullDistance` 275 · `APRatio` 0.8

### W · Bailout
Renata buffs an allied champion to fight harder, delaying their death and potentially saving them if they get a takedown.

**Infobulle** : Renata infuses an ally champion, granting {{ ascalc }} Attack Speed and {{ mscalc }} Move Speed towards enemies, increasing to {{ finalascalc }} Attack Speed and {{ finalmscalc }} Move Speed over {{ duration }} seconds. Takedowns refresh the duration of the buff.

If the ally would die, they instead return to full Health, which then decays over 3 seconds.

If they get a Takedown while decaying, they will be set to {{ triumphpercent }}% max Health and stop decaying.

The Champion's death can be delayed by healing or similar effects while in the decaying state, but cannot be prevented unless the Champion gets a Takedown. Champions can only delay their death once.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 28 / 27 / 26 / 25 / 24 s
- **Coût** : 80
- **Portée** : 800
- `ASCalc` = 10 / 15 / 20 / 25 / 30 + 1% AP
- `MSCalc` = 10 / 12.5 / 15 / 17.5 / 20 + 1% AP
- `{85d7d7f0}` = 10
- `FinalASCalc` = 10 / 15 / 20 / 25 / 30 + 1% AP
- `FinalMSCalc` = 10 / 12.5 / 15 / 17.5 / 20 + 1% AP
- Valeurs : `Duration` 5 · `BonusAttackSpeed` 10 / 15 / 20 / 25 / 30 · `BonusMoveSpeed` 10 / 12.5 / 15 / 17.5 / 20 · `APToPercentRatio` 0.01 · `TriumphPercent` 20 · `TicksBeforeDeath` 10 · `MaxStatMultiplier` 2 · `TicksPerSecond` 4 · `TagDuration` 6

### E · Loyalty Program
Renata sends out a pair of chemtech missiles, shielding allies and damaging and slowing enemies hit.

**Infobulle** : Renata sends out a pair of chemtech missiles, dealing {{ totaldamage }} magic damage and Slowing surrounding enemies and enemies hit by 30% for {{ slowduration }} seconds. Allies hit gain {{ shieldcalc }} Shield for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 800
- `TotalDamage` = 65 / 95 / 125 / 155 / 185 + 55% AP
- `{fe737c05}` = 30
- `ShieldCalc` = 50 / 65 / 80 / 95 / 110 + 50% AP
- Valeurs : `Damage` 65 / 95 / 125 / 155 / 185 · `SlowPercent` 30 · `ShieldValue` 50 / 65 / 80 / 95 / 110 · `ShieldDuration` 3 · `SlowDuration` 2 · `InitialAoE` 325 · `EndAoE` 225 · `ShieldAPRatio` 0.5

### R · Hostile Takeover
Renata sends out a wave of chemicals, causing any enemies hit to go Berserk.

**Infobulle** : Renata sends out a wave of chemicals, Berserking enemies for {{ berserkduration }} seconds, causing them to Attack the nearest unit, prioritizing their allies.

While Berserk, enemies gain {{ bonusattackspeed*100 }}% Attack Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 150 / 130 / 110 s
- **Coût** : 100
- **Portée** : 2000
- Valeurs : `BerserkDuration` 1.25 / 1.75 / 2.25 · `BonusAttackSpeed` 1

## Builds observés (haut niveau)
Source : 1022 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Renata Glasc Support]] : 1022 parties · 50% de victoires · 1er objet [[Locket of the Iron Solari]]

## Conseils
**Avec :**
-

**Contre :**
-
