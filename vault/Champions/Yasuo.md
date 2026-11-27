---
type: champion
id: Yasuo
key: 157
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Flow
attack: 8
defense: 4
magic: 4
difficulty: 10
---
# Yasuo, the Unforgiven

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 690 apparitions : **9% de dégâts magiques**, soins 195/min, contrôle 0.8 s/min, encaisse 1857/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 110 |
| Régén PV | 6.5 | 0.9 |
| Flow | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.6 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.697 | 3.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Way of the Wanderer
Yasuo's Critical Strike Chance is increased. Additionally, Yasuo builds toward a shield whenever he is moving. The shield triggers when he takes damage from a champion or monster.

- **Portée** : 0
- `ShieldValue` = 125→600 (niv. 1→18)
- `{74ce5438}` = ByCharLevelBreakpoints
- `CurrentCritDamage` = 100% stat9
- Valeurs : `YasuoCritToAD` 50 · `CritChanceMultiplier` 1 · `CritDamageMod` 0.95

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Steel Tempest
Thrusts forward, damaging all enemies in a line.

On hit, grants a stack of Gathering Storm for a few seconds. At 2 stacks, Steel Tempest fires a whirlwind that knocks Airborne.

Steel Tempest is treated as a basic attack and scales with all the same things.

**Infobulle** : Yasuo thrusts, dealing {{ totaldamage }} physical damage. If he hits, he gains a stack for {{ gatheringstormduration }} seconds. While he has 2 stacks, his next use of this Ability fires a whirlwind from range, dealing the same damage and Knocking Up for {{ knockupdurationtooltiponly }} second.

If used while dashing, this Ability strikes in a circle rather than a stab.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 475
- `TotalDamage` = 20 / 45 / 70 / 95 / 120 + 100% AD
- `TotalDamageCrit` = 20 / 45 / 70 / 95 / 120 + StatBySubPart
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `StabRange` 450 · `TornadoRange` 1100 · `Cooldown` 4 · `StabWidth` 80 · `SpinWidth` 260 · `GatheringStormDuration` 6 · `KnockUpDurationTOOLTIPONLY` 1 · `ADRatio` 1

### W · Wind Wall
Creates a moving wall that blocks all enemy projectiles for 4 seconds.

**Infobulle** : Yasuo creates a drifting wall of wind that blocks all enemy projectiles for 4 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 25 / 23 / 21 / 19 / 17 s
- **Portée** : 400
- Valeurs : `WallLife` 4 · `Width` 320 / 390 / 460 / 530 / 600 · `TravelRange` 450 · `BubbleRadius` 300 · `Thickness` 100

### E · Sweeping Blade
Dashes through target enemy, dealing magic damage. Each cast increases subsequent dash's damage, up to a max amount.

Cannot be re-cast on the same enemy for a few seconds.

If Steel Tempest is cast while dashing, it will strike as a circle.

**Infobulle** : Yasuo dashes through a target, dealing {{ totaldamage }} magic damage. Each use of this Ability grants {{ bonusdamageperstack }} bonus damage to subsequent uses for {{ stackduration }} seconds, stacking up to {{ maxstacks }} times.

This Ability has a {{ pertargetcooldown }} second per-target Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 / 0.4 / 0.3 / 0.2 / 0.1 s
- **Portée** : 475
- `TotalDamage` = 70 / 85 / 100 / 115 / 130 + 20% bonus AD + 60% AP
- Valeurs : `MaxStacks` 4 · `StackDuration` 5 · `BaseDamage` 70 / 85 / 100 / 115 / 130 · `APRatio` 0.6 · `ADRatio` 0.2 · `PerTargetCooldown` 10 / 9 / 8 / 7 / 6 · `BaseDashSpeed` 750

### R · Last Breath
Blinks to an Airborne enemy champion, dealing physical damage and holding all Airborne enemies in the area in the air. Grants maximum Flow but resets all stacks of Gathering Storm.

For a moderate time afterwards, Yasuo's critical strikes gain significant Bonus Armor Penetration.

**Infobulle** : Yasuo teleports to an Airborne enemy champion, dealing {{ damage }} physical damage and holding all nearby Airborne enemies up for an additional {{ rknockupduration }} second. Yasuo also gains maximum Flow, but loses all Steel Tempest stacks.

Afterwards, Yasuo's critical strikes ignore {{ rpercentarmorpen }}% bonus Armor for {{ rbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 70 / 50 / 30 s
- **Portée** : 1400
- `Damage` = 200 / 350 / 500 + 150% bonus AD
- Valeurs : `RBaseDamage` 200 / 350 / 500 · `RPercentArmorPen` 60 · `RBuffDuration` 15 · `RKnockupDuration` 1 · `RRadius` 400 · `RCastSearchRadius` 1100

## Builds observés (haut niveau)
Source : 409 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 232 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Immortal Shieldbow]] | 151 | 65% | 58% |
| 1er objet : [[Stormrazor]] | 25 | 11% | 44% |
| 1er objet : [[Blade of The Ruined King]] | 23 | 10% | 44% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 35 | 15% | 66% |
| Core : [[Immortal Shieldbow]] → [[Lord Dominik's Regards]] → [[Death's Dance]] | 9 | 4% | 67% |
| Core : [[Blade of The Ruined King]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 7 | 3% | 29% |
| Bottes : [[Berserker's Greaves]] | 215 | 93% | 57% |
| Bottes : [[Boots of Swiftness]] | 6 | 3% | 33% |
| Bottes : [[Plated Steelcaps]] | 5 | 2% | 60% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 94 | 40% | 57% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 86 | 37% | 51% |
| Sorts : Exhaust + Flash | 158 | 68% | 55% |
| Sorts : Flash + Ignite | 51 | 22% | 61% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 230 | 99% | 55% |
| Compétences : E>Q>W (QEEWERQEEQRQQWW) | 1 | 0% | 100% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 26 | 11% | 58% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 6% | 29% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 86% (56% V) · [[Infinity Edge]] 46% (60% V) · [[Death's Dance]] 27% (62% V) · [[Lord Dominik's Regards]] 19% (56% V) · [[Stormrazor]] 13% (43% V) · [[Blade of The Ruined King]] 13% (47% V) · [[Mortal Reminder]] 9% (50% V) · [[Guardian Angel]] 8% (68% V) · [[Kraken Slayer]] 7% (65% V) · [[Phantom Dancer]] 4% (44% V) · [[Randuin's Omen]] 3% (67% V) · [[Wit's End]] 2% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 57% V, ×4.3 plus souvent
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 22 parties, 50% V, ×2.1 plus souvent, **acheté en 1er**
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 33 parties, 61% V, ×2.1 plus souvent
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 37 parties, 65% V, ×1.6 plus souvent
- [[Infinity Edge]] si ≥ 3 AP ennemis : vs magic damage, 53 parties, 64% V, ×1.5 plus souvent

**Face à (même poste)** : [[Syndra]] 33% (18) · [[Akali]] 57% (14) · [[Yone]] 50% (12) · [[Locke]] 36% (11) · [[Zed]] 64% (11) · [[Viktor]] 40% (10) · [[Ahri]] 50% (10) · [[Orianna]] 56% (9) · [[Azir]] 43% (7) · [[Galio]] 57% (7)

### Top : 95 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blade of The Ruined King]] | 36 | 38% | 67% |
| 1er objet : [[Immortal Shieldbow]] | 34 | 36% | 44% |
| 1er objet : [[Kraken Slayer]] | 17 | 18% | 41% |
| Core : [[Blade of The Ruined King]] → [[Lord Dominik's Regards]] → [[Immortal Shieldbow]] | 10 | 10% | 80% |
| Core : [[Blade of The Ruined King]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 5 | 5% | 60% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 5 | 5% | 40% |
| Bottes : [[Berserker's Greaves]] | 90 | 95% | 52% |
| Bottes : [[Plated Steelcaps]] | 3 | 3% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 44 | 46% | 48% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 40 | 42% | 60% |
| Sorts : Exhaust + Flash | 76 | 80% | 47% |
| Sorts : Flash + Ignite | 11 | 12% | 64% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 93 | 98% | 53% |
| Compétences : E>Q>W (EQWEEREQEQRQQWRW) | 2 | 2% | 50% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 14 | 15% | 50% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 10 | 10% | 30% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 77% (53% V) · [[Infinity Edge]] 39% (51% V) · [[Blade of The Ruined King]] 38% (67% V) · [[Lord Dominik's Regards]] 25% (58% V) · [[Death's Dance]] 20% (58% V) · [[Kraken Slayer]] 19% (44% V) · [[Mortal Reminder]] 16% (53% V) · [[Guardian Angel]] 7% (86% V) · [[Yun Tal Wildarrows]] 4% (50% V) · [[Stormrazor]] 4% (75% V) · [[Mercurial Scimitar]] 3% (33% V) · [[Kaenic Rookern]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 60% V, ×4.0 plus souvent
- [[Mortal Reminder]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 36% V, ×3.1 plus souvent
- [[Mortal Reminder]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 44% V, ×1.6 plus souvent
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 46% V, ×1.5 plus souvent

**Face à (même poste)** : [[Renekton]] 29% (7) · [[Gnar]] 83% (6) · [[Ambessa]] 50% (6) · [[Yone]] 25% (4) · [[Jayce]] 0% (4) · [[K'Sante]] 100% (4) · [[Ornn]] 33% (3) · [[Zaahen]] 100% (3) · [[Teemo]] 67% (3)

### ADC : 82 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Immortal Shieldbow]] | 33 | 40% | 55% |
| 1er objet : [[Stormrazor]] | 21 | 26% | 38% |
| 1er objet : [[Kraken Slayer]] | 14 | 17% | 43% |
| Core : [[Immortal Shieldbow]] → [[Infinity Edge]] → [[Death's Dance]] | 7 | 8% | 71% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 6 | 7% | 50% |
| Core : [[Stormrazor]] → [[Death's Dance]] → [[Immortal Shieldbow]] | 4 | 5% | 75% |
| Bottes : [[Berserker's Greaves]] | 77 | 94% | 48% |
| Bottes : [[Plated Steelcaps]] | 2 | 2% | 50% |
| Bottes : [[Boots of Swiftness]] | 1 | 1% | 0% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 36 | 44% | 53% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 43% | 46% |
| Sorts : Exhaust + Flash | 80 | 98% | 48% |
| Sorts : Cleanse + Flash | 2 | 2% | 0% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 80 | 98% | 48% |
| Compétences : E>Q>W (QEWQQREEEERQQ) | 1 | 1% | 0% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 6 | 7% | 33% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Last Stand]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 5% | 25% |

**Objets les plus achetés** : [[Immortal Shieldbow]] 87% (52% V) · [[Infinity Edge]] 45% (54% V) · [[Stormrazor]] 28% (44% V) · [[Death's Dance]] 27% (59% V) · [[Kraken Slayer]] 18% (47% V) · [[Lord Dominik's Regards]] 16% (31% V) · [[Blade of The Ruined King]] 11% (56% V) · [[Mortal Reminder]] 6% (20% V) · [[Guardian Angel]] 5% (50% V) · [[Bloodthirster]] 2% (50% V) · [[Phantom Dancer]] 2% (0% V) · [[Mercurial Scimitar]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 59% V, ×3.2 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 22% V, ×2.2 plus souvent
- [[Infinity Edge]] si ≥ 3 AP ennemis : vs magic damage, 24 parties, 54% V, ×1.8 plus souvent

**Face à (même poste)** : [[Kalista]] 50% (6) · [[Ezreal]] 33% (6) · [[Jhin]] 33% (6) · [[Corki]] 20% (5) · [[Yunara]] 80% (5) · [[Zeri]] 75% (4) · [[Kog'Maw]] 0% (3) · [[Draven]] 67% (3) · [[Kai'Sa]] 33% (3) · [[Jinx]] 33% (3)

## Conseils
**Avec :**
- Dash through a minion to have Sweeping Blade available to chase your opponent should they flee; Dash directly to your opponent to preserve a minion as your escape route.
- At level 18, Yasuo's Steel Tempest reaches its Attack Speed cap with 55% Attack Speed from items.
- Last Breath can be cast on any target that is knocked Airborne, even by one of your allies.

**Contre :**
- Steel Tempest is very narrow. Dodge laterally if possible. 
- When Yasuo lands two Steel Tempests in a row, his next will fire a tornado. Watch and listen for the associated sound to prepare to dodge.
- Yasuo is at his weakest just after he has launched a whirlwind. Engage at that point.
- Yasuo's shield from Resolve lasts only 2 seconds. Dealing damage to him will trigger it. Wait it out, then engage.
