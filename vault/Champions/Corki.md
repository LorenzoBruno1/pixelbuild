---
type: champion
id: Corki
key: 42
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 8
defense: 3
magic: 6
difficulty: 6
---
# Corki, the Daring Bombardier

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2541 apparitions : **22% de dégâts magiques**, soins 146/min, contrôle 0.1 s/min, encaisse 1238/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 100 |
| Régén PV | 5.5 | 0.55 |
| Mana | 350 | 40 |
| Régén ressource | 7.4 | 0.7 |
| Armure | 27 | 4.5 |
| RM | 33 | 1.1 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.644 | 2.8% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Hextech Munitions
A percentage of Corki's basic attack damage is dealt as bonus true damage.

- **Portée** : 0
- `BasicAttackTOOLTIP` = 20% AD
- Valeurs : `AttackConversion` 0.2 · `InitialCD` 10 · `PackageDuration` 45 · `BonusMS` 0.4 · `SubsequentCD` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Phosphorus Bomb
Corki fires a flash bomb at a target location, dealing magic damage to enemies in the area. This attack additionally reveals units in the area for a duration.

**Infobulle** : Corki lobs a bomb, dealing {{ totaldamage }} magic damage. The area and champions hit are revealed for {{ revealduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 825
- `TotalDamage` = 60 / 105 / 150 / 195 / 240 + 125% bonus AD + 100% AP
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `RevealDuration` 6 · `ADRatio` 1.25 · `APRatio` 1

### W · Valkyrie
Corki flies a short distance, dropping bombs that create a trail of fire that damages opponents who remain in it.

**Infobulle** : Corki flies over and scorches a path, burning it for {{ trailduration }} seconds. Enemies in the fire take up to {{ maximumdamage }} magic damage over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 600
- `MaximumDamage` = 150 / 225 / 300 / 375 / 450 + 150% AP + 200% bonus AD
- `DashSpeed` = 650 + 100% Crit
- Valeurs : `BaseDamage` 150 / 225 / 300 / 375 / 450 · `APRatio` 1.5 · `TrailDuration` 2.5 · `TicksPerSecond` 2 · `MaximumTicks` 5 · `DamageRadius` 200 · `DashSpeedBase` 650 · `DashSpeedRatio` 1 · `MinimumRange` 300 · `MaximumRange` 600 · `ADRatio` 2

### E · Gatling Gun
Corki's gatling gun rapidly fires in a cone in front of him, dealing damage and reducing enemy Armor and Magic Resist.

**Infobulle** : Corki fires a gatling gun in front of him, dealing {{ totaldamage }} physical damage over {{ sprayduration }} seconds and shredding up to {{ shredmax*-1 }} Armor and Magic Resist.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 600
- `TotalDamage` = 80 / 130 / 180 / 230 / 280 + 240% bonus AD
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `ADRatio` 2.4 · `SprayDuration` 4 · `TicksPerSecond` 4 · `ShredMax` -12 / -14 / -16 / -18 / -20 · `ShredCap` 4 · `ShredDuration` 2

### R · Missile Barrage
Corki fires a missile toward his target location that explodes on impact, dealing damage to enemies in an area. Corki stores missiles over time, up to a maximum. Every 3rd missile fired will be a Big One, dealing extra damage.

**Infobulle** : Corki fires a missile that explodes on the first enemy hit, dealing {{ rsmallmissiledamage }} physical damage to surrounding enemies. Every third missile instead deals {{ rbigmissiledamage }} physical damage.

This Ability has up to {{ maxammotooltip }} charges. Basic attacks against champions reduce the time between charges by {{ attackrefund }} seconds on hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 2 s
- **Coût** : 35
- **Portée** : 1225
- `RSmallMissileDamage` = 100 / 190 / 280 + 90% bonus AD
- `AttackRefund` = 1 + 200% Crit Dmg
- Valeurs : `BaseDamage` 100 / 190 / 280 · `ADRatio` 0.9 · `RBaseMissileRadius` 200 · `RBigOneMissileRadius` 300 · `RBigOneMultiplier` 2 · `CDReductionOnHit` 2 · `MaxAmmoTOOLTIP` 4 · `AmmoWhenLearned` 2

## Builds observés (haut niveau)
Source : 1826 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Corki ADC]] : 1482 parties · 50% de victoires · 1er objet [[Essence Reaver]]
- [[Corki Mid]] : 192 parties · 47% de victoires · 1er objet [[Trinity Force]]
- [[Corki Top]] : 152 parties · 42% de victoires · 1er objet [[Trinity Force]]

## Conseils
**Avec :**
- Phosphorus Bomb can be used to reveal enemy units that might be hiding in a nearby patch of brush.
- Valkyrie can be used defensively as well, so try using it for a quick escape.
- Corki can continue to attack while using Gatling Gun. Maximizing Gatling Gun is key to mastering Corki.

**Contre :**
- Watch out for Corki's Missile Barrage. They deal splash damage, so you can get hit even when hiding behind minions.
- Corki is vulnerable after he uses his Valkyrie or Special Delivery, so try switching focus to him if he uses them to enter a fight.
