---
type: champion
id: Nasus
key: 75
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 7
defense: 5
magic: 6
difficulty: 6
---
# Nasus, the Curator of the Sands

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2959 apparitions : **26% de dégâts magiques**, soins 502/min, contrôle 0.7 s/min, encaisse 2913/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 104 |
| Régén PV | 9 | 0.9 |
| Mana | 326 | 62 |
| Régén ressource | 7.45 | 0.5 |
| Armure | 34 | 4.7 |
| RM | 32 | 2.05 |
| AD | 67 | 0 |
| Vitesse d'attaque | 0.638 | 3.48% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Soul Eater
Nasus drains his foe's spiritual energy, giving him bonus Life Steal.

- **Portée** : 0
- `LifestealTooltip` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Siphoning Strike
Nasus strikes his foe, dealing damage and increasing the power of his future Siphoning Strikes if he slays his target.

**Infobulle** : Nasus' next Attack deals {{ totaldamage }} physical damage. Killing an enemy with this Attack permanently increases its damage by {{ basicstacks }}, increased to {{ bigstacks }} against champions, large minions and large jungle monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7.5 / 6.5 / 5.5 / 4.5 / 3.5 s
- **Coût** : 20
- **Portée** : 255
- `TotalDamage` = 30 / 50 / 70 / 90 / 110 + 100% AD + BuffCounterByCoefficient
- `CritDamage` = ProductOfSubParts + BuffCounterByCoefficient
- Valeurs : `BonusRange` 50 · `BonusDamage` 30 / 50 / 70 / 90 / 110 · `BasicStacks` 4 · `BigStacks` 10 · `BuffDuration` 10

### W · Wither
Nasus ages an enemy champion, decelerating their Move Speed and Attack Speed over time.

**Infobulle** : Nasus ages a champion, Slowing them by {{ slowbase }}%, increasing to {{ maxslowtooltiponly }}% over {{ duration }} seconds. Their Attack Speed is also reduced by {{ attackspeedslowmult*100 }}% of the Slow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 80
- **Portée** : 700
- Valeurs : `SlowBase` 35 · `SlowPerTick` 3 / 6 / 9 / 12 / 15 · `MaxSlowTooltipOnly` 47 / 59 / 71 / 83 / 95 · `AttackSpeedSlowMult` 0.75 · `Duration` 5

### E · Spirit Fire
Nasus unleashes a spirit flame at a location, dealing damage and reducing the Armor of enemies who stand on it.

**Infobulle** : Nasus ignites a spirit flame, dealing {{ initialdamage }} magic damage. Enemies in the area lose {{ armorshredpercent*-100 }}% Armor and take {{ totaldotdamage }} magic damage over {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 650
- `TotalDotDamage` = 10 / 16 / 22 / 28 / 34 + 12% AP
- `InitialDamage` = 50 / 80 / 110 / 140 / 170 + 60% AP
- Valeurs : `DamagePerTick` 10 / 16 / 22 / 28 / 34 · `ArmorShredPercent` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `Duration` 5 · `InitialHitDamage` 50 / 80 / 110 / 140 / 170

### R · Fury of the Sands
Nasus unleashes a mighty sandstorm that batters nearby enemies. While the storm rages, he gains increased Health, Attack Range, damages nearby enemies, has a reduced cooldown on Siphoning Strike, and gains bonus Armor and Magic Resistance.

**Infobulle** : Nasus becomes empowered in the sandstorm for 15 seconds, increasing his maximum Health by {{ bonushealth }} and Armor and Magic Resistance by {{ initialresistgain }}.

While the storm rages, nearby enemies take {{ damagecalc }} of their maximum Health as magic damage each second and Siphoning Strike has a {{ qcdr*100 }}% reduced Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- `DamageCalc` = AoeDamagePercent + 0.01% AP
- Valeurs : `BonusHealth` 300 / 450 / 600 · `AttackRangeIncrease` 50 · `AOEDamagePercent` 0.03 / 0.04 / 0.05 · `TickRate` 0.5 · `InitialResistGain` 40 / 55 / 70 · `MaxDamageCap` 240 · `Duration` 15 · `QCDR` 0.5 · `SizeIncreasePercent` 0.3 / 0.35 / 0.4 · `BaseAoERadius` 376 · `MinAoERadius` 400

## Builds observés (haut niveau)
Source : 1725 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Nasus Top]] : 1330 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Nasus Mid]] : 281 parties · 56% de victoires · 1er objet [[Trinity Force]]
- [[Nasus Jungle]] : 92 parties · 47% de victoires · 1er objet [[Trinity Force]]
- [[Nasus Support]] : 22 parties · 32% de victoires · 1er objet [[Frozen Heart]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Paying attention to last hitting with Siphoning Strike will have a large impact at the end of a game.
- If you're solo, Spirit Fire is a great way to farm a lane. It can be bad if you're in a lane with 2 and you push too far. Find the right balance between Siphoning Strike last hits and AoE farming.
- If you have low defenses, people will focus you down even during your ultimate. Try buying some survivability items even in your DPS builds.

**Contre :**
- While transformed by his ultimate, Nasus is stronger than most champions in the League. Engage him only if you have a clear advantage.
- Max rank Wither is a very effective counter to Attack Damage characters, so try to avoid getting caught alone by it.
- Nasus is prone to being kited. Try not to engage him at full Health.
