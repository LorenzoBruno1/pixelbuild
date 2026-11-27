---
type: champion
id: Vayne
key: 67
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 10
defense: 1
magic: 1
difficulty: 8
---
# Vayne, the Night Hunter

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 248 apparitions : **4% de dégâts magiques**, soins 185/min, contrôle 0.4 s/min, encaisse 1216/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 98 |
| Régén PV | 5.5 | 0.4 |
| Mana | 232 | 35 |
| Régén ressource | 7 | 0.4 |
| Armure | 23 | 4.6 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.658 | 2.8% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Night Hunter
Vayne ruthlessly hunts evil-doers, gaining Move Speed when moving toward nearby enemy champions.

- **Portée** : 2000
- Valeurs : `MovementSpeed` 30 · `Range` 2000

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Tumble
Vayne tumbles, maneuvering to carefully place her next shot. Her next attack deals bonus damage.

**Infobulle** : Vayne rolls a short distance, and deals an additional {{ adratiobonus }} physical damage on her next Attack.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5 / 4 / 3 / 2 s
- **Coût** : 30
- **Portée** : 300
- `ADRatioBonus` = 75% / 85% / 95% / 105% / 115% AD + 50% AP
- Valeurs : `TotalADRatio` 0.75 / 0.85 / 0.95 / 1.05 / 1.15 · `Duration` 3 · `APRatio` 0.5

### W · Silver Bolts
Vayne tips her bolts with a rare metal, toxic to evil things. The third consecutive attack or ability against the same target deals a percentage of the target's max health as bonus true damage.

**Infobulle** : Passive: Every third consecutive Attack or Ability against an enemy deals an additional {{ totaldamage }} max Health true damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 750
- `TotalDamage` = 0.04 / 0.055 / 0.07 / 0.085 / 0.1
- Valeurs : `MaxHealthRatio` 0.04 / 0.055 / 0.07 / 0.085 / 0.1 · `DamageFloor` 40 / 55 / 70 / 85 / 100 · `DamageVsMonsters` 140 / 155 / 170 / 185 / 200 · `DebuffDuration` 3.5

### E · Condemn
Vayne draws a heavy crossbow from her back, and fires a huge bolt at her target, knocking them back and dealing damage. If they collide with terrain, they are impaled, dealing bonus damage and stunning them.

**Infobulle** : Vayne fires a bolt that Knocks Back and deals {{ totaldamage }} physical damage. If the target collides with terrain, they take {{ empowereddamagett }} bonus physical damage and become Stunned for {{ stunduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 90
- **Portée** : 550
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 50% bonus AD
- Valeurs : `Damage` 50 / 85 / 120 / 155 / 190 · `StunDamage` 1.5 · `StunDuration` 1.5 · `KnockbackDistance` 475

### R · Final Hour
Readying herself for an epic confrontation, Vayne gains increased Attack Damage, Invisibility during Tumble, reduced Tumble cooldown, and more bonus Move Speed from Night Hunter

**Infobulle** : Vayne gains {{ bonusattackdamage }} Attack Damage for {{ baseduration }} seconds, extended by {{ durationtoadd }} seconds whenever a champion damaged by Vayne dies within {{ damagedmarkerduration }} seconds. Additionally, during the duration:Night Hunter instead grants {{ movementspeed }} Move Speed.The Cooldown of Tumble is reduced by {{ tumblecdreduction }}%, and grants Invisibility for {{ tumblestealthduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 80
- **Portée** : 1
- Valeurs : `BonusAttackDamage` 35 / 50 / 65 · `BaseDuration` 8 / 10 / 12 · `TumbleStealthDuration` 1 · `MovementSpeed` 90 · `DurationToAdd` 4 · `DamagedMarkerDuration` 3 · `TumbleCDReduction` 30 / 40 / 50

## Builds observés (haut niveau)
Source : 134 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 69 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 24 | 35% | 58% |
| 1er objet : [[Experimental Hexplate]] | 20 | 29% | 50% |
| 1er objet : [[Blade of The Ruined King]] | 9 | 13% | 56% |
| Core : [[Trinity Force]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 2 | 3% | 50% |
| Core : [[Trinity Force]] → [[Lord Dominik's Regards]] → [[Stormrazor]] | 2 | 3% | 50% |
| Core : [[Blade of The Ruined King]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 2 | 3% | 100% |
| Bottes : [[Berserker's Greaves]] | 45 | 65% | 53% |
| Bottes : [[Plated Steelcaps]] | 12 | 17% | 58% |
| Bottes : [[Boots of Swiftness]] | 6 | 9% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 24 | 35% | 54% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 23 | 33% | 56% |
| Sorts : Flash + Ghost | 31 | 45% | 55% |
| Sorts : Exhaust + Flash | 27 | 39% | 63% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEERE) | 64 | 93% | 58% |
| Compétences : W>Q>E (QWEQQRWWWWRQQEEREE) | 5 | 7% | 60% |
| Runes : [[Fleet Footwork]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Celerity]] · [[Nimbus Cloak]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 7% | 80% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Conditioning]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 6% | 50% |

**Objets les plus achetés** : [[Trinity Force]] 44% (57% V) · [[Experimental Hexplate]] 35% (50% V) · [[Stormrazor]] 28% (63% V) · [[Blade of The Ruined King]] 17% (58% V) · [[Guinsoo's Rageblade]] 16% (82% V) · [[Essence Reaver]] 16% (73% V) · [[Fiendhunter Bolts]] 13% (56% V) · [[Terminus]] 10% (86% V) · [[Lord Dominik's Regards]] 7% (40% V) · [[Kraken Slayer]] 7% (80% V) · [[Wit's End]] 6% (100% V) · [[Infinity Edge]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Essence Reaver]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 67% V, ×4.6 plus souvent
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 67% V, ×2.2 plus souvent, **acheté en 1er**
- [[Guinsoo's Rageblade]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 100% V, ×1.9 plus souvent
- [[Experimental Hexplate]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 60% V, ×1.7 plus souvent, **acheté en 1er**
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 56% V

**Face à (même poste)** : [[Olaf]] 50% (6) · [[Aatrox]] 100% (4) · [[Jayce]] 50% (4) · [[K'Sante]] 50% (4)

### ADC : 54 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 23 | 43% | 44% |
| 1er objet : [[Essence Reaver]] | 9 | 17% | 67% |
| 1er objet : [[Yun Tal Wildarrows]] | 6 | 11% | 50% |
| Core : [[Essence Reaver]] → [[Fiendhunter Bolts]] → [[Stormrazor]] | 5 | 9% | 60% |
| Core : [[Kraken Slayer]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 5 | 9% | 40% |
| Core : [[Kraken Slayer]] → [[Wit's End]] → [[Guinsoo's Rageblade]] | 1 | 2% | 100% |
| Bottes : [[Berserker's Greaves]] | 34 | 63% | 47% |
| Bottes : [[Gluttonous Greaves]] | 13 | 24% | 38% |
| Bottes : [[Mercury's Treads]] | 2 | 4% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 19 | 35% | 37% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 17 | 32% | 47% |
| Sorts : Flash + Barrier | 26 | 48% | 58% |
| Sorts : Exhaust + Flash | 20 | 37% | 35% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 51 | 94% | 47% |
| Compétences : W>Q>E (QWEWWRWQWQRQQEE) | 1 | 2% | 0% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Conditioning]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 15% | 38% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Conditioning]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 5 | 9% | 60% |

**Objets les plus achetés** : [[Kraken Slayer]] 46% (40% V) · [[Stormrazor]] 35% (63% V) · [[Guinsoo's Rageblade]] 30% (44% V) · [[Fiendhunter Bolts]] 26% (57% V) · [[Infinity Edge]] 20% (73% V) · [[Essence Reaver]] 18% (70% V) · [[Terminus]] 17% (44% V) · [[Phantom Dancer]] 15% (62% V) · [[Yun Tal Wildarrows]] 11% (50% V) · [[Lord Dominik's Regards]] 9% (40% V) · [[Jak'Sho, The Protean]] 9% (60% V) · [[Wit's End]] 7% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Fiendhunter Bolts]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 50% V, ×1.9 plus souvent
- [[Stormrazor]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×1.6 plus souvent
- [[Fiendhunter Bolts]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 38% V, ×1.5 plus souvent

**Face à (même poste)** : [[Kai'Sa]] 62% (8) · [[Jhin]] 60% (5) · [[Ezreal]] 50% (4) · [[Tristana]] 67% (3) · [[Yunara]] 33% (3)

### Mid : 11 parties · 82% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 4 | 36% | 100% |
| 1er objet : [[Essence Reaver]] | 3 | 27% | 100% |
| 1er objet : [[Stormrazor]] | 2 | 18% | 100% |
| Core : [[Stormrazor]] → [[Fiendhunter Bolts]] → [[Infinity Edge]] | 1 | 9% | 100% |
| Core : [[Essence Reaver]] → [[Phantom Dancer]] → [[Stormrazor]] | 1 | 9% | 100% |
| Core : [[Trinity Force]] → [[Stormrazor]] → [[Guinsoo's Rageblade]] | 1 | 9% | 100% |
| Bottes : [[Berserker's Greaves]] | 9 | 82% | 78% |
| Bottes : [[Boots of Swiftness]] | 2 | 18% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 4 | 36% | 75% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 4 | 36% | 75% |
| Sorts : Exhaust + Flash | 4 | 36% | 100% |
| Sorts : Flash + Ghost | 4 | 36% | 100% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 11 | 100% | 82% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 1 | 9% | 100% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Celerity]] · [[Nimbus Cloak]] · Attack Speed, Adaptive Force, Health | 1 | 9% | 100% |

**Objets les plus achetés** : [[Stormrazor]] 73% (100% V) · [[Trinity Force]] 36% (100% V) · [[Fiendhunter Bolts]] 36% (100% V) · [[Essence Reaver]] 36% (100% V) · [[Infinity Edge]] 18% (100% V) · [[Lord Dominik's Regards]] 18% (100% V) · [[Guinsoo's Rageblade]] 18% (50% V) · [[Phantom Dancer]] 9% (100% V) · [[Mercurial Scimitar]] 9% (100% V) · [[Edge of Night]] 9% (100% V) · [[Kraken Slayer]] 9% (0% V) · [[Terminus]] 9% (0% V)

## Conseils
**Avec :**
- Tumble has many uses, but it cannot pass over walls.
- Condemn can be used to both pin targets to walls to ensure a kill, or to escape a pursuer.
- Don't go in first to a large teamfight. Wait for your teammates to initiate.

**Contre :**
- Vayne is fragile - turn the pressure up on her and she will be forced to play cautiously.
- Deny Vayne the opportunity to pin you against walls.
