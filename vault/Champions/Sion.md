---
type: champion
id: Sion
key: 14
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 5
defense: 9
magic: 3
difficulty: 5
---
# Sion, The Undead Juggernaut

Classes : [[Tank]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 348 apparitions : **37% de dégâts magiques**, soins 337/min, contrôle 1.4 s/min, encaisse 3972/min.
Tags : #AD · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 95 |
| Régén PV | 9 | 0.8 |
| Mana | 400 | 52 |
| Régén ressource | 8 | 0.6 |
| Armure | 36 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.679 | 1.3% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Glory in Death
After being killed, Sion will temporarily reanimate with rapidly decaying Health. His attacks become very rapid, heal him, and deal bonus damage based on his target's maximum Health.

- **Portée** : 0
- Valeurs : `Lifesteal` 1 · `PercentMaxHP` 0.1 · `NonChampCap` 75 · `StructureMod` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Decimating Smash
Sion charges a powerful swing in an area in front of himself that will deal damage to enemies when released. If he charges for enough time, enemies hit by the swing will also be knocked up and stunned.

**Infobulle** : Begin Charging: Sion charges a heavy blow for up to 2 seconds.

Release: Sion slams his axe down, briefly Slowing and dealing between {{ mindamagetotal }} and {{ maxdamagetotal }} physical damage based on charge time. If Sion charged for at least 1 second, enemies are Knocked Up and Stunned for between {{ basestuntime }} and 2.25 seconds based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 45
- **Portée** : 10000
- `MinDamageTotal` = 30 / 45 / 60 / 75 / 90 + 40% / 50% / 60% / 70% / 80% AD
- `MaxDamageTotal` = 90 / 155 / 220 / 285 / 350 + 120% / 150% / 180% / 210% / 240% AD
- Valeurs : `ADRatioMin` 0.4 / 0.5 / 0.6 / 0.7 / 0.8 · `ADRatioMax` 1.2 / 1.5 / 1.8 / 2.1 / 2.4 · `LowDamage` 30 / 45 / 60 / 75 / 90 · `HighDamage` 90 / 155 / 220 / 285 / 350 · `MinionRatio` 60 · `MonsterRatio` 165 · `BaseStunTime` 1.25 · `SlowAmount` -0.8

### W · Soul Furnace
Sion shields himself and can reactivate after 3 seconds to deal Magic Damage to enemies nearby. When Sion kills enemies, he passively gains maximum Health.

**Infobulle** : Passive: Sion gains {{ hpperkill }} max Health when he kills a unit, or {{ hpperchampkill }} for champion takedowns, large minions and large monsters.

Active: Sion gains {{ totalshield }} Shield for 6 seconds. After {{ detonaterecastcooldown }} seconds if the shield still holds, Sion can Recast to detonate the shield to deal {{ totaldamage }} plus {{ maxhpdamageratio }}% max Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 65 / 70 / 75 / 80 / 85
- **Portée** : 500
- `TotalShield` = 60 / 75 / 90 / 105 / 120 + 40% AP + 8% / 10% / 12% / 14% / 16% Current HP
- `TotalDamage` = 40 / 65 / 90 / 115 / 140 + 40% AP
- Valeurs : `ShieldPercentHealthTooltip` 0.08 / 0.1 / 0.12 / 0.14 / 0.16 · `DamagePercentHealthTooltip` 0.1 / 0.11 / 0.12 / 0.13 / 0.14 · `HPPerChampKill` 15 · `HPPerKill` 4 · `HPPerLargeKill` 15 · `ShieldAPRatio` 0.4 · `DamageAPRatio` 0.4 · `BaseShield` 60 / 75 / 90 / 105 / 120 · `BaseDamage` 40 / 65 / 90 / 115 / 140 · `MaxHPDamageRatio` 14 · `DetonateRecastCooldown` 3 · `ShieldDuration` 6

### E · Roar of the Slayer
Sion fires a short range shockwave that damages and slows and reduces the Armor of the first enemy hit. If the shockwave hits a minion or monster, it will be knocked back, damaging, slowing, and reducing the Armor of all enemies that it passes through.

**Infobulle** : Sion fires a shockwave, dealing {{ totaldamage }} magic damage, Slowing them by {{ slowamount }}% for {{ slowduration }} seconds and removing {{ armorshred }}% Armor for {{ armorshredduration }} seconds. Non-champions hit are Knocked Back. Enemies hit by a Knocked Back unit take the same damage and effects.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 800
- `TotalDamage` = 65 / 100 / 135 / 170 / 205 + 55% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `SlowAmount` 40 / 45 / 50 / 55 / 60 · `ArmorShred` 25 · `SlowDuration` 2.5 · `ArmorShredDuration` 4 · `APRatio` 0.55

### R · Unstoppable Onslaught
Sion charges in a direction, ramping up speed over time. He can steer his charge slightly with the mouse cursor location. When he collides with an enemy he deals damage and knocks them up based on the distance he has charged.

**Infobulle** : Sion charges Unstoppably in a direction for 8 seconds, turning towards the mouse cursor. Sion stops on colliding with an enemy champion or wall or on Recasting this Ability.  

At the end of the charge, Sion deals between {{ mindamagetotal }} and {{ maxdamagetotal }} physical damage based on distance travelled. Enemies close to Sion are Stunned for between {{ minstunduration }} and {{ maxstunduration }} seconds based on distance travelled. Enemies in a larger area are Slowed by {{ slowamount }}% for 3 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 100 / 60 s
- **Coût** : 100
- **Portée** : 7500
- `MinDamageTotal` = 150 / 300 / 450 + 40% bonus AD
- `MaxDamageTotal` = 450 / 900 / 1350 + 120% bonus AD
- Valeurs : `MinDamage` 150 / 300 / 450 · `MaxDamage` 450 / 900 / 1350 · `SlowAmount` 40 / 45 / 50 · `MinionDamagePercent` 500 · `MinStunDuration` 0.75 · `MaxStunDuration` 1.75 · `MoveSpeedCap` 950

## Builds observés (haut niveau)
Source : 204 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 157 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hollow Radiance]] | 30 | 19% | 53% |
| 1er objet : [[Unending Despair]] | 29 | 18% | 66% |
| 1er objet : [[Sunfire Aegis]] | 29 | 18% | 48% |
| Core : [[Sunfire Aegis]] → [[Unending Despair]] → [[Thornmail]] | 4 | 2% | 50% |
| Core : [[Sunfire Aegis]] → [[Unending Despair]] → [[Spirit Visage]] | 4 | 2% | 50% |
| Core : [[Hollow Radiance]] → [[Unending Despair]] → [[Randuin's Omen]] | 3 | 2% | 33% |
| Bottes : [[Plated Steelcaps]] | 101 | 64% | 54% |
| Bottes : [[Mercury's Treads]] | 30 | 19% | 40% |
| Bottes : [[Boots of Swiftness]] | 19 | 12% | 63% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 57 | 36% | 54% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 37 | 24% | 49% |
| Sorts : Flash + Teleport | 149 | 95% | 52% |
| Sorts : Flash + Ignite | 5 | 3% | 40% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEEREE) | 145 | 92% | 51% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRW) | 10 | 6% | 50% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Conditioning]] · [[Overgrowth]] / [[Approach Velocity]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health Scaling | 22 | 14% | 55% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Conditioning]] · [[Overgrowth]] / [[Legend Haste]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 11 | 7% | 55% |

**Objets les plus achetés** : [[Unending Despair]] 59% (50% V) · [[Hollow Radiance]] 24% (55% V) · [[Sunfire Aegis]] 22% (54% V) · [[Kaenic Rookern]] 20% (55% V) · [[Thornmail]] 19% (70% V) · [[Titanic Hydra]] 18% (59% V) · [[Randuin's Omen]] 17% (50% V) · [[Heartsteel]] 15% (29% V) · [[Spirit Visage]] 13% (60% V) · [[Jak'Sho, The Protean]] 12% (47% V) · [[Frozen Heart]] 8% (69% V) · [[Knight's Vow]] 4% (71% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Kaenic Rookern]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 48% V, ×3.5 plus souvent, **acheté en 1er**
- [[Jak'Sho, The Protean]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 38% V, ×2.6 plus souvent
- [[Thornmail]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 75% V, ×2.4 plus souvent
- [[Heartsteel]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 17% V, ×2.3 plus souvent, **acheté en 1er**
- [[Hollow Radiance]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 50% V, ×2.1 plus souvent, **acheté en 1er**
- [[Heartsteel]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 31% V, ×1.8 plus souvent, **acheté en 1er**
- [[Thornmail]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 77% V, ×1.8 plus souvent
- [[Sunfire Aegis]] si ≥ 2 healers ennemis : Anti-heal, 15 parties, 67% V, ×1.8 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 42% V
- [[Boots of Swiftness]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 55% V

**Face à (même poste)** : [[Jayce]] 64% (11) · [[Pantheon]] 86% (7) · [[Ambessa]] 67% (6) · [[Irelia]] 83% (6) · [[Yone]] 50% (6) · [[Yorick]] 40% (5) · [[Teemo]] 60% (5) · [[Darius]] 50% (4) · [[Dr. Mundo]] 75% (4) · [[Gangplank]] 50% (4)

### Mid : 28 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hollow Radiance]] | 12 | 43% | 67% |
| 1er objet : [[Heartsteel]] | 10 | 36% | 50% |
| 1er objet : [[Titanic Hydra]] | 3 | 11% | 0% |
| Core : [[Hollow Radiance]] → [[Unending Despair]] → [[Spirit Visage]] | 3 | 11% | 100% |
| Core : [[Spirit Visage]] → [[Unending Despair]] → [[Randuin's Omen]] | 1 | 4% | 100% |
| Core : [[Hollow Radiance]] → [[Unending Despair]] → [[Heartsteel]] | 1 | 4% | 0% |
| Bottes : [[Plated Steelcaps]] | 11 | 39% | 55% |
| Bottes : [[Mercury's Treads]] | 9 | 32% | 56% |
| Bottes : [[Boots of Swiftness]] | 5 | 18% | 40% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 32% | 44% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 8 | 29% | 50% |
| Sorts : Flash + Teleport | 23 | 82% | 52% |
| Sorts : Teleport + Ignite | 3 | 11% | 67% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEERE) | 26 | 93% | 46% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEER) | 2 | 7% | 100% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Conditioning]] · [[Overgrowth]] / [[Approach Velocity]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 18% | 20% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Second Wind]] · [[Overgrowth]] / [[Biscuit Delivery]] · [[Approach Velocity]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 7% | 50% |

**Objets les plus achetés** : [[Unending Despair]] 46% (46% V) · [[Hollow Radiance]] 43% (67% V) · [[Heartsteel]] 43% (42% V) · [[Titanic Hydra]] 32% (67% V) · [[Spirit Visage]] 18% (100% V) · [[Randuin's Omen]] 14% (50% V) · [[Thornmail]] 14% (75% V) · [[Overlord's Bloodmail]] 11% (67% V) · [[Jak'Sho, The Protean]] 11% (67% V) · [[Force of Nature]] 7% (100% V) · [[Locket of the Iron Solari]] 7% (100% V) · [[Knight's Vow]] 7% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hollow Radiance]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V, ×1.7 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 50% V

**Face à (même poste)** : [[Ahri]] 50% (4) · [[Yasuo]] 25% (4)

### Jungle : 19 parties · 47% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Heartsteel]] | 9 | 47% | 44% |
| 1er objet : [[Youmuu's Ghostblade]] | 4 | 21% | 75% |
| 1er objet : [[Serpent's Fang]] | 2 | 10% | 0% |
| Core : [[Heartsteel]] → [[Overlord's Bloodmail]] → [[Unending Despair]] | 3 | 16% | 67% |
| Core : [[Serpent's Fang]] → [[Mortal Reminder]] → [[Axiom Arc]] | 2 | 10% | 0% |
| Core : [[Overlord's Bloodmail]] → [[Unending Despair]] → [[Heartsteel]] | 1 | 5% | 0% |
| Bottes : [[Boots of Swiftness]] | 8 | 42% | 38% |
| Bottes : [[Plated Steelcaps]] | 6 | 32% | 67% |
| Bottes : [[Mercury's Treads]] | 3 | 16% | 33% |
| Départ : [[Mosstomper Seedling]] + [[Stealth Ward]] | 4 | 21% | 75% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 3 | 16% | 0% |
| Sorts : Flash + Smite | 16 | 84% | 50% |
| Sorts : Ghost + Smite | 3 | 16% | 33% |
| Compétences : Q>W>E (WQQEQRQWQWRWWEE) | 13 | 68% | 38% |
| Compétences : Q>E>W (WQQEQRQEQEREEW) | 6 | 32% | 67% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Magical Footwear]] · [[Approach Velocity]] · Attack Speed, Health Scaling, Health Scaling | 4 | 21% | 75% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Cash Back]] · [[Approach Velocity]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 10% | 0% |

**Objets les plus achetés** : [[Heartsteel]] 58% (46% V) · [[Unending Despair]] 37% (57% V) · [[Youmuu's Ghostblade]] 32% (67% V) · [[Overlord's Bloodmail]] 26% (60% V) · [[Axiom Arc]] 21% (50% V) · [[The Collector]] 21% (25% V) · [[Serpent's Fang]] 16% (33% V) · [[Lord Dominik's Regards]] 16% (100% V) · [[Spirit Visage]] 16% (33% V) · [[Mortal Reminder]] 10% (0% V) · [[Titanic Hydra]] 10% (50% V) · [[Voltaic Cyclosword]] 10% (50% V)

## Conseils
**Avec :**
- You only have very slight turning ability during Unstoppable Onslaught, so make sure to use it in straight paths.
- Roar of the Slayer is a great setup ability to land a very powerful Decimating Smash.
- The Soul Furnace buff displays how much shield strength is remaining, use this information to time its explosion perfectly.

**Contre :**
- Even if Sion still hits a Decimating Smash, making him release the charge earlier reduces its impact.
- Use the time after Sion has died to reposition and prepare for his return.
