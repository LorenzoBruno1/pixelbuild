---
type: champion
id: Zyra
key: 143
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 3
magic: 8
difficulty: 7
---
# Zyra, Rise of the Thorns

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2320 apparitions : **95% de dégâts magiques**, soins 130/min, contrôle 1.6 s/min, encaisse 1027/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 574 | 93 |
| Régén PV | 5.5 | 0.5 |
| Mana | 418 | 25 |
| Régén ressource | 7 | 0.8 |
| Armure | 29 | 4.2 |
| RM | 30 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.681 | 2.11% |
| Portée | 575 | |
| Vitesse | 340 | |

## Passif · Garden of Thorns
Seeds spawn around Zyra periodically, becoming faster with level. Zyra can cast Deadly Spines or Grasping Roots near seeds to grow plants, who fight for Zyra.

- **Cooldown** : 8 s
- **Coût** : 70
- **Portée** : 1200
- `SeedCooldown` = 13.6→9.05 (niv. 1→18)
- `PlantDamage` = 15→75 (niv. 1→18) + 20% AP
- `monstermod` = 50→100 (niv. 1→18)
- `{c951f1e1}` = ByCharLevelBreakpoints
- Valeurs : `PlantDuration` 8 · `PlantBaseDmg` 12 · `PlantLvlScaling` 4 · `APRatio` 0.2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Deadly Spines
Thick vines spread through the ground and explode into spines, dealing magic damage to enemies within the area. If cast near a seed, Deadly Spines grows a Thorn Spitter plant, which fires at enemies from afar.

**Infobulle** : Zyra causes thick vines to spread and explode into spines, dealing {{ initialdamage }} magic damage.

If this Ability is cast near a Seed, the Seed grows into a Thorn Spitter that deals {{ spell.zyrap:plantdamage }} magic damage and lasts {{ spell.zyrap:plantduration }} seconds. Thorn Spitters have 575 range.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 55
- **Portée** : 800
- `InitialDamage` = 60 / 100 / 140 / 180 / 220 + 65% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220

### W · Rampant Growth
Zyra plants a seed, lasting up to 60 seconds. Deadly Spines and Grasping Roots cast near seeds will turn them into plants who fight for Zyra. Zyra can store multiple seeds at once, and killing enemies reduces Rampant Growth's recharge time.

**Infobulle** : Zyra plants a Seed that lasts {{ seedduration }} seconds. These Seeds grant True Sight of enemy champions that step on them for {{ visiongranted }} seconds, but are still destroyed.

This Ability has 2 charges with a {{ ammorechargetime }} second recharge time. Killing an enemy minion or monster reduces the recharge time by {{ killammorefundminion*100 }}%. Champion takedowns reduce the recharge time by {{ killammorefundchamp*100 }}% instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 850
- Valeurs : `KillAmmoRefundMinion` 0.35 · `KillAmmoRefundChamp` 1 · `VisionGranted` 2 · `SeedDuration` 60

### E · Grasping Roots
Zyra sends forth vines through the ground to ensnare her target, dealing damage and rooting enemies they come across. If cast near a seed, Grasping Roots grows a Vine Lasher, whose short range attacks reduce enemy Move Speed.

**Infobulle** : Zyra sends vines forward, Rooting for {{ rootduration }} second(s) and dealing {{ totaldamage }} magic damage. 

If this Ability passes near a Seed, the Seed grows into a Vine Lasher that deals {{ spell.zyrap:plantdamage }} magic damage and lasts {{ spell.zyrap:plantduration }} seconds. Vine Lashers have 400 range, and their Attacks Slow by {{ slowamountplantattack }}% for {{ slowdurationplantattack }} seconds. The Slow from multiple Vine Lashers stacks up to {{ maxslowstacks }} times.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 1100
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 60% AP
- Valeurs : `MaxSlowStacks` 2 · `PheromoneDuration` 4 · `RootDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `BaseDamage` 60 / 95 / 130 / 165 / 200 · `SlowAmountPlantAttack` 30 · `SlowDurationPlantAttack` 2

### R · Stranglethorns
Zyra summons a twisted thicket at her target location, dealing damage to enemies as it expands and knocking them airborne as it contracts. Plants within the thicket are enraged.

**Infobulle** : Zyra summons the fury of nature, growing a twisted thicket that deals {{ totaldamage }} magic damage. After 2 seconds, the vines snap upwards, Knocking Up for {{ knockupduration }} second.

Zyra's plants within the thicket become enraged, resetting their duration, gaining {{ enragedbonushealthpercent*100 }}% Health and Attacking for {{ plantdamagebonus }}% bonus damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 700
- `TotalDamage` = 200 / 300 / 400 + 70% AP
- Valeurs : `PlantDamageBonus` 50 · `KnockupDuration` 1 · `EnragedBonusHealthPercent` 0.5 · `BaseDamage` 200 / 300 / 400 · `EnragePlantsBonusDamage` 150

## Builds observés (haut niveau)
Source : 1499 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zyra Support]] : 828 parties · 53% de victoires · 1er objet [[Liandry's Torment]]
- [[Zyra Jungle]] : 544 parties · 54% de victoires · 1er objet [[Liandry's Torment]]
- [[Zyra ADC]] : 60 parties · 57% de victoires · 1er objet [[Liandry's Torment]]
- [[Zyra Mid]] : 50 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Zyra Top]] : 17 parties · 53% de victoires · 1er objet [[Liandry's Torment]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Placing a seed in your spell's path after you have cast it gives you the best chance of having a seed in the proper spot.
- Seeds grant vision to your team.
- Zyra is a great ambusher - look for opportunities to set a trap of seeds in brush, then lure enemies in.

**Contre :**
- Zyra's seeds can be destroyed by stepping on them. If she tries to grow them as you do, dodge back at the last moment. 
- Moving closer to Zyra can be a smart move if she places plants too far away from herself.
- Plants take fixed damage from attacks and effects, similar to wards. They also expire quickly on their own.
- Moving the fight to a different area will deprive Zyra of accumulated seeds.
- Seeds placed by Zyra's W are larger, a different color, and grant a small amount of vision to her team.
