---
type: champion
id: Maokai
key: 57
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 8
magic: 6
difficulty: 3
---
# Maokai, the Twisted Treant

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 185 apparitions : **88% de dégâts magiques**, soins 387/min, contrôle 2.2 s/min, encaisse 2115/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 665 | 109 |
| Régén PV | 5 | 0.75 |
| Mana | 375 | 43 |
| Régén ressource | 6 | 0.6 |
| Armure | 35 | 5.2 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.8 | 2.125% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Sap Magic
Maokai's basic attack also heals him and deals additional damage on a moderate cooldown. Each time Maokai casts a spell or is struck by an enemy's spell, this cooldown is reduced.

- **Portée** : 0
- `PassiveCooldown` = 30→20 (niv. 1→18)
- `PassiveHealingTotal` = StatBySubPart
- Valeurs : `PassiveCooldownReduction` 4 · `PassiveHealthThreshold` 0.95 · `JungPassCooldownReduction` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bramble Smash
Maokai knocks back nearby enemies with a shockwave, dealing magic damage and slowing them.

**Infobulle** : Maokai smashes his fist into the ground, dealing {{ totaldamage }} plus {{ basepercenthealth*100 }}% max Health magic damage and briefly Slowing. Nearby enemies are also Knocked Back.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 40
- **Portée** : 600
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 50% AP
- `TotalPercentHealth` = 0.025 / 0.03 / 0.035 / 0.04 / 0.045
- Valeurs : `BaseDamage` 75 / 120 / 165 / 210 / 255 · `SlowAmount` 0.99 · `SlowDuration` 0.25 · `LolipopRadius` 325 · `KnockbackSpeed` 950 · `KnockbackDistance` 400 · `BasePercentHealth` 0.025 / 0.03 / 0.035 / 0.04 / 0.045 · `NonChampMax` 9999 · `BonusMonsterDamage` 150 / 160 / 170 / 180 / 190 · `APRatio` 0.5

### W · Twisted Advance
Maokai contorts into a mass of moving roots, becoming untargetable and dashing to the target. Upon arrival, he roots the target.

**Infobulle** : Maokai transforms into a moving mass of roots, becoming Untargetable and dashing to an enemy. Upon arrival, he Roots the enemy for {{ rootduration }} second(s) and deals {{ totaldamage }} magic damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 525
- `TotalDamage` = 60 / 85 / 110 / 135 / 160 + 40% AP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `RootDuration` 1 / 1.1 / 1.2 / 1.3 / 1.4 · `DashSpeed` 1300

### E · Sapling Toss
Maokai flings a sapling to the target area to stand guard. More effective in brush.

**Infobulle** : Maokai flings a sapling, which stands watch for {{ saplingduration }} seconds. Saplings chase nearby enemies, detonating on arrival to deal {{ totaldamage }} magic damage and Slow surrounding enemies by {{ slowamount*100 }}% for {{ slowduration }} seconds. Sap Magic's Cooldown is reduced by an additional 4 seconds if the sapling hits an enemy champion or epic monster.

If placed in brush, Saplings instead last for {{ empoweredsaplingduration }} seconds and cause a larger explosion, dealing {{ totalempowereddamage }} magic damage over {{ empowereddotduration }} seconds and Slowing enemies by {{ empoweredslowamount }}.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1100
- `EmpoweredSaplingDuration` = 30 + 1.5% bonus Current HP
- `TotalDamage` = 50 / 75 / 100 / 125 / 150 + BaseApRatio × AP + 5% bonus Current HP
- `TotalEmpoweredDamage` = 100 / 150 / 200 / 250 / 300 + 50% AP + 10% bonus Current HP
- `EmpoweredSlowAmount` = 0.45 + 0.01% AP + StatBySubPart
- `SaplingMoveSpeed` = ByCharLevelBreakpoints
- Valeurs : `SaplingDuration` 30 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `GrowthDuration` 0.5 · `SlowAmount` 0.45 · `SlowDuration` 2 · `EmpoweredDoTDuration` 2 · `EmpoweredBaseDamage` 100 / 150 / 200 / 250 / 300 · `SaplingDetectionRadius` 550 · `BaseEmpoweredSlowAmount` 0.45 · `MaxTraps` 25000 · `BaseAPRatio` 0.25 · `EmpoweredAPRatio` 0.5

### R · Nature's Grasp
Maokai summons a colossal wall of brambles and thorns that slowly advances forwards, damaging and rooting any enemies in the path.

**Infobulle** : Maokai summons a colossal wave of brambles and thorns, Rooting enemies for {{ minrootduration }} to {{ maxrootduration }} seconds, increasing with distance travelled, and dealing {{ totaldamage }} magic damage. Hitting a champion gives Maokai {{ movehaste*100 }}% Move Speed, decaying over {{ hasteduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 110 / 90 s
- **Coût** : 100
- **Portée** : 3000
- `TotalDamage` = 150 / 225 / 300 + 75% AP
- Valeurs : `MinRootDuration` 0.75 · `MaxRootDuration` 2.25 · `BaseDamage` 150 / 225 / 300 · `MoveHaste` 0.4 / 0.5 / 0.6 · `HasteDuration` 2 · `RootDuration` 0.6

## Builds observés (haut niveau)
Source : 113 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Maokai Support]] : 66 parties · 55% de victoires · 1er objet [[Locket of the Iron Solari]]
- [[Maokai Top]] : 24 parties · 62% de victoires · 1er objet [[Unending Despair]] ⚠️ petit échantillon
- [[Maokai Jungle]] : 23 parties · 61% de victoires · 1er objet [[Liandry's Torment]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Saplings can be tossed into brush for empowered effect - but don't stack well.
- Try looking for flanks or other situations where Nature's Grasp is unavoidable or takes enemies by surprise.
- Maokai's passive makes him extremely durable against focus fire from spells - so long as he can still basic attack something.

**Contre :**
- Saplings will chase the first enemy that gets too close, but detonate after a few seconds or if they collide with other enemies. Be especially careful around brush sapling, as they are much more dangerous.
- The cooldown on Maokai's self healing is heavily gated on how many time you hit him with spells. Careful about wasting abilities on him.
- Maokai will avoid taking damage while he's using Twisted Advance, so don't waste your spells.
