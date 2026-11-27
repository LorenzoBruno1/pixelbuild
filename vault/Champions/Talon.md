---
type: champion
id: Talon
key: 91
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 3
magic: 1
difficulty: 7
---
# Talon, the Blade's Shadow

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 487 apparitions : **0% de dégâts magiques**, soins 402/min, contrôle 0.2 s/min, encaisse 1635/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 658 | 109 |
| Régén PV | 8.5 | 0.75 |
| Mana | 400 | 37 |
| Régén ressource | 7.6 | 0.8 |
| Armure | 30 | 4.7 |
| RM | 36 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.625 | 2.9% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Blade's End
Talon's spells Wound champions and large monsters, stacking up to 3 times. When Talon attacks a champion with 3 stacks of Wound, they bleed for heavy damage over time.

- **Cooldown** : 0 s
- **Portée** : 0
- `BleedDamage` = 80→280 (niv. 1→18) + 210% bonus AD
- Valeurs : `MonsterMod` 1 · `StackDuration` 6 · `BleedDuration` 2 · `BonusADRatio` 2.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Noxian Diplomacy
Talon stabs the target unit. If they are within melee range, this attack deals critical damage. If they are outside melee range, Talon will leap at his target before stabbing them. Talon refunds some health and cooldown if this ability kills the target.

**Infobulle** : Talon leaps to a target and deals {{ leapdamage }} physical damage. If used in melee range, this Ability instead critically strikes for {{ criticaldamage }} physical damage.

If this Ability kills the target, Talon restores {{ totalhealing }} Health and refunds {{ cooldownrefund*100 }}% of its Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 40
- **Portée** : 575
- `TotalHealing` = 9→55 (niv. 1→18)
- `LeapDamage` = 65 / 85 / 105 / 125 / 145 + 100% bonus AD
- Valeurs : `BaseDamage` 65 / 85 / 105 / 125 / 145 · `BonusADRatio` 1 · `EnhancedDamageMod` 1.5 · `CooldownRefund` 0.5

### W · Rake
Talon sends out a volley of daggers that then return back to him, dealing physical damage every time it passes through an enemy. The returning blades deal bonus damage and slow units hit.

**Infobulle** : Talon tosses a volley of blades, dealing {{ totalinitialdamage }} physical damage. The blades then return to him, dealing {{ totalreturndamage }} physical damage and Slowing by {{ movespeedslow*100 }}% for {{ slowduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 650
- `TotalInitialDamage` = 50 / 60 / 70 / 80 / 90 + 40% bonus AD
- `TotalReturnDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `InitialBaseDamage` 50 / 60 / 70 / 80 / 90 · `ReturnBaseDamage` 60 / 90 / 120 / 150 / 180 · `MovespeedSlow` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `SlowDuration` 1 · `ReturnDelay` 0.7 · `MonsterDamageMod` 1 · `InitialBonusADRatio` 0.4 · `ReturnBonusADRatio` 0.9

### E · Assassin's Path
Talon vaults over any terrain or structure, up to a max distance. This ability has a low cooldown, but puts the used terrain on a long cooldown.

**Infobulle** : Talon vaults over the nearest terrain or structure. Talon cannot dash over the same terrain more than once every {{ wallcd }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 725
- Valeurs : `WallCD` 160 / 135 / 110 / 85 / 60 · `WallJumpDistance` 625 · `WallLockoutWidth` 1250 · `DisplayCD` 2

### R · Shadow Assault
Talon disperses a ring of blades and becomes Invisible while gaining additional Move Speed. When Talon emerges from Invisibility, the blades converge on his location. Each time the blades move, Shadow Assault deals physical damage to enemies hit by at least one blade.

**Infobulle** : Talon disperses a ring of blades that deal {{ damage }} physical damage, gains {{ movespeed*100 }}% Move Speed, and becomes Invisible for {{ duration }} seconds. When the Invisibility ends, the blades return to Talon, dealing {{ damage }} physical damage again.

If Talon cancels the Invisibility with an Attack or with Noxian Diplomacy, the blades return to the target instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- **Portée** : 550
- `Damage` = 90 / 135 / 180 + 100% bonus AD
- Valeurs : `BaseDamage` 90 / 135 / 180 · `MoveSpeed` 0.4 / 0.55 / 0.7 · `Duration` 2.5

## Builds observés (haut niveau)
Source : 325 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 263 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 147 | 56% | 48% |
| 1er objet : [[Hubris]] | 67 | 26% | 55% |
| 1er objet : [[Youmuu's Ghostblade]] | 19 | 7% | 53% |
| Core : [[Umbral Glaive]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 37 | 14% | 54% |
| Core : [[Umbral Glaive]] → [[Serpent's Fang]] → [[Voltaic Cyclosword]] | 21 | 8% | 57% |
| Core : [[Umbral Glaive]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 19 | 7% | 53% |
| Bottes : [[Boots of Swiftness]] | 78 | 30% | 58% |
| Bottes : [[Ionian Boots of Lucidity]] | 57 | 22% | 56% |
| Bottes : [[Mercury's Treads]] | 26 | 10% | 54% |
| Départ : [[Gustwalker Hatchling]] | 51 | 19% | 65% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 47 | 18% | 49% |
| Sorts : Flash + Smite | 250 | 95% | 51% |
| Sorts : Smite + Ignite | 13 | 5% | 62% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEEREE) | 259 | 98% | 52% |
| Compétences : Q>W>E (WQEWWRWQQQQRWEEERE) | 2 | 1% | 0% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 59 | 22% | 58% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 34 | 13% | 44% |

**Objets les plus achetés** : [[Umbral Glaive]] 81% (50% V) · [[Voltaic Cyclosword]] 59% (55% V) · [[Edge of Night]] 35% (61% V) · [[Bastionbreaker]] 33% (57% V) · [[Serpent's Fang]] 30% (58% V) · [[Hubris]] 27% (53% V) · [[Lord Dominik's Regards]] 25% (54% V) · [[Youmuu's Ghostblade]] 18% (56% V) · [[Serylda's Grudge]] 13% (51% V) · [[Mortal Reminder]] 7% (63% V) · [[Guardian Angel]] 6% (75% V) · [[Death's Dance]] 6% (44% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Edge of Night]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 67% V, ×1.7 plus souvent
- [[Hubris]] si ≥ 3 AD ennemis : vs physical damage, 41 parties, 51% V, ×1.6 plus souvent, **acheté en 1er**
- [[Hubris]] si ≥ 2 assassins ennemis : vs burst, 44 parties, 57% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 21 parties, 52% V
- [[Boots of Swiftness]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 50% V
- [[Ionian Boots of Lucidity]] si ≥ 2 healers ennemis : Anti-heal, 24 parties, 50% V

**Face à (même poste)** : [[Lee Sin]] 59% (17) · [[Hecarim]] 38% (16) · [[Naafiri]] 64% (14) · [[Kha'Zix]] 38% (13) · [[Jarvan IV]] 64% (11) · [[Qiyana]] 55% (11) · [[Graves]] 20% (10) · [[Ivern]] 56% (9) · [[Cho'Gath]] 44% (9) · [[Vi]] 22% (9)

### Mid : 62 parties · 61% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 20 | 32% | 65% |
| 1er objet : [[Youmuu's Ghostblade]] | 13 | 21% | 46% |
| 1er objet : [[Profane Hydra]] | 10 | 16% | 60% |
| Core : [[Hubris]] → [[Black Cleaver]] → [[Death's Dance]] | 2 | 3% | 100% |
| Core : [[Profane Hydra]] → [[Black Cleaver]] → [[Serpent's Fang]] | 2 | 3% | 50% |
| Core : [[Youmuu's Ghostblade]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 2 | 3% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 28 | 45% | 57% |
| Bottes : [[Mercury's Treads]] | 14 | 23% | 64% |
| Bottes : [[Boots of Swiftness]] | 10 | 16% | 60% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 35 | 56% | 63% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 24% | 60% |
| Sorts : Flash + Ignite | 59 | 95% | 61% |
| Sorts : Cleanse + Flash | 3 | 5% | 67% |
| Compétences : W>Q>E (WQEWWRWQWQRQQE) | 60 | 97% | 63% |
| Compétences : Q>W>E (WQQEQRQWQWRWWEERE) | 2 | 3% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health | 10 | 16% | 80% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health | 5 | 8% | 60% |

**Objets les plus achetés** : [[Youmuu's Ghostblade]] 37% (56% V) · [[Umbral Glaive]] 37% (70% V) · [[Voltaic Cyclosword]] 29% (50% V) · [[Edge of Night]] 24% (53% V) · [[Black Cleaver]] 23% (71% V) · [[Profane Hydra]] 21% (54% V) · [[Serpent's Fang]] 18% (46% V) · [[Hubris]] 16% (80% V) · [[Serylda's Grudge]] 16% (60% V) · [[Lord Dominik's Regards]] 13% (50% V) · [[Death's Dance]] 10% (83% V) · [[Eclipse]] 10% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Serylda's Grudge]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V, ×3.3 plus souvent
- [[Umbral Glaive]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 72% V, ×2.4 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 67% V

**Face à (même poste)** : [[Ahri]] 20% (5) · [[Akali]] 60% (5) · [[Aurora]] 67% (3) · [[Yasuo]] 33% (3) · [[Zed]] 67% (3) · [[Locke]] 67% (3) · [[Yone]] 100% (3) · [[Syndra]] 100% (3) · [[Ekko]] 33% (3)

## Conseils
**Avec :**
- You can use Assassin's Path to get behind the enemy and set up for Noxian Diplomacy's melee attack.
- Shadow Assault is a powerful escape tool, but can also be offensively used to assault a group.
- Remember to pick your target before the fight. Focusing all of Talon's abilities on one target can be very rewarding, but splitting them up between many may leave you helpless.

**Contre :**
- Talon's attacks are all physical damage. Build armor early to counter his burst damage.
- Talon is heavily reliant on Shadow Assault to escape a fight. When it is down he's significantly more vulnerable.
- Talon has unrivaled roaming ability. Make sure to keep track of his position or force him to stay in lane by pushing aggressively.
