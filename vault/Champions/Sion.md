---
type: champion
id: Sion
key: 14
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 5
defense: 9
magic: 3
difficulty: 5
---
# Sion, The Undead Juggernaut

Classes : [[Classe Tank]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1836 apparitions : **34% de dégâts magiques**, soins 334/min, contrôle 1.5 s/min, encaisse 3920/min.
Profils : [[Profil AD]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 95 |
| Régén PV | 9 | 0.8 |
| Mana | 400 | 52 |
| Régén ressource | 8 | 0.6 |
| Armure | 36 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.679 | 1.3% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Glory in Death
After being killed, Sion will temporarily reanimate with rapidly decaying Health. His attacks become very rapid, heal him, and deal bonus damage based on his target's maximum Health.

- **Portée** : 0
- Valeurs : `Lifesteal` 1 · `PercentMaxHP` 0.1 · `NonChampCap` 75 · `StructureMod` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Decimating Smash
Sion charges a powerful swing in an area in front of himself that will deal damage to enemies when released. If he charges for enough time, enemies hit by the swing will also be knocked up and stunned.

**Infobulle** : Begin Charging: Sion charges a heavy blow for up to 2 seconds.

Release: Sion slams his axe down, briefly Slowing and dealing between {{ mindamagetotal }} and {{ maxdamagetotal }} physical damage based on charge time. If Sion charged for at least 1 second, enemies are Knocked Up and Stunned for between {{ basestuntime }} and 2.25 seconds based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 45
- **Portée** : 10000
- `MinDamageTotal` = 30 / 45 / 60 / 75 / 90 + 40% / 50% / 60% / 70% / 80% AD
- `MaxDamageTotal` = 90 / 155 / 220 / 285 / 350 + 120% / 150% / 180% / 210% / 240% AD
- Valeurs : `ADRatioMin` 0.4 / 0.5 / 0.6 / 0.7 / 0.8 · `ADRatioMax` 1.2 / 1.5 / 1.8 / 2.1 / 2.4 · `LowDamage` 30 / 45 / 60 / 75 / 90 · `HighDamage` 90 / 155 / 220 / 285 / 350 · `MinionRatio` 60 · `MonsterRatio` 165 · `BaseStunTime` 1.25 · `SlowAmount` -0.8

### W · Soul Furnace
Sion shields himself and can reactivate after 3 seconds to deal Magic Damage to enemies nearby. When Sion kills enemies, he passively gains maximum Health.

**Infobulle** : Passive: Sion gains {{ hpperkill }} max Health when he kills a unit, or {{ hpperchampkill }} for champion takedowns, large minions and large monsters.

Active: Sion gains {{ totalshield }} Shield for 6 seconds. After {{ detonaterecastcooldown }} seconds if the shield still holds, Sion can Recast to detonate the shield to deal {{ totaldamage }} plus {{ maxhpdamageratio }}% max Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 65 / 70 / 75 / 80 / 85
- **Portée** : 500
- `TotalShield` = 60 / 75 / 90 / 105 / 120 + 40% AP + 8% / 10% / 12% / 14% / 16% Current HP
- `TotalDamage` = 40 / 65 / 90 / 115 / 140 + 40% AP
- Valeurs : `ShieldPercentHealthTooltip` 0.08 / 0.1 / 0.12 / 0.14 / 0.16 · `DamagePercentHealthTooltip` 0.1 / 0.11 / 0.12 / 0.13 / 0.14 · `HPPerChampKill` 15 · `HPPerKill` 4 · `HPPerLargeKill` 15 · `ShieldAPRatio` 0.4 · `DamageAPRatio` 0.4 · `BaseShield` 60 / 75 / 90 / 105 / 120 · `BaseDamage` 40 / 65 / 90 / 115 / 140 · `MaxHPDamageRatio` 14 · `DetonateRecastCooldown` 3 · `ShieldDuration` 6

### E · Roar of the Slayer
Sion fires a short range shockwave that damages and slows and reduces the Armor of the first enemy hit. If the shockwave hits a minion or monster, it will be knocked back, damaging, slowing, and reducing the Armor of all enemies that it passes through.

**Infobulle** : Sion fires a shockwave, dealing {{ totaldamage }} magic damage, Slowing them by {{ slowamount }}% for {{ slowduration }} seconds and removing {{ armorshred }}% Armor for {{ armorshredduration }} seconds. Non-champions hit are Knocked Back. Enemies hit by a Knocked Back unit take the same damage and effects.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 800
- `TotalDamage` = 65 / 100 / 135 / 170 / 205 + 55% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `SlowAmount` 40 / 45 / 50 / 55 / 60 · `ArmorShred` 25 · `SlowDuration` 2.5 · `ArmorShredDuration` 4 · `APRatio` 0.55

### R · Unstoppable Onslaught
Sion charges in a direction, ramping up speed over time. He can steer his charge slightly with the mouse cursor location. When he collides with an enemy he deals damage and knocks them up based on the distance he has charged.

**Infobulle** : Sion charges Unstoppably in a direction for 8 seconds, turning towards the mouse cursor. Sion stops on colliding with an enemy champion or wall or on Recasting this Ability.  

At the end of the charge, Sion deals between {{ mindamagetotal }} and {{ maxdamagetotal }} physical damage based on distance travelled. Enemies close to Sion are Stunned for between {{ minstunduration }} and {{ maxstunduration }} seconds based on distance travelled. Enemies in a larger area are Slowed by {{ slowamount }}% for 3 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 100 / 60 s
- **Coût** : 100
- **Portée** : 7500
- `MinDamageTotal` = 150 / 300 / 450 + 40% bonus AD
- `MaxDamageTotal` = 450 / 900 / 1350 + 120% bonus AD
- Valeurs : `MinDamage` 150 / 300 / 450 · `MaxDamage` 450 / 900 / 1350 · `SlowAmount` 40 / 45 / 50 · `MinionDamagePercent` 500 · `MinStunDuration` 0.75 · `MaxStunDuration` 1.75 · `MoveSpeedCap` 950

## Builds observés (haut niveau)
Source : 1295 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Sion Top]] : 911 parties · 48% de victoires · 1er objet [[Heartsteel]]
- [[Sion Mid]] : 176 parties · 53% de victoires · 1er objet [[Hollow Radiance]]
- [[Sion Jungle]] : 125 parties · 48% de victoires · 1er objet [[Heartsteel]]
- [[Sion Support]] : 69 parties · 56% de victoires · 1er objet [[Heartsteel]]
- [[Sion ADC]] : 14 parties · 43% de victoires · 1er objet [[Heartsteel]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You only have very slight turning ability during Unstoppable Onslaught, so make sure to use it in straight paths.
- Roar of the Slayer is a great setup ability to land a very powerful Decimating Smash.
- The Soul Furnace buff displays how much shield strength is remaining, use this information to time its explosion perfectly.

**Contre :**
- Even if Sion still hits a Decimating Smash, making him release the charge earlier reduces its impact.
- Use the time after Sion has died to reposition and prepare for his return.
