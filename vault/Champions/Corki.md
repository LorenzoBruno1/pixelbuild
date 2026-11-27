---
type: champion
id: Corki
key: 42
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 8
defense: 3
magic: 6
difficulty: 6
---
# Corki, the Daring Bombardier

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 667 apparitions : **21% de dégâts magiques**, soins 148/min, contrôle 0.1 s/min, encaisse 1210/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 100 |
| Régén PV | 5.5 | 0.55 |
| Mana | 350 | 40 |
| Régén ressource | 7.4 | 0.7 |
| Armure | 27 | 4.5 |
| RM | 33 | 1.1 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.644 | 2.8% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Hextech Munitions
A percentage of Corki's basic attack damage is dealt as bonus true damage.

- **Portée** : 0
- `BasicAttackTOOLTIP` = 20% AD
- Valeurs : `AttackConversion` 0.2 · `InitialCD` 10 · `PackageDuration` 45 · `BonusMS` 0.4 · `SubsequentCD` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Phosphorus Bomb
Corki fires a flash bomb at a target location, dealing magic damage to enemies in the area. This attack additionally reveals units in the area for a duration.

**Infobulle** : Corki lobs a bomb, dealing {{ totaldamage }} magic damage. The area and champions hit are revealed for {{ revealduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 825
- `TotalDamage` = 60 / 105 / 150 / 195 / 240 + 125% bonus AD + 100% AP
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `RevealDuration` 6 · `ADRatio` 1.25 · `APRatio` 1

### W · Valkyrie
Corki flies a short distance, dropping bombs that create a trail of fire that damages opponents who remain in it.

**Infobulle** : Corki flies over and scorches a path, burning it for {{ trailduration }} seconds. Enemies in the fire take up to {{ maximumdamage }} magic damage over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 600
- `MaximumDamage` = 150 / 225 / 300 / 375 / 450 + 150% AP + 200% bonus AD
- `DashSpeed` = 650 + 100% Crit
- Valeurs : `BaseDamage` 150 / 225 / 300 / 375 / 450 · `APRatio` 1.5 · `TrailDuration` 2.5 · `TicksPerSecond` 2 · `MaximumTicks` 5 · `DamageRadius` 200 · `DashSpeedBase` 650 · `DashSpeedRatio` 1 · `MinimumRange` 300 · `MaximumRange` 600 · `ADRatio` 2

### E · Gatling Gun
Corki's gatling gun rapidly fires in a cone in front of him, dealing damage and reducing enemy Armor and Magic Resist.

**Infobulle** : Corki fires a gatling gun in front of him, dealing {{ totaldamage }} physical damage over {{ sprayduration }} seconds and shredding up to {{ shredmax*-1 }} Armor and Magic Resist.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 600
- `TotalDamage` = 80 / 130 / 180 / 230 / 280 + 240% bonus AD
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `ADRatio` 2.4 · `SprayDuration` 4 · `TicksPerSecond` 4 · `ShredMax` -12 / -14 / -16 / -18 / -20 · `ShredCap` 4 · `ShredDuration` 2

### R · Missile Barrage
Corki fires a missile toward his target location that explodes on impact, dealing damage to enemies in an area. Corki stores missiles over time, up to a maximum. Every 3rd missile fired will be a Big One, dealing extra damage.

**Infobulle** : Corki fires a missile that explodes on the first enemy hit, dealing {{ rsmallmissiledamage }} physical damage to surrounding enemies. Every third missile instead deals {{ rbigmissiledamage }} physical damage.

This Ability has up to {{ maxammotooltip }} charges. Basic attacks against champions reduce the time between charges by {{ attackrefund }} seconds on hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 2 s
- **Coût** : 35
- **Portée** : 1225
- `RSmallMissileDamage` = 100 / 190 / 280 + 90% bonus AD
- `AttackRefund` = 1 + 200% Crit Dmg
- Valeurs : `BaseDamage` 100 / 190 / 280 · `ADRatio` 0.9 · `RBaseMissileRadius` 200 · `RBigOneMissileRadius` 300 · `RBigOneMultiplier` 2 · `CDReductionOnHit` 2 · `MaxAmmoTOOLTIP` 4 · `AmmoWhenLearned` 2

## Builds observés (haut niveau)
Source : 483 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 393 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 228 | 58% | 51% |
| 1er objet : [[Trinity Force]] | 144 | 37% | 52% |
| 1er objet : [[The Collector]] | 19 | 5% | 68% |
| Core : [[Trinity Force]] → [[Manamune]] → [[The Collector]] | 55 | 14% | 58% |
| Core : [[Essence Reaver]] → [[Hexoptics C44]] → [[Infinity Edge]] | 46 | 12% | 65% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[The Collector]] | 41 | 10% | 56% |
| Bottes : [[Gluttonous Greaves]] | 130 | 33% | 54% |
| Bottes : [[Plated Steelcaps]] | 121 | 31% | 60% |
| Bottes : [[Mercury's Treads]] | 28 | 7% | 61% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 130 | 33% | 53% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 103 | 26% | 52% |
| Sorts : Exhaust + Flash | 191 | 49% | 52% |
| Sorts : Flash + Barrier | 163 | 42% | 55% |
| Compétences : Q>E>W (EQWQQRQEQEEREWW) | 356 | 91% | 53% |
| Compétences : E>Q>W (EWQEEREQEQRQQWWRWW) | 25 | 6% | 52% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 87 | 22% | 47% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health | 33 | 8% | 64% |

**Objets les plus achetés** : [[Essence Reaver]] 58% (51% V) · [[Infinity Edge]] 50% (61% V) · [[The Collector]] 44% (57% V) · [[Trinity Force]] 37% (52% V) · [[Manamune]] 34% (56% V) · [[Lord Dominik's Regards]] 26% (56% V) · [[Hexoptics C44]] 24% (58% V) · [[Mortal Reminder]] 11% (59% V) · [[Immortal Shieldbow]] 6% (67% V) · [[Guardian Angel]] 5% (67% V) · [[Maw of Malmortius]] 4% (79% V) · [[Rapid Firecannon]] 3% (64% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 19 parties, 63% V, ×2.0 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 58 parties, 50% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 56% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 84 parties, 61% V

**Face à (même poste)** : [[Kai'Sa]] 61% (44) · [[Jhin]] 56% (43) · [[Ezreal]] 48% (40) · [[Yunara]] 50% (30) · [[Zeri]] 65% (20) · [[Tristana]] 55% (20) · [[Kalista]] 56% (18) · [[Xayah]] 25% (16) · [[Lucian]] 40% (15) · [[Aphelios]] 21% (14)

### Mid : 57 parties · 42% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 28 | 49% | 39% |
| 1er objet : [[Essence Reaver]] | 19 | 33% | 37% |
| 1er objet : [[Eclipse]] | 3 | 5% | 67% |
| Core : [[Trinity Force]] → [[Manamune]] → [[The Collector]] | 6 | 10% | 83% |
| Core : [[Trinity Force]] → [[Manamune]] → [[Lord Dominik's Regards]] | 3 | 5% | 67% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 2 | 4% | 50% |
| Bottes : [[Plated Steelcaps]] | 13 | 23% | 54% |
| Bottes : [[Mercury's Treads]] | 12 | 21% | 42% |
| Bottes : [[Boots of Swiftness]] | 8 | 14% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 21 | 37% | 33% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 11 | 19% | 55% |
| Sorts : Flash + Teleport | 33 | 58% | 48% |
| Sorts : Exhaust + Flash | 15 | 26% | 27% |
| Compétences : Q>E>W (EQWQQRQEQEREE) | 49 | 86% | 43% |
| Compétences : Q>W>E (EWQQQRQWQWRWWEER) | 2 | 4% | 50% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 13 | 23% | 31% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 4 | 7% | 0% |

**Objets les plus achetés** : [[Trinity Force]] 51% (41% V) · [[Manamune]] 40% (56% V) · [[Essence Reaver]] 35% (40% V) · [[The Collector]] 32% (56% V) · [[Infinity Edge]] 28% (56% V) · [[Lord Dominik's Regards]] 18% (70% V) · [[Hexoptics C44]] 9% (40% V) · [[Mortal Reminder]] 7% (0% V) · [[Black Cleaver]] 5% (67% V) · [[Eclipse]] 5% (67% V) · [[Voltaic Cyclosword]] 5% (33% V) · [[Immortal Shieldbow]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Manamune]] si ≥ 2 assassins ennemis : vs burst, 17 parties, 53% V, ×2.1 plus souvent
- [[The Collector]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 60% V, ×2.0 plus souvent
- [[Mercury's Treads]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 25% V

**Face à (même poste)** : [[Yone]] 0% (5) · [[Akali]] 25% (4) · [[Sylas]] 0% (3) · [[Ekko]] 33% (3) · [[Syndra]] 0% (3) · [[Locke]] 100% (3)

### Top : 33 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 18 | 55% | 44% |
| 1er objet : [[Essence Reaver]] | 7 | 21% | 71% |
| 1er objet : [[Black Cleaver]] | 2 | 6% | 50% |
| Core : [[Trinity Force]] → [[Manamune]] → [[Immortal Shieldbow]] | 3 | 9% | 100% |
| Core : [[Trinity Force]] → [[Manamune]] → [[Mortal Reminder]] | 2 | 6% | 0% |
| Core : [[Essence Reaver]] → [[Manamune]] → [[Lord Dominik's Regards]] | 1 | 3% | 100% |
| Bottes : [[Plated Steelcaps]] | 13 | 39% | 31% |
| Bottes : [[Gluttonous Greaves]] | 6 | 18% | 50% |
| Bottes : [[Mercury's Treads]] | 4 | 12% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 12 | 36% | 42% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 8 | 24% | 38% |
| Sorts : Exhaust + Flash | 17 | 52% | 47% |
| Sorts : Flash + Ignite | 9 | 27% | 67% |
| Compétences : Q>E>W (EWQQQRQEQEREEWWRWW) | 22 | 67% | 55% |
| Compétences : W>Q>E (QEWWWRWQWQERQQEERE) | 3 | 9% | 0% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 4 | 12% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Scorch]] / [[Cut Down]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health | 3 | 9% | 33% |

**Objets les plus achetés** : [[Trinity Force]] 55% (44% V) · [[Manamune]] 46% (47% V) · [[Infinity Edge]] 21% (86% V) · [[Essence Reaver]] 21% (71% V) · [[The Collector]] 21% (71% V) · [[Black Cleaver]] 18% (67% V) · [[Immortal Shieldbow]] 15% (80% V) · [[Mortal Reminder]] 6% (0% V) · [[Lord Dominik's Regards]] 6% (50% V) · [[Hexoptics C44]] 6% (0% V) · [[Serpent's Fang]] 6% (0% V) · [[Bastionbreaker]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Trinity Force]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 60% V, ×1.7 plus souvent, **acheté en 1er**
- [[Manamune]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V, ×1.6 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 33% V

## Conseils
**Avec :**
- Phosphorus Bomb can be used to reveal enemy units that might be hiding in a nearby patch of brush.
- Valkyrie can be used defensively as well, so try using it for a quick escape.
- Corki can continue to attack while using Gatling Gun. Maximizing Gatling Gun is key to mastering Corki.

**Contre :**
- Watch out for Corki's Missile Barrage. They deal splash damage, so you can get hit even when hiding behind minions.
- Corki is vulnerable after he uses his Valkyrie or Special Delivery, so try switching focus to him if he uses them to enter a fight.
