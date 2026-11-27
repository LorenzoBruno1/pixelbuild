---
type: champion
id: Rell
key: 526
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 0
defense: 0
magic: 0
difficulty: 0
---
# Rell, the Iron Maiden

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 458 apparitions : **77% de dégâts magiques**, soins 146/min, contrôle 1.5 s/min, encaisse 1876/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 104 |
| Régén PV | 7.5 | 0.85 |
| Mana | 320 | 40 |
| Régén ressource | 7 | 0.7 |
| Armure | 30 | 4 |
| RM | 28 | 1.8 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 175 | |
| Vitesse | 315 | |

## Passif · Break the Mold
Rell's Attacks and Abilities deal additional magic damage and steal Armor and Magic Resist on hit.

- **Portée** : 1500
- `StealFloor` = 1.5→3 (niv. 1→18)
- `OnHitDamage` = 5% Armor + 5% MS
- Valeurs : `RefreshDuration` 3.5 · `StealPercent` 0.03 · `ShredDuration` 5 · `MaxStacks` 5 · `MaxPercentTooltipOnly` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Shattering Strike
Rell deals magic damage to units in a line, breaking their shields and stunning them.

**Infobulle** : Rell thrusts her lance, Stunning targets for {{ stunduration }} seconds, destroying all Shields, and dealing {{ damage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50
- **Portée** : 600
- `Damage` = 60 / 100 / 140 / 180 / 220 + 60% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `StunDuration` 0.65

### W · Ferromancy: Crash Down
Mounted: Rell Dismounts, crashing down in her armor, Knocking enemies up and gaining a large Shield. While dismounted, she gains Armor, Magic Resist, Attack Speed, and Attack Range, but is Slowed.

Dismounted: Rell forms her Mount, gaining a burst of speed and Knocking Up the next enemy she attacks.

**Infobulle** : Passive - Mounted Alacrity: Rell gains {{ spell.rellw_dismount:mountedmovespeed }} Move Speed while mounted.

Active - Ferromancy: Crash Down: Rell leaps off her mount, Knocking Up enemies and dealing {{ spell.rellw_dismount:dismountdamage }} magic damage. Rell gains {{ spell.rellw_dismount:shield }} Shield, which lasts until she remounts.

Rell then enters her armored form, gaining {{ spell.rellw_dismount:resistanceincrease*100 }}% increased Armor and Magic Resist, {{ spell.rellw_dismount:dismountedasboost*100 }}% Attack Speed and {{ spell.rellw_dismount:dismountedrangeboost }} Attack Range. In this armored form, she can use Ferromancy: Mount Up.{{ spellmodifierdescriptionappend }}

- **Coût** : 40
- **Portée** : 450
- `DismountDamage` = 60 / 90 / 120 / 150 / 180 + 60% AP
- `Shield` = 20 / 40 / 60 / 80 / 100 + 11% Current HP
- `FlipDamage` = 10 / 25 / 40 / 55 / 70 + 40% AP
- `{a71a11d7}` = ClampSubParts
- Valeurs : `CrashDownDamage` 60 / 90 / 120 / 150 / 180 · `CrashDownKnockupDuration` 0.4 · `CrashDownStunDuration` 0.8 · `SlideDistance` 320 · `ResistanceIncrease` 0.15 · `ShieldBase` 20 / 40 / 60 / 80 / 100 · `ShieldHealthRatio` 0.11 · `DismountedASBoost` 0.2 · `DismountedRangeBoost` 75 · `MountUpDamage` 10 / 25 / 40 / 55 / 70 · `MountUpSpeed` 0.3 · `MountUpSpeedDuration` 3.5 · `MountedMoveSpeed` 20 / 25 / 30 / 35 / 40 · `FlipBaseDamage` 10 / 25 / 40 / 55 / 70 · `FlipKnockupDuration` 0.4 · `FlipStunDuration` 0.6

### E · Full Tilt
Passive: Rell gains out of combat Move Speed.

Active: Rell and an ally gain ramping Move Speed, doubled toward enemies and each other. Her next Attack explodes, dealing magic damage.

**Infobulle** : Rell and an ally charge, gaining {{ minms*100 }}% Move Speed, increased to {{ maxms*100 }}% when facing enemy champions or each other for {{ duration }} seconds. Rell's next Attack or Shattering Strike explodes in an area for {{ maxhealthdamagecalc }} max Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 40
- **Portée** : 1200
- `MaxHealthDamageCalc` = 0.05 / 0.055 / 0.06 / 0.065 / 0.07 + 0.03% AP
- `PercentHealthDamageCap` = 150→300 (niv. 1→18)
- Valeurs : `MaxMS` 0.3 · `MinMS` 0.15 · `Duration` 3 · `MSModPhase1` 1 · `ExplosionRadius` 300 · `PercentHealthDamage` 0.05 / 0.055 / 0.06 / 0.065 / 0.07 · `PassiveMSCombatPenalty` 0.5 · `EmpowermentBuffer` 2 · `Phase3Start` 0.5

### R · Magnet Storm
Rell explodes in a magnetic fury, violently Pulling nearby enemies toward herself. Then Rell constantly Drags nearby enemies toward herself for a short while, dealing magic damage over time.

**Infobulle** : Rell explodes in a magnetic fury, violently Pulling nearby enemies towards herself. Then Rell constantly Drags nearby enemies towards herself and deals {{ totaldamage }} magic damage over the next {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 200
- `DamagePerSecond` = 75 / 125 / 175 + 55% AP
- Valeurs : `Duration` 2 · `BaseDamagePerSecond` 75 / 125 / 175 · `GravityHorizon` 225 · `GravityRadius` 375 · `GravityForce` 300 · `InitialRadius` 425

## Builds observés (haut niveau)
Source : 329 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 329 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 183 | 56% | 57% |
| 1er objet : [[Locket of the Iron Solari]] | 93 | 28% | 60% |
| 1er objet : [[Knight's Vow]] | 22 | 7% | 64% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 20 | 6% | 55% |
| Core : [[Locket of the Iron Solari]] → [[Zeke's Convergence]] → [[Knight's Vow]] | 11 | 3% | 64% |
| Core : [[Zeke's Convergence]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 5 | 2% | 40% |
| Bottes : [[Ionian Boots of Lucidity]] | 114 | 35% | 63% |
| Bottes : [[Plated Steelcaps]] | 85 | 26% | 56% |
| Bottes : [[Mercury's Treads]] | 80 | 24% | 59% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 125 | 38% | 58% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 107 | 32% | 51% |
| Sorts : Flash + Heal | 214 | 65% | 61% |
| Sorts : Flash + Ignite | 92 | 28% | 53% |
| Compétences : W>E>Q (WQEWWRWEWERE) | 229 | 70% | 58% |
| Compétences : W>Q>E (WQEWWRWQWQRQQE) | 56 | 17% | 59% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Ability Haste, Health Scaling, Health Scaling | 65 | 20% | 57% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Ability Haste, Move Speed, Health | 51 | 16% | 59% |

**Objets les plus achetés** : [[Zeke's Convergence]] 66% (60% V) · [[Locket of the Iron Solari]] 50% (59% V) · [[Knight's Vow]] 42% (60% V) · [[Protoplasm Harness]] 11% (67% V) · [[Abyssal Mask]] 8% (61% V) · [[Mikael's Blessing]] 5% (67% V) · [[Bandlepipes]] 4% (58% V) · [[Frozen Heart]] 2% (80% V) · [[Kaenic Rookern]] 1% (50% V) · [[Thornmail]] 1% (33% V) · [[Force of Nature]] 1% (100% V) · [[Jak'Sho, The Protean]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 60 parties, 57% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 69% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 46 parties, 61% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 54 parties, 54% V

**Face à (même poste)** : [[Alistar]] 56% (34) · [[Nautilus]] 71% (31) · [[Lulu]] 46% (26) · [[Nami]] 59% (22) · [[Leona]] 62% (16) · [[Janna]] 69% (16) · [[Rakan]] 62% (13) · [[Thresh]] 64% (11) · [[Poppy]] 50% (10) · [[Karma]] 44% (9)

## Conseils
**Avec :**
-

**Contre :**
-
