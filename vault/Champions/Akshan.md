---
type: champion
id: Akshan
key: 166
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 0
defense: 0
magic: 0
difficulty: 0
---
# Akshan, the Rogue Sentinel

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 199 apparitions : **8% de dégâts magiques**, soins 137/min, contrôle 0.1 s/min, encaisse 1281/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 107 |
| Régén PV | 3.75 | 0.65 |
| Mana | 350 | 40 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 26 | 4.7 |
| RM | 33 | 1.1 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.638 | 4% |
| Portée | 500 | |
| Vitesse | 330 | |

## Passif · Dirty Fighting
Every three hits from Akshan's Attacks and Abilities deals bonus damage and grants him a Shield if the target was a champion.

When Akshan Attacks, he fires an additional Attack for reduced damage. If he cancels the additional Attack, he instead gains Move Speed.

- **Portée** : 0
- `MS` = 20→75 (niv. 1→18)
- `TotalShieldAmount` = 40→280 (niv. 1→18) + 35% bonus AD
- `PassiveProcDamage` = ByCharLevelBreakpoints + 60% AP
- `SecondAutoDamage` = 50% AD
- `PassiveCooldown` = ByCharLevelBreakpoints
- Valeurs : `MaxStacks` 3 · `DebuffDuration` 4.5 · `ShieldBADRatio` 0.35 · `ShieldDuration` 2 · `SecondAutoADRatio` 0.5 · `HasteDuration` 1 · `SecondAutoFlexedAttackRange` 200 · `SecondAutoCritRatio` 1 · `APRatio` 0.6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Avengerang
Akshan throws a boomerang that deals damage going out and coming back, extending its range each time it hits an enemy.

**Infobulle** : Akshan throws a boomerang that deals {{ finaldamage }} physical damage, extending the range each time an enemy is hit.

Champion hits grant Akshan {{ totalhaste }} Move Speed decaying over {{ hasteduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 850
- `FinalDamage` = 45 / 75 / 105 / 135 / 165 + 70% bonus AD
- `TotalHaste` = 0.2 + 0.05% AP
- Valeurs : `BaseDamage` 45 / 75 / 105 / 135 / 165 · `ADRatio` 0.7 · `SecondaryTargetDamage` 0.4 / 0.5 / 0.6 / 0.7 / 0.8 · `HasteDuration` 1 · `HasteValue` 0.2 · `ExtensionDistance` 500 · `RevealDuration` 1 · `HasteAPRatio` 0.0005

### W · Going Rogue
Akshan passively marks enemy champions as Scoundrels when they kill his ally champions. If Akshan kills a Scoundrel, he resurrects the allies they killed, gains bonus gold, and clears all marks.

When activated, Akshan enters camouflage and gains Move Speed and Mana Regen while moving towards Scoundrels. Akshan loses the camouflage quickly while he is not in brush or near terrain.

**Infobulle** : {{ Spell_AkshanW_Tooltip_{{ gamemodeinteger }} }}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 14 / 10 / 6 / 2 s
- **Coût** : 40 / 30 / 20 / 10 / 0
- **Portée** : 5500
- `SecondAutoDamage` = 46% / 52% / 58% / 64% / 70% AD
- Valeurs : `VengeanceDuration` 60 · `MSValue` 80 / 90 / 100 / 110 / 120 · `ShredValue` 15 / 17.5 / 20 / 22.5 / 25 · `DeathTimer` 1 · `PassiveSecondAutoRatio` 0.46 / 0.52 / 0.58 / 0.64 / 0.7 · `WallGracePeriod` 2 · `MissingManaRegen` 0.12 · `GoldReward` 100 · `RecentlyDamagedWindow` 3 · `VFXTrailSpeed` 3 · `PassiveWallRange` 175 · `StealthDetectionRange` 800 · `GameModeInteger` 1 · `ReviveHealthPercent` 1

### E · Heroic Swing
Akshan fires a grappling hook into terrain then swings around it, repeatedly firing at the nearest enemy while swinging. He can jump off early or gets knocked off when colliding with champions or terrain.

**Infobulle** : First Cast: Akshan fires a grappling hook, attaching to the first terrain hit.

Second Cast: Akshan swings around the terrain, repeatedly firing at the nearest enemy for {{ damagetodeal }} physical damage per shot.

Third Cast: Akshan dives off the rope, firing a final shot.

Colliding with an enemy Champion or terrain ends the swing early.

Champion takedowns refresh this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16.5 / 15 / 13.5 / 12 s
- **Coût** : 70
- **Portée** : 800
- `DamageToDeal` = 8 / 16 / 24 / 32 / 40 + 25% AD
- `{36ebd3cf}` = 100% stat9
- Valeurs : `BaseDamage` 8 / 16 / 24 / 32 / 40 · `ADRatio` 0.25 · `AttackSpeedCoefficient` 0.3 · `CritDamageMod` 0.5 · `OnHitDamageReduction` 0.25 · `AttackFrequency` 0.2 · `TimeToCastE2` 2 · `AnchorLifetime` 3 · `MinJumpbackDistance` 250 · `EdgeToEdgeCollisionRadius` 50 · `ResetCooldownToSet` 0.5 · `DistanceShiftTowardsWall` 175 · `E3LockoutDuration` 0.5 · `SpinDuration` 25000

### R · Comeuppance
Akshan locks onto an enemy champion and starts storing bullets. When released, he fires all stored bullets, dealing damage based on missing health to the first champion, minion, or structure hit.

**Infobulle** : Akshan locks onto a champion and begins overcharging his gun for up to {{ channelduration }} seconds, storing up to {{ numberofbullets }} bullets.

Recast: Akshan unleashes the stored bullets, each dealing at least {{ damageperbulletwithcrit }} physical damage to the first enemy or structure hit, increased up to {{ maxdamageperbullet }} physical damage based on missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 2500
- `DamagePerBulletWithCrit` = 25 / 35 / 45 + 15% AD
- Valeurs : `BonusDamage` 25 / 35 / 45 · `ADRatio` 0.15 · `CritDamageMod` 0.3 · `MaxIncrease` 3 · `ChannelDuration` 2.5 · `GraceCooldown` 5 · `CastTimePerBullet` 0.15 · `MinimumChannelDuration` 0.5 · `NumberOfBullets` 5 / 6 / 7

## Builds observés (haut niveau)
Source : 142 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 117 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 96 | 82% | 48% |
| 1er objet : [[Voltaic Cyclosword]] | 8 | 7% | 12% |
| 1er objet : [[Stormrazor]] | 4 | 3% | 25% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 30 | 26% | 60% |
| Core : [[The Collector]] → [[Hexoptics C44]] → [[Lord Dominik's Regards]] | 9 | 8% | 22% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Mortal Reminder]] | 7 | 6% | 43% |
| Bottes : [[Berserker's Greaves]] | 73 | 62% | 48% |
| Bottes : [[Mercury's Treads]] | 22 | 19% | 46% |
| Bottes : [[Plated Steelcaps]] | 12 | 10% | 42% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 79 | 68% | 47% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 26 | 22% | 42% |
| Sorts : Flash + Ignite | 76 | 65% | 37% |
| Sorts : Exhaust + Flash | 19 | 16% | 47% |
| Compétences : Q>E>W (EQQWQRQEQEREEWW) | 102 | 87% | 45% |
| Compétences : Q>W>E (EQQWQRQEQERWWWWREE) | 13 | 11% | 31% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 53 | 45% | 57% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Relentless Hunter]] · [[Sudden Impact]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 8% | 11% |

**Objets les plus achetés** : [[The Collector]] 92% (44% V) · [[Infinity Edge]] 55% (55% V) · [[Lord Dominik's Regards]] 49% (40% V) · [[Hexoptics C44]] 24% (46% V) · [[Rapid Firecannon]] 21% (32% V) · [[Mortal Reminder]] 14% (53% V) · [[Voltaic Cyclosword]] 7% (12% V) · [[Stormrazor]] 6% (14% V) · [[Immortal Shieldbow]] 5% (67% V) · [[Guardian Angel]] 4% (60% V) · [[Edge of Night]] 3% (25% V) · [[Kraken Slayer]] 3% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 60% V, ×1.8 plus souvent
- [[Hexoptics C44]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 36% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 46% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 44% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 36% V

**Face à (même poste)** : [[Yone]] 38% (13) · [[Syndra]] 50% (10) · [[Fizz]] 80% (5) · [[Twisted Fate]] 20% (5) · [[Katarina]] 60% (5) · [[Viktor]] 40% (5) · [[Qiyana]] 20% (5) · [[Ahri]] 50% (4) · [[Akali]] 50% (4) · [[Taliyah]] 67% (3)

### Top : 13 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 7 | 54% | 43% |
| 1er objet : [[Kraken Slayer]] | 2 | 15% | 50% |
| 1er objet : [[Stormrazor]] | 1 | 8% | 0% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 1 | 8% | 100% |
| Core : [[Hexoptics C44]] → [[Mortal Reminder]] → [[The Collector]] | 1 | 8% | 100% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Mortal Reminder]] | 1 | 8% | 0% |
| Bottes : [[Plated Steelcaps]] | 5 | 38% | 40% |
| Bottes : [[Berserker's Greaves]] | 4 | 31% | 50% |
| Bottes : [[Mercury's Treads]] | 1 | 8% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 6 | 46% | 67% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 38% | 40% |
| Sorts : Flash + Ignite | 11 | 85% | 36% |
| Sorts : Exhaust + Flash | 2 | 15% | 100% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWR) | 13 | 100% | 46% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 3 | 23% | 33% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 15% | 50% |

**Objets les plus achetés** : [[The Collector]] 77% (50% V) · [[Lord Dominik's Regards]] 38% (80% V) · [[Infinity Edge]] 23% (33% V) · [[Rapid Firecannon]] 23% (67% V) · [[Hexoptics C44]] 23% (33% V) · [[Stormrazor]] 15% (50% V) · [[Mortal Reminder]] 15% (50% V) · [[Immortal Shieldbow]] 15% (50% V) · [[Kraken Slayer]] 15% (50% V) · [[Voltaic Cyclosword]] 8% (100% V) · [[Statikk Shiv]] 8% (0% V)

**Face à (même poste)** : [[Jayce]] 33% (3)

### ADC : 12 parties · 42% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 11 | 92% | 46% |
| 1er objet : [[Stormrazor]] | 1 | 8% | 0% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 2 | 17% | 50% |
| Core : [[The Collector]] → [[Hexoptics C44]] → [[Lord Dominik's Regards]] | 2 | 17% | 100% |
| Core : [[The Collector]] → [[Hexoptics C44]] → [[Rapid Firecannon]] | 1 | 8% | 0% |
| Bottes : [[Berserker's Greaves]] | 5 | 42% | 40% |
| Bottes : [[Gluttonous Greaves]] | 2 | 17% | 0% |
| Bottes : [[Mercury's Treads]] | 1 | 8% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 5 | 42% | 60% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 25% | 33% |
| Sorts : Flash + Ignite | 7 | 58% | 29% |
| Sorts : Exhaust + Flash | 3 | 25% | 67% |
| Compétences : Q>E>W (QEQWQRQEQEEREW) | 11 | 92% | 46% |
| Compétences : E>Q>W (QEQWQRQEEERE) | 1 | 8% | 0% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 3 | 25% | 0% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 3 | 25% | 67% |

**Objets les plus achetés** : [[The Collector]] 92% (46% V) · [[Hexoptics C44]] 50% (50% V) · [[Infinity Edge]] 50% (50% V) · [[Lord Dominik's Regards]] 33% (75% V) · [[Rapid Firecannon]] 17% (0% V) · [[Mortal Reminder]] 17% (0% V) · [[Bloodthirster]] 8% (0% V) · [[Stormrazor]] 8% (0% V)

## Conseils
**Avec :**
- Raising an eyebrow in the face of danger, Akshan fights evil with dashing charisma, righteous vengeance, and a conspicuous lack of shirts. He is highly skilled in the art of stealth combat, able to evade the eyes of his enemies and reappear when they least expect him. With a keen sense of justice and a legendary death-reversing weapon, he rights the wrongs of Runeterra's many scoundrels while living by his own moral code: “Don't be an ass.”

**Contre :**
-
