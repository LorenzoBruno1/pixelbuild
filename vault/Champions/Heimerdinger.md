---
type: champion
id: Heimerdinger
key: 74
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 2
defense: 6
magic: 8
difficulty: 8
---
# Heimerdinger, the Revered Inventor

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 185 apparitions : **95% de dégâts magiques**, soins 75/min, contrôle 0.8 s/min, encaisse 991/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 558 | 105 |
| Régén PV | 7 | 0.55 |
| Mana | 385 | 20 |
| Régén ressource | 8 | 0.8 |
| Armure | 19 | 4.2 |
| RM | 30 | 1.3 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.658 | 1.36% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Hextech Affinity
Gain Move Speed while near allied towers and turrets deployed by Heimerdinger.

- Valeurs : `MovementSpeed` 0.2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · H-28 G Evolution Turret
Heimerdinger lays down a rapid-fire cannon turret equipped with a secondary pass-through beam attack (turrets deal half damage to towers).

**Infobulle** : Heimerdinger constructs a Turret that attacks nearby enemies. Heimerdinger can have {{ maxturrets }} turrets active at once. Turrets slowly build up charge. At max charge, they fire a stronger attack.

If Heimerdinger gets too far away, his Turrets will deactivate after 8 seconds.

This Ability has {{ maxkits }} charges.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1 s
- **Coût** : 20
- **Portée** : 350
- `TurretHealth` = 130→640 (niv. 1→18) + StatBySubPart
- `{f0517331}` = ByCharLevelBreakpoints
- `{8109ae7b}` = ByCharLevelBreakpoints
- `KitCooldown` = 20
- `BeamCooldown` = 90
- `Damage` = 7 / 11 / 15 / 19 / 23 + 35% AP
- `DamageBeam` = 40 / 60 / 80 / 100 / 120 + 55% AP
- Valeurs : `MaxTurrets` 3 · `MaxKits` 3 · `KitCost` 1 · `DistanceToHeimer` 900 · `BaseDamage` 7 / 11 / 15 / 19 / 23 · `BaseDamageBeam` 40 / 60 / 80 / 100 / 120 · `TurretAPRatio` 0.35 · `BeamAPRatio` 0.55 · `TurretHealthMod` 1

### W · Hextech Micro-Rockets
Heimerdinger fires long-range rockets that converge on his cursor.

**Infobulle** : Heimerdinger unleashes a barrage of {{ rockets }} rockets that deal {{ damage }} magic damage to the first enemy hit. Additional rocket hits deal reduced damage.

Max Damage: {{ totaldamage }} magic damage.

Nearby Turrets gain 20% charge per rocket that hits a champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1325
- `Damage` = 50 / 75 / 100 / 125 / 150 + 55% AP
- `ExtraHitDamage` = 10 / 15 / 20 / 25 / 30 + 12% AP
- `TotalDamage` = 90 / 135 / 180 / 225 / 270 + 103% AP
- Valeurs : `Rockets` 5 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `ExtraHitBaseDamage` 10 / 15 / 20 / 25 / 30 · `TotalBaseDamage` 90 / 135 / 180 / 225 / 270 · `InitialDamageAPRatio` 0.55

### E · CH-2 Electron Storm Grenade
Heimerdinger lobs a grenade at a location, dealing damage to enemy units, as well as stunning anyone directly hit and slowing surrounding units.

**Infobulle** : Heimerdinger hurls a grenade that deals {{ damage }} magic damage in an area and Slows by {{ slowpercent.0*100 }}% for {{ slowduration }} seconds. Enemies in the center are also Stunned for {{ stunduration }} seconds.

Hitting a champion fully charges nearby Turrets.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 85
- **Portée** : 970
- `Damage` = 60 / 100 / 140 / 180 / 220 + 60% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `SlowDuration` 2 · `SlowPercent` 0.35 · `StunDuration` 1.5

### R · UPGRADE!!!
Heimerdinger invents an upgrade, causing his next spell to have increased effects.

**Infobulle** : Heimerdinger upgrades his next non-ultimate Ability.

H-28Q Apex Turret: Place an upgraded Turret for 8 seconds that doesn't count towards Heimerdinger's max turrets, deals {{ qultdamage }} magic damage per shot and {{ qultdamagebeam }} magic damage per charged shot. Its attacks deal damage in an area, Slow by 25% for 2 seconds, and it is immune to crowd control.

Hextech Rocket Swarm: Fires 4 waves of rockets that each deal {{ wultdamage }} magic damage. Champions and jungle monsters hit by additional rockets take reduced damage, and minions take increased damage. Max Damage: {{ wulttotaldamage }} magic damage. 

CH-3X Lightning Grenade: Throws a bouncing grenade that discharges three times, dealing {{ eultdamage }} magic damage. The Stun and Slow areas are larger.

Recast: Cancel this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 1
- `QUltTurretHealth` = ByCharLevelBreakpoints + 50% AP
- `QUltDamage` = 80 / 100 / 120 + 35% AP
- `QUltDamageBeam` = 100 / 140 / 180 + 70% AP
- `WUltDamage` = 135 / 180 / 225 + 45% AP
- `{a8af07ef}` = 32 / 45 / 58 + 12% AP
- `WUltTotalDamage` = 503 / 698 / 892 + 183% AP
- `EUltDamage` = 100 / 200 / 300 + 60% AP
- `RQTurretResists` = ByCharLevelBreakpoints
- Valeurs : `QUltBaseDamage` 80 / 100 / 120 · `QUltBaseDamageBeam` 100 / 140 / 180 · `WUltBaseDamage` 135 / 180 / 225 · `WUltExtraHitBaseDamage` 32 / 45 / 58 · `WUltTotalBaseDamage` 503 / 698 / 892 · `EUltBaseDamage` 100 / 200 / 300 · `WUltSecondaryAPRatio` 0.12 · `WUltPrimaryAPRatio` 0.45 · `WUltPrimaryBaseDamage` 135 / 180 / 225 · `WUltSecondaryBaseDamage` 28 / 39 / 49

## Builds observés (haut niveau)
Source : 161 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Heimerdinger Top]] : 110 parties · 46% de victoires · 1er objet [[Blackfire Torch]]
- [[Heimerdinger Mid]] : 22 parties · 64% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon
- [[Heimerdinger ADC]] : 19 parties · 58% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon
- [[Heimerdinger Support]] : 10 parties · 20% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Turret placement can be a deciding factor in a battle. Against most enemies turrets are best when they can support each other, but if the enemy has a lot of area of effect damage your turrets can be destroyed quickly. Placing turrets in brush can lead to a surprise attack in your favor.
- The success of Electron Storm Grenade is very important to Heimerdinger's survival. The slow and stun both are capable of keeping enemies in place long enough to punish them, but it is also the first line of defense against a surprise attack.
- Spreading out Hextech Micro-Rockets leads to more reliable damage and more efficiency against multiple targets, but focusing it creates the biggest impact.

**Contre :**
- It's better to destroy all of Heimerdinger's turrets at once with the help of creeps than to fight them one at a time.
- Be wary of Heimerdinger's Upgrade!!!, as he can use it to find an answer to most trouble he gets into. Once his ultimate is down, go in for the kill!
