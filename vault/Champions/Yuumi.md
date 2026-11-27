---
type: champion
id: Yuumi
key: 350
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 5
defense: 1
magic: 8
difficulty: 2
---
# Yuumi, the Magical Cat

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 263 apparitions : **95% de dégâts magiques**, soins 493/min, contrôle 0.7 s/min, encaisse 520/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 500 | 69 |
| Régén PV | 5 | 0.55 |
| Mana | 440 | 45 |
| Régén ressource | 10 | 0.4 |
| Armure | 25 | 4.2 |
| RM | 25 | 1.1 |
| AD | 49 | 0 |
| Vitesse d'attaque | 0.625 | 1% |
| Portée | 425 | |
| Vitesse | 330 | |

## Passif · Feline Friendship
Periodically, when Yuumi strikes a champion with an attack or ability, she restores health to herself and the next ally she Attaches to.

While Attached, Yuumi generates a special bond with her allies. The ally with the strongest bond enhances Yuumi's abilities while she is Attached to them.

- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `{656dde8a}` = ByCharLevelBreakpoints
- `HealAmount` = 20→110 (niv. 1→18) + 30% AP
- Valeurs : `TakedownCompanionship` 2 · `HealDelayTime` 4 · `MinionKillCompanionship` 2 · `PityTimer` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Prowling Projectile
Yuumi fires a missile, dealing damage and slowing first target hit. It deals bonus damage and an enchanced slow if it takes at least 1.35 seconds to get to its target. While on her Best Friend, the slow is always enhanced and grants bonus On-Hit damage to her ally.

While Attached, the missile can be controlled with your cursor for a brief period.

**Infobulle** : Yuumi summons an errant missile that deals {{ totalmissiledamage }} magic damage to the first enemy and Slows the target for {{ slowamount }}%.

If cast while Attached, Yuumi can control the missile using her mouse for a short period before it accelerates in a straight line. The accelerated missile deals {{ totalmissiledamageempowered }} magic damage and Slows the target for {{ empoweredslowamount }}% for {{ empoweredslowduration }} seconds, instead.

Best Friend Bonus: Prowling Projectile's Slow will always be enhanced and hitting an enemy champion also grants them {{ onhitdamagecalc }} magic damage On-Hit %i:OnHit% for {{ buffduration }} seconds.

The bonus On-Hit damage can be increased by {{ allycritchancemaxamp*100 }}% based her ally's Critical Strike Chance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6.5 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- `TotalMissileDamage` = 60 / 95 / 130 / 165 / 200 + 20% AP
- `TotalMissileDamageEmpowered` = 80 / 135 / 190 / 245 / 300 + 30% AP
- `OnHitDamageCalc` = 5% AP + 10 / 12 / 14 / 16 / 18
- Valeurs : `MissileDamage` 60 / 95 / 130 / 165 / 200 · `SlowAmount` 20 · `SlowDuration` 1 · `TimeToAfterburners` 1.35 · `MissileLifetime` 1.85 · `StartingSpeed` 650 · `AfterburnerSpeed` 950 · `InitialTimeDelay` 0.2 · `MissileStartingOffset` 75 · `EmpoweredSlowAmount` 50 / 53 / 56 / 59 / 62 · `EmpoweredSlowDuration` 2 · `EmpoweredMissileDamage` 80 / 135 / 190 / 245 / 300 · `OnHitBase` 10 / 12 / 14 / 16 / 18 · `AllyCritChanceMaxAmp` 0.75 · `BuffDuration` 5 · `APRatio` 0.2 · `EmpoweredAPRatio` 0.3

### W · You and Me!
Yuumi dashes to a target ally, becoming untargetable from everything except turrets. While on her Best Friend, she gains Heal & Shield Power and grants her Ally On-Hit healing.

**Infobulle** : Passive: While on her Best Friend, Yuumi gains an additional {{ healandshieldpower*100 }}% Heal & Shield Power and her ally also restores {{ healthonhit }} health On-Hit %i:OnHit%.

Active: Yuumi dashes to an ally champion and Attaches to them. While Yuumi is Attached, she follows her partner's movement and is Untargetable except from towers.

Immobilizing effects on Yuumi place this Ability on a {{ ccattachlockout }} second Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- `AttachCooldown` = ByCharLevelBreakpoints
- `CCAttachLockout` = 5
- `HealthOnHit` = 3 / 4 / 5 / 6 / 7 + 3% AP
- Valeurs : `DashSpeed` 1300 / 1350 / 1400 / 1450 / 1500 · `CastForgivenessRange` 200 · `CastRange` 700 · `MaxBonusHealShieldPower` 0.15 · `BaseHealthOnHit` 3 / 4 / 5 / 6 / 7 · `HealAndShieldPower` 0.04 / 0.05 / 0.06 / 0.07 / 0.08 · `MinBonusHealShieldPower` 0.05

### E · Zoomies
Shields Yuumi and boosts Move Speed and Attack Speed. If she's attached, she passes it to her ally instead.

**Infobulle** : Yuumi shields herself, blocking {{ totalshielding }} damage and gains {{ totalattackspeed }}% Attack Speed for {{ msduration }} seconds. While the shield persists, the target also gains {{ msamount }}% Move Speed.

If Yuumi is Attached, this Ability affects her ally instead and also restores {{ manarestore }} Mana to them, increased by up to {{ maxmanapercincrease*100 }}% based on the target's missing Mana.{{ spellmodifierdescriptionappend }}

- **Coût** : 80 / 90 / 100 / 110 / 120
- `TotalShielding` = 65 / 90 / 115 / 140 / 165 + 40% AP
- `TotalAttackSpeed` = 25 / 27.5 / 30 / 32.5 / 35 + 8% AP
- Valeurs : `MSDuration` 3 · `MSAmount` 20 · `AttackSpeedAmount` 25 / 27.5 / 30 / 32.5 / 35 · `BaseShielding` 65 / 90 / 115 / 140 / 165 · `ManaRestore` 20 / 24 / 28 / 32 / 36 · `MaxManaPercIncrease` 1 · `APRatio` 0.4

### R · Final Chapter
Yuumi channels five waves that damage enemies and heal allies. Yuumi can move, attach, and cast Zoomies! while channeling. While on her Best Friend, this spell also follows her mouse.

**Infobulle** : Yuumi channels for {{ ultduration }} seconds, launching {{ numberofwaves }} magical waves affecting both teams. If initially cast while Attached, Yuumi can steer the waves to follow her mouse.

Enemies struck are dealt {{ totalmissiledamage }} magic damage and Slowed by {{ baseslow*-100 }}% for {{ ccduration }} seconds, increased by {{ bonusslowperwave*-100 }}% per wave hit.

Ally champions are healed for {{ totalhealperwave }} health per wave. Excess healing is converted to a Shield instead.

Best Friend Bonus: For her Best Friend, the heal is increased to {{ enhancedhealperwave }} health.

Casting You and Me! will locks the waves in the current direction.
Yuumi can move and cast Zoomies while channeling.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 1100
- `TotalMissileDamage` = 75 / 125 / 175 + 25% AP
- `TotalHealPerWave` = 30 / 50 / 70 + 12% AP
- `AllyHealingPerc` = ByCharLevelBreakpoints
- Valeurs : `UltLength` 1300 · `BaseMissileDamage` 75 / 125 / 175 · `MultiMissileReduction` 0.25 · `CCDuration` 1.25 · `UltDuration` 3.5 · `NumberOfWaves` 5 · `WavesToRoot` 3 · `TimeBetweenWaves` 0.75 · `MissileSlowPercent` -0.4 · `SpaceBehindWave` 200 · `BaseHealPerWave` 30 / 50 / 70 · `BaseSlow` -0.1 · `BonusSlowPerWave` -0.1 · `OvershieldBonusDuration` 1.5 · `DegreesPerTick` 10

## Builds observés (haut niveau)
Source : 141 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 141 parties · 38% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ardent Censer]] | 62 | 44% | 40% |
| 1er objet : [[Mikael's Blessing]] | 45 | 32% | 38% |
| 1er objet : [[Moonstone Renewer]] | 18 | 13% | 44% |
| Core : [[Ardent Censer]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 10 | 7% | 40% |
| Core : [[Ardent Censer]] → [[Mikael's Blessing]] → [[Moonstone Renewer]] | 10 | 7% | 50% |
| Core : [[Mikael's Blessing]] → [[Ardent Censer]] → [[Moonstone Renewer]] | 5 | 4% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 4% | 0% |
| Départ : [[Control Ward]] | 36 | 26% | 44% |
| Départ : [[Control Ward]] + [[Stealth Ward]] | 23 | 16% | 48% |
| Sorts : Exhaust + Heal | 120 | 85% | 39% |
| Sorts : Exhaust + Ignite | 16 | 11% | 38% |
| Compétences : Q>E>W (QEQEQRQEQER) | 57 | 40% | 37% |
| Compétences : E>Q>W (QEEQEREQEQRQQW) | 56 | 40% | 50% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Font of Life]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health Scaling | 39 | 28% | 49% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 10 | 7% | 40% |

**Objets les plus achetés** : [[Mikael's Blessing]] 64% (40% V) · [[Ardent Censer]] 60% (42% V) · [[Moonstone Renewer]] 41% (43% V) · [[Knight's Vow]] 24% (47% V) · [[Echoes of Helia]] 9% (38% V) · [[Staff of Flowing Water]] 6% (38% V) · [[Dawncore]] 6% (25% V) · [[Redemption]] 4% (20% V) · [[Shurelya's Battlesong]] 1% (0% V)

**Face à (même poste)** : [[Lulu]] 47% (19) · [[Alistar]] 46% (11) · [[Karma]] 62% (8) · [[Janna]] 29% (7) · [[Thresh]] 17% (6) · [[Blitzcrank]] 33% (6) · [[Nami]] 20% (5) · [[Nautilus]] 80% (5) · [[Soraka]] 0% (5) · [[Lux]] 25% (4)

## Conseils
**Avec :**
-

**Contre :**
-
