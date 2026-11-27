---
type: champion
id: Pyke
key: 555
patch: "16.23.1"
classes: [Support, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 3
magic: 1
difficulty: 7
---
# Pyke, the Bloodharbor Ripper

Classes : [[Support]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 368 apparitions : **0% de dégâts magiques**, soins 180/min, contrôle 1.0 s/min, encaisse 1198/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 670 | 110 |
| Régén PV | 7 | 0.5 |
| Mana | 415 | 50 |
| Régén ressource | 8 | 1 |
| Armure | 37 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.667 | 2.5% |
| Portée | 150 | |
| Vitesse | 330 | |

## Passif · Gift of the Drowned Ones
When Pyke is hidden from enemies, he regenerates damage that he has recently taken from champions. Pyke also cannot gain extra Maximum Health from any source, and instead gains Bonus AD.

- **Cooldown** : 0 s
- **Portée** : 0
- `DamageStorageMax` = 80 + 800% bonus AD
- `OneEnemyCalc` = 0.09 + 0.2% stat29
- `AdditionalBonusCalc` = 0.4 + 0.4% stat29
- Valeurs : `OneEnemy` 0.09 · `AdditionalBonus` 0.4 · `HPPerBAD` 14 · `CooldownPerChamp` 1 · `AmmoCooldown` 30 · `DamageStoreMaxBonusADRatio` 8

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bone Skewer
Pyke either stabs an enemy in front of him or pulls an enemy towards him.

**Infobulle** : Tap: Pyke stabs, dealing {{ totaldamage }} physical damage to the first enemy hit, preferring champions. They are then Slowed by {{ slowamount*100 }}% for {{ slowduration }} second.

Hold: Pyke throws his harpoon, dealing {{ totaldamage }} physical damage to the first enemy hit and Pulling them towards him. They are then Slowed by {{ slowamount*100 }}% for {{ slowduration }} second.

If Pyke successfully hits an enemy champion or the channel does not complete successfully, {{ manarefund*100 }}% of the Mana cost is refunded.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- `TotalDamage` = 100 / 150 / 200 / 250 / 300 + 75% bonus AD
- Valeurs : `ManaRefund` 0.75 · `BaseDamage` 100 / 150 / 200 / 250 / 300 · `SlowAmount` 0.9 · `SlowDuration` 1 · `MinChargeTime` 0.5 · `MaxChargeTime` 3 · `SelfSlow` 0.2 · `PullDistance` 500 · `MinRangeDistance` 500 · `MaxRangeDistance` 1100 · `ChargeTimeToGetMaxRange` 1 · `BonusADRatio` 0.75

### W · Ghostwater Dive
Pyke enters Camouflage and gains significant Move Speed that decays over time.

**Infobulle** : Pyke gains Camouflage and {{ movespeed }}% Move Speed decaying over {{ camoduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 65
- **Portée** : 600
- `{601654a1}` = ByCharLevelBreakpoints
- `MoveSpeed` = 45 + 200% stat29
- Valeurs : `BaseMoveSpeed` 45 · `BaseHealCap` 80 · `MaxHPHealCap` 0.55 · `HealADRatio` 8 · `HealRampBase` 0.01 · `HealRampPerTick` 1.15 · `CamoDuration` 5

### E · Phantom Undertow
Pyke dashes and leaves behind a phantom that will return to him, stunning enemy champions along its path.

**Infobulle** : Pyke dashes, leaving a drowned phantom behind him that returns to him shortly. The phantom Stuns for {{ stunduration }} seconds and deals {{ totaldamage }} physical damage to champions.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 40
- **Portée** : 550
- `StunDuration` = 1.25 + 1% stat29
- `TotalDamage` = 100 / 150 / 200 / 250 / 300 + 100% bonus AD
- Valeurs : `BaseDamage` 100 / 150 / 200 / 250 / 300 · `BonusADRatio` 1 · `BaseStunDuration` 1.25 · `ELethalityRatio` 0.01 · `DashDistance` 550 · `StunDelay` 1

### R · Death From Below
Pyke blinks to and executes low health enemies, allowing him to cast this spell again and granting additional gold to an ally who assists.

**Infobulle** : Pyke strikes all enemy champions in an X, teleporting to and executing targets below {{ rdamage }} Health. Champions above the threshold and non-champions instead take physical damage equal to {{ reduceddamage*100 }}% of that amount ({{ reduceddamagefinal }}). 

When an enemy champion dies inside the X, Pyke can Recast this Ability for free within {{ rrecastduration }} seconds. If he executed that champion, the last assisting ally will also get kill gold. If he did not, he will still get kill gold as if he did.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- **Portée** : 750
- `RDamage` = ByCharLevelBreakpoints + 80% bonus AD + 150% stat29
- `RADDamage` = 80% bonus AD
- `RLethalityDamage` = 150% stat29
- `RBaseDamage` = ByCharLevelBreakpoints
- Valeurs : `RRecastDuration` 20 · `ReducedDamage` 0.5 · `DamageCap` 0.5

## Builds observés (haut niveau)
Source : 249 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 249 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 175 | 70% | 58% |
| 1er objet : [[Youmuu's Ghostblade]] | 42 | 17% | 50% |
| 1er objet : [[Locket of the Iron Solari]] | 8 | 3% | 38% |
| Core : [[Umbral Glaive]] → [[Youmuu's Ghostblade]] → [[Edge of Night]] | 13 | 5% | 62% |
| Core : [[Umbral Glaive]] → [[Maw of Malmortius]] → [[Edge of Night]] | 4 | 2% | 100% |
| Core : [[Youmuu's Ghostblade]] → [[Guardian Angel]] → [[Edge of Night]] | 3 | 1% | 67% |
| Bottes : [[Boots of Swiftness]] | 127 | 51% | 59% |
| Bottes : [[Ionian Boots of Lucidity]] | 45 | 18% | 64% |
| Bottes : [[Mercury's Treads]] | 37 | 15% | 51% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 148 | 59% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] + [[Oracle Lens]] | 29 | 12% | 66% |
| Sorts : Flash + Ignite | 222 | 89% | 58% |
| Sorts : Exhaust + Flash | 23 | 9% | 39% |
| Compétences : Q>E>W (QEWQQRQEQER) | 215 | 86% | 57% |
| Compétences : Q>W>E (QEWQQRQWQWRWWE) | 8 | 3% | 75% |
| Runes : [[Hail of Blades]] · [[Cheap Shot]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 37 | 15% | 30% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Deep Ward]] · [[Relentless Hunter]] / [[Nimbus Cloak]] · [[Celerity]] · Adaptive Force, Adaptive Force, Health | 19 | 8% | 42% |

**Objets les plus achetés** : [[Umbral Glaive]] 75% (58% V) · [[Edge of Night]] 42% (64% V) · [[Youmuu's Ghostblade]] 34% (49% V) · [[Frozen Heart]] 10% (64% V) · [[Voltaic Cyclosword]] 8% (40% V) · [[Maw of Malmortius]] 8% (79% V) · [[Serpent's Fang]] 6% (62% V) · [[Guardian Angel]] 6% (64% V) · [[Locket of the Iron Solari]] 4% (44% V) · [[Axiom Arc]] 3% (62% V) · [[Bastionbreaker]] 3% (62% V) · [[Death's Dance]] 2% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 26 parties, 50% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 26 parties, 58% V

**Face à (même poste)** : [[Nautilus]] 42% (19) · [[Alistar]] 53% (19) · [[Lulu]] 71% (14) · [[Blitzcrank]] 77% (13) · [[Bard]] 58% (12) · [[Janna]] 42% (12) · [[Thresh]] 58% (12) · [[Karma]] 70% (10) · [[Rakan]] 50% (10) · [[Nami]] 70% (10)

## Conseils
**Avec :**
- Pyke is very fragile so don't be afraid to temporarily run from a fight. You can regenerate a significant amount of health from Gift of the Drowned Ones when enemies can't see you.
- Hitting an enemy with the Hold version of Bone Skewer will always pull them the same distance. Use it in melee range to throw targets behind you.
- The Tap version of Bone Skewer is much faster and deals additional damage.
- A lot of your agressive spells are also your escapes. Make sure you always have a plan to get out of the fight.

**Contre :**
- Pyke regenerates a significant amount of damage he has taken from enemy champions, but only when you can't see him!
- When Pyke is hidden nearby in his Ghostwater Dive, sharks will circle underneath your feet.
- Try not to stand near low health allies. If Pyke executes them using Death From Below, you might be next on the list.
