---
type: champion
id: Gragas
key: 79
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 7
magic: 6
difficulty: 5
---
# Gragas, the Rabble Rouser

Classes : [[Classe Fighter]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 264 apparitions : **92% de dégâts magiques**, soins 377/min, contrôle 1.5 s/min, encaisse 1811/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 115 |
| Régén PV | 5.5 | 0.5 |
| Mana | 400 | 47 |
| Régén ressource | 6 | 0.8 |
| Armure | 38 | 5 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.675 | 2.05% |
| Portée | 125 | |
| Vitesse | 330 | |

## Passif · Happy Hour
Gragas periodically heals upon using a skill.

- **Cooldown** : 12 s
- **Portée** : 0
- `HealAmount` = 5.5% Current HP
- `HealCooldown` = {4ce08984}
- Valeurs : `HealRatio` 0.055 · `Level1Value` 12 · `AdditionalBonusAtThisLevel` -2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Barrel Roll
Gragas rolls his cask to a location, which can be activated to explode or will explode on its own after 4 seconds. The potency of the explosion increases over time. Enemies struck by the blast have their Move Speed slowed.

**Infobulle** : Gragas rolls a cask that explodes after {{ barrelmaxduration }} seconds, dealing between {{ mindamage }} magic damage and {{ maxdamage }} magic damage and Slowing for between {{ slowpercent }} and {{ slowpercent*1.5 }}% for {{ slowduration }} seconds. The damage and Slow increase with time the cask spent before exploding. 

Gragas can Recast to detonate the cask early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80
- **Portée** : 850
- `MinDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowPercent` 40 / 45 / 50 / 55 / 60 · `SlowDuration` 2 · `BarrelMaxDuration` 4 · `BarrelCookMaxTime` 2 · `BarrelCookMaxAmp` 150 · `MinionDamageMod` 70

### W · Drunken Rage
Gragas samples his latest brew for 1 second. After finishing, he becomes boisterous and belligerent, dealing magic damage to all nearby enemies on his next basic attack and reducing damage received.

**Infobulle** : Gragas samples his brew, reducing incoming damage by {{ damagereduction }} for {{ defenseduration }} seconds and empowering his next Attack to deal an additional {{ totaldamage }} plus {{ maxhppercentdamage }}% max Health magic damage to the target and surrounding enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 30
- **Portée** : 20
- `DamageReduction` = 10 / 14 / 18 / 22 / 26 + 4% AP
- `TotalDamage` = 20 / 50 / 80 / 110 / 140 + 70% AP
- Valeurs : `AttackRangeBuff` 50 · `MaxHPPercentDamage` 7 · `BaseDamageReduction` 10 / 14 / 18 / 22 / 26 · `DamageReductionAP` 0.04 · `BaseDamage` 20 / 50 / 80 / 110 / 140 · `BaseDamageAP` 0.7 · `MonsterDamageCap` 300 · `DefenseDuration` 2.5 · `AttackDuration` 5 · `TurretDamageMod` 0.5

### E · Body Slam
Gragas charges to a location and collides with the first enemy unit he comes across, dealing damage to all nearby enemy units and stunning them.

**Infobulle** : Gragas charges forward, colliding with the first enemy, Knocking Up nearby enemies for {{ stunduration }} second and dealing {{ totaldamage }} magic damage to them.

This Ability's Cooldown is reduced by {{ cooldownrefund*100 }}% if Gragas collides with an enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13.5 / 13 / 12.5 / 12 s
- **Coût** : 50
- **Portée** : 600
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 60% AP
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.6 · `CooldownRefund` 0.4 · `StunDuration` 1 · `DashSpeed` 900 · `HitboxArea` 180 · `ForwardHitbox` 40

### R · Explosive Cask
Gragas hurls his cask to a location, dealing damage and knocking back enemies caught in the blast radius.

**Infobulle** : Gragas hurls his cask, dealing {{ damagedone }} magic damage and Knocking Away enemies from the impact zone.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 1000
- `DamageDone` = 200 / 300 / 400 + 80% AP
- Valeurs : `BaseDamage` 200 / 300 / 400 · `APRatio` 0.8 · `KnockbackDistance` 900

## Builds observés (haut niveau)
Source : 165 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Gragas Top]] : 102 parties · 48% de victoires · 1er objet [[Rod of Ages]]
- [[Gragas Jungle]] : 30 parties · 63% de victoires · 1er objet [[Lich Bane]]
- [[Gragas Mid]] : 19 parties · 58% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon
- [[Gragas Support]] : 14 parties · 36% de victoires · 1er objet [[Locket of the Iron Solari]] ⚠️ petit échantillon

## Conseils
**Avec :**
- The damage reduction from Drunken Rage is applied when you start drinking, try to use it when you see damage coming your way.
- Try to knock enemies back into your towers with Explosive Cask.
- Try to combo Body Slam with Explosive Cask to set up kills for your team.

**Contre :**
- Gragas can knock everybody away with his ultimate. Be careful that you don't get knocked into him or, worse, an enemy tower.
- Body Slam is on a very low cooldown, making it difficult to pursue Gragas. Don't overextend yourself chasing him.
