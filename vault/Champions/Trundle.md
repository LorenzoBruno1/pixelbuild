---
type: champion
id: Trundle
key: 48
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 7
defense: 6
magic: 2
difficulty: 5
---
# Trundle, the Troll King

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1841 apparitions : **13% de dégâts magiques**, soins 592/min, contrôle 0.8 s/min, encaisse 2386/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 110 |
| Régén PV | 6 | 0.75 |
| Mana | 340 | 45 |
| Régén ressource | 7.5 | 0.6 |
| Armure | 37 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.67 | 2.9% |
| Portée | 175 | |
| Vitesse | 350 | |

## Passif · King's Tribute
When an enemy unit dies near Trundle, he heals for a percent of its maximum Health.

- **Portée** : 1400
- `RegenPercent` = 0.018→0.055 (niv. 1→18)

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Chomp
Trundle bites his opponent, dealing damage, briefly slowing and sapping some of their Attack Damage.

**Infobulle** : Trundle's next Attack deals {{ totaldamage }} physical damage and briefly Slows by {{ slowamount*100 }}%, then Trundle gains {{ bonusad }} Attack Damage for {{ sapdebuffduration }} seconds and the enemy loses {{ sappedad*-1 }} Attack Damage for the same duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 s
- **Coût** : 20
- **Portée** : 300
- `TotalDamage` = 10 / 30 / 50 / 70 / 90 + 115% / 125% / 135% / 145% / 155% AD
- Valeurs : `TooltipQADRatio` 0.15 / 0.25 / 0.35 / 0.45 / 0.55 · `BonusRange` 25 · `ADScaling` 1.15 / 1.25 / 1.35 / 1.45 / 1.55 · `BonusDamage` 10 / 30 / 50 / 70 / 90 · `BonusAD` 20 / 25 / 30 / 35 / 40 · `SappedAD` -10 / -12.5 / -15 / -17.5 / -20 · `SapDebuffDuration` 5 · `SlowDuration` 0.1 · `SlowAmount` 0.75 · `PrepDuration` 7

### W · Frozen Domain
Trundle turns target location into his domain, gaining Attack Speed, Move Speed, and increased healing from all sources while on it.

**Infobulle** : Trundle freezes an area for {{ duration }} seconds. While inside he gains {{ msbonus*100 }}% Move Speed, {{ asbonus*100 }}% Attack Speed, and {{ healingbonus*100 }}% increased healing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 40
- **Portée** : 750
- Valeurs : `MSBonus` 0.2 / 0.28 / 0.36 / 0.44 / 0.52 · `ASBonus` 0.3 / 0.5 / 0.7 / 0.9 / 1.1 · `HealingBonus` 0.25 · `Duration` 8 · `DomainArea` 775

### E · Pillar of Ice
Trundle creates an ice pillar at target location, becoming impassable terrain and slowing all nearby enemy units.

**Infobulle** : Trundle creates an icy pillar for {{ pillarduration }} seconds, briefly Knocking Back enemies directly over it and Slowing nearby enemies by {{ slowamount }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 19.5 / 18 / 16.5 / 15 s
- **Coût** : 75
- **Portée** : 1000
- Valeurs : `PillarDuration` 6 · `SlowAmount` 34 / 38 / 42 / 46 / 50 · `SlowRadius` 360 · `KnockbackRadius` 225 · `AllyDisplacementRange` 150 · `EnemyDisplacementRange` 225 · `EnemyDisplacementSpeed` 400 · `EnemyDisplacementGravity` 60

### R · Subjugate
Trundle immediately steals a percent of his target's Health, Armor and Magic Resistance. Over the next 4 seconds the amount of Health, Armor, and Magic Resistance stolen is doubled.

**Infobulle** : Trundle drains the lifeforce of an enemy champion, dealing {{ totalpercenthpdamage }} max Health magic damage and stealing {{ armormrshred*100 }}% Armor and Magic Resist over {{ actualdurationofdrainbuff }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 650
- `TotalPercentHPDamage` = 0.2 / 0.25 / 0.3 + 0.02% AP
- Valeurs : `PercentHPDamage` 0.2 / 0.25 / 0.3 · `ArmorMRShred` 0.4 · `DurationOfDrainForTooltip` 4 · `NumberOfTicks` 4 · `ShredDuration` 8 · `PercentOfDamageAndShredUpfront` 0.5 · `ActualDurationOfDrainBuff` 5 · `ScaleModelAmount` 0.02 · `PercentHPDamageAPRatio` 0.0002

## Builds observés (haut niveau)
Source : 1244 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Trundle Top]] : 737 parties · 49% de victoires · 1er objet [[Ravenous Hydra]]
- [[Trundle Jungle]] : 430 parties · 54% de victoires · 1er objet [[Trinity Force]]
- [[Trundle Support]] : 67 parties · 46% de victoires · 1er objet [[Bandlepipes]]
- [[Trundle Mid]] : 10 parties · 70% de victoires · 1er objet [[Ravenous Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Trundle excels at fighting within his Frozen Domain. Try to draw enemies onto it.
- Use Subjugate to soften a powerful enemy tank or to create a target for your team to focus fire.
- Chomp is good for lowering the physical damage of enemies; try to focus it on enemy physical damage dealers.

**Contre :**
- Trundle is very powerful at location-based combat. Try to draw him off of his Frozen Domain.
- Make sure to get out of his Pillar of Ice as quickly as possible, as it significantly slows you down.
