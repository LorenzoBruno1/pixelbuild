---
type: champion
id: Hwei
key: 910
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 7
defense: 1
magic: 8
difficulty: 9
---
# Hwei, the Visionary

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 286 apparitions : **96% de dégâts magiques**, soins 90/min, contrôle 1.0 s/min, encaisse 1005/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 109 |
| Régén PV | 5.5 | 0.55 |
| Mana | 480 | 30 |
| Régén ressource | 7.5 | 0.75 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.69 | 2.5% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Signature of the Visionary
Hwei primes enemy champions he damages with his abilities for his signature finishing touch.

Hitting an enemy with a second damaging spell completes his signature, leaving it beneath them. The signature detonates after a short delay, dealing magic damage to all enemies in range.

- **Portée** : 0
- `TotalDamage` = 40→285 (niv. 1→18) + 35% AP
- Valeurs : `InkTimeout` 25000 · `Duration` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Subject: Disaster
Hwei envisions a series of disasters, allowing him to paint a devastating blow.

This ability replaces Hwei's abilities with damaging abilities: Devastating Fire, Severing Bolt, and Molten Fissure.

**Infobulle** : Hwei paints visions of disaster that deal large damage to enemies.

Devastating Fire
Hwei launches a blazing fast fireball that explodes on the first enemy hit, dealing {{ tooltip_qqdamage }} plus {{ tooltip_qqbonusdamage }}% max health magic damage.

Severing Bolt
Hwei strikes over far distances with a delayed lightning bolt, dealing {{ tooltip_qwdamage }} magic damage. Hitting an Isolated or Immobilized target increases the damage up to {{ tooltip_qwbonusdamage }} magic damage, based on the target's missing health.

Molten Fissure
Hwei unleashes a path of eruptions, dealing {{ tooltip_qedamage }} magic damage in an area and leaving behind pools of lava that Slow enemies by {{ spell.hweiqe:slowpercent }}% and deal {{ tooltip_qedamagepersecond }} magic damage per second for {{ spell.hweiqe:duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 0
- `Tooltip_QQDamage` = 50 / 80 / 110 / 140 / 170 + 80% AP
- `Tooltip_QWDamage` = 60 / 85 / 110 / 135 / 160 + 30% AP
- `Tooltip_QEDamage` = 20 / 35 / 50 / 65 / 80 + 30% AP
- `Tooltip_QEDamagePerSecond` = 20 / 35 / 50 / 65 / 80 + 24% AP
- Valeurs : `Tooltip_QQBaseDamage` 50 / 80 / 110 / 140 / 170 · `Tooltip_QQBonusDamage` 3 / 4 / 5 / 6 / 7 · `Tooltip_QWBaseDamage` 60 / 85 / 110 / 135 / 160 · `Tooltip_QWBonusDamageMult` 2 / 2.38 / 2.75 / 3.12 / 3.5 · `Tooltip_QEBaseDamage` 20 / 35 / 50 / 65 / 80 · `Tooltip_QEBaseDPS` 20 / 35 / 50 / 65 / 80

### W · Subject: Serenity
Hwei envisions a series of serenities, allowing him to paint invigorating settings.

This ability replaces Hwei's abilities with utility abilities: Fleeting Current, Pool of Reflection, and Stirring Lights.

**Infobulle** : Hwei paints visions of serenity that provide utility for himself and allied champions.

Fleeting Current
Hwei launches a current of swift waters in a line that grants allies {{ tooltip_wqmovespeed }} Move Speed.

Pool of Reflection
Hwei forms a protective pool that grants {{ tooltip_wwshieldamount }} Shields over time to allied champions inside reduced by {{ spell.hweiww:tooltipallymod*100 }}% for allies.

Stirring Lights
Hwei creates three swirling lights that empower his next three Abilities or Attacks to deal an additional {{ tooltip_weonhitdamage }} magic damage and restore {{ tooltip_weonhitmanarestore }} Mana each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17.5 / 17 / 16.5 / 16 s
- **Coût** : 90 / 95 / 100 / 105 / 110
- **Portée** : 0
- `Tooltip_WQMoveSpeed` = 30 / 32.5 / 35 / 37.5 / 40 + 3% AP
- `Tooltip_WWShieldAmount` = 100 / 140 / 180 / 220 / 260 + 60% AP
- `Tooltip_WWStartShieldAmount` = 100 / 140 / 180 / 220 / 260 + 60% AP
- `Tooltip_WEOnHitDamage` = 20 / 30 / 40 / 50 / 60 + 15% AP
- Valeurs : `Tooltip_WQBaseMoveSpeed` 30 / 32.5 / 35 / 37.5 / 40 · `Tooltip_WQAreaDuration` 4 / 4.5 / 5 / 5.5 / 6 · `Tooltip_WWShieldAmountBase` 100 / 140 / 180 / 220 / 260 · `Tooltip_WEBaseOnHitDamage` 20 / 30 / 40 / 50 / 60 · `Tooltip_WEOnHitManaRestore` 45 / 50 / 55 / 60 / 65

### E · Subject: Torment
Hwei envisions a series of torments, allowing him to paint controlling visages.

This ability replaces Hwei's abilities with crowd control abilities: Grim Visage, Gaze of the Abyss, and Crushing Maw.

**Infobulle** : Hwei paints visions of torment that control enemies.

Grim Visage
Hwei launches a terrifying face that causes the first enemy hit to Flee for {{ tooltip_eqfleeduration }} second(s) and take {{ tooltip_eqdamage }} magic damage.

Gaze of the Abyss
Hwei forms an eye that lingers and provides vision locking onto the first enemy champion that enters and launching a homing missile that Roots the first enemy hit for {{ tooltip_ewrootduration }} seconds dealing {{ tooltip_ewdamage }} magic damage.

Crushing Maw
Hwei paints a set of jaws at a target location that Drags enemies to the center dealing {{ tooltip_eedamage }} magic damage and Slowing enemies caught by {{ tooltip_eeslowamount }}% decaying over 1.25 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 0
- `Tooltip_EQDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- `Tooltip_EWDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- `Tooltip_EEDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- Valeurs : `Tooltip_EQBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EWBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EWRootDuration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `Tooltip_EEBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EESlowAmount` 40 / 47.5 / 55 / 62.5 / 70 · `Tooltip_EQFleeDuration` 1 / 1.12 / 1.25 / 1.38 / 1.5

### R · Spiraling Despair
Hwei paints a vision of pure despair. The first enemy champion struck becomes the center of an expanding painting that slows and damages nearby enemies. The vision explodes after reaching its maximum size or when the champion dies.

**Infobulle** : Hwei launches a vision of pure despair that sticks to an enemy champion for {{ duration }} seconds. The vision expands over time applying a Slow to enemies for {{ slowpercentperstack }}% stacking every 0.25 seconds, and dealing {{ damageovertime }} magic damage per second.

Upon completion, the vision shatters, dealing {{ damage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1300
- `Damage` = 200 / 325 / 450 + 80% AP
- `DamageOverTime` = 10 / 20 / 30 + 5% AP
- `TotalMaxDamage` = SumOfSubParts + 95% AP
- Valeurs : `RBaseDamage` 200 / 325 / 450 · `Duration` 3 · `BaseDamageOverTime` 10 / 20 / 30 · `SlowPercentPerStack` 10 · `SlowDuration` 0.35 · `MaxDamageHelper` 230 / 360 / 490

## Builds observés (haut niveau)
Source : 169 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 86 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 76 | 88% | 45% |
| 1er objet : [[Luden's Echo]] | 5 | 6% | 40% |
| 1er objet : [[Archangel's Staff]] | 1 | 1% | 100% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 5 | 6% | 60% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 4 | 5% | 25% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 3 | 4% | 67% |
| Bottes : [[Sorcerer's Shoes]] | 41 | 48% | 51% |
| Bottes : [[Ionian Boots of Lucidity]] | 29 | 34% | 55% |
| Bottes : [[Mercury's Treads]] | 8 | 9% | 25% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 49 | 57% | 55% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 41% | 34% |
| Sorts : Flash + Teleport | 80 | 93% | 44% |
| Sorts : Flash + Ghost | 4 | 5% | 100% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 82 | 95% | 46% |
| Compétences : Q>W>E (QWEQQRQWQW) | 3 | 4% | 33% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health Scaling | 20 | 23% | 40% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 7 | 8% | 43% |

**Objets les plus achetés** : [[Blackfire Torch]] 88% (45% V) · [[Shadowflame]] 34% (55% V) · [[Liandry's Torment]] 29% (44% V) · [[Rabadon's Deathcap]] 17% (47% V) · [[Hextech Rocketbelt]] 12% (30% V) · [[Zhonya's Hourglass]] 12% (50% V) · [[Stormsurge]] 9% (25% V) · [[Horizon Focus]] 7% (67% V) · [[Cryptbloom]] 6% (40% V) · [[Luden's Echo]] 6% (40% V) · [[Void Staff]] 5% (25% V) · [[Bloodletter's Curse]] 4% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hextech Rocketbelt]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 33% V, ×7.1 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 56% V, ×7.1 plus souvent
- [[Hextech Rocketbelt]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 38% V, ×3.6 plus souvent
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 50% V, ×2.5 plus souvent
- [[Rabadon's Deathcap]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 60% V, ×1.8 plus souvent
- [[Shadowflame]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 58% V, ×1.5 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 63% V

**Face à (même poste)** : [[Ahri]] 62% (8) · [[Viktor]] 33% (6) · [[Mel]] 40% (5) · [[Lissandra]] 20% (5) · [[Locke]] 50% (4) · [[Kassadin]] 0% (4) · [[Sylas]] 50% (4) · [[Akali]] 67% (3) · [[Yasuo]] 67% (3) · [[Syndra]] 0% (3)

### ADC : 69 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 60 | 87% | 55% |
| 1er objet : [[Luden's Echo]] | 5 | 7% | 40% |
| 1er objet : [[Archangel's Staff]] | 4 | 6% | 50% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 3 | 4% | 33% |
| Core : [[Blackfire Torch]] → [[Cryptbloom]] → [[Echoes of Helia]] | 3 | 4% | 100% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 2 | 3% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 37 | 54% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 29 | 42% | 48% |
| Bottes : [[Plated Steelcaps]] | 1 | 1% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 38 | 55% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 30 | 44% | 57% |
| Sorts : Flash + Teleport | 62 | 90% | 55% |
| Sorts : Flash + Barrier | 3 | 4% | 67% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 69 | 100% | 54% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health Scaling | 7 | 10% | 71% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 7% | 0% |

**Objets les plus achetés** : [[Blackfire Torch]] 87% (55% V) · [[Liandry's Torment]] 29% (55% V) · [[Shadowflame]] 28% (63% V) · [[Cryptbloom]] 20% (43% V) · [[Zhonya's Hourglass]] 17% (58% V) · [[Stormsurge]] 12% (75% V) · [[Rabadon's Deathcap]] 12% (38% V) · [[Horizon Focus]] 10% (57% V) · [[Hextech Rocketbelt]] 10% (86% V) · [[Archangel's Staff]] 10% (43% V) · [[Luden's Echo]] 7% (40% V) · [[Void Staff]] 7% (80% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 54% V, ×2.0 plus souvent
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 64% V, ×1.7 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 53% V

**Face à (même poste)** : [[Jhin]] 44% (9) · [[Sivir]] 100% (7) · [[Corki]] 67% (6) · [[Kalista]] 60% (5) · [[Xayah]] 50% (4) · [[Ezreal]] 75% (4)

### Support : 14 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 11 | 79% | 46% |
| 1er objet : [[Imperial Mandate]] | 1 | 7% | 0% |
| 1er objet : [[Luden's Echo]] | 1 | 7% | 0% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Bloodletter's Curse]] | 1 | 7% | 100% |
| Core : [[Blackfire Torch]] → [[Shurelya's Battlesong]] → [[Rylai's Crystal Scepter]] | 1 | 7% | 0% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Liandry's Torment]] | 1 | 7% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 9 | 64% | 44% |
| Bottes : [[Sorcerer's Shoes]] | 4 | 29% | 25% |
| Bottes : [[Boots of Swiftness]] | 1 | 7% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] | 8 | 57% | 62% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 29% | 0% |
| Sorts : Flash + Heal | 10 | 71% | 40% |
| Sorts : Exhaust + Flash | 3 | 21% | 33% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 12 | 86% | 33% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 14% | 0% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 2 | 14% | 50% |

**Objets les plus achetés** : [[Blackfire Torch]] 79% (46% V) · [[Liandry's Torment]] 21% (67% V) · [[Shadowflame]] 21% (33% V) · [[Imperial Mandate]] 14% (50% V) · [[Morellonomicon]] 14% (0% V) · [[Bloodletter's Curse]] 7% (100% V) · [[Rylai's Crystal Scepter]] 7% (0% V) · [[Shurelya's Battlesong]] 7% (0% V) · [[Zhonya's Hourglass]] 7% (0% V) · [[Horizon Focus]] 7% (0% V) · [[Luden's Echo]] 7% (0% V)

## Conseils
**Avec :**
- Calm down, breathe, and focus.
- Each stroke requires precision and intention.

**Contre :**
- Hwei needs to predict your positioning and take time to cast, catch him by surprise.
- Hwei's lightning is deadly but slow; it deals more damage when you are alone or unable to move.
- After Hwei paints a Torment spell he is vulnerable to being rushed down.
