---
type: champion
id: Gwen
key: 887
patch: "16.23.1"
classes: [Fighter]
profile: [AP]
resource: Mana
attack: 7
defense: 4
magic: 5
difficulty: 5
---
# Gwen, The Hallowed Seamstress

Classes : [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 260 apparitions : **84% de dégâts magiques**, soins 370/min, contrôle 0.3 s/min, encaisse 1981/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 115 |
| Régén PV | 9 | 0.9 |
| Mana | 330 | 40 |
| Régén ressource | 7.5 | 0.7 |
| Armure | 39 | 4.9 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.69 | 2.25% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · A Thousand Cuts
Gwen's attacks deal bonus magic damage based on the targets health. She heals for a portion of the damage dealt to champions by this effect.

- **Cooldown** : 0 s
- **Portée** : 0
- `HealingPercent` = 0.67
- `{540bce84}` = 1 + 0.6% AP
- `HealCap` = 12→40 (niv. 1→18) + 7% AP
- `MonsterDamageCap` = 3 + 5% AP
- `{5bade13c}` = BuffCounterByCoefficient
- `ExecuteDamage` = 8→30 (niv. 1→18)
- Valeurs : `ExecuteThreshold` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Snip Snip!
Gwen snips her scissors in a cone up to 6 times dealing magic damage. Gwen deals true damage to units in the center and applies her passive to them on each snip.

**Infobulle** : Passive: Gwen gains 1 stack when she hits an enemy with an attack (max 4, lasts {{ buffduration }} seconds).

Active: Consumes stacks. Gwen snips once for {{ miniswipedamage }} magic damage, snips again for each ammo consumed, and then snips a final time for {{ finalswipedamage }} magic damage. 

The center of each strikes converts {{ truedamageconversion*100 }}% of the damage into true damage instead and applies A Thousand Cuts to enemies hit.

Deals {{ minionmod*100 }}% damage to minions.
Minions below {{ executethreshold*100 }}% health take {{ executebonus }}% bonus damage instead of reduced damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6.5 / 5.75 / 5 / 4.25 / 3.5 s
- **Coût** : 40
- **Portée** : 450
- `FinalSwipeDamage` = 60 / 85 / 110 / 135 / 160 + 35% AP
- `MiniSwipeDamage` = 10 / 14 / 18 / 22 / 26 + 5% AP
- `MaxDamage` = SumOfSubParts
- Valeurs : `InitialArcLength` 475 · `SwipeDamageBase` 60 / 85 / 110 / 135 / 160 · `MiniDamageRatio` 0.2 · `APRatio` 0.35 · `BuffDuration` 6 · `MiniSwipeBaseDamage` 10 / 14 / 18 / 22 / 26 · `TrueDamageConversion` 0.5 · `ExecuteBonus` 1000 · `MinionMod` 0.8 · `ExecuteThreshold` 0.2 · `MiniSwipeAPRatio` 0.05

### W · Hallowed Mist
Gwen summons mist that protects her from enemies outside of it. She can only be targeted by enemies who enter the mist.

**Infobulle** : Gwen summons the Hallowed Mist, making her Untargetable to all enemies (except towers) outside the zone for {{ zoneduration }} seconds or until she leaves it. While in the Mist, Gwen gains {{ totalresists }} Armor and Magic Resist.

Gwen can Recast this Ability once to call the Mist to her. This will automatically Recast the first time Gwen attempts to leave the zone.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60
- **Portée** : 0
- `TotalResists` = 22 / 24 / 26 / 28 / 30 + 7% AP
- Valeurs : `ZoneDuration` 4 · `ZoneRadius` 370 · `ZonePullSpeed` 2000 · `PullOffset` 75 · `ZoneWallOffset` -100 · `NewDashCooldown` 2 · `RecastDelay` 0.5 · `BaseResists` 22 / 24 / 26 / 28 / 30 · `DashTargetForgiveness` 125

### E · Skip 'n Slash
Gwen dashes a short distance then gains Attack Speed, attack range, and magic damage On-Hit for a few seconds. If she hits an enemy during that time, this Ability's cooldown is partially refunded.

**Infobulle** : Gwen dashes and empowers her Attacks for {{ buffduration }} seconds.

Empowered Attacks gain {{ bonusattackspeed }} Attack Speed, {{ onhitdamage }} magic damage %i:OnHit% On-Hit, {{ bonusattackrange }} range, and the first one to hit an enemy refunds {{ cdrefund*100 }}% of this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 35
- `BonusAttackSpeed` = 30 / 42.5 / 55 / 67.5 / 80
- `OnHitDamage` = 15 + 20% AP
- Valeurs : `DashRange` 350 · `DashSpeed` 800 · `WallCheatDistance` 100 · `BuffDuration` 4 · `BaseAttackSpeed` 30 / 42.5 / 55 / 67.5 / 80 · `CDRefund` 0.25 / 0.35 / 0.45 / 0.55 / 0.65 · `BonusAttackRange` 75 · `BaseDamage` 15

### R · Needlework
Gwen hurls a needle that slows enemies hit, deals magic damage, and applies A Thousand Cuts to champions hit. 

This ability can be cast up to two more times, with each cast throwing additional needles and dealing more damage.

**Infobulle** : First Cast: Hurl a needle that deals {{ totaldamage }} magic damage, Slows by {{ initialslow*-100 }}% for {{ debuffduration }} seconds, and applies A Thousand Cuts to all enemies hit. Gwen can Recast this ability up to 2 additional times within 6 seconds ({{ lockouttime }}s cooldown between casts).

Second Cast: Fire three needles to deal {{ totaldamage3 }} magic damage
Third Cast: Fire five needles to deal {{ totaldamage5 }} magic damage{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1200
- `TotalDamage` = 30 / 50 / 70 + 10% AP
- Valeurs : `DebuffDuration` 1.5 · `SlowAmount` 0.15 · `BaseDamage` 30 / 50 / 70 · `InitialSlow` -0.4 / -0.5 / -0.6 · `SubsequentSlow` -0.15 / -0.2 / -0.25 · `LockoutTime` 1

## Builds observés (haut niveau)
Source : 162 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Gwen Top]] : 105 parties · 48% de victoires · 1er objet [[Dusk and Dawn]]
- [[Gwen Mid]] : 29 parties · 55% de victoires · 1er objet [[Dusk and Dawn]] ⚠️ petit échantillon
- [[Gwen Jungle]] : 28 parties · 43% de victoires · 1er objet [[Dusk and Dawn]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Always be Attacking - In addition to dealing bonus damage, Gwen's Attacks empower or reset many of her Abilities.
- Gwen can still damage enemies outside her Hallowed Mists, especially with her Ultimate's range.
- Some of Gwen's Abilities can apply her passive to multiple enemies, so aim them at groups to get maximum damage and healing.

**Contre :**
- Gwen's Hallowed Mist shroud will only follow her once, after that it will dissipate when she leaves.
- Gwen must hit something to recast her Ultimate, try to evade her between casts.
- Gwen needs to attack a few times to set up her damage, so try to get the jump on her.
