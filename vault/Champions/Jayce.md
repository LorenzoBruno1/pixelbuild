---
type: champion
id: Jayce
key: 126
patch: "16.23.1"
classes: [Fighter, Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 4
magic: 3
difficulty: 7
---
# Jayce, the Defender of Tomorrow

Classes : [[Fighter]] · [[Marksman]]

## Profil mesuré en partie
Mesuré sur 967 apparitions : **17% de dégâts magiques**, soins 181/min, contrôle 0.5 s/min, encaisse 1391/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 109 |
| Régén PV | 6 | 0.6 |
| Mana | 375 | 45 |
| Régén ressource | 6 | 0.8 |
| Armure | 22 | 5 |
| RM | 30 | 1.3 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.658 | 3% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Hextech Capacitor
When Jayce swaps weapons he gains Move Speed for a short duration.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `FlatMovementSpeed` 30 · `MovementSpeedDuration` 0.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · To the Skies! / Shock Blast
Hammer Stance: Leaps to an enemy dealing physical damage and slowing enemies.

Cannon Stance: Fires an orb of electricity that detonates upon hitting an enemy (or reaching the end of its path) dealing physical damage to all enemies hit.

**Infobulle** : Mercury Hammer: Jayce leaps to an enemy, dealing {{ spell.jaycetotheskies:damage }} physical damage to surrounding enemies and Slowing them by {{ spell.jaycetotheskies:slow*-100 }}% for {{ spell.jaycetotheskies:slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Coût** : 40
- **Portée** : 600
- `Damage` = 60 / 110 / 160 / 210 / 260 + 135% bonus AD
- Valeurs : `BaseDamage` 60 / 110 / 160 / 210 / 260 · `Slow` -0.35 / -0.4 / -0.45 / -0.5 / -0.55 · `SlowDuration` 2 · `MonsterBonusDamage` 10

### W · Lightning Field / Hyper Charge
Hammer Stance: Passive: Restores Mana per strike. Active: Creates a field of lightning damaging nearby enemies for several seconds.

Cannon Stance: Gains a burst of energy, increasing Attack Speed to maximum for several attacks.

**Infobulle** : Mercury Hammer - Passive: Jayce's Hammer Attacks grant {{ spell.jaycestaticfield:managain }} Mana.

Mercury Hammer - Active: Jayce creates an electric aura dealing {{ spell.jaycestaticfield:damage }} magic damage over {{ spell.jaycestaticfield:duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Coût** : 40
- **Portée** : 285
- `Damage` = 140 / 200 / 260 / 320 / 380 + 100% AP
- Valeurs : `ManaGain` 15 / 17 / 19 / 21 / 23 · `BaseDamage` 140 / 200 / 260 / 320 / 380 · `Duration` 4

### E · Thundering Blow / Acceleration Gate
Hammer Stance: Deals magic damage to an enemy and knocks them back a short distance.

Cannon Stance: Deploys an Acceleration Gate increasing the Move Speed of all allied champions who pass through it. If Shock Blast is fired through the gate the missile speed, range, and damage will increase.

**Infobulle** : Hammer Form: Jayce swings his hammer, Knocking Back his target and dealing {{ spell.jaycethunderingblow:flatdamage }} plus {{ spell.jaycethunderingblow:perchpdamage*100 }}% max Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 55
- **Portée** : 240
- `FlatDamage` = 100% bonus AD
- Valeurs : `MonsterCap` 200 / 300 / 400 / 500 / 600 · `PercHPDamage` 0.08 / 0.108 / 0.136 / 0.164 / 0.192 · `KnockbackDistance` 600 · `KnockbackDuration` 0.35

### R · Mercury Cannon / Mercury Hammer
Hammer Stance: Transforms the Mercury Hammer into the Mercury Cannon gaining new abilities and increased range. The first attack in this form reduces the target's Armor and Magic Resist.

Cannon Stance: Transforms the Mercury Cannon into the Mercury Hammer gaining new abilities and increasing Armor and Magic Resist. The first attack in this form deals additional magic damage.

**Infobulle** : Mercury Hammer: Jayce transforms his weapon into the Mercury Cannon, gaining Attack Range and new Abilities. Jayce's next Attack removes {{ spell.jaycestancehtg:rangedformshred }} Armor and Magic Resist for {{ spell.jaycestancehtg:shredduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Portée** : 600
- `RangedFormShred` = ByCharLevelBreakpoints
- `Damage` = ByCharLevelBreakpoints + 30% bonus AD
- `Resists` = ByCharLevelBreakpoints + 7.5% bonus AD
- Valeurs : `RangedFormRangeIncrease` 375 · `ShredDuration` 5 · `ADRatio` 0.3

## Builds observés (haut niveau)
Source : 646 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 378 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 228 | 60% | 50% |
| 1er objet : [[Eclipse]] | 54 | 14% | 50% |
| 1er objet : [[Black Cleaver]] | 28 | 7% | 43% |
| Core : [[Youmuu's Ghostblade]] → [[Manamune]] → [[Voltaic Cyclosword]] | 42 | 11% | 60% |
| Core : [[Youmuu's Ghostblade]] → [[Manamune]] → [[Serylda's Grudge]] | 24 | 6% | 46% |
| Core : [[Youmuu's Ghostblade]] → [[Manamune]] → [[Serpent's Fang]] | 18 | 5% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 108 | 29% | 51% |
| Bottes : [[Boots of Swiftness]] | 86 | 23% | 56% |
| Bottes : [[Plated Steelcaps]] | 86 | 23% | 43% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 178 | 47% | 51% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 167 | 44% | 47% |
| Sorts : Flash + Teleport | 212 | 56% | 46% |
| Sorts : Flash + Ignite | 159 | 42% | 51% |
| Compétences : Q>W>E (QWEQQWQWQWWQWEEEEE) | 347 | 92% | 48% |
| Compétences : Q>E>W (QEWQQEQEQEEQEWWWWW) | 31 | 8% | 48% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 23 | 6% | 65% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Bone Plating]] · [[Overgrowth]] / [[Triple Tonic]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 19 | 5% | 47% |

**Objets les plus achetés** : [[Manamune]] 68% (50% V) · [[Youmuu's Ghostblade]] 65% (48% V) · [[Voltaic Cyclosword]] 32% (55% V) · [[Serpent's Fang]] 26% (46% V) · [[Serylda's Grudge]] 16% (55% V) · [[Eclipse]] 16% (48% V) · [[Lord Dominik's Regards]] 13% (48% V) · [[Bastionbreaker]] 11% (56% V) · [[Edge of Night]] 11% (61% V) · [[Black Cleaver]] 10% (47% V) · [[Maw of Malmortius]] 4% (40% V) · [[Spear of Shojin]] 4% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 32 parties, 50% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 66 parties, 41% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 66 parties, 44% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 62% V

**Face à (même poste)** : [[Irelia]] 29% (21) · [[Olaf]] 43% (21) · [[Malphite]] 28% (18) · [[Yone]] 44% (16) · [[Yorick]] 44% (16) · [[K'Sante]] 67% (15) · [[Ambessa]] 57% (14) · [[Jax]] 46% (13) · [[Camille]] 38% (13) · [[Sion]] 36% (11)

### Jungle : 203 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 113 | 56% | 36% |
| 1er objet : [[Youmuu's Ghostblade]] | 43 | 21% | 42% |
| 1er objet : [[Bastionbreaker]] | 25 | 12% | 60% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Edge of Night]] | 28 | 14% | 39% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Serpent's Fang]] | 25 | 12% | 40% |
| Core : [[Youmuu's Ghostblade]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 16 | 8% | 25% |
| Bottes : [[Ionian Boots of Lucidity]] | 111 | 55% | 46% |
| Bottes : [[Plated Steelcaps]] | 14 | 7% | 57% |
| Bottes : [[Mercury's Treads]] | 12 | 6% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 77 | 38% | 42% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 64 | 32% | 45% |
| Sorts : Flash + Smite | 203 | 100% | 43% |
| Compétences : Q>W>E (WQEQQWQWQWWQWEEEEE) | 193 | 95% | 43% |
| Compétences : Q>E>W (WQEQQEQEQEEQEWWWWW) | 9 | 4% | 44% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 55 | 27% | 42% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 38 | 19% | 37% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 96% (44% V) · [[Bastionbreaker]] 81% (42% V) · [[Edge of Night]] 34% (48% V) · [[Serpent's Fang]] 33% (48% V) · [[Youmuu's Ghostblade]] 30% (45% V) · [[Lord Dominik's Regards]] 27% (61% V) · [[Serylda's Grudge]] 10% (60% V) · [[Hubris]] 7% (57% V) · [[Guardian Angel]] 6% (58% V) · [[Mortal Reminder]] 3% (29% V) · [[Umbral Glaive]] 3% (17% V) · [[Maw of Malmortius]] 2% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 33 parties, 64% V, ×1.7 plus souvent

**Face à (même poste)** : [[Lee Sin]] 50% (20) · [[Jarvan IV]] 62% (13) · [[Sylas]] 27% (11) · [[Viego]] 50% (10) · [[Taliyah]] 20% (10) · [[Graves]] 33% (9) · [[Nidalee]] 78% (9) · [[Qiyana]] 44% (9) · [[Vi]] 43% (7) · [[Xin Zhao]] 29% (7)

### Mid : 65 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 38 | 58% | 50% |
| 1er objet : [[Voltaic Cyclosword]] | 17 | 26% | 76% |
| 1er objet : [[Eclipse]] | 3 | 5% | 33% |
| Core : [[Youmuu's Ghostblade]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 4 | 6% | 75% |
| Core : [[Youmuu's Ghostblade]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 4 | 6% | 50% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Manamune]] | 3 | 5% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 21 | 32% | 57% |
| Bottes : [[Mercury's Treads]] | 19 | 29% | 63% |
| Bottes : [[Boots of Swiftness]] | 16 | 25% | 62% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 31 | 48% | 71% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 27 | 42% | 41% |
| Sorts : Flash + Teleport | 37 | 57% | 60% |
| Sorts : Flash + Ignite | 28 | 43% | 57% |
| Compétences : Q>W>E (QEQWQWQWQWWQWEEEEE) | 58 | 89% | 60% |
| Compétences : Q>E>W (QWEQQEQEQEQEEW) | 6 | 9% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 4 | 6% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 5% | 0% |

**Objets les plus achetés** : [[Youmuu's Ghostblade]] 63% (51% V) · [[Voltaic Cyclosword]] 57% (62% V) · [[Manamune]] 43% (61% V) · [[Bastionbreaker]] 26% (82% V) · [[Serpent's Fang]] 20% (69% V) · [[Edge of Night]] 20% (77% V) · [[Serylda's Grudge]] 15% (70% V) · [[Lord Dominik's Regards]] 11% (57% V) · [[Maw of Malmortius]] 9% (33% V) · [[Eclipse]] 6% (50% V) · [[Umbral Glaive]] 5% (67% V) · [[Mortal Reminder]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Edge of Night]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×2.0 plus souvent
- [[Serpent's Fang]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 75% V, ×2.0 plus souvent
- [[Bastionbreaker]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 90% V, ×1.8 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 58% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 69% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 46% V
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 56% V

**Face à (même poste)** : [[Yone]] 71% (7) · [[Syndra]] 80% (5) · [[Akali]] 25% (4) · [[Ahri]] 67% (3) · [[Kassadin]] 33% (3) · [[Lux]] 33% (3) · [[Cassiopeia]] 67% (3) · [[Ekko]] 33% (3)

## Conseils
**Avec :**
- Be sure to switch stances often. It will enhance your attacks and grant you quick bursts of speed.
- If you find yourself taking lots of damage, try using Jayce's Hammer Stance, as it grants you additional defenses.
- For increased range and damage, try casting Shock Blast through the Acceleration Gate.

**Contre :**
- Jayce can attack in melee or at range. Pay attention to his stance and weapon color to know how he is going to attack.
- If you see Jayce drop his Acceleration Gate, be careful, he is probably about to cast Shock Blast.
- Jayce is strong in the early game. If he gains the advantage, play defensively.
