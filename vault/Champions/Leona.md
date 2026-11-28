---
type: champion
id: Leona
key: 89
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 3
difficulty: 4
---
# Leona, the Radiant Dawn

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3612 apparitions : **70% de dégâts magiques**, soins 152/min, contrôle 1.9 s/min, encaisse 2085/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 646 | 101 |
| Régén PV | 8.5 | 0.85 |
| Mana | 302 | 40 |
| Régén ressource | 6 | 0.8 |
| Armure | 43 | 4.8 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 2.9% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Sunlight
Damaging spells afflict enemies with Sunlight for 1.5 seconds. When allied Champions deal damage to those targets, they consume the Sunlight to deal additional magic damage.

- **Portée** : 0
- `TotalDamage` = ByCharLevelFormula
- Valeurs : `MarkDuration` 2.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Shield of Daybreak
Leona uses her shield to perform her next basic attack, dealing bonus magic damage and stunning the target.

**Infobulle** : Leona's next Attack Stuns for {{ stunduration }} seconds and deals an additional {{ totaldamagetooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 100
- `TotalDamageTooltip` = 10 / 35 / 60 / 85 / 110 + 30% AP
- Valeurs : `StunDuration` 1 · `BaseDamage` 10 / 35 / 60 / 85 / 110

### W · Eclipse
Leona raises her shield to gain Damage Reduction, Armor, and Magic Resist. When the duration first ends, if there are nearby enemies, she will deal magic damage to them and prolong the duration of the effect.

**Infobulle** : Leona raises her shield, reducing incoming damage by {{ flatdamagereduction }} and gaining {{ bonusarmortooltip }} Armor and {{ bonusmrtooltip }} Magic Resist for {{ armormrduration }} seconds. Afterwards, her shield detonates, dealing {{ totaldamagetooltip }} magic damage to nearby enemies. If she hits at least one, she retains the Armor and Magic Resist bonuses for an additional {{ armormrduration }} seconds.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 450
- `BonusArmorTooltip` = 20 / 27.5 / 35 / 42.5 / 50 + 20% bonus Armor
- `BonusMRTooltip` = 20 / 27.5 / 35 / 42.5 / 50 + 20% bonus MS
- `TotalDamageTooltip` = 55 / 85 / 115 / 145 / 175 + 40% AP
- Valeurs : `FlatDamageReduction` 8 / 12 / 16 / 20 / 24 · `FlatDamageReductionMax` 0.5 · `APRatio` 0.4 · `ExplosionBaseDamage` 55 / 85 / 115 / 145 / 175 · `MRBaseBonus` 20 / 27.5 / 35 / 42.5 / 50 · `ArmorBaseBonus` 20 / 27.5 / 35 / 42.5 / 50 · `ArmorMRDuration` 3

### E · Zenith Blade
Leona projects a solar image of her sword, dealing magic damage to all enemies in a line. When the image fades, the last enemy champion struck will be briefly immobilized and Leona will dash to them.

**Infobulle** : Leona thrusts with a sword of light, dealing {{ totaldamagetooltip }} magic damage. The last champion struck will be Rooted for {{ rootduration }} seconds and Leona will dash to them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 875
- `TotalDamageTooltip` = 50 / 90 / 130 / 170 / 210 + 40% AP
- Valeurs : `BaseDamage` 50 / 90 / 130 / 170 / 210 · `RootDuration` 0.5

### R · Solar Flare
Leona calls down a beam of solar energy, dealing damage to enemies in an area. Enemies in the center of the area are stunned, while enemies on the outside are slowed.

**Infobulle** : Leona calls down a radiant beam of solar energy dealing {{ explosioncalculateddamage }} magic damage and Slowing by {{ slowpercent }}% for {{ ccduration }} seconds. Enemies in the center of the flare are Stunned instead of Slowed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 90 / 75 / 60 s
- **Coût** : 100
- **Portée** : 1200
- `{f4c90e5c}` = 30 / 40 / 50 + 15% AP
- `ExplosionCalculatedDamage` = 150 / 225 / 300 + 80% AP
- Valeurs : `OnHitBaseDamage` 30 / 40 / 50 · `OnHitStacks` 3 / 4 / 5 · `OnHitDuration` 5 · `AttackRangeIncrease` 100 · `OnHitAPRatio` 0.15 · `ExplosionBaseDamage` 150 / 225 / 300 · `ExplosionAPRatio` 0.8 · `SlowPercent` 80 · `CCDuration` 1.75

## Builds observés (haut niveau)
Source : 2387 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Leona Support]] : 2387 parties · 53% de victoires · 1er objet [[Locket of the Iron Solari]]

## Conseils
**Avec :**
- Lead the charge and mark your foes with Sunlight before your allies deal damage.
- Shield of Daybreak and Zenith Blade form a powerful offensive combo.
- You can absorb a huge amount of damage using Eclipse, but you must stay near enemies to gain the bonus duration.

**Contre :**
- When Leona activates Eclipse, you have three seconds to get away from her before she deals damage.
- Only foes in the center of Solar Flare get stunned, so you can often avoid this if you're quick.
