---
type: champion
id: Pantheon
key: 80
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 4
magic: 3
difficulty: 4
---
# Pantheon, the Unbreakable Spear

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 656 apparitions : **4% de dégâts magiques**, soins 177/min, contrôle 0.8 s/min, encaisse 1569/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 109 |
| Régén PV | 6 | 0.65 |
| Mana | 317 | 31 |
| Régén ressource | 7.35 | 0.45 |
| Armure | 40 | 4.95 |
| RM | 28 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 2.95% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Mortal Will
Every few spells or attacks, Pantheon's next spell is empowered.

- Valeurs : `ActionsToEmpower` 5 · `PhalanxDuration` 3 · `QDamageAmp` 0.4 · `QDamageAmpMelee` 0.7 · `OutOfCombatTimer` 15 · `QExtraAttacks` 1 · `CritThreshold` -1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Comet Spear
Pantheon either thrusts his spear or throws his spear in the chosen direction.

**Infobulle** : Tap: Pantheon thrusts his spear, dealing {{ tapdamagecalc }} physical damage to enemies hit. Refunds {{ tapcooldownrefund*100 }}% of this Ability's Cooldown.

Hold: Pantheon hurls his spear, dealing {{ holddamagecalc }} physical damage to the first enemy hit and {{ damagefalloff*100 }}% less to further targets. 

This Ability is enhanced against enemies below {{ crithealththreshold*100 }}% Health to deal {{ executedamagecalcmodified }} physical damage instead.

Mortal Will Bonus: Deals an additional {{ empowereddamagecalc }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.2 / 9.5 / 8.75 / 8 s
- **Coût** : 25
- **Portée** : 575
- `HoldDamageCalc` = 70 / 100 / 130 / 160 / 190 + 115% bonus AD + 50% AP
- `TapDamageCalc` = 70 / 100 / 130 / 160 / 190 + 115% bonus AD
- `EmpoweredDamageCalc` = 20→240 (niv. 1→18) + 115% bonus AD
- `{6fc04dc0}` = 85 / 130 / 175 / 220 / 265 + 115% bonus AD
- `ExecuteDamageCalcModified` = SumOfSubParts + 230% bonus AD
- Valeurs : `HoldDamage` 70 / 100 / 130 / 160 / 190 · `TapDamage` 70 / 100 / 130 / 160 / 190 · `CritHealthThreshold` 0.2 · `HoldRange` 1200 · `DamageFalloff` 0.5 · `TapCooldownRefund` 0.6 · `HoldExecuteDamage` 85 / 130 / 175 / 220 / 265 · `SelfSlow` 0.1 · `MinTimeHoldCast` 0.35 · `MinionDamageMod` 0.7 · `ExecuteBaseDamage` 155 / 230 / 305 / 380 / 455 · `MonsterDamageMod` 0.8

### W · Shield Vault
Pantheon dashes to a target, damaging and stunning them.

**Infobulle** : Pantheon leaps on his target, Stunning for {{ stunduration }} second and dealing {{ maxhealthdamagecalc }} max Health physical damage.

Mortal Will Bonus: Pantheon's next Attack strikes {{ empowerednumhits }} times, dealing a total of {{ empowereddamagemultcalcmodified }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 55
- **Portée** : 600
- `DamageCalc` = 0 + 100% AP
- `{1b016817}` = StatBySubPart
- `MaxHealthDamageCalc` = 0.06 / 0.065 / 0.07 / 0.075 / 0.08 + 0.004% bonus Current HP + 0.015% AP
- Valeurs : `BaseDamage` 0 · `StunDuration` 1 · `BuffDuration` 4 · `EmpoweredNumHits` 3 · `EmpoweredDamageMult` 0.6 · `MaxHealthDamage` 0.06 / 0.065 / 0.07 / 0.075 / 0.08 · `MonsterDamageCap` 150 · `MonsterDamageMin` 60 · `MaxHealthPer100AP` 0.00015

### E · Aegis Assault
Pantheon sets his shield, becoming invulnerable to damage from the front and striking repeatedly with his spear.

**Infobulle** : Pantheon braces his shield and engages enemies in a chosen direction for {{ shieldduration }} seconds, becoming immune to non-tower damage from that direction and dealing {{ damagecalc }} physical damage over the duration. After channeling Pantheon slams with his shield, dealing {{ shielddamagecalc }} physical damage.

Mortal Will Bonus: When Pantheon slams his shield he gains {{ resistscalc }} Armor and {{ resistscalc }} Magic Resist for {{ resistsduration }} seconds, and {{ speedamount*100 }}% Move Speed for {{ speedduration }} seconds. 
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 80
- **Portée** : 400
- `DamageCalc` = 100% AD
- `ShieldDamageCalc` = 55 / 105 / 155 / 205 / 255 + 150% bonus AD
- `HealCalc` = ByCharLevelBreakpoints + 150% bonus AD
- `ResistsCalc` = 5→30 (niv. 1→18) + 2.5% bonus Current HP
- Valeurs : `ShieldDuration` 1.5 · `AttacksPerSecond` 4 · `ShieldBaseDamage` 55 / 105 / 155 / 205 / 255 · `SpearStrikesRadius` 525 · `ShieldSwipeRadius` 375 · `MinionDamageReduction` 0.5 · `RecastLockout` 0.3 · `SpeedDuration` 1.5 · `SpeedAmount` 0.6 · `ResistsDuration` 4

### R · Grand Starfall
Pantheon composes himself and then leaps into the air, landing at a chosen location as a comet.

**Infobulle** : Passive: Pantheon gains {{ armorpenetration*100 }}% Armor Penetration.

Active: Pantheon gathers his strength to leap high into the air. He throws his spear from above which in a small area deals {{ spell.pantheonq:holddamagecalc }} physical damage and Slows by {{ spearslow*100 }}% for {{ spearslowduration }} seconds. 

Pantheon then crashes down as a meteor at the target area. Deals up to {{ damagecalc }} magic damage to enemies in a line (decreased by up to {{ edgedamagereduction*100 }}% at the edges of the area).

This Ability instantly readies Mortal Will.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 165 / 150 s
- **Coût** : 100
- **Portée** : 5500
- `DamageCalc` = 300 / 500 / 700 + 100% AP
- Valeurs : `BaseDamage` 300 / 500 / 700 · `EdgeDamageReduction` 0.5 · `Radius` 450 · `SweetSpotRadius` 125 · `CancelCooldown` 30 · `SpearSlow` 0.5 · `SpearSlowDuration` 2 · `ArmorPenetration` 0.1 / 0.2 / 0.3 · `APRatio` 1

## Builds observés (haut niveau)
Source : 392 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 164 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Black Cleaver]] | 40 | 24% | 35% |
| 1er objet : [[Eclipse]] | 37 | 23% | 46% |
| 1er objet : [[Voltaic Cyclosword]] | 35 | 21% | 51% |
| Core : [[Bastionbreaker]] → [[Lord Dominik's Regards]] → [[Voltaic Cyclosword]] | 6 | 4% | 50% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 5 | 3% | 40% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Lord Dominik's Regards]] | 5 | 3% | 20% |
| Bottes : [[Plated Steelcaps]] | 64 | 39% | 41% |
| Bottes : [[Mercury's Treads]] | 44 | 27% | 57% |
| Bottes : [[Ionian Boots of Lucidity]] | 18 | 11% | 39% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 80 | 49% | 42% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 42 | 26% | 38% |
| Sorts : Flash + Ignite | 149 | 91% | 45% |
| Sorts : Flash + Teleport | 14 | 8% | 43% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 96 | 58% | 47% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 68 | 42% | 43% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Triumph]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 13 | 8% | 54% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Scorch]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 13 | 8% | 46% |

**Objets les plus achetés** : [[Black Cleaver]] 41% (46% V) · [[Voltaic Cyclosword]] 38% (51% V) · [[Bastionbreaker]] 30% (50% V) · [[Eclipse]] 25% (46% V) · [[Sundered Sky]] 24% (51% V) · [[Serpent's Fang]] 19% (39% V) · [[Death's Dance]] 15% (60% V) · [[Edge of Night]] 9% (40% V) · [[Lord Dominik's Regards]] 9% (33% V) · [[Spear of Shojin]] 8% (50% V) · [[Youmuu's Ghostblade]] 7% (50% V) · [[Guardian Angel]] 7% (46% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Serpent's Fang]] si ≥ 2 assassins ennemis : vs burst, 20 parties, 40% V, ×1.9 plus souvent
- [[Death's Dance]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 54% V, ×1.9 plus souvent
- [[Serpent's Fang]] si ≥ 3 AD ennemis : vs physical damage, 17 parties, 29% V, ×1.6 plus souvent
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 64% V, ×1.6 plus souvent
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 67% V, ×1.6 plus souvent
- [[Bastionbreaker]] si ≥ 3 AD ennemis : vs physical damage, 27 parties, 44% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 34 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 70% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 43 parties, 44% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 39 parties, 46% V

**Face à (même poste)** : [[Ambessa]] 56% (9) · [[K'Sante]] 50% (8) · [[Sion]] 14% (7) · [[Jayce]] 57% (7) · [[Jax]] 33% (6) · [[Olaf]] 33% (6) · [[Renekton]] 33% (6) · [[Malphite]] 33% (6) · [[Teemo]] 60% (5) · [[Camille]] 80% (5)

### Support : 122 parties · 37% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 38 | 31% | 34% |
| 1er objet : [[Black Cleaver]] | 22 | 18% | 23% |
| 1er objet : [[Eclipse]] | 19 | 16% | 37% |
| Core : [[Umbral Glaive]] → [[Black Cleaver]] → [[Voltaic Cyclosword]] | 5 | 4% | 20% |
| Core : [[Black Cleaver]] → [[Sundered Sky]] → [[Serpent's Fang]] | 4 | 3% | 25% |
| Core : [[Umbral Glaive]] → [[Sundered Sky]] → [[Voltaic Cyclosword]] | 2 | 2% | 50% |
| Bottes : [[Boots of Swiftness]] | 38 | 31% | 29% |
| Bottes : [[Mercury's Treads]] | 30 | 25% | 40% |
| Bottes : [[Plated Steelcaps]] | 29 | 24% | 38% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 46 | 38% | 39% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 34 | 28% | 29% |
| Sorts : Flash + Ignite | 116 | 95% | 38% |
| Sorts : Flash + Heal | 4 | 3% | 25% |
| Compétences : Q>W>E (QWEQQRQWQWRW) | 93 | 76% | 38% |
| Compétences : Q>E>W (QWEQQRQEQERE) | 16 | 13% | 38% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Cheap Shot]] · [[Relentless Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 17 | 14% | 29% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Haste]] · [[Cut Down]] / [[Sudden Impact]] · [[Relentless Hunter]] · Adaptive Force, Adaptive Force, Health | 11 | 9% | 36% |

**Objets les plus achetés** : [[Black Cleaver]] 42% (24% V) · [[Umbral Glaive]] 37% (40% V) · [[Serpent's Fang]] 25% (37% V) · [[Voltaic Cyclosword]] 20% (48% V) · [[Eclipse]] 19% (30% V) · [[Sundered Sky]] 16% (40% V) · [[Edge of Night]] 7% (56% V) · [[Bastionbreaker]] 7% (38% V) · [[Youmuu's Ghostblade]] 7% (50% V) · [[Sterak's Gage]] 5% (50% V) · [[Death's Dance]] 5% (17% V) · [[Hubris]] 4% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Eclipse]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 29% V, ×3.1 plus souvent, **acheté en 1er**
- [[Voltaic Cyclosword]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 60% V, ×1.8 plus souvent
- [[Eclipse]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 38% V, ×1.6 plus souvent, **acheté en 1er**
- [[Black Cleaver]] si ≥ 2 tanks ennemis : vs tanks, 31 parties, 32% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 44% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 40% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 44% V

**Face à (même poste)** : [[Alistar]] 27% (11) · [[Nautilus]] 50% (8) · [[Leona]] 43% (7) · [[Pyke]] 43% (7) · [[Lulu]] 33% (6) · [[Thresh]] 50% (6) · [[Poppy]] 20% (5) · [[Rakan]] 40% (5) · [[Rell]] 60% (5) · [[Neeko]] 60% (5)

### Jungle : 54 parties · 37% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Black Cleaver]] | 19 | 35% | 26% |
| 1er objet : [[Eclipse]] | 11 | 20% | 46% |
| 1er objet : [[Voltaic Cyclosword]] | 7 | 13% | 57% |
| Core : [[Black Cleaver]] → [[Maw of Malmortius]] → [[Death's Dance]] | 5 | 9% | 40% |
| Core : [[Hubris]] → [[Spear of Shojin]] → [[Death's Dance]] | 2 | 4% | 50% |
| Core : [[Voltaic Cyclosword]] → [[Edge of Night]] → [[Sundered Sky]] | 2 | 4% | 100% |
| Bottes : [[Mercury's Treads]] | 26 | 48% | 38% |
| Bottes : [[Plated Steelcaps]] | 16 | 30% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 2% | 100% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 19 | 35% | 47% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 7 | 13% | 43% |
| Sorts : Flash + Smite | 54 | 100% | 37% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEE) | 47 | 87% | 40% |
| Compétences : Q>E>W (QWQEQRQEQEREEW) | 7 | 13% | 14% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 9% | 40% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 6% | 33% |

**Objets les plus achetés** : [[Black Cleaver]] 67% (31% V) · [[Death's Dance]] 50% (33% V) · [[Sundered Sky]] 26% (50% V) · [[Eclipse]] 22% (42% V) · [[Voltaic Cyclosword]] 18% (60% V) · [[Guardian Angel]] 15% (62% V) · [[Hubris]] 13% (29% V) · [[Spear of Shojin]] 13% (29% V) · [[Maw of Malmortius]] 11% (33% V) · [[Youmuu's Ghostblade]] 11% (33% V) · [[Edge of Night]] 9% (100% V) · [[Sterak's Gage]] 7% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Voltaic Cyclosword]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 50% V, ×3.2 plus souvent, **acheté en 1er**
- [[Sundered Sky]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 44% V, ×2.4 plus souvent
- [[Eclipse]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 38% V, ×2.2 plus souvent, **acheté en 1er**
- [[Sundered Sky]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 56% V, ×1.9 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 43% V

**Face à (même poste)** : [[Jarvan IV]] 40% (5) · [[Nidalee]] 25% (4) · [[Talon]] 25% (4) · [[Viego]] 100% (3) · [[Naafiri]] 33% (3) · [[Lee Sin]] 33% (3)

### Mid : 52 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 17 | 33% | 41% |
| 1er objet : [[Bastionbreaker]] | 13 | 25% | 46% |
| 1er objet : [[Eclipse]] | 8 | 15% | 50% |
| Core : [[Youmuu's Ghostblade]] → [[Lord Dominik's Regards]] → [[Voltaic Cyclosword]] | 2 | 4% | 0% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Serpent's Fang]] | 2 | 4% | 100% |
| Core : [[Youmuu's Ghostblade]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 2 | 4% | 50% |
| Bottes : [[Mercury's Treads]] | 15 | 29% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 13 | 25% | 38% |
| Bottes : [[Plated Steelcaps]] | 9 | 17% | 56% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 16 | 31% | 31% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 13 | 25% | 15% |
| Sorts : Flash + Ignite | 46 | 88% | 44% |
| Sorts : Flash + Teleport | 4 | 8% | 75% |
| Compétences : Q>E>W (QWEQQRQEQEREE) | 28 | 54% | 43% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 24 | 46% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 4 | 8% | 25% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Cash Back]] · Adaptive Force, Adaptive Force, Health | 4 | 8% | 0% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 48% (44% V) · [[Youmuu's Ghostblade]] 42% (41% V) · [[Bastionbreaker]] 36% (53% V) · [[Edge of Night]] 23% (75% V) · [[Serpent's Fang]] 21% (64% V) · [[Sundered Sky]] 15% (75% V) · [[Eclipse]] 15% (50% V) · [[Black Cleaver]] 12% (67% V) · [[Hubris]] 10% (40% V) · [[Lord Dominik's Regards]] 8% (25% V) · [[The Collector]] 6% (67% V) · [[Mortal Reminder]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Bastionbreaker]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 62% V, ×1.6 plus souvent, **acheté en 1er**
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 50% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 44% V
- [[Ionian Boots of Lucidity]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 44% V

**Face à (même poste)** : [[Galio]] 33% (3) · [[Orianna]] 33% (3) · [[Aurora]] 33% (3)

## Conseils
**Avec :**
- Mortal Will activates after 5 spells or basic attacks - plan your way through fights to allow you to activate it more than once.
- Whittle the enemy down with Comet Spears before you jump in.
- If an enemy is going to get out of range of your Aegis Assault, you can recast the spell to immediately fire the shield slam.

**Contre :**
- Pantheon's Aegis Assault makes him invulnerable from the front. Get behind him or wait it out.
- Be careful near Pantheon if your health is low - a thrown Comet Spear executes low health enemies.
- Grand Starfall gives several seconds of warning before Pantheon arrives. Use this time to get out of the way or to form a plan to deal with him.
