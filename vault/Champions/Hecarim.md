---
type: champion
id: Hecarim
key: 120
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 4
difficulty: 6
---
# Hecarim, the Shadow of War

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 367 apparitions : **15% de dégâts magiques**, soins 649/min, contrôle 0.7 s/min, encaisse 2452/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 106 |
| Régén PV | 7 | 0.75 |
| Mana | 280 | 40 |
| Régén ressource | 7 | 0.8 |
| Armure | 32 | 5.45 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.67 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Warpath
Hecarim gains Attack Damage equal to a percentage of his bonus Move Speed.

- **Portée** : 0
- `BonusAD` = StatBySubPart

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rampage
Hecarim cleaves nearby enemies dealing physical damage. If Hecarim damages at least one enemy, he increases the damage and lowers the cooldown of subsequent Rampages.

**Infobulle** : Hecarim cleaves nearby enemies for {{ damage }} physical damage. If this Ability hits, he gains a stack that decreases its Cooldown by {{ rampagecooldownreduction }} seconds and increases its damage by {{ rampagebonusdamageperc }}% for {{ buffduration }} seconds. Stacks up to {{ maxstacks }} times.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 28 / 26 / 24 / 22 / 20
- **Portée** : 350
- `Damage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- `RampageBonusDamagePerc` = 3 + 3% bonus AD
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `MinionDamageRatio` 0.6 · `RampageBonusRatio` 3 · `RampageDuration` 6 · `RampageCooldownReduction` 0.75 · `BaseDamageBonusAD` 0.9 · `MaxStacks` 3 · `BuffDuration` 8

### W · Spirit of Dread
Hecarim gains Armor and Magic Resist. Hecarim deals magic damage to nearby enemies, and gains Health equal to a percentage of any damage those enemies suffer.

**Infobulle** : Hecarim deals {{ totaldamage }} magic damage over {{ buffduration }} seconds to nearby enemies. 

Hecarim gains {{ resistamount }} Armor and Magic Resist and heals for {{ leechamount }}% of damage nearby enemies take from Hecarim and {{ allytooltipleachvalue }}% of damage taken from his allies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 525
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- `LeechAmount` = 25
- Valeurs : `NonSelfLeechRatio` 0.5 · `DamageLeechPerc` 25 · `Damage` 80 / 120 / 160 / 200 / 240 · `BuffDuration` 4 · `TickTime` 0.5 · `MinionHealCap` 120 / 150 / 180 / 210 / 240 · `ResistAmount` 5 / 10 / 15 / 20 / 25 · `HealBonusADRatio` 0.02 · `APRatio` 0.8

### E · Devastating Charge
Hecarim gains increasing Move Speed and can move through units for a short duration. His next attack knocks the target back and deals additional physical damage based on the distance he has traveled since activating the ability.

**Infobulle** : Hecarim becomes Ghosted and gains {{ minmovespeed*100 }}% Move Speed increasing to {{ maxmovespeed*100 }}% over {{ duration }} seconds. His next Attack Knocks Back and deals between {{ mindamage }} and {{ maxdamage }} physical damage. Knock Back distance and damage scales with distance travelled during this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 60
- **Portée** : 300
- `MinDamage` = 30 / 45 / 60 / 75 / 90 + 50% bonus AD
- Valeurs : `MinMoveSpeed` 0.25 · `MaxMoveSpeed` 0.65 · `MinBaseDamage` 30 / 45 / 60 / 75 / 90 · `BonusADRatio` 0.5 · `MaxBaseDamage` 60 / 90 / 120 / 150 / 180 · `MinKnockback` 150 · `MaxKnockback` 350 · `Duration` 4 · `DistanceToMaxDamage` 1200 · `TimeToMaxMoveSpeed` 2.5

### R · Onslaught of Shadows
Hecarim summons spectral riders and charges forward, dealing magic damage in a line. Hecarim creates a shockwave when he finishes his charge, causing nearby enemies to flee in terror.

**Infobulle** : Hecarim summons spectral riders and charges forward, dealing {{ damagedone }} magic damage. Hecarim unleashes a shockwave at the end of the charge that Fears for between {{ feardurationmin }} to {{ feardurationmax }} seconds, increased by charge distance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- `DamageDone` = 150 / 250 / 350 + 100% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `FearDurationMin` 0.75 · `FearDurationMax` 1.5 · `APRatio` 1 · `DashSpeed` 1100 · `MaxDashRange` 1000 · `RangeForMaxFearDuration` 950

## Builds observés (haut niveau)
Source : 241 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 241 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Spear of Shojin]] | 162 | 67% | 52% |
| 1er objet : [[Hubris]] | 29 | 12% | 59% |
| 1er objet : [[Death's Dance]] | 20 | 8% | 60% |
| Core : [[Spear of Shojin]] → [[Black Cleaver]] → [[Death's Dance]] | 30 | 12% | 57% |
| Core : [[Spear of Shojin]] → [[Maw of Malmortius]] → [[Death's Dance]] | 23 | 10% | 65% |
| Core : [[Spear of Shojin]] → [[Endless Hunger]] → [[Death's Dance]] | 21 | 9% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 161 | 67% | 52% |
| Bottes : [[Mercury's Treads]] | 35 | 14% | 46% |
| Bottes : [[Gluttonous Greaves]] | 12 | 5% | 50% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 83 | 34% | 49% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 63 | 26% | 60% |
| Sorts : Ghost + Smite | 236 | 98% | 51% |
| Sorts : Flash + Smite | 3 | 1% | 67% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEEREE) | 238 | 99% | 51% |
| Compétences : Q>E>W (QWEQQRQEQEREWE) | 3 | 1% | 67% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Waterwalking]] / [[Legend Haste]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health Scaling | 77 | 32% | 43% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Waterwalking]] / [[Triumph]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 44 | 18% | 64% |

**Objets les plus achetés** : [[Spear of Shojin]] 76% (53% V) · [[Death's Dance]] 67% (56% V) · [[Endless Hunger]] 40% (56% V) · [[Black Cleaver]] 39% (50% V) · [[Maw of Malmortius]] 20% (54% V) · [[Hubris]] 12% (59% V) · [[Eclipse]] 5% (33% V) · [[Serylda's Grudge]] 5% (55% V) · [[Serpent's Fang]] 4% (60% V) · [[Axiom Arc]] 4% (67% V) · [[Lord Dominik's Regards]] 3% (88% V) · [[Sterak's Gage]] 2% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 27 parties, 52% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 38% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 42% V

**Face à (même poste)** : [[Talon]] 62% (16) · [[Lee Sin]] 47% (15) · [[Jarvan IV]] 46% (13) · [[Sylas]] 73% (11) · [[Qiyana]] 73% (11) · [[Viego]] 80% (10) · [[Master Yi]] 33% (9) · [[Vi]] 62% (8) · [[Cho'Gath]] 50% (8) · [[Shyvana]] 62% (8)

## Conseils
**Avec :**
- Spirit of Dread restores Health when nearby enemies take damage, including damage dealt by allies. Cast this during a large fight to maximize Hecarim's survivability.
- Devastating Charge deals more damage based on the distance traveled. Try using Onslaught of Shadows or Summoner Spells such as Ghost or Flash to maximize this damage.

**Contre :**
- Hecarim gains life from nearby enemies with Spirit of Dread but lacks durability, use burst damage.
- Hecarim's ultimate causes opponents to flee in terror. Spread out to reduce his power in fights.
