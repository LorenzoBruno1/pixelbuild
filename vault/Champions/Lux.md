---
type: champion
id: Lux
key: 99
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 4
magic: 9
difficulty: 5
---
# Lux, the Lady of Luminosity

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 7662 apparitions : **94% de dégâts magiques**, soins 74/min, contrôle 1.6 s/min, encaisse 1001/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 99 |
| Régén PV | 5.5 | 0.55 |
| Mana | 440 | 23.5 |
| Régén ressource | 9 | 0.8 |
| Armure | 21 | 5.2 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.669 | 3% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Illumination
Lux's damaging spells charge the target with energy for a few seconds. Lux's next attack ignites the energy, dealing bonus magic damage (depending on Lux's level) to the target.

- **Cooldown** : 0 s
- **Portée** : 0
- `TotalDamage` = ByCharLevelFormula + 35% AP
- Valeurs : `DebuffDuration` 6 · `APRatio` 0.35

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Light Binding
Lux releases a sphere of light that binds and deals damage to up to two enemy units.

**Infobulle** : Lux fires a ball of light, Rooting the first two enemies for {{ rootduration }} seconds and dealing {{ totaldamagett }} magic damage to each.{{ spellmodifierdescriptionappend }}

- **Coût** : 50
- **Portée** : 1175
- `TotalDamageTT` = 80 / 120 / 160 / 200 / 240 + 75% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `APRatio` 0.75 · `RootDuration` 2

### W · Prismatic Barrier
Lux throws her wand and bends the light around any friendly target it touches, protecting them from enemy damage.

**Infobulle** : Lux throws her wand, granting {{ totalshieldtt }} Shield for {{ shieldduration }} seconds to allies it passes through. Then it returns, granting the same Shield on its return.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1150
- `TotalShieldTT` = 40 / 55 / 70 / 85 / 100 + 40% AP
- Valeurs : `BaseShieldAmount` 40 / 55 / 70 / 85 / 100 · `APRatio` 0.4 · `ShieldDuration` 2.5

### E · Lucent Singularity
Fires an anomaly of twisted light to an area, which slows nearby enemies. Lux can detonate it to damage enemies in the area of effect.

**Infobulle** : Lux creates a light zone that Slows by {{ slowpercent }}% and reveals the area. After {{ slowzoneduration }} seconds or on Recasting this Ability, it detonates, dealing {{ totaldamagett }} magic damage and Slowing for an additional {{ slowlingerduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 1100
- `TotalDamageTT` = 65 / 115 / 165 / 215 / 265 + 80% AP
- `{ee9714e4}` = 25 / 30 / 35 / 40 / 45
- Valeurs : `VisionRadius` 650 · `SlowLingerDuration` 1 · `SlowPercent` 25 / 30 / 35 / 40 / 45 · `SlowZoneDuration` 5 · `BaseDamage` 65 / 115 / 165 / 215 / 265

### R · Final Spark
After gathering energy, Lux fires a beam of light that deals damage to all targets in the area. In addition, triggers Lux's passive ability and refreshes the Illumination debuff duration.

**Infobulle** : Lux fires a dazzling ray of light, dealing {{ totaldamage }} magic damage to all enemies in a line.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 60 / 50 / 40 s
- **Coût** : 100
- **Portée** : 3340
- `TotalDamage` = 300 / 400 / 500 + 120% AP
- Valeurs : `Damage` 300 / 400 / 500 · `ResetPercent` 0.3 / 0.4 / 0.5 · `ResetAssistWindow` 1.75

## Builds observés (haut niveau)
Source : 4664 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Lux Support]] : 2814 parties · 49% de victoires · 1er objet [[Luden's Echo]]
- [[Lux Mid]] : 1545 parties · 53% de victoires · 1er objet [[Luden's Echo]]
- [[Lux ADC]] : 271 parties · 52% de victoires · 1er objet [[Malignance]]
- [[Lux Top]] : 34 parties · 29% de victoires · 1er objet [[Luden's Echo]]

## Conseils
**Avec :**
- Lux has great zone control abilities. Try to set up Lucent Singularity to prevent an enemy's advance or escape.
- If you have trouble landing Prismatic Barrier, remember that it returns to you after it reaches max range. Try positioning yourself to hit your allies with its return trip.
- Lucent Singularity is a great scouting tool. Try throwing it into brush before walking into it to check for ambushes.

**Contre :**
- Lux has powerful zone control abilities. Try to spread out and attack from different directions so she cannot lock down a specific area.
- When retreating with low health, be prepared to dodge Lux's Final Spark, a red targeting beam fires prior to the main beam, so try to move to the side if possible.
