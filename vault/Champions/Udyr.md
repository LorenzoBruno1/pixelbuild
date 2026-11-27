---
type: champion
id: Udyr
key: 77
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 7
magic: 4
difficulty: 7
---
# Udyr, the Spirit Walker

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 215 apparitions : **38% de dégâts magiques**, soins 415/min, contrôle 1.1 s/min, encaisse 2511/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 664 | 92 |
| Régén PV | 6 | 0.75 |
| Mana | 271 | 50 |
| Régén ressource | 7.5 | 0.45 |
| Armure | 31 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.65 | 3% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Bridge Between
Udyr has four basic Abilities that swap between Stances and can Recast an Ability to renew it with Ultimate benefits. Additionally, after using an Ability, Udyr's next two Attacks gain Attack Speed.

- **Portée** : 0
- `{6a8aaac9}` = 15→15 (niv. 1→18)
- `AttackSpeed` = 0.3
- `{1cfcbfbe}` = 0.3→0.8 (niv. 1→18)
- `{1800f4cb}` = 0.2→0.3 (niv. 1→18)
- `UltCD` = ByCharLevelBreakpoints
- `LightningDamage` = 0 + 10% AD + 20% AP
- `{73fab8fe}` = 10 + 30% AD + 40% AP
- `{5e1424c3}` = 20 + 5% Current HP
- `{01dc7936}` = 5→40 (niv. 1→18) + 40% AD
- Valeurs : `UdyrAHAmountPerCloudDragon` 6 · `GlobalCD` 1.5 · `GlobalCDEmpowered` 0.5 · `SwapChargeBonus` 1 · `MaxCharge` 1000 · `UltCDReduction` 0.05 · `AttackSpeedDuration` 4 · `UltCDMultiplier` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Wilding Claw
Udyr gains attack speed and his next two attacks deal bonus physical damage. Recast: Gain even more attack speed, and the next two attacks call lightning to strike the target.

**Infobulle** : Claw Stance: Udyr gains {{ attackspeedbase*100 }}% Attack Speed and his Attacks deal {{ onhitdamage }} physical damage %i:OnHit% On-Hit for {{ attackspeeddurationbase }} seconds. Additionally, Udyr's next two Attacks in this stance deal a bonus {{ maxhponhit1 }} max Health physical damage and gain {{ attackrange }} range.

Awaken: Increase bonus Attack Speed to {{ empoweredtotalas }} and max Health damage to {{ q2totalonhithpdamage }}. Additionally, Udyr's next two Attacks call lightning six times, dealing a total of {{ empoweredlightningbonusmax }} max Health magic damage to isolated targets (strikes bounce to other nearby targets when possible).
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 20
- **Portée** : 600
- `EmpoweredTotalAS` = 0.2 / 0.32 / 0.44 / 0.56 / 0.68 + {ee18a47b}
- `MonsterCap` = 15 + 50% AP + 100% bonus AD
- `{af259c48}` = 5→35 (niv. 1→18)
- `MaxHPOnHit1` = 0.03 / 0.04 / 0.05 / 0.06 / 0.07 + 0.035% bonus AD
- `EmpoweredLightningBonus` = {ee18a47b} + 6e-05 × AP
- `{ec11b8c6}` = 0.5→1 (niv. 1→18)
- `EmpoweredLightningBonusMax` = ProductOfSubParts
- `OnHitDamage` = 6 / 12 / 18 / 24 / 30 + 20% bonus AD + 1% / 1.2% / 1.4% / 1.6% / 1.8% bonus Current HP
- `Q2TotalOnHitHPDamage` = 0.03 / 0.04 / 0.05 / 0.06 / 0.07 + 0.02→0.04 (niv. 1→18) + 0.05% bonus AD + 0.001% bonus Current HP
- `LightningDamageToMinionsMin` = 40→160 (niv. 1→18)
- Valeurs : `AttackSpeedBase` 0.2 / 0.32 / 0.44 / 0.56 / 0.68 · `AttackSpeedDurationBase` 4 · `AttackSpeedDurationEmpowered` 4 · `MaxHPOnHitBase` 0.03 / 0.04 / 0.05 / 0.06 / 0.07 · `RepeatBouncePenalty` 1 · `LightningAPRatio` 6e-05 · `Bounces` 6 · `BounceRange` 450 · `BaseDamage` 6 / 12 / 18 / 24 / 30 · `MaxHPADRatio` 0.00035 · `Q2MaxHPADRatio` 0.0005 · `AttackRange` 50 · `LightningDamageLevel1` 0.015 · `LightningDamageLevel18` 0.03 · `EmpoweredBonusASLevel1` 0.2 · `EmpoweredBonusASLevel18` 0.7 · `OnHitBonusHPRatio` 0.01 / 0.012 / 0.014 / 0.016 / 0.018

### W · Iron Mantle
Udyr gains a shield and his next two attacks heal him. Recast: Gain an even bigger shield and heal based on max health over the next couple seconds.

**Infobulle** : Mantle Stance: Udyr gains {{ totalshield }} Shield for {{ shieldduration }} seconds. Additionally, Udyr's next two Attacks gain {{ lifesteal*100 }}% Life Steal and restore {{ lifeonhit }} Health.

Awaken: Gain {{ recastshield }} Shield, restore {{ recastheal }} Health over {{ shieldduration }} seconds, and Udyr's next two Attacks instead have {{ lifesteal*200 }}% Life Steal and restore {{ lifeonhitawakened }} Health.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 40
- **Portée** : 0
- `TotalShield` = 45 / 65 / 85 / 105 / 125 + 2% / 2.3% / 2.6% / 2.9% / 3.2% Current HP + 40% AP + 50% bonus AD
- `LifeOnHit` = 1.2% Current HP + 8% AP
- `{bbb9794b}` = 0.1→0.2 (niv. 1→18)
- `HealPerSecond` = 5% Current HP
- `Omnivamp` = 0.25
- `RecastShield` = 20→150 (niv. 1→18) + 45 / 65 / 85 / 105 / 125 + 65% AP + 8% Current HP + 100% bonus AD
- `{5fcd3b84}` = ProductOfSubParts
- Valeurs : `ShieldDuration` 4 · `ShieldBase` 45 / 65 / 85 / 105 / 125 · `LifeOnHitHPRatio` 0.012 · `ShieldPercentHealth` 0.02 / 0.023 / 0.026 / 0.029 / 0.032 · `LifeSteal` 0.15 / 0.16 / 0.17 / 0.18 / 0.19 · `HealOnHitMinionPenalty` 0.4 · `HealAttackMult` 2 · `ShieldAPRatio` 0.4 · `OnHitHealAPRatio` 0.08 · `PercentOfShieldHealAmount` 0.5

### E · Blazing Stampede
Udyr gains movement speed and his first attack against each target will Stun them. Recast: Gain even more movement speed and immunity to immobilizing effects for a couple seconds.

**Infobulle** : Stampede Stance: Udyr gains {{ movespeed }} Move Speed, decaying over {{ movespeedduration }} seconds. Additionally, Udyr's Attacks dash him to the target and Stun for {{ stunduration }} seconds ({{ icd }} second Cooldown per target).

Awaken: Grants immunity to Immobilizing and Disabling effects and an additional {{ movespeedbonus }} Move Speed for {{ unstoppableduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 40
- **Portée** : 600
- `MoveSpeedBonus` = 0.3→0.4 (niv. 1→18) + 0.1% bonus AD
- `{aedeb4cc}` = ClampSubParts
- `MoveSpeed` = 0.25 / 0.31 / 0.37 / 0.43 / 0.49 + 0.05% bonus AD
- Valeurs : `ICD` 6 / 5.6 / 5.2 / 4.8 / 4.4 · `BaseMoveSpeed` 0.25 / 0.31 / 0.37 / 0.43 / 0.49 · `MoveSpeedDuration` 4 · `StunDuration` 0.75 · `EmpoweredBonusRange` 75 · `UnstoppableDuration` 1.5

### R · Wingborne Storm
Udyr surrounds himself in a glacial storm, damaging and slowing nearby enemies. Recast: Empower and unleash the storm, causing it to track enemies and deal additional damage.

**Infobulle** : Storm Stance: Udyr surrounds himself in a glacial storm for {{ buffduration }} seconds, dealing {{ stormdamage }} magic damage per second to nearby enemies and Slowing them by {{ slowpotency*100 }}%. Additionally, Udyr's next two Attacks in this stance deal {{ pulsedamage }} magic damage to enemies in the storm.

Awaken: Unleash the storm, causing it to follow Udyr's last Attacked enemy, deal an additional {{ percenthpblast }} max Health magic damage over the duration, and Slow by an additional {{ empoweredslow }}.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 40
- **Portée** : 370
- `PercentHPBlast` = 0.08→0.14 (niv. 1→18) + 0.035% AP
- `StormDamage` = 20 / 36 / 52 + 35% AP
- `EmpoweredSlow` = 0.05
- `PulseDamage` = 10→40 (niv. 1→18) + 35% AP
- `{817f8a73}` = -400→-100 (niv. 1→18)
- `DamageToMinions_Scaling` = ByCharLevelBreakpoints
- `{af259c48}` = 5→35 (niv. 1→18)
- `MonsterCap` = 10→50 (niv. 1→18)
- Valeurs : `BuffDuration` 4 · `SlowPotency` 0.15 / 0.18 / 0.21 · `SlowDuration` 2 · `StormBaseDamage` 20 / 36 / 52 · `StormAPRatio` 0.00035

## Builds observés (haut niveau)
Source : 148 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 114 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Spear of Shojin]] | 83 | 73% | 40% |
| 1er objet : [[Liandry's Torment]] | 20 | 18% | 45% |
| 1er objet : [[Death's Dance]] | 4 | 4% | 75% |
| Core : [[Spear of Shojin]] → [[Black Cleaver]] → [[Death's Dance]] | 16 | 14% | 38% |
| Core : [[Spear of Shojin]] → [[Experimental Hexplate]] → [[Death's Dance]] | 9 | 8% | 33% |
| Core : [[Spear of Shojin]] → [[Maw of Malmortius]] → [[Death's Dance]] | 8 | 7% | 50% |
| Bottes : [[Boots of Swiftness]] | 39 | 34% | 46% |
| Bottes : [[Mercury's Treads]] | 37 | 32% | 49% |
| Bottes : [[Plated Steelcaps]] | 32 | 28% | 38% |
| Départ : [[Gustwalker Hatchling]] | 75 | 66% | 44% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 17 | 15% | 41% |
| Sorts : Flash + Smite | 111 | 97% | 44% |
| Sorts : Ghost + Smite | 3 | 3% | 33% |
| Compétences : Q>E>W (QRWEQQQEQEQEEEWWWW) | 87 | 76% | 44% |
| Compétences : W>E>Q (QRWERRRWRWRWWWEEEE) | 10 | 9% | 50% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Magical Footwear]] · [[Approach Velocity]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 44 | 39% | 55% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Magical Footwear]] · [[Approach Velocity]] · Adaptive Force, Adaptive Force, Health Scaling | 19 | 17% | 32% |

**Objets les plus achetés** : [[Spear of Shojin]] 76% (41% V) · [[Death's Dance]] 54% (40% V) · [[Black Cleaver]] 26% (40% V) · [[Liandry's Torment]] 18% (43% V) · [[Maw of Malmortius]] 18% (43% V) · [[Experimental Hexplate]] 18% (35% V) · [[Mortal Reminder]] 9% (30% V) · [[Dead Man's Plate]] 7% (38% V) · [[Frozen Heart]] 7% (25% V) · [[Randuin's Omen]] 7% (75% V) · [[Spirit Visage]] 6% (71% V) · [[Bloodletter's Curse]] 6% (14% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Experimental Hexplate]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 43% V, ×2.3 plus souvent
- [[Liandry's Torment]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 50% V, ×2.1 plus souvent, **acheté en 1er**
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 25 parties, 36% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 52% V

**Face à (même poste)** : [[Kha'Zix]] 50% (8) · [[Jarvan IV]] 67% (6) · [[Talon]] 50% (6) · [[Kindred]] 40% (5) · [[Qiyana]] 20% (5) · [[Rengar]] 60% (5) · [[Kayn]] 80% (5) · [[Bel'Veth]] 0% (4) · [[Aatrox]] 0% (4) · [[Sylas]] 50% (4)

### Top : 34 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Frozen Heart]] | 6 | 18% | 50% |
| 1er objet : [[Unending Despair]] | 3 | 9% | 33% |
| 1er objet : [[Heartsteel]] | 3 | 9% | 67% |
| Core : [[Dusk and Dawn]] → [[Spirit Visage]] → [[Riftmaker]] | 2 | 6% | 50% |
| Core : [[Unending Despair]] → [[Thornmail]] → [[Winter's Approach]] | 1 | 3% | 0% |
| Core : [[Frozen Heart]] → [[Winter's Approach]] → [[Jak'Sho, The Protean]] | 1 | 3% | 0% |
| Bottes : [[Plated Steelcaps]] | 11 | 32% | 46% |
| Bottes : [[Mercury's Treads]] | 9 | 26% | 67% |
| Bottes : [[Boots of Swiftness]] | 9 | 26% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 16 | 47% | 69% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 14 | 41% | 50% |
| Sorts : Flash + Ignite | 22 | 65% | 50% |
| Sorts : Flash + Teleport | 8 | 24% | 75% |
| Compétences : W>E>Q (WRERRWRWRWRWWEEEE) | 19 | 56% | 53% |
| Compétences : Q>E>W (QWEQQWQEQEQEEEW) | 11 | 32% | 55% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Revitalize]] / [[Biscuit Delivery]] · [[Approach Velocity]] · Adaptive Force, Adaptive Force, Tenacity & Slow Resist | 5 | 15% | 80% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Revitalize]] / [[Approach Velocity]] · [[Biscuit Delivery]] · Adaptive Force, Adaptive Force, Health | 4 | 12% | 0% |

**Objets les plus achetés** : [[Frozen Heart]] 32% (64% V) · [[Spirit Visage]] 26% (89% V) · [[Winter's Approach]] 26% (44% V) · [[Liandry's Torment]] 15% (60% V) · [[Unending Despair]] 12% (25% V) · [[Randuin's Omen]] 12% (100% V) · [[Thornmail]] 12% (75% V) · [[Riftmaker]] 9% (67% V) · [[Death's Dance]] 9% (100% V) · [[Heartsteel]] 9% (67% V) · [[Zhonya's Hourglass]] 9% (33% V) · [[Dusk and Dawn]] 6% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Frozen Heart]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×2.1 plus souvent, **acheté en 1er**
- [[Frozen Heart]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V, ×2.1 plus souvent, **acheté en 1er**
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 44% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 44% V

**Face à (même poste)** : [[Olaf]] 40% (5) · [[Tryndamere]] 100% (3) · [[Fiora]] 67% (3)

## Conseils
**Avec :**
- Damage is applied to turtle shield post-mitigation. Therefore, buying defensive items can drastically increase your survivability.
- Udyr is one of the best junglers in the game. Taking advantage of this can give your team a large XP advantage and map control.

**Contre :**
- Udyr has limited ranged options, try to keep distance.
- After using the more powerful, Awakened version of an ability, Udyr cannot Awaken other abilities for some time.
