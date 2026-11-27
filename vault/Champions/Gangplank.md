---
type: champion
id: Gangplank
key: 41
patch: "16.23.1"
classes: [Fighter]
profile: [AD]
resource: Mana
attack: 7
defense: 6
magic: 4
difficulty: 9
---
# Gangplank, the Saltwater Scourge

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 282 apparitions : **21% de dégâts magiques**, soins 262/min, contrôle 0.4 s/min, encaisse 1440/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 114 |
| Régén PV | 6 | 0.6 |
| Mana | 280 | 60 |
| Régén ressource | 8 | 0.7 |
| Armure | 31 | 4.7 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 3.2% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Trial by Fire
Every few seconds, Gangplank's melee strike will set his opponent on fire.

- **Portée** : 0
- `TotalDamage` = 50→250 (niv. 1→18) + 100% bonus AD
- `MoveSpeed` = 0.15→0.3 (niv. 1→18)
- Valeurs : `Cooldown` 15 · `MoveSpeedDuration` 2 · `DoTDuration` 2.5 · `TurretDamageMult` 0.5 · `ADRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Parrrley
Shoots target, plundering Gold for each enemy unit killed.

**Infobulle** : {{Spell_GangplankQWrapper_Tooltip_{{ gamemodeinteger }}}}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4.5 s
- **Coût** : 50 / 45 / 40 / 35 / 30
- **Portée** : 625
- `ShotDamage` = 10 / 40 / 70 / 100 / 130 + 100% AD
- Valeurs : `SpellDamage` 10 / 40 / 70 / 100 / 130 · `ADRatio` 1 · `CherryRatio` 0.07 · `GameModeInteger` 1 · `CritDamageMod` 1 · `GoldProc` 3 / 4 / 5 / 6 / 7 · `SSProc` 4 / 5 / 6 / 7 / 8 · `PlunderThreshold` 500

### W · Remove Scurvy
Eats citrus to cure crowd control effects and restore Health.

**Infobulle** : Gangplank consumes a large amount of citrus fruit, removing all Disabling effects and restoring {{ basehealth }} plus {{ percentheal }}% missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- `BaseHealth` = 45 / 70 / 95 / 120 / 145 + 90% AP
- Valeurs : `BaseHeal` 45 / 70 / 95 / 120 / 145 · `PercentHeal` 13 · `BuffDuration_unused` 0.25 · `HasteAmount` 200 · `SteroidAmount_unused` 30 / 40 / 50 / 60 / 70

### E · Powder Keg
Gangplank uncovers a powder keg at target location. If he attacks it, it explodes, spreading the attack's damage to enemies in the area, slowing them.

**Infobulle** : Gangplank places a powder keg that can be attacked by Gangplank and enemy champions for {{ barrelduration }} seconds. When an enemy destroys it, the keg is defused. When Gangplank destroys it, it explodes, Slowing by {{ finalslowamount }}% for {{ debuffduration }} seconds and dealing the Attack's damage, ignoring {{ barrelarmorpenetration }}% Armor. Champions take an additional {{ bonusdamagetochampions }} physical damage.

Keg health decays every {{ barreldecaytime }} seconds. Keg explosions detonate other kegs with overlapping blast zones, but don't deal damage to the same target more than once. Keg explosions triggered by Parrrley will grant the bonus gold for targets killed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 1000
- `FinalSlowAmount` = 40 / 50 / 60 / 70 / 80
- `BarrelDecayTime` = ByCharLevelBreakpoints
- Valeurs : `BarrelSlow` 40 / 50 / 60 / 70 / 80 · `MaxBarrels` 3 / 3 / 4 / 4 / 5 · `DebuffDuration` 2 · `BonusDamageToChampions` 75 / 95 / 115 / 135 / 155 · `BarrelDuration` 25 · `BarrelBaseDecay` 2 · `BarrelEnemyGoldBounty` 10 · `MinionDamagePercentage` 100 · `CooldownBetweenBarrels` 0.5 · `BarrelArmorPenetration` 40

### R · Cannon Barrage
Gangplank signals his ship to bombard an area, slowing and damaging enemies.

**Infobulle** : Gangplank signals his ship to fire {{ totalwavestooltip }} waves of cannonballs anywhere on the map over {{ zoneduration }} seconds. Each wave Slows by {{ slowpercent }}% for {{ slowduration }} seconds and deals {{ onewavedamage }} magic damage. Maximum damage: {{ totaldamagetooltip }}

This Ability can be upgraded in the shop via Parrrley.

Fire at Will: Fires 6 additional waves of cannonballs.
Death's Daughter: Fires a Mega-Cannonball that deals {{ deathsdaughterdamage }} true damage and Slows by {{ deathsdaughterslow }}% for {{ deathsdaughterslowduration }} second.
Raise Morale: Allies inside Cannon Barrage gain {{ raisemoralehaste }}% Move Speed for {{ raisemoralehasteduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- `OneWaveDamage` = 40 / 70 / 100 + 10% AP
- `DeathsDaughterDamage` = 120 / 210 / 300 + 30% AP
- Valeurs : `DamagePerWave` 40 / 70 / 100 · `DeathsDaughterBaseDamage` 120 / 210 / 300 · `RaiseMoraleHaste` 40 · `ZoneDuration` 8 · `CannonDelay` 0.5 · `CannonInterval` 2 · `SlowPercent` 30 · `SlowDuration` 0.5 · `DeathsDaughterSlow` 75 · `DeathsDaughterSlowDuration` 1 · `RaiseMoraleHasteDuration` 2 · `TotalWavesTooltip` 12

## Builds observés (haut niveau)
Source : 173 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 157 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 146 | 93% | 56% |
| 1er objet : [[Trinity Force]] | 8 | 5% | 50% |
| 1er objet : [[Serpent's Fang]] | 1 | 1% | 100% |
| Core : [[Essence Reaver]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 11 | 7% | 73% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 10 | 6% | 70% |
| Core : [[Essence Reaver]] → [[Mortal Reminder]] → [[The Collector]] | 9 | 6% | 56% |
| Bottes : [[Plated Steelcaps]] | 56 | 36% | 64% |
| Bottes : [[Boots of Swiftness]] | 31 | 20% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 26 | 17% | 54% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 49 | 31% | 49% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 43 | 27% | 60% |
| Sorts : Flash + Ignite | 100 | 64% | 53% |
| Sorts : Flash + Teleport | 57 | 36% | 61% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWRWW) | 156 | 99% | 56% |
| Compétences : E>Q>W (QEWQQRQEEEREQWWRWW) | 1 | 1% | 100% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 13 | 8% | 46% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 12 | 8% | 58% |

**Objets les plus achetés** : [[Essence Reaver]] 94% (56% V) · [[Lord Dominik's Regards]] 35% (64% V) · [[The Collector]] 34% (56% V) · [[Immortal Shieldbow]] 28% (66% V) · [[Infinity Edge]] 26% (61% V) · [[Mortal Reminder]] 18% (54% V) · [[Serpent's Fang]] 13% (67% V) · [[Voltaic Cyclosword]] 8% (54% V) · [[Trinity Force]] 5% (50% V) · [[Maw of Malmortius]] 3% (60% V) · [[Guardian Angel]] 2% (75% V) · [[Death's Dance]] 2% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 29% V, ×2.3 plus souvent
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 50% V, ×1.9 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 34 parties, 68% V, ×1.7 plus souvent
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 33 parties, 67% V

**Face à (même poste)** : [[K'Sante]] 60% (10) · [[Yorick]] 43% (7) · [[Teemo]] 29% (7) · [[Camille]] 50% (6) · [[Irelia]] 33% (6) · [[Ambessa]] 40% (5) · [[Olaf]] 40% (5) · [[Jax]] 60% (5) · [[Yone]] 60% (5) · [[Pantheon]] 60% (5)

### Mid : 16 parties · 56% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 14 | 88% | 57% |
| 1er objet : [[The Collector]] | 1 | 6% | 0% |
| 1er objet : [[Iceborn Gauntlet]] | 1 | 6% | 100% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[The Collector]] | 3 | 19% | 100% |
| Core : [[Essence Reaver]] → [[Lord Dominik's Regards]] → [[Voltaic Cyclosword]] | 2 | 12% | 50% |
| Core : [[Essence Reaver]] → [[Mortal Reminder]] → [[Serpent's Fang]] | 2 | 12% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 7 | 44% | 43% |
| Bottes : [[Boots of Swiftness]] | 3 | 19% | 67% |
| Bottes : [[Plated Steelcaps]] | 3 | 19% | 67% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 5 | 31% | 60% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 25% | 50% |
| Sorts : Flash + Ignite | 12 | 75% | 50% |
| Sorts : Flash + Teleport | 4 | 25% | 75% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 15 | 94% | 60% |
| Compétences : E>Q>W (EQWQQRQEEEREQWWR) | 1 | 6% | 0% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 2 | 12% | 50% |
| Runes : [[Fleet Footwork]] · [[Absorb Life]] · [[Legend Haste]] · [[Cut Down]] / [[Triple Tonic]] · [[Cash Back]] · Adaptive Force, Adaptive Force, Health | 2 | 12% | 100% |

**Objets les plus achetés** : [[Essence Reaver]] 94% (53% V) · [[The Collector]] 44% (71% V) · [[Voltaic Cyclosword]] 31% (60% V) · [[Infinity Edge]] 31% (80% V) · [[Serpent's Fang]] 25% (50% V) · [[Lord Dominik's Regards]] 19% (67% V) · [[Mortal Reminder]] 12% (50% V) · [[Iceborn Gauntlet]] 6% (100% V) · [[Immortal Shieldbow]] 6% (0% V) · [[Maw of Malmortius]] 6% (100% V)

## Conseils
**Avec :**
- Parrrley applies On Hit effects like Frozen Mallet or Black Cleaver.
- Paying attention to low-health enemies on the map can land you a surprise kill with Cannon Barrage.
- Try placing Cannon Barrage on the path of escape to cut off fleeing enemies.

**Contre :**
- Parrrley deals a high amount of physical damage. Items that grant Armor can help if an enemy Gangplank is doing well.
- Once Gangplank reaches level 6, watch out for his global-range ultimate, Cannon Barrage!
