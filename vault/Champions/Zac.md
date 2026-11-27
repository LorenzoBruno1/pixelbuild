---
type: champion
id: Zac
key: 154
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AP, Healer, HeavyCC, Tank]
resource: None
attack: 3
defense: 7
magic: 7
difficulty: 8
---
# Zac, the Secret Weapon

Classes : [[Classe Tank]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 352 apparitions : **93% de dégâts magiques**, soins 1768/min, contrôle 1.5 s/min, encaisse 2800/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 109 |
| Régén PV | 5 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 5.2 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.736 | 1.6% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Cell Division
Each time Zac hits an enemy with an ability, he sheds a chunk of himself that can be reabsorbed to restore Health. Upon taking fatal damage, Zac splits into 4 bloblets that attempt to recombine. If any bloblets remain, he will revive with an amount of Health depending on the Health of the surviving bloblets. Each bloblet has a percentage of Zac's maximum Health, Armor and Magic Resistance. This ability has a 5 minute cooldown.

- **Cooldown** : 300 s
- `HealPercent` = 0.04→0.08 (niv. 1→18)
- `ReviveBlobletDuration` = ByCharLevelBreakpoints
- Valeurs : `ReviveCooldown` 300

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Stretching Strikes
Zac stretches an arm, grabbing an enemy. Attacking a different enemy will cause him to throw both targets towards each other.

**Infobulle** : Zac stretches his arm out, attaching it to the first enemy hit to deal {{ totaldamage }} magic damage and briefly Slow them. Zac's next Attack gains increased range and applies the same damage and Slow. 

If Zac hits a different enemy with this Attack, he Knocks Up both towards each other. If they collide, they and surrounding enemies take {{ totaldamage }} magic damage and are briefly Slowed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12.5 / 11 / 9.5 / 8 s
- **Portée** : 800
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 30% AP + 3% bonus Current HP
- `MaxDamageTooltip` = ProductOfSubParts
- `HealthCostTooltip` = ProductOfSubParts
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `APRatio` 0.3 · `HealthRatio` 0.03 · `HPCost` 0.08 · `MissileRange` 800 · `SlowAmount` -0.4 · `SlowDuration` 0.5 · `TetherDuration` 2.5 · `TetherFalloffDistance` 900 · `MaxSlamDistance` 700 · `YankDistance` 300 · `CollisionAoE` 300

### W · Unstable Matter
Zac explodes outward towards nearby enemies, dealing a percentage of their maximum health as magic damage.

**Infobulle** : Zac's body erupts, dealing {{ basedamage }} + {{ displaypercentdamage }} max Health magic damage to nearby enemies.

Absorbing Goo reduces this Ability's Cooldown by 1 second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Portée** : 350
- `DisplayPercentDamage` = 4 / 5 / 6 / 7 / 8 + 3% AP
- `TooltipHealthCost` = ProductOfSubParts
- Valeurs : `BaseDamage` 40 / 50 / 60 / 70 / 80 · `APRatioToPercentDamage` 0.03 · `BaseMaxHealthDamage` 0.04 / 0.05 / 0.06 / 0.07 / 0.08 · `HealthPercentTooltip` 4 / 5 / 6 / 7 / 8 · `HPCost` 0.04 · `PercentHealthDamage` 0.04 / 0.05 / 0.06 / 0.07 / 0.08 · `RefundOnBlobPickup` 1 · `MaxMinionDamage` 200

### E · Elastic Slingshot
Zac attaches his arms to the ground and stretches back, launching himself forward.

**Infobulle** : Begin Charging: Zac pulls himself taut, charging up a dash over {{ channeltime }} seconds.

Release: Zac launches himself and Knocks Up enemies where he lands for up to {{ maxstun }} second (based on charge time), dealing them {{ damage }} magic damage. Zac spawns an extra chunk of Goo for each enemy champion hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19 / 16 / 13 / 10 s
- **Portée** : 300
- `MaxStun` = ProductOfSubParts
- `Damage` = 60 / 105 / 150 / 195 / 240 + 80% AP
- `HealthCostTooltip` = ProductOfSubParts
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `HPCost` 0.04 · `MaxRange` 1200 / 1350 / 1500 / 1650 / 1800 · `ChannelTime` 0.9 / 1 / 1.1 / 1.2 / 1.3 · `MinimumStun` 0.5 · `MinimumSpeed` 500 · `MaximumSpeed` 1350 · `DistanceToSpeedRatio` 0.6 · `KnockupRadius` 265 · `VFXWarningTime` 1

### R · Let's Bounce!
Zac bounces four times, knocking up enemies hit and slowing them.

**Infobulle** : Zac bounces {{ bounces }} times. The first bounce to hit each enemy Knocks them back and deals {{ damageperbounce }} magic damage. Subsequent bounces deal {{ damagepersubsequentbounce }} magic damage and Slow by {{ slowamount*100 }}% for {{ slowduration }} second.

Zac gains up to {{ endingms*100 }}% Move Speed over time and can cast Unstable Matter while bouncing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Portée** : 300
- `DamagePerBounce` = 120 / 190 / 260 + 40% AP
- `DurationTooltip` = ProductOfSubParts
- `MaxDamageTooltip` = 40% AP + 120 / 190 / 260 + ProductOfSubParts
- Valeurs : `Bounces` 4 · `TimeBetweenBounces` 1 · `KnockupDuration` 1 · `BaseDamageBounce` 120 / 190 / 260 · `DamageReductionBounce` 0.5 · `KnockbackDistance` 250 · `KnockbackRange` 300 · `BeginningMS` 0.2 · `EndingMS` 0.5 · `SlowAmount` 0.2 · `SlowDuration` 1 · `BounceAPRatioTooltip` 0.4

## Builds observés (haut niveau)
Source : 238 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zac Jungle]] : 178 parties · 51% de victoires · 1er objet [[Sunfire Aegis]]
- [[Zac Top]] : 28 parties · 61% de victoires · 1er objet [[Sunfire Aegis]] ⚠️ petit échantillon
- [[Zac Support]] : 19 parties · 32% de victoires · 1er objet [[Zeke's Convergence]] ⚠️ petit échantillon
- [[Zac Mid]] : 13 parties · 23% de victoires · 1er objet [[Hollow Radiance]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Picking up goo chunks is very important to staying alive.
- When Cell Division is ready, try to die in a position that makes it difficult for the enemy team to kill your bloblets.
- Charging Elastic Slingshot from the fog of war will give opponents less time to react.

**Contre :**
- Zac heals from the goo that separates from him. You can crush the goo pieces by stepping on them.
- Kill all of Zac's bloblets when he splits apart to stop him from reforming.
- Silences, stuns, roots and knockups will all interrupt Zac when he is charging Elastic Slingshot.
