---
type: champion
id: Annie
key: 1
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 3
magic: 10
difficulty: 6
---
# Annie, the Dark Child

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 256 apparitions : **95% de dégâts magiques**, soins 84/min, contrôle 1.2 s/min, encaisse 1144/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 560 | 96 |
| Régén PV | 5.5 | 0.55 |
| Mana | 418 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.61 | 1.36% |
| Portée | 625 | |
| Vitesse | 335 | |

## Passif · Pyromania
After casting 4 spells, Annie's next offensive spell will stun the target.

Annie begins the game and respawns with Pyromania available.

- `StunDuration` = ByCharLevelBreakpoints
- Valeurs : `MaxStacks` 4 · `StunBaseDuration` 1.25 · `StunDurationPerTier` 0.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Disintegrate
Annie hurls a Mana infused fireball, dealing damage and refunding the Mana cost if it destroys the target.

**Infobulle** : Annie hurls a fireball, dealing {{ totaldamage }} magic damage. If the target dies, Annie refunds the Mana cost and reduces the Cooldown by 50%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 625
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 80% AP
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.8

### W · Incinerate
Annie casts a blazing cone of fire, dealing damage to all enemies in the area.

**Infobulle** : Annie projects a wave of fire, dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 600
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 80% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `APRatio` 0.8

### E · Molten Shield
Grants Annie or an ally a shield, a burst of Move Speed, and damages enemies who strike her with attacks or spells.

**Infobulle** : Annie grants an ally champion {{ shieldblocktotal }} Shield for {{ shieldduration }} seconds and {{ movespeedcalc }} Decaying Move Speed for {{ movementspeedduration }} seconds. While the shield holds, enemies who hit the shielded ally with an Attack or Ability receive {{ damagereturn }} magic damage once per shield.

Tibbers always gains the effects of Molten Shield when summoned.{{ spellmodifierdescriptionappend }}

- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 800
- `DamageReturn` = 25 / 35 / 45 / 55 / 65 + 40% AP
- `MoveSpeedCalc` = 0.2→0.5 (niv. 1→18)
- `ShieldBlockTotal` = 60 / 95 / 130 / 165 / 200 + 40% AP
- Valeurs : `ShieldDuration` 3 · `DamageReduction` 13 / 17 / 21 / 25 / 29 · `DamageReflection` 25 / 35 / 45 / 55 / 65 · `MovementSpeed` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `MovementSpeedDuration` 1.5 · `ShieldAmount` 60 / 95 / 130 / 165 / 200 · `CastRangeGenerosity` 225

### R · Summon: Tibbers
Annie wills her bear Tibbers to life, dealing damage to units in the area. Tibbers can attack and also burns enemies that stand near him.

**Infobulle** : Passive: Annie gains {{ rpercentpenbuff*100 }}% Magic Penetration.

Annie summons her bear Tibbers, dealing {{ initialburstdamage }} magic damage. For the next {{ tibberslifetime }} seconds, Tibbers burns nearby enemies for {{ tibbersauradamage }} magic damage per second.

Tibbers becomes enraged when summoned, if Annie stuns an enemy champion, and if Annie dies. When enraged, Tibbers gains 275% Attack Speed and 100% Move Speed decaying over 3 seconds.

Recast: Manually issue orders to Tibbers.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 600
- `InitialBurstDamage` = 150 / 275 / 400 + 75% AP
- `TibbersAuraDamage` = 10 / 15 / 20 + 4% AP
- `TibbersAADamage` = 30 / 50 / 70 + 10% AP
- `TibbersTotalHP` = ProductOfSubParts + 50% AP + 150% bonus Current HP
- `TibbersTotalResists` = ByCharLevelBreakpoints
- Valeurs : `InitialDamage` 150 / 275 / 400 · `AuraDamage` 10 / 15 / 20 · `TibbersAttackDamage` 30 / 50 / 70 · `TibbersAttackSpeedDecay` -0.1 · `TibbersAttackAPRatio` 0.1 · `MovespeedBurst` 1 · `EnrageDuration` 3 · `AvengerEnrageDuration` 10 · `TibbersLifetime` 45 · `TibbersBonusMS` 0 / 25 / 50 · `TibbersModeSpecificHPMod` 1 · `RPercentPenBuff` 0.1 / 0.15 / 0.2

## Builds observés (haut niveau)
Source : 186 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 118 parties · 62% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 77 | 65% | 64% |
| 1er objet : [[Hextech Rocketbelt]] | 23 | 20% | 61% |
| 1er objet : [[Stormsurge]] | 8 | 7% | 88% |
| Core : [[Malignance]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 5 | 4% | 40% |
| Core : [[Malignance]] → [[Hextech Rocketbelt]] → [[Shadowflame]] | 5 | 4% | 40% |
| Core : [[Hextech Rocketbelt]] → [[Rabadon's Deathcap]] → [[Malignance]] | 5 | 4% | 80% |
| Bottes : [[Sorcerer's Shoes]] | 89 | 75% | 63% |
| Bottes : [[Ionian Boots of Lucidity]] | 20 | 17% | 70% |
| Bottes : [[Mercury's Treads]] | 4 | 3% | 25% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 71 | 60% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 44 | 37% | 70% |
| Sorts : Flash + Ignite | 84 | 71% | 64% |
| Sorts : Flash + Teleport | 27 | 23% | 56% |
| Compétences : Q>W>E (QEQWQRQWQWRWWEE) | 99 | 84% | 65% |
| Compétences : W>Q>E (QEQWQRWWWWRQQEER) | 17 | 14% | 47% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Absolute Focus]] · [[Axiom Arcanist]] · Adaptive Force, Adaptive Force, Health Scaling | 10 | 8% | 20% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Sixth Sense]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 7 | 6% | 43% |

**Objets les plus achetés** : [[Malignance]] 90% (62% V) · [[Hextech Rocketbelt]] 48% (61% V) · [[Shadowflame]] 28% (61% V) · [[Stormsurge]] 20% (78% V) · [[Rabadon's Deathcap]] 16% (47% V) · [[Zhonya's Hourglass]] 11% (85% V) · [[Liandry's Torment]] 8% (50% V) · [[Bloodletter's Curse]] 7% (62% V) · [[Void Staff]] 6% (57% V) · [[Blackfire Torch]] 4% (40% V) · [[Rylai's Crystal Scepter]] 4% (60% V) · [[Luden's Echo]] 2% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 70% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 58% V

**Face à (même poste)** : [[Yone]] 71% (7) · [[Locke]] 57% (7) · [[Viktor]] 50% (6) · [[Galio]] 20% (5) · [[Akali]] 80% (5) · [[Sylas]] 60% (5) · [[Fizz]] 20% (5) · [[Twisted Fate]] 60% (5) · [[Syndra]] 40% (5) · [[Anivia]] 75% (4)

### Top : 36 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 12 | 33% | 50% |
| 1er objet : [[Hextech Rocketbelt]] | 10 | 28% | 60% |
| 1er objet : [[Liandry's Torment]] | 8 | 22% | 50% |
| Core : [[Liandry's Torment]] → [[Blackfire Torch]] → [[Bloodletter's Curse]] | 6 | 17% | 67% |
| Core : [[Hextech Rocketbelt]] → [[Malignance]] → [[Bloodletter's Curse]] | 3 | 8% | 67% |
| Core : [[Malignance]] → [[Hextech Rocketbelt]] → [[Bloodletter's Curse]] | 2 | 6% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 24 | 67% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 22% | 62% |
| Bottes : [[Boots of Swiftness]] | 1 | 3% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 29 | 81% | 59% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 14% | 20% |
| Sorts : Flash + Ignite | 30 | 83% | 53% |
| Sorts : Flash + Teleport | 5 | 14% | 40% |
| Compétences : Q>W>E (QEQWQRQWQWRWWEEREE) | 32 | 89% | 50% |
| Compétences : W>Q>E (EQWQQRWWWWRQQEEREE) | 3 | 8% | 67% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 5 | 14% | 60% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 3 | 8% | 33% |

**Objets les plus achetés** : [[Malignance]] 56% (55% V) · [[Hextech Rocketbelt]] 47% (65% V) · [[Bloodletter's Curse]] 42% (60% V) · [[Liandry's Torment]] 31% (55% V) · [[Blackfire Torch]] 31% (46% V) · [[Zhonya's Hourglass]] 11% (75% V) · [[Shadowflame]] 11% (50% V) · [[Rabadon's Deathcap]] 6% (50% V) · [[Stormsurge]] 6% (50% V) · [[Rylai's Crystal Scepter]] 3% (0% V) · [[Rod of Ages]] 3% (0% V) · [[Void Staff]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 67% V, ×4.5 plus souvent, **acheté en 1er**
- [[Malignance]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 47% V, ×2.4 plus souvent, **acheté en 1er**
- [[Liandry's Torment]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 62% V, ×2.1 plus souvent, **acheté en 1er**
- [[Hextech Rocketbelt]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 67% V, ×1.9 plus souvent, **acheté en 1er**
- [[Bloodletter's Curse]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 50% V, ×1.6 plus souvent
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 50% V

**Face à (même poste)** : [[Sion]] 50% (4) · [[Jayce]] 33% (3) · [[Malphite]] 33% (3)

### Support : 32 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 16 | 50% | 69% |
| 1er objet : [[Malignance]] | 6 | 19% | 33% |
| 1er objet : [[Shurelya's Battlesong]] | 5 | 16% | 40% |
| Core : [[Cosmic Drive]] → [[Shurelya's Battlesong]] → [[Malignance]] | 1 | 3% | 100% |
| Core : [[Hextech Rocketbelt]] → [[Rylai's Crystal Scepter]] → [[Malignance]] | 1 | 3% | 100% |
| Core : [[Malignance]] → [[Stormsurge]] → [[Liandry's Torment]] | 1 | 3% | 100% |
| Bottes : [[Boots of Swiftness]] | 13 | 41% | 54% |
| Bottes : [[Ionian Boots of Lucidity]] | 12 | 38% | 42% |
| Bottes : [[Sorcerer's Shoes]] | 6 | 19% | 67% |
| Départ : [[Health Potion]] + [[Health Potion]] | 24 | 75% | 62% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 16% | 20% |
| Sorts : Flash + Ignite | 29 | 91% | 55% |
| Sorts : Flash + Heal | 2 | 6% | 0% |
| Compétences : Q>W>E (QEWQQRQWQWRW) | 27 | 84% | 56% |
| Compétences : Q>E>W (QEWQQRQEQERW) | 1 | 3% | 0% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 7 | 22% | 71% |
| Runes : [[Dark Harvest]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Relentless Hunter]] / [[Celerity]] · [[Manaflow Band]] · Attack Speed, Move Speed, Health | 5 | 16% | 60% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 56% (61% V) · [[Malignance]] 53% (53% V) · [[Shurelya's Battlesong]] 19% (50% V) · [[Rylai's Crystal Scepter]] 16% (40% V) · [[Stormsurge]] 12% (25% V) · [[Cosmic Drive]] 12% (50% V) · [[Bloodletter's Curse]] 6% (50% V) · [[Frozen Heart]] 3% (0% V) · [[Liandry's Torment]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hextech Rocketbelt]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 75% V, ×1.5 plus souvent, **acheté en 1er**
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 46% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V

**Face à (même poste)** : [[Alistar]] 50% (6) · [[Lulu]] 0% (3)

## Conseils
**Avec :**
- Storing a stun for use with her ultimate can turn the tide of a team fight.
- Striking killing blows on minions with Disintegrate enables Annie to farm extremely well early in the game.
- Molten Shield is a good spell to cast to work up to Annie's stun, so sometimes it's beneficial to grab at least 1 rank in it early.

**Contre :**
- Annie's summoned bear, Tibbers, burns opposing units around himself. Try to keep your distance from him after he's been summoned.
- Summoner Smite can be used to help take down Tibbers.
- Keep an eye out for a white, swirling power around Annie. It means she's ready to unleash her stun.
