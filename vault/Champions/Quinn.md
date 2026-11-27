---
type: champion
id: Quinn
key: 133
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 4
magic: 2
difficulty: 5
---
# Quinn, Demacia's Wings

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 141 apparitions : **1% de dégâts magiques**, soins 182/min, contrôle 1.0 s/min, encaisse 1271/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 565 | 107 |
| Régén PV | 5.5 | 0.55 |
| Mana | 269 | 35 |
| Régén ressource | 7 | 0.4 |
| Armure | 28 | 4.7 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.668 | 3.1% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Harrier
Valor, Quinn's Demacian eagle, periodically marks enemies with Harrier. Quinn's first basic attack against Harrier targets will deal bonus physical damage.

- `BonusDamage` = 15→120 (niv. 1→18) + 40% bonus AD
- `BonusMonsterDmg` = 75
- Valeurs : `RevealDuration` 4 · `ModesPassiveDamageMultiplier` 1 · `ADRatio` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blinding Assault
Quinn calls Valor to mark an enemy and hinder its vision before damaging all enemies in the immediate area.

**Infobulle** : Quinn orders Valor to dive, making the first enemy hit with Harrier, reducing their vision radius for {{ visionreductionduration }} seconds and dealing {{ totaldamage }} physical damage to all surrounding enemies.

If the first enemy struck is not a champion, it is Disarmed for {{ visionreductionduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1025
- `TotalDamage` = 65 / 100 / 135 / 170 / 205 + 80% / 85% / 90% / 95% / 100% bonus AD + 50% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `ADRatio` 0.8 / 0.85 / 0.9 / 0.95 / 1 · `APRatio` 0.5 · `VisionReductionRadius` -1000 · `VisionReductionDuration` 1.75 · `BonusMonsterDmgMult` 1

### W · Heightened Senses
Passively grants Quinn Attack Speed and Move Speed after she attacks a Harrier target. Activate to have Valor reveal a large area nearby.

**Infobulle** : Passive: Attacking a Harrier target grants Quinn {{ attackspeedbonus*100 }}% Attack Speed and {{ movespeedamount*100 }}% Move Speed for {{ buffduration }} seconds.

Active: Valor reveals a large area nearby for {{ visionduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 50 / 45 / 40 / 35 / 30 s
- **Portée** : 2100
- Valeurs : `AttackSpeedBonus` 0.28 / 0.41 / 0.54 / 0.67 / 0.8 · `CherryBonusHaste` 100 · `BuffDuration` 2 · `MovespeedAmount` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `VisionRadius` 2100 · `VisionDuration` 2

### E · Vault
Quinn dashes to an enemy, dealing physical damage and slowing the target's Move Speed. Upon reaching the target, she leaps off the target, briefly interrupting it, and lands near her maximum Attack Range away from the target.

**Infobulle** : Quinn dashes to an enemy, dealing {{ totaldamage }} physical damage and marking them with Harrier. Quinn then leaps backwards from the target, slightly Knocking them Back and Slowing them by {{ slowamount*100 }}%, decaying over {{ slowdecaytime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50
- **Portée** : 675
- `TotalDamage` = 40 / 65 / 90 / 115 / 140 + 20% bonus AD
- Valeurs : `SlowAmount` 0.5 · `BaseDamage` 40 / 65 / 90 / 115 / 140 · `SlowDecayTime` 1.5

### R · Behind Enemy Lines
Quinn and Valor team up to fly around at great speed.  Ending the ability casts Skystrike, which deals damage to nearby enemies and marks champions with Harrier.

**Infobulle** : Quinn calls to Valor, pairing up after channeling for 2 seconds gaining {{ movementspeedmod*100 }}% Move Speed and allowing her to Recast this Ability. Attacking or using Blinding Assault or Vault automatically Recasts this Ability.

Recast: Quinn and Valor perform an aerial maneuver, dealing {{ damage }} physical damage, marking champions with Harrier, and ending this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 50 / 25 / 0
- **Portée** : 700
- `Damage` = 60 / 90 / 120 + 35% bonus AD
- Valeurs : `MovementSpeedMod` 0.7 / 1 / 1.3 · `SlowDuration` 3 · `HarrierCooldown` 7 · `RHarrierMarkDuration` 4.5 · `ADRatio` 0.35 · `BaseDamage` 60 / 90 / 120

## Builds observés (haut niveau)
Source : 104 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 36 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 21 | 58% | 38% |
| 1er objet : [[Stormrazor]] | 5 | 14% | 40% |
| 1er objet : [[Blade of The Ruined King]] | 5 | 14% | 40% |
| Core : [[Profane Hydra]] → [[Lord Dominik's Regards]] → [[Edge of Night]] | 3 | 8% | 67% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 2 | 6% | 50% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 1 | 3% | 100% |
| Bottes : [[Boots of Swiftness]] | 11 | 31% | 27% |
| Bottes : [[Berserker's Greaves]] | 6 | 17% | 67% |
| Bottes : [[Plated Steelcaps]] | 6 | 17% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 19 | 53% | 42% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 8 | 22% | 62% |
| Sorts : Flash + Ignite | 33 | 92% | 46% |
| Sorts : Exhaust + Flash | 3 | 8% | 33% |
| Compétences : W>Q>E (EWQWWRWQWQRQQEEREE) | 25 | 69% | 40% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEE) | 6 | 17% | 33% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 7 | 19% | 29% |
| Runes : [[Press the Attack]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 8% | 33% |

**Objets les plus achetés** : [[Profane Hydra]] 58% (38% V) · [[Lord Dominik's Regards]] 33% (50% V) · [[Edge of Night]] 31% (64% V) · [[The Collector]] 31% (46% V) · [[Infinity Edge]] 22% (62% V) · [[Blade of The Ruined King]] 17% (33% V) · [[Stormrazor]] 14% (40% V) · [[Serpent's Fang]] 11% (25% V) · [[Immortal Shieldbow]] 6% (50% V) · [[Mortal Reminder]] 6% (0% V) · [[Hexoptics C44]] 6% (0% V) · [[Guardian Angel]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[The Collector]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V, ×2.7 plus souvent

**Face à (même poste)** : [[Yone]] 67% (3)

### Jungle : 31 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 17 | 55% | 59% |
| 1er objet : [[Hubris]] | 5 | 16% | 40% |
| 1er objet : [[Umbral Glaive]] | 3 | 10% | 67% |
| Core : [[Profane Hydra]] → [[Lord Dominik's Regards]] → [[The Collector]] | 4 | 13% | 100% |
| Core : [[Profane Hydra]] → [[Edge of Night]] → [[The Collector]] | 4 | 13% | 50% |
| Core : [[Hubris]] → [[Lord Dominik's Regards]] → [[The Collector]] | 3 | 10% | 33% |
| Bottes : [[Boots of Swiftness]] | 16 | 52% | 62% |
| Bottes : [[Berserker's Greaves]] | 2 | 6% | 0% |
| Bottes : [[Plated Steelcaps]] | 1 | 3% | 100% |
| Départ : [[Scorchclaw Pup]] | 12 | 39% | 42% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 7 | 23% | 71% |
| Sorts : Flash + Smite | 31 | 100% | 52% |
| Compétences : W>Q>E (QEWQQRWWWWQRQEEERE) | 19 | 61% | 58% |
| Compétences : Q>W>E (QEWQQRQWQWWRWEEERE) | 12 | 39% | 42% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Legend Alacrity]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health Scaling | 9 | 29% | 78% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Cut Down]] · [[Legend Alacrity]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 6% | 50% |

**Objets les plus achetés** : [[The Collector]] 71% (55% V) · [[Lord Dominik's Regards]] 64% (60% V) · [[Profane Hydra]] 58% (56% V) · [[Edge of Night]] 36% (55% V) · [[Infinity Edge]] 29% (78% V) · [[Hubris]] 16% (40% V) · [[Umbral Glaive]] 16% (40% V) · [[Serpent's Fang]] 6% (100% V) · [[Voltaic Cyclosword]] 6% (50% V) · [[Bastionbreaker]] 6% (0% V) · [[Immortal Shieldbow]] 6% (100% V) · [[Guardian Angel]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Profane Hydra]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 33% V, ×2.1 plus souvent, **acheté en 1er**
- [[Lord Dominik's Regards]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 70% V, ×1.6 plus souvent

**Face à (même poste)** : [[Nunu & Willump]] 100% (3) · [[Lee Sin]] 67% (3)

### Mid : 25 parties · 64% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 21 | 84% | 71% |
| 1er objet : [[Hubris]] | 2 | 8% | 50% |
| 1er objet : [[The Collector]] | 1 | 4% | 0% |
| Core : [[Profane Hydra]] → [[Lord Dominik's Regards]] → [[Edge of Night]] | 3 | 12% | 67% |
| Core : [[Profane Hydra]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 3 | 12% | 100% |
| Core : [[Profane Hydra]] → [[Mortal Reminder]] → [[Immortal Shieldbow]] | 1 | 4% | 100% |
| Bottes : [[Boots of Swiftness]] | 13 | 52% | 69% |
| Bottes : [[Mercury's Treads]] | 5 | 20% | 80% |
| Bottes : [[Gluttonous Greaves]] | 3 | 12% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 9 | 36% | 67% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 9 | 36% | 89% |
| Sorts : Flash + Ignite | 23 | 92% | 65% |
| Sorts : Exhaust + Flash | 2 | 8% | 50% |
| Compétences : W>Q>E (EQWWWRWQWQRQQEEREE) | 20 | 80% | 70% |
| Compétences : Q>W>E (EQWQQRQWQWRW) | 4 | 16% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Celerity]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 7 | 28% | 100% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Celerity]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 3 | 12% | 100% |

**Objets les plus achetés** : [[Profane Hydra]] 92% (70% V) · [[Lord Dominik's Regards]] 32% (88% V) · [[Edge of Night]] 28% (43% V) · [[Infinity Edge]] 24% (100% V) · [[Immortal Shieldbow]] 20% (100% V) · [[The Collector]] 16% (50% V) · [[Mortal Reminder]] 12% (100% V) · [[Hubris]] 8% (50% V) · [[Hexoptics C44]] 4% (100% V) · [[Statikk Shiv]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Boots of Swiftness]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 67% V

**Face à (même poste)** : [[Ahri]] 100% (5)

### ADC : 12 parties · 33% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 7 | 58% | 43% |
| 1er objet : [[The Collector]] | 3 | 25% | 33% |
| 1er objet : [[Stormrazor]] | 2 | 17% | 0% |
| Core : [[Profane Hydra]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 4 | 33% | 50% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 1 | 8% | 100% |
| Core : [[Profane Hydra]] → [[Infinity Edge]] → [[Mortal Reminder]] | 1 | 8% | 100% |
| Bottes : [[Boots of Swiftness]] | 4 | 33% | 50% |
| Bottes : [[Plated Steelcaps]] | 3 | 25% | 67% |
| Bottes : [[Berserker's Greaves]] | 1 | 8% | 0% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 7 | 58% | 43% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 2 | 17% | 50% |
| Sorts : Flash + Ignite | 9 | 75% | 44% |
| Sorts : Flash + Barrier | 2 | 17% | 0% |
| Compétences : W>Q>E (EQWWWRWQW) | 12 | 100% | 33% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Legend Alacrity]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 4 | 33% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Celerity]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 3 | 25% | 33% |

**Objets les plus achetés** : [[Profane Hydra]] 67% (38% V) · [[Lord Dominik's Regards]] 58% (43% V) · [[Infinity Edge]] 50% (67% V) · [[Stormrazor]] 25% (0% V) · [[The Collector]] 25% (33% V) · [[Hexoptics C44]] 25% (67% V) · [[Immortal Shieldbow]] 17% (100% V) · [[Mortal Reminder]] 8% (100% V) · [[Edge of Night]] 8% (0% V) · [[Bloodthirster]] 8% (100% V)

## Conseils
**Avec :**
- Attacking a 
- Vulnerable
-  target marked by Valor will put Harrier on cooldown. Quickly consuming Harrier marks will allow you to generate them faster.
- Vault is powerful but must be used with caution, as enemies can attack Quinn when she strikes them. Vault can sometimes be used to cross terrain if your back is to a wall.
- Use Behind Enemy Lines for traveling very long distances quickly, for farming minions around the map, or for chasing wounded targets.

**Contre :**
- After being marked, move away from Quinn so she can't take advantage of it.
- Keep tabs on Quinn's position. Behind Enemy Lines can enable Valor to cross the map very quickly and attack you by surprise.
- When Quinn is using Behind Enemy Lines, damaging her removes her Move Speed bonus temporarily.
