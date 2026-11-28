---
type: champion
id: Samira
key: 360
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Samira, the Desert Rose

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1729 apparitions : **11% de dégâts magiques**, soins 304/min, contrôle 0.1 s/min, encaisse 1488/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 108 |
| Régén PV | 3.25 | 0.55 |
| Mana | 349 | 38 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 26 | 4.7 |
| RM | 33 | 1.1 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.658 | 3.3% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Daredevil Impulse
Samira builds a combo by hitting attacks or abilities unique from the previous hit. Samira's attacks in melee range deal additional magic damage. Samira's attacks against enemies affected by Immobilizing effects will dash her to her attack range. If the enemy is Knocked Up, she also keeps them Knocked Up briefly.

- **Portée** : 0
- `QueenMaxDashRange` = ByCharLevelBreakpoints
- `BonusMeleeDamage` = ByCharLevelBreakpoints + StatBySubPart
- `MSBonusNew` = ByCharLevelBreakpoints
- Valeurs : `SwordRange` 200 · `VisualBonusRange` 400 · `DurationTOOLTIP` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Flair
Samira fires a shot or swings her sword, dealing damage. If cast during Wild Rush, strike all enemies in her path upon completion.

**Infobulle** : Samira fires a shot, dealing {{ damagecalc }} physical damage to the first enemy hit.

If this Ability is cast towards an enemy in melee range, Samira will instead slash with her sword, dealing {{ damagecalc }} physical damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5 / 4 / 3 / 2 s
- **Coût** : 30
- **Portée** : 950
- `DamageCalc` = 0 / 5 / 10 / 15 / 20 + 110% AD
- Valeurs : `BaseDamage` 0 / 5 / 10 / 15 / 20 · `CheatingThreshold` 20 · `CritDamageMod` 0.5 · `LifestealMod` 1 · `QADRatio` 1.1

### W · Blade Whirl
Samira slashes around her, damaging enemies and destroying enemy missiles.

**Infobulle** : Samira slashes around her for {{ slashduration }} seconds, damaging enemies twice for {{ damagecalc }} physical damage each and destroying any enemy missiles that enter the area.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 30 / 28 / 26 / 24 / 22 s
- **Coût** : 60
- **Portée** : 325
- `DamageCalc` = 20 / 35 / 50 / 65 / 80 + 50% bonus AD
- Valeurs : `BaseDamage` 20 / 35 / 50 / 65 / 80 · `SlashDuration` 0.75

### E · Wild Rush
Samira dashes through an enemy (including structures), slashing enemies she passes through and gaining Attack Speed. Killing an enemy champion refreshes this ability's cooldown.

**Infobulle** : Samira dashes through an enemy (including structures), slashing enemies she passes through dealing {{ dashdamage }} magic damage and gaining {{ bonusattackspeed*100 }}% Attack Speed for {{ attackspeedduration }} seconds. 

If an enemy champion is killed within 3 seconds of Samira damaging them, This Ability's Cooldown is reset.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 40
- **Portée** : 600
- `DashDamage` = 50 / 60 / 70 / 80 / 90 + 20% bonus AD
- Valeurs : `BaseDamage` 50 / 60 / 70 / 80 / 90 · `BonusAttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `DashSpeed` 1600 · `DashTotalDistance` 650 · `AttackSpeedDuration` 5

### R · Inferno Trigger
Samira unleashes a torrent of shots from her weapons, wildly shooting all enemies surrounding her.

**Infobulle** : Samira can only use this Ability if her current Style rating is S. Using this Ability consumes all Style rating.

Samira unleashes a torrent of shots from her weapons, wildly shooting all enemies surrounding her 10 times over 2 seconds, each shot dealing {{ damagecalc }} physical damage and applying Life Steal at {{ lifestealmod*100 }}% effectiveness. Each shot can also critically strike.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Portée** : 600
- `DamageCalc` = 20 / 40 / 60 + 30% AD
- Valeurs : `BaseDamage` 20 / 40 / 60 · `BaseMSBonus` 0.02 · `LifestealMod` 1 · `MinionDamageMod` 0.25 · `ADRatio` 0.3

## Builds observés (haut niveau)
Source : 1216 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Samira ADC]] : 1216 parties · 52% de victoires · 1er objet [[The Collector]]

## Conseils
**Avec :**
-

**Contre :**
-
