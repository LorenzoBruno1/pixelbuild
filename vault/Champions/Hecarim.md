---
type: champion
id: Hecarim
key: 120
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 4
difficulty: 6
---
# Hecarim, the Shadow of War

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2456 apparitions : **16% de dégâts magiques**, soins 649/min, contrôle 0.7 s/min, encaisse 2515/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 106 |
| Régén PV | 7 | 0.75 |
| Mana | 280 | 40 |
| Régén ressource | 7 | 0.8 |
| Armure | 32 | 5.45 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.67 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Warpath
Hecarim gains Attack Damage equal to a percentage of his bonus Move Speed.

- **Portée** : 0
- `BonusAD` = StatBySubPart

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rampage
Hecarim cleaves nearby enemies dealing physical damage. If Hecarim damages at least one enemy, he increases the damage and lowers the cooldown of subsequent Rampages.

**Infobulle** : Hecarim cleaves nearby enemies for {{ damage }} physical damage. If this Ability hits, he gains a stack that decreases its Cooldown by {{ rampagecooldownreduction }} seconds and increases its damage by {{ rampagebonusdamageperc }}% for {{ buffduration }} seconds. Stacks up to {{ maxstacks }} times.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 28 / 26 / 24 / 22 / 20
- **Portée** : 350
- `Damage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- `RampageBonusDamagePerc` = 3 + 3% bonus AD
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `MinionDamageRatio` 0.6 · `RampageBonusRatio` 3 · `RampageDuration` 6 · `RampageCooldownReduction` 0.75 · `BaseDamageBonusAD` 0.9 · `MaxStacks` 3 · `BuffDuration` 8

### W · Spirit of Dread
Hecarim gains Armor and Magic Resist. Hecarim deals magic damage to nearby enemies, and gains Health equal to a percentage of any damage those enemies suffer.

**Infobulle** : Hecarim deals {{ totaldamage }} magic damage over {{ buffduration }} seconds to nearby enemies. 

Hecarim gains {{ resistamount }} Armor and Magic Resist and heals for {{ leechamount }}% of damage nearby enemies take from Hecarim and {{ allytooltipleachvalue }}% of damage taken from his allies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 525
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- `LeechAmount` = 25
- Valeurs : `NonSelfLeechRatio` 0.5 · `DamageLeechPerc` 25 · `Damage` 80 / 120 / 160 / 200 / 240 · `BuffDuration` 4 · `TickTime` 0.5 · `MinionHealCap` 120 / 150 / 180 / 210 / 240 · `ResistAmount` 5 / 10 / 15 / 20 / 25 · `HealBonusADRatio` 0.02 · `APRatio` 0.8

### E · Devastating Charge
Hecarim gains increasing Move Speed and can move through units for a short duration. His next attack knocks the target back and deals additional physical damage based on the distance he has traveled since activating the ability.

**Infobulle** : Hecarim becomes Ghosted and gains {{ minmovespeed*100 }}% Move Speed increasing to {{ maxmovespeed*100 }}% over {{ duration }} seconds. His next Attack Knocks Back and deals between {{ mindamage }} and {{ maxdamage }} physical damage. Knock Back distance and damage scales with distance travelled during this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 60
- **Portée** : 300
- `MinDamage` = 30 / 45 / 60 / 75 / 90 + 50% bonus AD
- Valeurs : `MinMoveSpeed` 0.25 · `MaxMoveSpeed` 0.65 · `MinBaseDamage` 30 / 45 / 60 / 75 / 90 · `BonusADRatio` 0.5 · `MaxBaseDamage` 60 / 90 / 120 / 150 / 180 · `MinKnockback` 150 · `MaxKnockback` 350 · `Duration` 4 · `DistanceToMaxDamage` 1200 · `TimeToMaxMoveSpeed` 2.5

### R · Onslaught of Shadows
Hecarim summons spectral riders and charges forward, dealing magic damage in a line. Hecarim creates a shockwave when he finishes his charge, causing nearby enemies to flee in terror.

**Infobulle** : Hecarim summons spectral riders and charges forward, dealing {{ damagedone }} magic damage. Hecarim unleashes a shockwave at the end of the charge that Fears for between {{ feardurationmin }} to {{ feardurationmax }} seconds, increased by charge distance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- `DamageDone` = 150 / 250 / 350 + 100% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `FearDurationMin` 0.75 · `FearDurationMax` 1.5 · `APRatio` 1 · `DashSpeed` 1100 · `MaxDashRange` 1000 · `RangeForMaxFearDuration` 950

## Builds observés (haut niveau)
Source : 1733 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Hecarim Jungle]] : 1733 parties · 53% de victoires · 1er objet [[Spear of Shojin]]

## Conseils
**Avec :**
- Spirit of Dread restores Health when nearby enemies take damage, including damage dealt by allies. Cast this during a large fight to maximize Hecarim's survivability.
- Devastating Charge deals more damage based on the distance traveled. Try using Onslaught of Shadows or Summoner Spells such as Ghost or Flash to maximize this damage.

**Contre :**
- Hecarim gains life from nearby enemies with Spirit of Dread but lacks durability, use burst damage.
- Hecarim's ultimate causes opponents to flee in terror. Spread out to reduce his power in fights.
