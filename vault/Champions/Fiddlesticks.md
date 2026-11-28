---
type: champion
id: Fiddlesticks
key: 9
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 9
---
# Fiddlesticks, the Ancient Fear

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1253 apparitions : **98% de dégâts magiques**, soins 418/min, contrôle 1.8 s/min, encaisse 1578/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 106 |
| Régén PV | 5.5 | 0.6 |
| Mana | 500 | 28 |
| Régén ressource | 8 | 0.8 |
| Armure | 34 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 480 | |
| Vitesse | 335 | |

## Passif · A Harmless Scarecrow
Fiddlesticks' trinket is replaced by scarecrow effigies.

- **Portée** : 0

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Terrify
Fiddlesticks damaging enemies with spells while unseen or targeting an enemy with Terrify's activation strikes a target unit with fear, causing it to flee in terror for a duration.

**Infobulle** : Passive: While unseen and out of combat or impersonating an Effigy, damaging an enemy with an ability Fears them for {{ fearduration }} second(s).

Active: Fear an enemy for {{ fearduration }} second(s) and deal {{ totalpercenthealthdamage }} current Health magic damage. If the target has recently been Feared by Fiddlesticks, instead deal {{ totalpercenthealthdamagefeared }} current Health magic damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14.5 / 14 / 13.5 / 13 s
- **Coût** : 65
- **Portée** : 575
- `TotalPercentHealthDamage` = 0.04 / 0.045 / 0.05 / 0.055 / 0.06 + 0.03% AP
- Valeurs : `MaxHealthDamage` 0.04 / 0.045 / 0.05 / 0.055 / 0.06 · `FearDuration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `MinimumDamage` 40 / 60 / 80 / 100 / 120

### W · Bountiful Harvest
Fiddlesticks drains health from nearby enemies, dealing bonus execute damage at the end of the duration.

**Infobulle** : Fiddlesticks channels and drains the souls of nearby enemies, dealing {{ draindamagecalc }} magic damage per second for 2 seconds, plus {{ percentfortooltip }}% missing Health magic damage at the end. Fiddlesticks restores {{ vamppercentage }}% of damage as Health.

If Fiddlesticks ends the channel without interruption, the remaining Cooldown is reduced by 60%.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 650
- `DrainDamageCalc` = 60 / 90 / 120 / 150 / 180 + 45% AP
- Valeurs : `DamagePerSecond` 60 / 90 / 120 / 150 / 180 · `TicksPerSecond` 4 · `VampPercentage` 25 / 32.5 / 40 / 47.5 / 55 · `DrainDuration` 2 · `DrainLeashRange` 725 · `PercentMultiplier` 0.12 / 0.145 / 0.17 / 0.195 / 0.22 · `PercentForTooltip` 12 / 14.5 / 17 / 19.5 / 22 · `MonsterDamageMod` 1.35 · `MonsterHealingMod` 0.45 · `MinionDamageMod` 0.5 · `MinionHealingMod` 15 · `MonsterMaxDamage` 400

### E · Reap
Fiddlesticks slashes an area with its scythe, slowing all enemies hit and silencing enemies hit in the center of the slash.

**Infobulle** : Fiddlesticks unleashes dark magic, dealing {{ damage }} magic damage and Slowing by {{ slowamount*-100 }}% for {{ silenceduration }} seconds. Enemies in the center are also Silenced for the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 850
- `Damage` = 70 / 105 / 140 / 175 / 210 + 50% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SlowAmount` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `EmpoweredSlowAmount` -0.5 / -0.55 / -0.6 / -0.65 / -0.7 · `CastRange` 850 · `SilenceDuration` 1.25

### R · Crowstorm
A murder of crows flock wildly around Fiddlesticks, dealing damage per second to all enemy units in the area.

**Infobulle** : Fiddlesticks channels for {{ channeltime }} seconds, then teleports and unleashes a murder of crows, dealing {{ totaldamage }} magic damage over {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 110 / 80 s
- **Coût** : 100
- **Portée** : 800
- `DamageDone` = 150 / 250 / 350 + 50% AP
- `APRatioFullDuration` = 50% AP
- `APRatioTick` = 50% AP
- `{d0d3db7f}` = 150 / 250 / 350 + 50% AP
- Valeurs : `DamagePerSecond` 150 / 250 / 350 · `APRatio` 0.5 · `Duration` 5 · `ChannelTime` 1.5

## Builds observés (haut niveau)
Source : 1045 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Fiddlesticks Jungle]] : 630 parties · 49% de victoires · 1er objet [[Malignance]]
- [[Fiddlesticks Support]] : 271 parties · 52% de victoires · 1er objet [[Malignance]]
- [[Fiddlesticks Top]] : 111 parties · 46% de victoires · 1er objet [[Malignance]]
- [[Fiddlesticks Mid]] : 33 parties · 52% de victoires · 1er objet [[Malignance]]

## Conseils
**Avec :**
-

**Contre :**
-
