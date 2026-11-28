---
type: champion
id: Ziggs
key: 115
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 4
magic: 9
difficulty: 4
---
# Ziggs, the Hexplosives Expert

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1926 apparitions : **97% de dégâts magiques**, soins 74/min, contrôle 0.6 s/min, encaisse 978/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 606 | 106 |
| Régén PV | 6.5 | 0.6 |
| Mana | 480 | 23.5 |
| Régén ressource | 8 | 0.8 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.656 | 2% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Short Fuse
Periodically, Ziggs' next basic attack deals bonus magic damage. This cooldown is reduced whenever Ziggs uses an ability.

- **Cooldown** : 12 s
- **Portée** : 0
- `TotalDamage` = ByCharLevelBreakpoints + 50% AP
- `SpellCdr` = ByCharLevelBreakpoints
- Valeurs : `APRatio` 0.5 · `StructureDamageRatio` 1.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bouncing Bomb
Ziggs throws a bouncing bomb that deals magic damage.

**Infobulle** : Ziggs throws a bouncing bomb that deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `TotalDamage` = 80 / 130 / 180 / 230 / 280 + 60% / 65% / 70% / 75% / 80% AP
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `APRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `MaxRange` 850 · `MaxRangeFirstBounce` 325 · `MaxRangeSecondBounce` 225 · `BombTriggerRange` 180 · `ExplosionRadius` 240 · `BoundingBoxTrigger` 70

### W · Satchel Charge
Ziggs flings an explosive charge that detonates after a delay, or when this ability is activated again. The explosion deals magic damage to enemies, knocking them away. Ziggs is also knocked away, but takes no damage. 

Ziggs can use the Satchel to hexplode vulnerable enemy turrets.

**Infobulle** : Ziggs flings an explosive charge that detonates after {{ bombduration }} seconds, or when this ability is Recast. It deals {{ totaldamage }} magic damage to enemies and Knocks them Back. Ziggs is also knocked away, but takes no damage.

Satchel Charge will automatically destroy towers below {{ turretdestroypercent*100 }}% of their Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 80
- **Portée** : 1000
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 50% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `BombDuration` 4 · `TurretDestroyPercent` 0.25 / 0.275 / 0.3 / 0.325 / 0.35 · `KnockbackSpeed` 600 · `KnockbackGravity` 50 · `KnockbackDistance` 500 · `ExplosionRadius` 325 · `KnockbackDistanceAlly` 775 · `PerceptionBubbleRadius` 400 · `PerceptionBubbleDuration` 6 · `CherryBonusHaste` 30

### E · Hexplosive Minefield
Ziggs scatters proximity mines that detonate on enemy contact, dealing magic damage and slowing. Successive mine detonations on the same target deal reduced damage.

**Infobulle** : Ziggs scatters proximity mines that detonate on enemy contact, dealing {{ totaldamage }} magic damage and Slows by {{ slow*-100 }}% for {{ slowduration }} seconds. Mines last {{ mineduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 900
- `TotalDamage` = 30 / 70 / 110 / 150 / 190 + 25% / 30% / 35% / 40% / 45% AP
- Valeurs : `APRatioPerMine` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `Slow` -0.1 / -0.2 / -0.3 / -0.4 / -0.5 · `DamagePerMine` 30 / 70 / 110 / 150 / 190 · `MineDuration` 10 · `SlowDuration` 1.5 · `SubsequentMineDamageMod` 0.4 · `TriggerRange` 135 · `MinePerceptionBubbleSize` 150

### R · Mega Inferno Bomb
Ziggs deploys his ultimate creation, the Mega Inferno Bomb, hurling it an enormous distance. Enemies in the primary blast zone take more damage than those farther away.

**Infobulle** : Ziggs hurls his ultimate creation, dealing {{ empowereddamage }} magic damage in the center of the blast radius, or {{ blastdamage }} magic damage at the edge.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 95 / 70 s
- **Coût** : 100
- **Portée** : 5000
- `EmpoweredDamage` = 300 / 500 / 700 + 100% AP
- Valeurs : `BaseDamage` 300 / 500 / 700 · `APRatio` 1 · `OuterRingModifier` 0.65 · `MaximumRadius` 525 · `EmpoweredRadius` 250

## Builds observés (haut niveau)
Source : 1254 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ziggs ADC]] : 684 parties · 48% de victoires · 1er objet [[Luden's Echo]]
- [[Ziggs Mid]] : 388 parties · 50% de victoires · 1er objet [[Luden's Echo]]
- [[Ziggs Support]] : 163 parties · 44% de victoires · 1er objet [[Luden's Echo]]
- [[Ziggs Top]] : 19 parties · 42% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Even if you're far from a fight you can still help from afar with Mega Inferno Bomb.
- Slowing your enemies with Hexplosive Minefield makes it easier to land other abilities.
- Knocking yourself over walls with Satchel Charge can be great when chasing after or escaping from enemies.

**Contre :**
- Don't step on Ziggs' mines! They'll slow you and make it much easier for him to hit you with his other abiltiies.
- Many of Ziggs' abilities have long cooldowns. Try catching him just after he's used his abilities.
- Ziggs' ultimate, Mega Inferno Bomb, deals more damage in the center of the explosion.
