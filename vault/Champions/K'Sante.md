---
type: champion
id: KSante
key: 897
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 8
defense: 8
magic: 7
difficulty: 9
---
# K'Sante, the Pride of Nazumah

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 385 apparitions : **8% de dégâts magiques**, soins 204/min, contrôle 1.3 s/min, encaisse 2855/min.
Tags : #AD · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 120 |
| Régén PV | 9.5 | 1 |
| Mana | 320 | 60 |
| Régén ressource | 7 | 1 |
| Armure | 36 | 5.2 |
| RM | 30 | 2.1 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.688 | 2.5% |
| Portée | 150 | |
| Vitesse | 330 | |

## Passif · Dauntless Instinct
K'Sante's Abilities mark targets to take more damage on his next Attack.

When All Out, K'Sante deals more damage with all Attacks and Abilities.

- **Portée** : 0
- `{281dd874}` = ByCharLevelBreakpoints
- `PercentHealthDamage` = {ee18a47b}
- `MaxHealthDamagePercent` = 0.01 + 0.01% bonus Armor + 0.01% bonus MS
- Valeurs : `MarkDuration` 4 · `RecoveryPercent` 0.8 · `ArmorMRMultiplier` 0.002 · `PassiveStartingDamage` 0.0035 · `MaxHealthDamagePercentBase` 0.01 · `MaxHealthDamageResistRatio` 0.0001 · `FlatDamage` 12 · `MarkDamagePercentMin` 0.01 · `MarkDamagePercentMax` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ntofo Strikes
K'Sante strikes, damaging and slowing enemies in a short line.

On hit, grants a stack of Ntofo Strikes. At 2 stacks, K'Sante fires a shockwave that pulls enemies in.

When All Out, cooldown is reduced.

**Infobulle** : K'Sante slams his weapon, dealing {{ basedamage }} physical damage and Slowing enemies by {{ slowpercent*100 }}% for {{ slowduration }}s. If he hits, he gains a stack of Ntofo Strikes for {{ recastwindow }} seconds. At 2 stacks, he instead fires a shockwave that Stuns and Pulls enemies for {{ stunduration }} second.

All Out: Cooldown is reduced by {{ rcooldownreduction.0*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 s
- **Coût** : 20
- **Portée** : 450
- `BaseDamage` = 70 / 100 / 130 / 160 / 190 + 40% bonus Armor + 40% bonus MS
- `{9c9367bc}` = BuffCounterByCoefficient + BuffCounterByCoefficient
- Valeurs : `FlatDamage` 70 / 100 / 130 / 160 / 190 · `RectangleWidth` 100 · `RectangleLength` 465 · `SlowPercent` 0.8 · `SlowDuration` 0.5 · `Range` 700 · `RecastWindow` 6 · `RecastLockoutAO` 1.25 · `KnockupDuration` 0.65 · `PullSpeed` 500 · `PullDistance` 300 · `KnockGrav` 30 · `StunDuration` 1 · `MaxCastTime` 0.45 · `MinCastTime` 0.35 · `MinCastTimeQ3` 0.35 · `BaseCD` 3.5 · `MinCD` 2 · `RCooldownReduction` 0.333 · `DefenseCapforCooldown` 120 · `PullSpeedMin` 110 · `PullSpeedMax` 600 · `PullDistanceMin` 100 · `PullDistanceMax` 400 · `LifetimeMax` 0.45

### W · Path Maker
K'Sante charges up, taking reduced damage, then dashes, knocking back and stunning enemies.

When All Out, deals increased damage and no longer knocks back or stuns.

**Infobulle** : K'Sante raises his weapons defensively for {{ mindurationtooltip }}-{{ maxduration.1 }}s, becoming Unstoppable and reducing incoming damage by {{ damagereduction*100 }}%. Then, he rams forward, dealing {{ basedamage }} + {{ totalmaxhealthdamage }} max Health physical damage. Enemies hit are Knocked Back and Stunned for {{ minknockbackduration }}-{{ maxknockbackduration }}s (based on charge time).

All Out: Cooldown is refreshed. Deals an additional {{ rdamageincreasemin*100 }}-{{ rdamageincreasemax*100 }}% damage as true damage (based on charge time), damage reduction is increased to {{ rdamagereduction*100 }}% and dash speed is increased, but no longer Knocks Back or Stuns.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 600
- `TotalMaxHealthDamage` = 0.08 + 0.02% bonus Armor + 0.02% bonus MS
- Valeurs : `BaseDamage` 45 / 85 / 125 / 165 / 205 · `MaxHealthDamage` 0.08 · `MaxHealthDamageResistRatio` 0.0002 · `MaxDuration` 1 · `TimeToFullCharge` 0.9 · `DashSpeedBase` 1400 · `DashSpeedAO` 1800 · `VictimDashMod` 1.3 · `MinKnockbackDuration` 0.5 · `MaxKnockbackDuration` 1.75 · `KnockbackSpeed` 800 · `KnockbackDist` 125 · `KnockbackDistOnTopOfMod` 0.6 · `MinDashBase` 100 · `MaxDashBase` 450 · `MinDurationTOOLTIP` 0.4 · `AOMinDurationTOOLTIP` 0.75 · `HexflashBugfixLockout` 0.35 · `MinChargeTime` 0.4 · `RDamageIncreaseMin` 0.1 · `RDamageIncreaseMax` 0.75 · `MinimumMinionDamage` 80 / 130 / 180 / 230 / 280 · `DamageReduction` 0.25 · `RDamageReduction` 0.7 · `MaxMonsterDamage` 180 / 260 / 340 / 420 / 500

### E · Footwork
K'Sante dashes and gains a shield. If targeting an ally, K'Sante dashes to the ally with increased range and both gain a shield.

When All Out, cooldown is reduced and speed is increased.

**Infobulle** : K'Sante dashes, gaining {{ totalshield }} Shield for {{ shieldduration }} seconds. If dashing to an ally, the distance of the dash is significantly increased and the ally is also Shielded.

All Out: Cooldown is decreased by {{ cooldownmodao*100 }}% and dash speed is increased.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 525
- `TotalShield` = 70 / 112 / 155 / 198 / 240 + 13.5% bonus Current HP
- Valeurs : `DashDistance` 550 · `TargetingForgiveness` 150 · `ShieldDuration` 2 · `FreeTargetRangeBase` 250 · `FreeTargetSpeedBase` 550 · `AllySpeedBase` 1100 · `FreeTargetRangeAO` 400 · `FreeTargetSpeedAO` 1250 · `AllySpeedAO` 1400 · `ShieldBaseAmountFast` 70 / 112 / 155 / 198 / 240 · `DashArrivial` 500 · `ShieldHealthRatio` 0.135 · `CooldownModAO` 0.5

### R · All Out
K'Sante knocks an enemy back, launching them through any wall in their path. Then, K'Sante goes All Out and dashes after them, gaining increased damage, healing, and transformed abilities at the cost of reduced defenses.

**Infobulle** : K'Sante shatters his ntofos to Knock Back an enemy champion, dealing {{ basedamage }} physical damage, then dashes behind them and goes All Out for {{ alloutduration }}s. If the enemy would hit a wall, they are Knocked Back through the wall and K'Sante strikes them again for {{ totaldamageslamdown }} physical damage.

While All Out, K'Sante's Abilities are upgraded and he gains {{ attackspeed*100 }}% Attack Speed, {{ armorpenpercent*100 }}% Bonus Armor Penetration, and {{ omnivamp*100 }}% Omnivamp, but loses {{ healthlost*100 }}% max Health, {{ defenseslost*100 }}% Bonus Armor, and {{ defenseslost*100 }}% Bonus Magic Resistance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 250
- `TotalDamageSlamDown` = 80 / 115 / 150 + 5% bonus Current HP
- Valeurs : `AllOutDuration` 15 · `BaseDamage` 80 / 115 / 150 · `SlamDownStrikeDamage` 80 / 115 / 150 · `WallStunDuration` 0.5 · `NoWallStunDuration` 0.25 · `MaxSuppressTime` 10 · `TackleRange` 300 · `TackleSpeed` 2000 · `CarrySpeed` 1000 · `MaxWallCarry` 25000 · `MaxWallCarrySR` 5000 · `WallCheckDist` -25 · `KSanteLandingOffset` 250 · `WallBuffer` 350 · `HealthLost` 0.35 · `DefensesLost` 0.85 · `Omnivamp` 0.2 · `AttackSpeed` 0.4 / 0.6 / 0.8 · `ArmorPenPercent` 0.5 · `KsanteArrivesFirstBySec` 1 · `AfterImageArrivesFirstBySec` 0.2 · `ManaRegenPercent` 5 · `KnockGrav` 14 · `TimeToLast` 0.18 · `TackleRangeOverstatedNoWall` 3000 · `CarrySpeedUnderstatedNoWall` 1600 · `CarrySpeedNoWall` 800 · `KsanteAnimLockWall` 1 · `DistanceTriggerFasterCarrySpeed` 1400 · `FasterCarrySpeed` 1500 · `AuraOffset` 200 · `LingeringPerceptionPostStun` 1.5 · `WallLookAhead` 100 · `VfxInWallPerDistance` 200 · `AnimationDashTime` 0.3 · `DistanceRatioMin` 600 · `DistanceRatioMax` 2000 · `CarrySpeedRatioMin` 900 · `CarrySpeedRatioMax` 1700 · `CameraHoldRatioMin` 0.2 · `CameraHoldRatioMax` 0.7 · `InitialAnimHoldMax` 0.27 · `CastTime` 0.35 · `WallBufferFailCase` 100 · `VictimCameraZoomMin` 0.5 · `VictimCameraZoomMax` 0.8

## Builds observés (haut niveau)
Source : 256 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 256 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Iceborn Gauntlet]] | 155 | 60% | 48% |
| 1er objet : [[Kaenic Rookern]] | 45 | 18% | 47% |
| 1er objet : [[Frozen Heart]] | 13 | 5% | 54% |
| Core : [[Iceborn Gauntlet]] → [[Randuin's Omen]] → [[Jak'Sho, The Protean]] | 10 | 4% | 60% |
| Core : [[Iceborn Gauntlet]] → [[Unending Despair]] → [[Spirit Visage]] | 8 | 3% | 75% |
| Core : [[Iceborn Gauntlet]] → [[Spirit Visage]] → [[Jak'Sho, The Protean]] | 6 | 2% | 50% |
| Bottes : [[Plated Steelcaps]] | 149 | 58% | 46% |
| Bottes : [[Mercury's Treads]] | 84 | 33% | 48% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 1% | 100% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 110 | 43% | 44% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 89 | 35% | 53% |
| Sorts : Flash + Teleport | 225 | 88% | 47% |
| Sorts : Flash + Ignite | 23 | 9% | 52% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 130 | 51% | 51% |
| Compétences : Q>W>E (EQWQQRQWQWRWWE) | 126 | 49% | 44% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Legend Haste]] · [[Last Stand]] · Attack Speed, Health Scaling, Health | 23 | 9% | 48% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Health Scaling, Health | 16 | 6% | 50% |

**Objets les plus achetés** : [[Iceborn Gauntlet]] 73% (46% V) · [[Jak'Sho, The Protean]] 38% (50% V) · [[Kaenic Rookern]] 26% (52% V) · [[Randuin's Omen]] 17% (57% V) · [[Spirit Visage]] 16% (52% V) · [[Thornmail]] 14% (46% V) · [[Unending Despair]] 12% (67% V) · [[Frozen Heart]] 8% (62% V) · [[Zeke's Convergence]] 7% (58% V) · [[Force of Nature]] 3% (38% V) · [[Knight's Vow]] 3% (75% V) · [[Hollow Radiance]] 2% (25% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Kaenic Rookern]] si ≥ 3 AP ennemis : vs magic damage, 45 parties, 56% V, ×3.6 plus souvent, **acheté en 1er**
- [[Thornmail]] si ≥ 2 healers ennemis : Anti-heal, 17 parties, 41% V, ×2.3 plus souvent
- [[Kaenic Rookern]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 62% V, ×2.2 plus souvent, **acheté en 1er**
- [[Unending Despair]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 62% V, ×2.0 plus souvent
- [[Thornmail]] si ≥ 2 tanks ennemis : vs tanks, 21 parties, 52% V, ×1.7 plus souvent
- [[Spirit Visage]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 50% V, ×1.6 plus souvent
- [[Thornmail]] si ≥ 3 AD ennemis : vs physical damage, 23 parties, 35% V, ×1.6 plus souvent
- [[Spirit Visage]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 58% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 56 parties, 50% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 114 parties, 46% V

**Face à (même poste)** : [[Jayce]] 33% (15) · [[Ambessa]] 50% (14) · [[Olaf]] 33% (12) · [[Jax]] 50% (12) · [[Gangplank]] 40% (10) · [[Gnar]] 40% (10) · [[Yone]] 50% (10) · [[Teemo]] 75% (8) · [[Pantheon]] 50% (8) · [[Irelia]] 43% (7)

## Conseils
**Avec :**
- Use Sonic Wave before Dragon's Rage so you can chase the target with Resonating Strike.
- Take advantage of Flurry by weaving in basic attacks between spell casts - this maximizes damage output and minimizes Energy loss.
- Self-casting Safeguard and using Iron Will are powerful tools for killing neutral monsters (in the jungle).

**Contre :**
- Stay spread out to minimize the impact of Lee Sin's ultimate, Dragon's Rage.
- Lee Sin has powerful tools to combat physical damage in Iron Will and Cripple but he is still vulnerable to magic damage.
- Lee Sin relies heavily on following up with his abilities. Use disables to prevent him from chaining together his abilities and attacks.
