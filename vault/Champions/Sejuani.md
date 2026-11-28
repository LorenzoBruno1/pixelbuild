---
type: champion
id: Sejuani
key: 113
patch: "16.23.1"
classes: [Tank]
profile: [Tank]
resource: Mana
attack: 5
defense: 7
magic: 6
difficulty: 4
---
# Sejuani, Fury of the North

Classes : [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1490 apparitions : **41% de dégâts magiques**, soins 347/min, contrôle 1.2 s/min, encaisse 2927/min.
Profils : [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 114 |
| Régén PV | 8.5 | 1 |
| Mana | 400 | 40 |
| Régén ressource | 7 | 0.7 |
| Armure | 34 | 5.45 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.688 | 3.5% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · Fury of the North
After being out of combat, Sejuani gains Frost Armor which grants Armor and Magic Resist and immunity to slows. Frost Armor persists for a short time after Sejuani takes damage.  Sejuani can damage a stunned enemy to shatter it, dealing massive magic damage.

- `PercentHPDamage` = 0.1
- `TotalArmorTooltip` = 10 + 75% bonus Armor
- `TotalMRTooltip` = 10 + 75% bonus MS
- `FrostArmorOOC` = 12→6 (niv. 1→18)
- Valeurs : `FrostArmorDuration` 3 · `EpicMonsterCap` 250 · `BonusArmorRatio` 0.75 · `BonusMRRatio` 0.75 · `BonusArmorBase` 10 · `BonusMRBase` 10 · `PercentHPDamageBase` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Arctic Assault
Sejuani charges forward, knocking enemies into the air. The charge stops after hitting an enemy champion.

**Infobulle** : Sejuani charges, dealing {{ totaldamagetooltip }} magic damage to enemies and Knocking them Up for {{ knockupdurationtooltiponly }} seconds. The charge ends after hitting an enemy champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16.5 / 15 / 13.5 / 12 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 650
- `TotalDamageTooltip` = 90 / 140 / 190 / 240 / 290 + 75% AP
- Valeurs : `BaseDamage` 90 / 140 / 190 / 240 / 290 · `APRatio` 0.75 · `MaxTravelDistance` 625 · `DashSpeed` 1000 · `KnockupDurationTOOLTIPONLY` 0.5

### W · Winter's Wrath
Sejuani swings her mace twice, dealing damage, slowing enemies and applying Frost stacks.

**Infobulle** : Sejuani swings her flail, dealing {{ firsthitdamagetooltip }} physical damage and Knocking Back minions and jungle monsters. She then lashes out again, dealing {{ secondhitdamagetooltip }} physical damage and briefly Slowing targets.

Both swings apply stacks of Permafrost.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 60
- **Portée** : 600
- `FirstHitDamageTooltip` = 5 / 15 / 25 / 35 / 45 + 30% AP + 4% Current HP
- `SecondHitDamageTooltip` = 5 / 25 / 45 / 65 / 85 + 60% AP + 8% Current HP
- Valeurs : `SlowAmount` 0.75 · `SlowDuration` 0.25 · `BaseDamageOne` 5 / 15 / 25 / 35 / 45 · `BaseDamageTwo` 5 / 25 / 45 / 65 / 85 · `APRatioOne` 0.3 · `APRatioTwo` 0.6 · `HPRatioOne` 0.04 · `HPRatioTwo` 0.08

### E · Permafrost
Sejuani freezes and stuns an enemy champion that has maximum Frost stacks.

**Infobulle** : Passive: Nearby melee allied champions' Attacks apply a stack to champions and jungle monsters.

Active: Sejuani deals {{ totaldamage }} magic damage to target enemy with 4 stacks and Stuns them for {{ ccduration }} second. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 20
- **Portée** : 560
- `TotalDamage` = 55 / 105 / 155 / 205 / 255 + 70% AP
- Valeurs : `PerChampionCD` 8 · `BaseDamage` 55 / 105 / 155 / 205 / 255 · `APRatio` 0.7 · `CCDuration` 1 · `MaxStacks` 4 · `StackDuration` 5 · `AuraRange` 1100

### R · Glacial Prison
Sejuani throws her bola that freezes and stuns the first champion hit and creates an ice storm that slows other enemies.

**Infobulle** : Sejuani throws her True Ice bola, Stunning and revealing the first enemy champion hit for {{ basestunduration }} second and dealing {{ minordamagetooltip }} magic damage.

If the bola travels at least 25% of its range, it Stuns and reveals for {{ empoweredstunduration }} seconds instead. It then also creates an ice storm that Slows surrounding enemies by {{ explosionslowamount }}% for {{ zoneduration }} seconds. All affected enemies take {{ totaldamagetooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 1300
- `TotalDamageTooltip` = 200 / 300 / 400 + 80% AP
- `MinorDamageTooltip` = 125 / 150 / 175 + 40% AP
- Valeurs : `BaseDamage` 125 / 150 / 175 · `BaseStunDuration` 1 · `ZoneDuration` 2 · `ExplosionSlowAmount` 80 · `ExplosionSlowDuration` 1 · `EmpoweredStunDuration` 1.5 · `EmpoweredBaseDamage` 200 / 300 / 400 · `ZoneSlowAmount` 30

## Builds observés (haut niveau)
Source : 1101 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Sejuani Jungle]] : 869 parties · 51% de victoires · 1er objet [[Heartsteel]]
- [[Sejuani Top]] : 146 parties · 47% de victoires · 1er objet [[Heartsteel]]
- [[Sejuani Support]] : 46 parties · 41% de victoires · 1er objet [[Heartsteel]]
- [[Sejuani Mid]] : 40 parties · 57% de victoires · 1er objet [[Hollow Radiance]]

## Conseils
**Avec :**
- Use Arctic Assault to escape bad situations, interupt channeled spells or chase runners.
- Melee allies can stack Frost for your Permafrost, keep an eye on who they are attacking.
- Save Glacial Prison for encounters where you have teammates present to take advantage of it.

**Contre :**
- Dodging Arctic Assault and Glacial Prison can give you a huge advantage.
- Focus on avoiding the second swing of Winter's Wrath which carries the brunt of the damage.
- Melee enemies can also stack Frost for Sejuani, be very careful around them.
