---
type: champion
id: Qiyana
key: 246
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 0
defense: 2
magic: 4
difficulty: 8
---
# Qiyana, Empress of the Elements

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 710 apparitions : **8% de dégâts magiques**, soins 261/min, contrôle 0.7 s/min, encaisse 1380/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 115 |
| Régén PV | 8 | 0.9 |
| Mana | 375 | 60 |
| Régén ressource | 8 | 0.7 |
| Armure | 31 | 4.5 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.688 | 2.1% |
| Portée | 150 | |
| Vitesse | 335 | |

## Passif · Royal Privilege
Qiyana's first basic attack or ability against each enemy deals bonus damage.

- **Portée** : 0
- `FinalDamage` = ByCharLevelBreakpoints + 25% bonus AD + 30% AP
- `ICD` = 14→14 (niv. 1→18)
- `{222614ec}` = ByCharLevelBreakpoints
- Valeurs : `BurnDuration` 4 · `SlowDuration` 1.5 · `StunDuration` 0.5 · `HasteDuration` 1.5 · `StoneExecuteBase` 0.06 · `HealDuration` 4 · `HealRadius` 360 · `DoubleHitBuffDuration` 6 · `BonusADRatio` 0.25 · `APRatio` 0.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Elemental Wrath / Edge of Ixtal
Qiyana swings her weapon, dealing damage with a bonus effect based on her element.

**Infobulle** : If Qiyana does not have an Enchantment, she slashes, dealing {{ vanilladamage }} physical damage to enemies in a small area. If she does, this Ability gains extra range and an additional effect based on the type of Enchantment:Ice Enchantment: Briefly Roots, then Slows by {{ slowpotency*-100 }}% for {{ slowduration }} second.Rock Enchantment: Deals an additional {{ tremordamage }} physical damage to units below {{ critthreshold*100 }}% Health.Wild Enchantment: Leaves a trail that turns Qiyana Invisible and grants {{ haste*100 }}% Move Speed.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 35
- **Portée** : 525
- `EnchantedDamage` = 70 / 100 / 130 / 160 / 190 + 90% bonus AD
- `VanillaDamage` = 70 / 100 / 130 / 160 / 190 + 90% bonus AD
- `{7dc40c72}` = 0.06 + 0.06% bonus AD
- `FalloffDamage` = 0.75
- Valeurs : `VanillaBase` 70 / 100 / 130 / 160 / 190 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `StealthDuration` 3 · `TremorBonus` 0.4 · `Haste` 0.2 · `RockExplosionDelay` 0.4 · `RootDuration` 0.5 · `SlowDuration` 1 · `SlowPotency` -0.2 · `CritThreshold` 0.5 · `FalloffMod` 0.75 · `JungleDamageAmp` 1.6

### W · Terrashape
Qiyana dashes to a location and enchants her weapon with an element. Her attacks and abilities deal bonus damage while her weapon is enchanted.

**Infobulle** : Passive: While Qiyana's weapon is Enchanted, she gains {{ attackspeed*100 }}% Attack Speed and her Attacks deal an additional {{ onhitdamage }} magic damage. She also gains {{ passivems*100 }}% Move Speed while out of combat near the corresponding terrain type.

Active: Qiyana dashes towards a nearby brush, terrain, or river and Enchants her weapon with that particular terrain type. This refreshes Elemental Wrath / Edge of Ixtal's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 25 / 30 / 35 / 40 / 45
- **Portée** : 1100
- `CleaveDamage` = 8 / 16 / 24 / 32 / 40 + 100% bonus AD
- `OnHitDamage` = 8 / 16 / 24 / 32 / 40 + 45% AP + 20% bonus AD
- Valeurs : `BaseDamage` 8 / 16 / 24 / 32 / 40 · `StealthDuration` 3 · `SlowDuration` 1.5 · `Range` 425 · `AttackSpeed` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `TremorBonus` 0.35 · `PassiveMS` 0.03 / 0.05 / 0.07 / 0.09 / 0.11 · `TravelDistance` 300 · `DashSpeed` 440 · `OnHitAPRatio` 0.45 · `OnHitADRatio` 0.2

### E · Audacity
Qiyana dashes to an enemy, damaging them.

**Infobulle** : Qiyana dashes through an enemy and deals {{ damage }} physical damage to them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 650
- `Damage` = 50 / 90 / 130 / 170 / 210 + 50% bonus AD
- Valeurs : `BaseDamage` 50 / 90 / 130 / 170 / 210 · `DashSpeed` 600 · `DashSpeedMax` 1200 · `ADRatio` 0.5

### R · Supreme Display of Talent
Qiyana sends out a shockwave that detonates whatever elements she hits with it, stunning and damaging nearby enemies.

**Infobulle** : Qiyana launches a shockwave that Knocks Back enemies and detonates when it hits terrain. The explosion follows the entire edge of the terrain, Stunning for between 0.5 and {{ stunduration }} seconds and dealing {{ damage }} plus {{ missinghealthdamagerock }} max Health physical damage. Stun duration scales down with distance the shockwave has travelled.

Any river or brush the shockwave passes through also explode after a delay for the same damage and Stun.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Coût** : 100
- **Portée** : 950
- `Damage` = 100 / 200 / 300 + 125% bonus AD
- `MissingHealthDamageRock` = 0.1
- `MonsterCap` = 500 / 750 / 1000 + 125% bonus AD
- Valeurs : `BaseDamage` 100 / 200 / 300 · `Slow` 0.4 / 0.5 / 0.6 · `BonusDamageBase` 50 / 100 / 150 · `SlowDuration` 2 · `RecastWindow` 10 · `StunDuration` 1 · `MonsterCapBase` 500 / 750 / 1000 · `PercentHPDamageBaseRock` 0.1 · `RootDuration` 1.5 · `StunDurationMin` 0.5

## Builds observés (haut niveau)
Source : 500 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 377 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 213 | 56% | 53% |
| 1er objet : [[Bastionbreaker]] | 66 | 18% | 41% |
| 1er objet : [[Umbral Glaive]] | 43 | 11% | 46% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Edge of Night]] | 75 | 20% | 57% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Serpent's Fang]] | 27 | 7% | 59% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Lord Dominik's Regards]] | 26 | 7% | 65% |
| Bottes : [[Ionian Boots of Lucidity]] | 187 | 50% | 52% |
| Bottes : [[Mercury's Treads]] | 36 | 10% | 53% |
| Bottes : [[Plated Steelcaps]] | 12 | 3% | 50% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 85 | 22% | 56% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 63 | 17% | 40% |
| Sorts : Flash + Smite | 377 | 100% | 49% |
| Compétences : Q>W>E (QWQEQRQWQWWRWEEERE) | 370 | 98% | 49% |
| Compétences : Q>E>W (QWQEQRQEQEEREWW) | 4 | 1% | 25% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health | 121 | 32% | 51% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 70 | 19% | 49% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 92% (48% V) · [[Bastionbreaker]] 72% (51% V) · [[Edge of Night]] 48% (56% V) · [[Lord Dominik's Regards]] 30% (52% V) · [[Serpent's Fang]] 27% (46% V) · [[Serylda's Grudge]] 16% (51% V) · [[Umbral Glaive]] 14% (50% V) · [[Guardian Angel]] 11% (56% V) · [[Profane Hydra]] 8% (58% V) · [[Hubris]] 8% (38% V) · [[Axiom Arc]] 6% (55% V) · [[Mortal Reminder]] 5% (58% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 14 parties, 43% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 62% V

**Face à (même poste)** : [[Lee Sin]] 44% (57) · [[Nidalee]] 33% (21) · [[Jarvan IV]] 55% (20) · [[Rengar]] 42% (19) · [[Sylas]] 41% (17) · [[Vi]] 73% (15) · [[Graves]] 54% (13) · [[Naafiri]] 62% (13) · [[Hecarim]] 27% (11) · [[Talon]] 46% (11)

### Mid : 107 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 44 | 41% | 46% |
| 1er objet : [[Hubris]] | 36 | 34% | 64% |
| 1er objet : [[Voltaic Cyclosword]] | 22 | 21% | 50% |
| Core : [[Profane Hydra]] → [[Serylda's Grudge]] → [[Voltaic Cyclosword]] | 7 | 6% | 43% |
| Core : [[Profane Hydra]] → [[Serpent's Fang]] → [[Voltaic Cyclosword]] | 6 | 6% | 67% |
| Core : [[Hubris]] → [[Serylda's Grudge]] → [[Serpent's Fang]] | 5 | 5% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 62 | 58% | 55% |
| Bottes : [[Mercury's Treads]] | 20 | 19% | 60% |
| Bottes : [[Gluttonous Greaves]] | 14 | 13% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 64 | 60% | 53% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 34 | 32% | 53% |
| Sorts : Flash + Ignite | 100 | 94% | 55% |
| Sorts : Flash + Teleport | 5 | 5% | 40% |
| Compétences : Q>W>E (WQEQQRQWQWRWWE) | 102 | 95% | 55% |
| Compétences : Q>E>W (WQEQQRQEQEREEWW) | 5 | 5% | 20% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 22 | 21% | 68% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Last Stand]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 17 | 16% | 59% |

**Objets les plus achetés** : [[Profane Hydra]] 63% (51% V) · [[Voltaic Cyclosword]] 60% (53% V) · [[Hubris]] 35% (65% V) · [[Serylda's Grudge]] 33% (51% V) · [[Serpent's Fang]] 31% (58% V) · [[Edge of Night]] 17% (67% V) · [[Lord Dominik's Regards]] 10% (64% V) · [[Death's Dance]] 9% (70% V) · [[Bastionbreaker]] 9% (30% V) · [[Umbral Glaive]] 6% (71% V) · [[Maw of Malmortius]] 3% (67% V) · [[Black Cleaver]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Serylda's Grudge]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 53% V, ×1.7 plus souvent
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 69% V

**Face à (même poste)** : [[Akali]] 57% (7) · [[Locke]] 50% (6) · [[Ahri]] 50% (6) · [[Akshan]] 80% (5) · [[Yone]] 40% (5) · [[Taliyah]] 50% (4) · [[Syndra]] 100% (4) · [[Fizz]] 100% (3) · [[Orianna]] 67% (3) · [[Twisted Fate]] 33% (3)

### Top : 16 parties · 62% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hubris]] | 9 | 56% | 67% |
| 1er objet : [[Profane Hydra]] | 5 | 31% | 40% |
| 1er objet : [[Voltaic Cyclosword]] | 2 | 12% | 100% |
| Core : [[Hubris]] → [[Serylda's Grudge]] → [[Profane Hydra]] | 3 | 19% | 100% |
| Core : [[Profane Hydra]] → [[Serpent's Fang]] → [[Voltaic Cyclosword]] | 1 | 6% | 0% |
| Core : [[Hubris]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 1 | 6% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 50% | 62% |
| Bottes : [[Gluttonous Greaves]] | 3 | 19% | 67% |
| Bottes : [[Mercury's Treads]] | 2 | 12% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 8 | 50% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 38% | 83% |
| Sorts : Flash + Ignite | 15 | 94% | 60% |
| Sorts : Flash + Teleport | 1 | 6% | 100% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEEREE) | 16 | 100% | 62% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Last Stand]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health | 3 | 19% | 67% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health | 3 | 19% | 100% |

**Objets les plus achetés** : [[Profane Hydra]] 56% (67% V) · [[Voltaic Cyclosword]] 56% (44% V) · [[Hubris]] 56% (67% V) · [[Serylda's Grudge]] 50% (62% V) · [[Serpent's Fang]] 25% (75% V) · [[Bastionbreaker]] 12% (50% V) · [[Maw of Malmortius]] 12% (0% V) · [[Edge of Night]] 12% (50% V) · [[Lord Dominik's Regards]] 12% (50% V) · [[Guardian Angel]] 12% (0% V) · [[Umbral Glaive]] 6% (0% V) · [[Mortal Reminder]] 6% (0% V)

**Face à (même poste)** : [[Yone]] 67% (3)

## Conseils
**Avec :**
-

**Contre :**
-
