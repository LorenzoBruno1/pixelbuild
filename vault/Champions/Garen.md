---
type: champion
id: Garen
key: 86
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, HeavyCC, Tank]
resource: None
attack: 7
defense: 7
magic: 1
difficulty: 5
---
# Garen, The Might of Demacia

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 294 apparitions : **0% de dégâts magiques**, soins 101/min, contrôle 1.2 s/min, encaisse 2499/min.
Tags : #AD · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 690 | 98 |
| Régén PV | 8 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 38 | 4.2 |
| RM | 32 | 1.55 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.625 | 3.65% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Perseverance
If Garen has not recently been struck by damage or enemy abilities, he regenerates a percentage of his total health each second.

- **Portée** : 0
- `RegenCalc` = ByCharLevelBreakpoints
- Valeurs : `DamageTimer` 8

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Decisive Strike
Garen gains a burst of Move Speed, breaking free of all slows affecting him. His next attack strikes a vital area of his foe, dealing bonus damage and silencing them.

**Infobulle** : Garen removes all Slowing effects on him and gains {{ movementspeedamount*100 }}% Move Speed for {{ movementspeedduration }} second(s).

His next Attack Silences for {{ silenceduration }} seconds and does {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Portée** : 300
- `TotalDamage` = 30 / 60 / 90 / 120 / 150 + 150% AD
- Valeurs : `BaseDamage` 30 / 60 / 90 / 120 / 150 · `SilenceDuration` 1.5 · `MovementSpeedDuration` 1.4 / 1.95 / 2.5 / 3.05 / 3.6 · `MovementSpeedAmount` 0.35 · `AttackWindow` 4.5 · `tADRatio` 1.5

### W · Courage
Garen passively increases his Armor and Magic Resist by killing enemies. He may also activate this ability to give him a shield and tenacity for a brief moment followed by a lesser amount of damage reduction for a longer duration.

**Infobulle** : Passive: Garen has {{ resistsfortooltip }} bonus Armor and {{ resistsfortooltip }} bonus Magic Resist. Killing units permanently grants {{ resistgainonkilltooltip }} resists, up to a max of {{ resistmax }}.

Active: Garen steels his courage for {{ drduration }} seconds, reducing incoming damage by {{ drpercent*100 }}%. He also gains {{ totalshield }} Shield and {{ upfronttenacity*100 }}% Tenacity for {{ upfrontduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19.5 / 17 / 14.5 / 12 s
- **Portée** : 0
- `TotalShield` = 65 / 85 / 105 / 125 / 145 + 18% bonus Current HP
- `ResistsForTooltip` = BuffCounterByNamedDataValue
- Valeurs : `BuffCounterPerKill` 1 · `ResistGainOnKill` 0.2 · `ResistGainOnKillTooltip` 0.2 · `ResistMax` 30 · `DRPercent` 0.25 / 0.29 / 0.33 / 0.37 / 0.41 · `DRDuration` 4 · `UpfrontTenacity` 0.6 · `UpfrontDuration` 0.75 · `LargeMonsterStacks` 1 · `EpicMonsterStacks` 1 · `ShieldHealthRatio` 0.18 · `BaseShield` 65 / 85 / 105 / 125 / 145

### E · Judgment
Garen rapidly spins his sword around his body, dealing physical damage to nearby enemies.

**Infobulle** : Garen rapidly spins his sword for {{ duration }} seconds, dealing {{ totaldamage }} physical damage {{ f1 }} times over the duration. The nearest enemy takes {{ nearestenemybonus*100 }}% increased damage. Champions hit by {{ stackstoshred }} strikes lose {{ shredamount*100 }}% Armor for {{ shredduration }} seconds.

Recast: Garen ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.25 / 7.5 / 6.75 / 6 s
- **Portée** : 325
- `TotalDamage` = 4 / 7 / 10 / 13 / 16 + 40% / 43% / 46% / 49% / 52% AD
- `NumberOfStrikes` = 7
- Valeurs : `NumTicks` 7 · `ASPerTick` 0.25 · `BaseDamagePerTick` 4 / 7 / 10 / 13 / 16 · `ADRatioPerTick` 0.4 / 0.43 / 0.46 / 0.49 / 0.52 · `ShredDuration` 6 · `StacksToShred` 6 · `Duration` 3 · `ShredAmount` 0.25 · `NearestEnemyBonus` 0.25 · `CritMod` 0.3

### R · Demacian Justice
Garen calls upon the might of Demacia to attempt to execute an enemy champion.

**Infobulle** : Garen calls upon the might of Demacia to slay his enemy, dealing {{ basedamage }} plus {{ executedamage*100 }}% missing Health true damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `BaseDamage` 125 / 200 / 275 · `ExecuteDamage` 0.25 / 0.3 / 0.35 · `RevealDuration` 1

## Builds observés (haut niveau)
Source : 163 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 141 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stridebreaker]] | 133 | 94% | 54% |
| 1er objet : [[Trinity Force]] | 2 | 1% | 50% |
| 1er objet : [[Spear of Shojin]] | 2 | 1% | 50% |
| Core : [[Stridebreaker]] → [[Mortal Reminder]] → [[Phantom Dancer]] | 14 | 10% | 71% |
| Core : [[Stridebreaker]] → [[Mortal Reminder]] → [[Youmuu's Ghostblade]] | 7 | 5% | 86% |
| Core : [[Stridebreaker]] → [[Phantom Dancer]] → [[Youmuu's Ghostblade]] | 7 | 5% | 43% |
| Bottes : [[Berserker's Greaves]] | 89 | 63% | 51% |
| Bottes : [[Boots of Swiftness]] | 35 | 25% | 66% |
| Bottes : [[Plated Steelcaps]] | 11 | 8% | 46% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 30 | 21% | 67% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 28 | 20% | 46% |
| Sorts : Flash + Ignite | 120 | 85% | 52% |
| Sorts : Flash + Ghost | 10 | 7% | 70% |
| Compétences : E>Q>W (EQWEEREQEQRQQWWRWW) | 131 | 93% | 53% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 9 | 6% | 67% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Axiom Arcanist]] · [[Celerity]] · Adaptive Force, Adaptive Force, Health Scaling | 24 | 17% | 33% |
| Runes : [[Stormraider's Surge]] · [[Axiom Arcanist]] · [[Celerity]] · [[Gathering Storm]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health Scaling | 16 | 11% | 50% |

**Objets les plus achetés** : [[Stridebreaker]] 96% (54% V) · [[Phantom Dancer]] 38% (56% V) · [[Mortal Reminder]] 29% (58% V) · [[Youmuu's Ghostblade]] 23% (50% V) · [[Dead Man's Plate]] 15% (71% V) · [[Black Cleaver]] 11% (62% V) · [[Death's Dance]] 10% (36% V) · [[Serpent's Fang]] 8% (42% V) · [[Lord Dominik's Regards]] 6% (44% V) · [[Sterak's Gage]] 5% (29% V) · [[Force of Nature]] 4% (67% V) · [[Spear of Shojin]] 4% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Dead Man's Plate]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 64% V, ×2.4 plus souvent
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 21 parties, 52% V, ×1.9 plus souvent
- [[Dead Man's Plate]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 70% V, ×1.7 plus souvent
- [[Youmuu's Ghostblade]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 44% V, ×1.6 plus souvent
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 56% V
- [[Boots of Swiftness]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 56% V

**Face à (même poste)** : [[Camille]] 30% (10) · [[Warwick]] 88% (8) · [[Darius]] 83% (6) · [[Kled]] 33% (6) · [[Malphite]] 40% (5) · [[Jax]] 40% (5) · [[Vladimir]] 60% (5) · [[Gnar]] 60% (5) · [[Trundle]] 75% (4) · [[Yorick]] 25% (4)

### Mid : 22 parties · 46% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stridebreaker]] | 19 | 86% | 53% |
| 1er objet : [[Youmuu's Ghostblade]] | 2 | 9% | 0% |
| 1er objet : [[Phantom Dancer]] | 1 | 4% | 0% |
| Core : [[Stridebreaker]] → [[Mortal Reminder]] → [[Phantom Dancer]] | 2 | 9% | 50% |
| Core : [[Stridebreaker]] → [[Phantom Dancer]] → [[Youmuu's Ghostblade]] | 2 | 9% | 100% |
| Core : [[Youmuu's Ghostblade]] → [[Lord Dominik's Regards]] → [[Stridebreaker]] | 1 | 4% | 0% |
| Bottes : [[Boots of Swiftness]] | 12 | 55% | 58% |
| Bottes : [[Berserker's Greaves]] | 3 | 14% | 0% |
| Bottes : [[Mercury's Treads]] | 3 | 14% | 33% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 8 | 36% | 50% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 5 | 23% | 60% |
| Sorts : Flash + Ignite | 18 | 82% | 50% |
| Sorts : Flash + Teleport | 2 | 9% | 0% |
| Compétences : E>Q>W (EWQEEREQEQRQQWW) | 19 | 86% | 42% |
| Compétences : Q>E>W (EWEQERQQQQREEWWRWW) | 2 | 9% | 100% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health | 3 | 14% | 100% |
| Runes : [[Stormraider's Surge]] · [[Axiom Arcanist]] · [[Celerity]] · [[Gathering Storm]] / [[Overgrowth]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 14% | 0% |

**Objets les plus achetés** : [[Stridebreaker]] 96% (48% V) · [[Youmuu's Ghostblade]] 55% (42% V) · [[Phantom Dancer]] 36% (50% V) · [[Voltaic Cyclosword]] 27% (50% V) · [[Mortal Reminder]] 18% (75% V) · [[Serpent's Fang]] 18% (50% V) · [[Lord Dominik's Regards]] 14% (33% V) · [[Dead Man's Plate]] 9% (50% V) · [[Infinity Edge]] 9% (50% V) · [[Force of Nature]] 9% (0% V) · [[Sterak's Gage]] 9% (50% V) · [[Death's Dance]] 4% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Youmuu's Ghostblade]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 56% V, ×1.7 plus souvent

**Face à (même poste)** : [[Ahri]] 67% (3) · [[Yone]] 67% (3)

## Conseils
**Avec :**
- Garen's regeneration greatly increases if he can avoid receiving damage for several seconds.
- Judgment deals maximum damage when only hitting a single target. For effective trading, try to position such that only the enemy champion is hit.
- Garen is only constrained by cooldowns, making items such as Black Cleaver very effective for him.

**Contre :**
- Stack armor items to lower the large amount of physical damage that Garen deals out.
- Try to run away from Garen as your health gets lower, as he can execute you quickly with Demacian Justice.
- Be careful about attacking Garen in brush. It often will lead to taking full damage from Judgment.
- Judgment deals maximum damage when only hitting a single target. If getting out of its radius isn't possible, move through allied minions to reduce damage taken.
