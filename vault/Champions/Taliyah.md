---
type: champion
id: Taliyah
key: 163
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 1
defense: 7
magic: 8
difficulty: 5
---
# Taliyah, the Stoneweaver

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2654 apparitions : **96% de dégâts magiques**, soins 146/min, contrôle 1.2 s/min, encaisse 1101/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 550 | 104 |
| Régén PV | 6.5 | 0.65 |
| Mana | 470 | 30 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 4.7 |
| RM | 28 | 1.3 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 1.36% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Rock Surfing
Taliyah gains Move Speed near walls.

- **Portée** : 0
- `TotalMS` = ByCharLevelBreakpoints
- Valeurs : `FallOffTime` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Threaded Volley
Taliyah throws a volley of rocks in a target direction, moving freely as she casts. This creates Worked Ground below her. If Taliyah casts Threaded Volley on Worked Ground, she consumes the ground to throw a stronger boulder that slows enemies.

**Infobulle** : Taliyah hurls 5 rocks, each dealing {{ rockdamage }} magic damage in an area around the first enemy hit while creating Worked Ground at that area. Subsequent hits against the same enemy deal {{ extramissilereduceddamagepercent }}% less damage.

Casts on worked ground cost {{ bigrockmanacost }} Mana and have {{ workedgroundcdr*100 }}% less Cooldown, consume the Worked Ground, and hurl a boulder that Slows enemies it hits by {{ slowpercent*100 }}% for {{ slowduration }} seconds, dealing {{ bigrockdamage }} magic damage to the primary target. Monsters hit by the boulder are Stunned for {{ monsterstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 1000
- `RockDamage` = 55 / 72.5 / 90 / 108 / 125 + 50% AP
- `TotalBonusFlatMonsterDamage` = 20 / 25 / 30 / 35 / 40
- Valeurs : `WorkedGroundCDR` 0.5 · `MinimumWorkedGroundCD` 0.75 · `BigRockDamageMult` 1.8 · `BaseDamage` 55 / 72.5 / 90 / 108 / 125 · `ExtraMissileReducedDamagePercent` 60 · `MonsterBonusFlatDamage` 20 / 25 / 30 / 35 / 40 · `SlowPercent` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `SlowDuration` 1.5 · `MonsterStunDuration` 3 · `AoERadius` 175 · `AoERadiusBig` 225 · `APRatio` 0.5 · `GroundExhaustDuration` 30 · `BigRockManaCost` 10 · `GroundExhaustRadius` 400

### W · Seismic Shove
Taliyah causes an area of ground to erupt and throws enemies within it in a direction of her choosing.

**Infobulle** : Taliyah quakes the earth, Knocking enemies in an area in the chosen direction.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12.5 / 11 / 9.5 / 8 s
- **Coût** : 40 / 30 / 20 / 10 / 0
- **Portée** : 900
- Valeurs : `KnockupDelay` 0.5 · `ThrowDistance` 400

### E · Unraveled Earth
Taliyah creates a slowing minefield. If enemies dash through it or are knocked through it, the mines explode and stun them.

**Infobulle** : Taliyah scatters loose stones in an area, Slowing enemies hit by {{ slowpercent*100 }}% and dealing {{ scatterdamage }} magic damage. The stones detonate when enemies dash or are Knocked through them, Stunning for the remaining movement duration + {{ stunduration }} seconds and dealing {{ detonationdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 90
- **Portée** : 950
- `ScatterDamage` = 70 / 115 / 160 / 205 / 250 + 70% AP
- `DetonationDamage` = 30 / 45 / 60 / 75 / 90 + 30% AP
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `BaseDetonationDamage` 30 / 45 / 60 / 75 / 90 · `MonsterModPercent` 2.25 · `StunDuration` 0.75 · `MaxStunDuration` 2 · `MineDamageFalloff` 0.25 · `DelayBetweenRows` 0.17 · `SlowPercent` 0.2 · `MineLifetime` 4 · `MineRadius` 85

### R · Weaver's Wall
Taliyah creates a very long wall and then surfs it.

**Infobulle** : Taliyah creates a massive earthen wall for {{ wallduration }} seconds. If she immediately Recasts, she will ride along the wall as it unravels. Moving or being immobilized will end the ride.

This ability cannot be cast if Taliyah has taken damage from Champions or structures within the last {{ damagelockouttime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 150 / 120 s
- **Coût** : 100
- **Portée** : 2500 / 4500 / 6500
- Valeurs : `DamageLockoutTime` 3 · `MaxJumpRange` 700 · `MinJumpRange` 150 · `MaxJumpRangeOverWalls` 1000 · `WallDuration` 4 · `WallLength` 2500 / 4500 / 6500 · `DCapPassive` 0.1 · `MissileSpeed` 2000 · `ManaCost` 100

## Builds observés (haut niveau)
Source : 1907 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Taliyah Mid]] : 849 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Taliyah Jungle]] : 818 parties · 50% de victoires · 1er objet [[Blackfire Torch]]
- [[Taliyah ADC]] : 154 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Taliyah Support]] : 64 parties · 44% de victoires · 1er objet [[Luden's Echo]]
- [[Taliyah Top]] : 22 parties · 41% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Try to throw enemies into Unraveled Earth using Seismic Shove.
- Remember, you don't always have to ride Weaver's Wall.
- Once you have Rylai's Crystal Scepter, casting Threaded Volley at enemies chasing you is a great way of making them regret everything.

**Contre :**
- When Taliyah casts Unraveled Earth in the lane, be on the lookout for Seismic Shove. If she throws you into her minefield, the throws and stones will break your bones.
- Taliyah's Threaded Volley is locked into a direction. If she's throwing rocks at you, dodge to the side!
