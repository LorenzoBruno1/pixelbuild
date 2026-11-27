---
type: champion
id: Zoe
key: 142
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 7
magic: 8
difficulty: 5
---
# Zoe, the Aspect of Twilight

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 359 apparitions : **89% de dégâts magiques**, soins 112/min, contrôle 1.3 s/min, encaisse 912/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 106 |
| Régén PV | 7.5 | 0.6 |
| Mana | 425 | 25 |
| Régén ressource | 8 | 0.65 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · More Sparkles!
Zoe's next basic attack after casting a spell deals bonus magic damage.

- **Portée** : 0
- `PassiveDamage` = ByCharLevelBreakpoints + 20% AP
- Valeurs : `APRatio` 0.2 · `WPickupDurationMinion` 20 · `WPickupDurationChampion` 40

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Paddle Star!
Zoe fires a missile that she can redirect in flight. Deals more damage the longer it flies in a straight line.

**Infobulle** : Zoe fires a star that deals increasing damage the further it travels to the first enemy hit and surrounding enemies -- between {{ totaldamagetooltip }} to {{ maxdamagetooltip }} magic damage.

Zoe can Recast this Ability to redirect the missile to a new position near Zoe.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8.5 / 8 / 7.5 / 7 / 6.5 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `TotalDamageTooltip` = 50 / 80 / 110 / 140 / 170 + ByCharLevelBreakpoints + 60% AP
- Valeurs : `BaseDamage` 50 / 80 / 110 / 140 / 170 · `APRatio` 0.6 · `MinionDamageMod` 1

### W · Spell Thief
Zoe can pick up the remnants of enemy summoner spell and active item casts and cast them once herself. Whenever she casts a summoner spell, she gains 3 missiles that fire at the nearest target.

**Infobulle** : Passive: Enemies drop spell shards when casting a Summoner Spell or using an Active Item. Specific minions also drop a spell shard when Zoe or a nearby ally kills them. Zoe can pick up this shard to cast that ability once.

Passive: When Zoe casts this Ability or any Summoner Spell, she gains {{ movementspeed*100 }}% Move Speed for {{ msduration }} seconds and tosses 3 missiles at the target she Attacked most recently. These missiles deal {{ missiledamagetooltip }} magic damage each.

Active: Cast the Ability from a spell shard Zoe has picked up.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 3000 / 4500 / 6000 / 3000 / 3000
- `MissileDamageTooltip` = 15 / 25 / 35 / 45 / 55 + 10% AP
- Valeurs : `TotalBaseDamage` 15 / 25 / 35 / 45 / 55 · `TotalAPRatio` 0.1 · `MoveSpeedMod` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `MoveSpeedDuration` 2 / 2.25 / 2.5 / 2.75 / 3 · `DurationOfSummonerCanCast` 60 · `MovementSpeed` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `MSDuration` 2 / 2.25 / 2.5 / 2.75 / 3

### E · Sleepy Trouble Bubble
Causes the target to become drowsy, then fall asleep. While asleep, the target's Magic Resist is reduced. The first source of damage that breaks the sleep is doubled, up to a cap.

**Infobulle** : Zoe dropkicks a bubble that deals {{ totaldamagetooltip }} magic damage, lingering as a trap if it hits nothing. The bubble's range is extended when flying over terrain.

If either the bubble or trap hits an enemy champion she refreshes {{ cooldownrefresh*100 }}% of her cooldown.

After a delay, the victim falls Asleep and have their Magic Resist reduced by {{ percentpen*100 }}% for 2 seconds. Attacks and Ability hits wake them up but deal double damage, up to {{ breakdamagetooltip }} true damage.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 80
- **Portée** : 800
- `TotalDamageTooltip` = 70 / 110 / 150 / 190 / 230 + 45% AP
- `BreakDamageTooltip` = 70 / 110 / 150 / 190 / 230 + 45% AP
- Valeurs : `PercentPen` 0.3 · `BaseDamage` 70 / 110 / 150 / 190 / 230 · `CooldownRefresh` 0.16 / 0.195 / 0.23 / 0.265 / 0.3 · `TrapLife` 5 · `DrowsySlow` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `DrowsyDuration` 1.4 · `SleepDuration` 2.25 · `BrittleLinger` 1

### R · Portal Jump
Blink to a nearby position for 1 second. Then blink back.

**Infobulle** : Zoe teleports to a nearby position for 1 second. Afterwards, she teleports back. Zoe can use Abilities and Attack, but can't move during this time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 8 / 5 s
- **Coût** : 40
- **Portée** : 575

## Builds observés (haut niveau)
Source : 253 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 151 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 114 | 76% | 58% |
| 1er objet : [[Blackfire Torch]] | 20 | 13% | 45% |
| 1er objet : [[Lich Bane]] | 11 | 7% | 64% |
| Core : [[Luden's Echo]] → [[Lich Bane]] → [[Shadowflame]] | 10 | 7% | 30% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Lich Bane]] | 6 | 4% | 100% |
| Core : [[Luden's Echo]] → [[Lich Bane]] → [[Zhonya's Hourglass]] | 6 | 4% | 83% |
| Bottes : [[Sorcerer's Shoes]] | 89 | 59% | 54% |
| Bottes : [[Ionian Boots of Lucidity]] | 45 | 30% | 53% |
| Bottes : [[Mercury's Treads]] | 7 | 5% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 81 | 54% | 58% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 64 | 42% | 47% |
| Sorts : Flash + Ignite | 145 | 96% | 54% |
| Sorts : Flash + Barrier | 4 | 3% | 75% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 150 | 99% | 55% |
| Compétences : E>Q>W (EQWQQREEEEQQRWWWR) | 1 | 1% | 0% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Nimbus Cloak]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 28 | 18% | 57% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Scorch]] · [[Nimbus Cloak]] · Attack Speed, Adaptive Force, Health | 9 | 6% | 56% |

**Objets les plus achetés** : [[Luden's Echo]] 79% (58% V) · [[Lich Bane]] 51% (60% V) · [[Horizon Focus]] 22% (47% V) · [[Shadowflame]] 17% (52% V) · [[Zhonya's Hourglass]] 15% (64% V) · [[Blackfire Torch]] 13% (45% V) · [[Rabadon's Deathcap]] 8% (83% V) · [[Cryptbloom]] 7% (55% V) · [[Void Staff]] 5% (50% V) · [[Banshee's Veil]] 5% (62% V) · [[Imperial Mandate]] 5% (0% V) · [[Hextech Rocketbelt]] 3% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 62% V, ×3.8 plus souvent

**Face à (même poste)** : [[Syndra]] 40% (10) · [[Orianna]] 50% (8) · [[Yone]] 57% (7) · [[Twisted Fate]] 57% (7) · [[Zed]] 33% (6) · [[LeBlanc]] 50% (6) · [[Katarina]] 40% (5) · [[Ekko]] 80% (5) · [[Aurora]] 60% (5) · [[Mel]] 25% (4)

### Support : 69 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Imperial Mandate]] | 41 | 59% | 61% |
| 1er objet : [[Shurelya's Battlesong]] | 14 | 20% | 50% |
| 1er objet : [[Luden's Echo]] | 9 | 13% | 44% |
| Core : [[Imperial Mandate]] → [[Cryptbloom]] → [[Horizon Focus]] | 3 | 4% | 67% |
| Core : [[Imperial Mandate]] → [[Shurelya's Battlesong]] → [[Horizon Focus]] | 2 | 3% | 0% |
| Core : [[Stormsurge]] → [[Blackfire Torch]] → [[Shadowflame]] | 1 | 1% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 57 | 83% | 56% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 14% | 50% |
| Bottes : [[Boots of Swiftness]] | 2 | 3% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 42% | 66% |
| Départ : [[Health Potion]] + [[Health Potion]] | 13 | 19% | 54% |
| Sorts : Flash + Ignite | 45 | 65% | 53% |
| Sorts : Flash + Heal | 20 | 29% | 65% |
| Compétences : Q>E>W (QEWQQRQEQ) | 35 | 51% | 51% |
| Compétences : E>Q>W (EQWEEREQEQR) | 26 | 38% | 58% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 8 | 12% | 50% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Presence of Mind]] · Ability Haste, Move Speed, Health | 6 | 9% | 67% |

**Objets les plus achetés** : [[Imperial Mandate]] 62% (63% V) · [[Horizon Focus]] 46% (59% V) · [[Shurelya's Battlesong]] 25% (47% V) · [[Luden's Echo]] 14% (40% V) · [[Stormsurge]] 7% (80% V) · [[Cryptbloom]] 4% (67% V) · [[Blackfire Torch]] 3% (50% V) · [[Shadowflame]] 3% (0% V) · [[Cosmic Drive]] 3% (50% V) · [[Locket of the Iron Solari]] 3% (50% V) · [[Lich Bane]] 3% (0% V) · [[Rabadon's Deathcap]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Luden's Echo]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 50% V, ×3.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Lulu]] 50% (6) · [[Rell]] 50% (6) · [[Nautilus]] 80% (5) · [[Thresh]] 50% (4) · [[Morgana]] 33% (3) · [[Yuumi]] 67% (3) · [[Nami]] 33% (3) · [[Alistar]] 0% (3) · [[Lux]] 100% (3)

### Top : 33 parties · 36% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 18 | 55% | 39% |
| 1er objet : [[Luden's Echo]] | 12 | 36% | 33% |
| 1er objet : [[Void Staff]] | 1 | 3% | 0% |
| Core : [[Blackfire Torch]] → [[Winter's Approach]] → [[Imperial Mandate]] | 9 | 27% | 56% |
| Core : [[Blackfire Torch]] → [[Imperial Mandate]] → [[Cosmic Drive]] | 2 | 6% | 50% |
| Core : [[Blackfire Torch]] → [[Cryptbloom]] → [[Cosmic Drive]] | 2 | 6% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 21 | 64% | 33% |
| Bottes : [[Sorcerer's Shoes]] | 7 | 21% | 29% |
| Bottes : [[Boots of Swiftness]] | 3 | 9% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 26 | 79% | 38% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 18% | 17% |
| Sorts : Flash + Ignite | 33 | 100% | 36% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 31 | 94% | 36% |
| Compétences : E>Q>W (QEWQQREEEEQQWRW) | 2 | 6% | 50% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Move Speed, Health | 6 | 18% | 67% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Nimbus Cloak]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 3 | 9% | 0% |

**Objets les plus achetés** : [[Blackfire Torch]] 55% (39% V) · [[Imperial Mandate]] 39% (46% V) · [[Luden's Echo]] 36% (33% V) · [[Winter's Approach]] 30% (50% V) · [[Cosmic Drive]] 18% (33% V) · [[Lich Bane]] 18% (33% V) · [[Horizon Focus]] 15% (40% V) · [[Rabadon's Deathcap]] 12% (25% V) · [[Shadowflame]] 9% (0% V) · [[Void Staff]] 9% (33% V) · [[Cryptbloom]] 9% (0% V) · [[Hextech Rocketbelt]] 6% (100% V)

**Face à (même poste)** : [[Jayce]] 33% (3)

## Conseils
**Avec :**
- Paddle Star deals more damage the further it has flown. Casting it behind yourself before redirecting can deal tons of damage.
- Break Sleep with your biggest damage source, since enemies who are asleep take double damage.
- Sleepy Trouble Bubble travels further over walls. Find a hiding spot to set up for a long distance kill.

**Contre :**
- Zoe's Paddle Star deals more damage the further it has flown.
- Zoe must return to her starting point after casting Portal Jump, making her vulnerable to a counterattack.
- Sleepy Trouble Bubble travels further over walls. Stop Zoe from hiding in fog of war to prevent her from setting the spell up.
