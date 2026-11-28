---
type: champion
id: Poppy
key: 78
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 6
defense: 7
magic: 2
difficulty: 6
---
# Poppy, Keeper of the Hammer

Classes : [[Classe Tank]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1472 apparitions : **17% de dégâts magiques**, soins 176/min, contrôle 1.4 s/min, encaisse 2315/min.
Profils : [[Profil AD]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 110 |
| Régén PV | 9 | 0.8 |
| Mana | 300 | 45 |
| Régén ressource | 7 | 0.7 |
| Armure | 35 | 5 |
| RM | 32 | 2.05 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Iron Ambassador
Poppy throws her buckler that bounces off the target. Poppy can pick it up to gain a temporary shield.

- `ActualCooldown` = ByCharLevelBreakpoints
- `TotalDamage` = 20→180 (niv. 1→18)
- `ShieldValue` = StatBySubPart
- Valeurs : `BonusRange` 350 · `ShieldDuration` 3 · `ShieldPickUpTime` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Hammer Shock
Poppy swings her hammer, dealing damage and creating a zone that will slow enemies and explode after a delay.

**Infobulle** : Poppy smashes the ground, dealing {{ basedamage }} plus {{ healthdamagepercent }}% max Health physical damage and making the ground unstable. 

The unstable area Slows enemies by {{ movespeedmod }} and erupts after {{ delaybetweentwohits }} second, dealing {{ basedamage }} plus {{ healthdamagepercent }}% max Health physical damage again.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 430
- `BaseDamage` = 30 / 55 / 80 / 105 / 130 + 75% bonus AD
- `MoveSpeedMod` = 0.2 / 0.23 / 0.26 / 0.29 / 0.32 + 0.008% bonus Current HP
- Valeurs : `HealthDamagePercent` 7 / 7.5 / 8 / 8.5 / 9 · `BaseDamageValue` 30 / 55 / 80 / 105 / 130 · `SlowDuration` 0.5 · `BaseMoveSpeedMod` 0.2 / 0.23 / 0.26 / 0.29 / 0.32 · `DelayBetweenTwoHits` 1 · `MaxHealthDamageToNonHeroes` 70 / 105 / 140 / 175 / 210

### W · Steadfast Presence
Poppy passively gains Armor and Magic Resist. This bonus increases when she is low on Health. Poppy can activate Steadfast Presence to gain Move Speed and stop enemy dashes around her. If a dash is stopped, the enemy is slowed and grounded.

**Infobulle** : Passive: Poppy gains {{ bonusarmor }} Armor and {{ bonusmr }} Magic Resist. This bonus is doubled if Poppy is below {{ passiveempoweredhealthpercent*100 }}% Health.

Active: Poppy gains {{ haste }}% Move Speed and projects a field around her for {{ duration }} seconds that stops enemy dashes. Enemies who are stopped by the field are Grounded and Slowed by {{ slowamount*-100 }}% for {{ groundingduration }} seconds and take {{ interruptdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 50
- `BonusArmor` = 16% Armor
- `BonusMR` = 16% MS
- `InterruptDamage` = 70 / 110 / 150 / 190 / 230 + 70% AP
- Valeurs : `GroundingDuration` 2 · `SlowAmount` -0.25 · `PassiveResistPercent` 0.16 · `PassiveEmpoweredHealthPercent` 0.4 · `Duration` 2 · `Haste` 40 · `KnockupDuration` 0.5 · `DamageValue` 70 / 110 / 150 / 190 / 230

### E · Heroic Charge
Poppy dashes to the target and pushes it back. If the target is pushed into a wall, it is stunned.

**Infobulle** : Poppy tackles an enemy, dealing {{ tackledamage }} physical damage and carrying them forward. If Poppy tackles them into terrain, the enemy is Stunned for {{ stunduration }} seconds and take an additional {{ tackledamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 70
- **Portée** : 475
- `TackleDamage` = 40 / 60 / 80 / 100 / 120 + 60% bonus AD
- Valeurs : `BaseDamageValue` 40 / 60 / 80 / 100 / 120 · `WallDamage` 40 / 60 / 80 / 100 / 120 · `StunDuration` 1.6 / 1.7 / 1.8 / 1.9 / 2 · `DashSpeed` 1800 · `MaxEnemyPushbackDistance` 400

### R · Keeper's Verdict
Poppy channels a hammer strike that knocks enemies very far away.

**Infobulle** : Begin Casting: Poppy begins charging her hammer for up to {{ channelmaxduration }} seconds, Slowing herself by {{ selfslow }}%.

Release: Poppy smashes the ground, creating a shockwave that deals {{ damage }} physical damage to the first champion hit and surrounding enemies, Knocks them Back towards their Nexus, and makes them Untargetable while they fly. The range and Knock Back distance increase with charge duration.

An uncharged swing deals {{ halfdamage }} physical damage and Knocks Up for {{ knockupdurationsnap }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 500
- `Damage` = 200 / 300 / 400 + 90% bonus AD
- Valeurs : `BaseDamage` 200 / 300 / 400 · `ChannelDistanceUpdateTick` 0.25 · `ChannelMaxDuration` 4 · `MaxKnockbackDistance` 3400 · `KnockupDurationCharged` 2 · `KnockupDurationSnap` 1 · `DurationUntilFullyCharged` 1 · `SelfSlow` 15 · `CancelCDRefund` 30 · `SnapCastDamageRatio` 0.5

## Builds observés (haut niveau)
Source : 1070 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Poppy Support]] : 623 parties · 52% de victoires · 1er objet [[Dead Man's Plate]]
- [[Poppy Top]] : 326 parties · 51% de victoires · 1er objet [[Sundered Sky]]
- [[Poppy Jungle]] : 106 parties · 51% de victoires · 1er objet [[Sundered Sky]]
- [[Poppy Mid]] : 15 parties · 53% de victoires · 1er objet [[Sundered Sky]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Iron Ambassador tends to land near walls, try to take advantage of this with Heroic Charge.
- Keeper's Verdict can be released immediately to send the enemy straight up, take advantage of this in duels.

**Contre :**
- Poppy can stop nearby enemies from dashing with Steadfast Presence.
- When Poppy starts to spin her hammer, she is charging Keeper's Verdict.
- You can step on Poppy's shield to deny it from her.
