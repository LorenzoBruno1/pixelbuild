---
type: champion
id: Vladimir
key: 8
patch: "16.23.1"
classes: [Mage, Fighter]
profile: [AP, Healer]
resource: Crimson Rush
attack: 2
defense: 6
magic: 8
difficulty: 7
---
# Vladimir, the Crimson Reaper

Classes : [[Mage]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 306 apparitions : **96% de dégâts magiques**, soins 1010/min, contrôle 0.2 s/min, encaisse 1705/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 110 |
| Régén PV | 7 | 0.6 |
| Crimson Rush | 2 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 24 | 4.5 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 450 | |
| Vitesse | 330 | |

## Passif · Crimson Pact
Every 30 points of bonus Health gives Vladimir 1 Ability Power and every 1 point of Ability Power gives Vladimir 1.6 bonus Health (does not stack with itself).

- **Portée** : 0
- `ApproximateAPBonusAvoidingRecursion` = ProductOfSubParts
- `ApproximateHPBonusAvoidingRecursion` = ProductOfSubParts
- Valeurs : `HPforAP` 30 · `APRatioBonusHP` 1.6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Transfusion
Vladimir steals life from the target enemy. When Vladimir's resource is full, Transfusion will benefit from massively increased damage and healing for a brief time.

**Infobulle** : Vladimir drains his target's lifeforce, dealing {{ basedamagetooltip }} magic damage and restoring {{ basehealtooltip }} Health. After using this Ability twice, Vladimir gains {{ movementspeedonq2 }}% Move Speed for 0.5 seconds and empowers the next use of this Ability for {{ frenzyduration }} seconds.

The empowered version of this Ability deals {{ empowereddamagetooltip }} magic damage instead and restores an additional {{ empoweredhealtooltip }} plus {{ empoweredhealpercenttooltip }} missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 7.9 / 6.8 / 5.7 / 4.6 s
- **Portée** : 600
- `BaseDamageTooltip` = 80 / 100 / 120 / 140 / 160 + 60% AP
- `BaseHealTooltip` = 20 / 25 / 30 / 35 / 40 + 35% AP
- `{097cda4f}` = 30→200 (niv. 1→18)
- `EmpoweredHealPercent` = 5 + 4% AP
- `MovementSpeedOnQ2` = ByCharLevelBreakpoints
- Valeurs : `HealAPRatio` 0.35 · `BaseDamage` 80 / 100 / 120 / 140 / 160 · `BaseHeal` 20 / 25 / 30 / 35 / 40 · `Empowered___HealPer100AP_0_1_` 0.04 · `DamagePercentAmp` 85 · `FrenzyDuration` 2.5 · `MinionHealPercent` 35

### W · Sanguine Pool
Vladimir sinks into a pool of blood, becoming untargetable for 2 seconds. Additionally, enemies on the pool are slowed and Vladimir siphons life from them.

**Infobulle** : Vladimir sinks into a pool of blood for 2 seconds, gaining {{ hasteboost*100 }}% decaying Move Speed for {{ hasteduration }} second and becoming Untargetable and Ghosted while Slowing enemies in the pool by {{ movespeedmod*-100 }}%.

Vladimir deals {{ totaldamage }} magic damage and restores {{ totalheal }} Health per enemy over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 28 / 25 / 22 / 19 / 16 s
- **Portée** : 350
- `TotalDamage` = 80 / 135 / 190 / 245 / 300 + 15% bonus Current HP
- Valeurs : `MinionHealingMod` 0.6 · `BaseDamage` 80 / 135 / 190 / 245 / 300 · `HealthCost` 0.15 · `BonusHealthRatio` 0.15 · `MoveSpeedMod` -0.4 · `VampPercent` 0.3 · `HasteBoost` 0.375 · `HasteDuration` 1

### E · Tides of Blood
Vladimir pays his own health to charge up a reservoir of blood which, when released, deals damage in the area around him but can be blocked by enemy units.

**Infobulle** : Begin Charging: Vladimir charges up a reservoir of blood, spending up to {{ chargehealthtooltip }} Health. While at full charge, Vladimir is Slowed by 20%.

Release: Vladimir unleashes a torrent of blood missiles at surrounding enemies, dealing between {{ mindamagetooltip }} and {{ maxdamagetooltip }} magic damage based on charge time. If this Ability was charged for at least 1 second, it also Slows targets by {{ slowpercent }}% for 0.5 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11 / 9 / 7 / 5 s
- **Portée** : 600
- `MinDamageTooltip` = 30 / 45 / 60 / 75 / 90 + 1.5% Current HP + 35% AP
- `MaxDamageTooltip` = 60 / 90 / 120 / 150 / 180 + 6% Current HP + 80% AP
- `ChargeHealthTooltip` = 8% Current HP
- Valeurs : `SlowPercent` 40 / 45 / 50 / 55 / 60 · `MaxHealthCost` 8 · `BaseDamage` 30 / 45 / 60 / 75 / 90 · `TotalMaxHPDamage` 6 · `MaxChannelTime` 1.5 · `TimetoRampMaxDamage` 1 · `BaseMaxDamage` 60 / 90 / 120 / 150 / 180

### R · Hemoplague
Vladimir infects an area with a virulent plague. Affected enemies take increased damage for the duration. After a few seconds, Hemoplague deals magic damage to infected enemies and heals Vladimir for each enemy Champion hit.

**Infobulle** : Vladimir creates a virulent plague, causing its victims to take {{ damageamp }}% increased damage from all sources for {{ duration }} seconds. After it expires, Vladimir deals {{ damage }} magic damage to all infected targets. Vladimir restores {{ damage }} Health if he hits a champion, and restores an additional {{ secondaryhealingtooltip }} Health for each champion beyond the first.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 625
- `Damage` = 150 / 250 / 350 + 70% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `DamageAmp` 10 · `VampPercentFirstChamp` 100 · `Duration` 4 · `VampPercentAdditionalChamp` 40

## Builds observés (haut niveau)
Source : 187 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 111 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 87 | 78% | 57% |
| 1er objet : [[Cosmic Drive]] | 14 | 13% | 43% |
| 1er objet : [[Hextech Rocketbelt]] | 9 | 8% | 33% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Liandry's Torment]] | 13 | 12% | 38% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Void Staff]] | 8 | 7% | 62% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Liandry's Torment]] | 5 | 4% | 60% |
| Bottes : [[Sorcerer's Shoes]] | 72 | 65% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 26 | 23% | 62% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 80% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 50 | 45% | 48% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 47 | 42% | 64% |
| Sorts : Flash + Ghost | 92 | 83% | 55% |
| Sorts : Flash + Ignite | 18 | 16% | 44% |
| Compétences : Q>E>W (QWEQQRQEQEEERWWR) | 109 | 98% | 54% |
| Compétences : W>Q>E (QWEWWRQQWQRWQEER) | 1 | 1% | 100% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Ability Haste, Adaptive Force, Health Scaling | 16 | 14% | 62% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Last Stand]] · [[Legend Haste]] · Ability Haste, Adaptive Force, Health Scaling | 14 | 13% | 29% |

**Objets les plus achetés** : [[Stormsurge]] 82% (58% V) · [[Rabadon's Deathcap]] 44% (53% V) · [[Liandry's Torment]] 32% (63% V) · [[Void Staff]] 29% (56% V) · [[Cosmic Drive]] 16% (56% V) · [[Riftmaker]] 15% (47% V) · [[Hextech Rocketbelt]] 10% (46% V) · [[Shadowflame]] 10% (46% V) · [[Zhonya's Hourglass]] 9% (30% V) · [[Cryptbloom]] 4% (40% V) · [[Morellonomicon]] 1% (0% V) · [[Spirit Visage]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Cosmic Drive]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 42% V, ×2.7 plus souvent, **acheté en 1er**
- [[Riftmaker]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 55% V, ×2.2 plus souvent
- [[Cosmic Drive]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 64% V, ×1.8 plus souvent, **acheté en 1er**
- [[Cosmic Drive]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 58% V, ×1.8 plus souvent, **acheté en 1er**
- [[Riftmaker]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 44% V, ×1.5 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 69% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 15 parties, 53% V

**Face à (même poste)** : [[LeBlanc]] 71% (7) · [[Yone]] 57% (7) · [[Fizz]] 83% (6) · [[Ahri]] 60% (5) · [[Malzahar]] 60% (5) · [[Syndra]] 60% (5) · [[Sylas]] 75% (4) · [[Akali]] 50% (4) · [[Ekko]] 25% (4) · [[Viktor]] 25% (4)

### Top : 49 parties · 57% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 26 | 53% | 50% |
| 1er objet : [[Cosmic Drive]] | 10 | 20% | 60% |
| 1er objet : [[Hextech Rocketbelt]] | 6 | 12% | 67% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Void Staff]] | 3 | 6% | 0% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Riftmaker]] | 3 | 6% | 67% |
| Core : [[Cosmic Drive]] → [[Rabadon's Deathcap]] → [[Void Staff]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 17 | 35% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 17 | 35% | 47% |
| Bottes : [[Boots of Swiftness]] | 12 | 24% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 24 | 49% | 58% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 21 | 43% | 57% |
| Sorts : Flash + Ghost | 30 | 61% | 53% |
| Sorts : Flash + Ignite | 18 | 37% | 61% |
| Compétences : Q>E>W (QWEQQRQEQEEERWWRWW) | 48 | 98% | 56% |
| Compétences : E>Q>W (QWEQQRQEEEEQWWWWRR) | 1 | 2% | 100% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Last Stand]] · [[Legend Haste]] · Ability Haste, Adaptive Force, Health Scaling | 9 | 18% | 44% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Ability Haste, Adaptive Force, Health | 5 | 10% | 60% |

**Objets les plus achetés** : [[Stormsurge]] 57% (50% V) · [[Rabadon's Deathcap]] 47% (56% V) · [[Riftmaker]] 41% (70% V) · [[Void Staff]] 29% (50% V) · [[Cosmic Drive]] 24% (67% V) · [[Hextech Rocketbelt]] 14% (71% V) · [[Zhonya's Hourglass]] 12% (50% V) · [[Liandry's Torment]] 12% (67% V) · [[Cryptbloom]] 4% (50% V) · [[Shadowflame]] 2% (100% V) · [[Bloodletter's Curse]] 2% (0% V) · [[Banshee's Veil]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 56% V, ×2.6 plus souvent
- [[Riftmaker]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 73% V, ×1.8 plus souvent
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 42% V
- [[Sorcerer's Shoes]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 78% V

**Face à (même poste)** : [[Garen]] 40% (5) · [[Ornn]] 100% (3) · [[Jayce]] 33% (3)

### ADC : 27 parties · 56% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stormsurge]] | 21 | 78% | 48% |
| 1er objet : [[Rabadon's Deathcap]] | 5 | 18% | 80% |
| 1er objet : [[Hextech Rocketbelt]] | 1 | 4% | 100% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Riftmaker]] | 4 | 15% | 50% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Cryptbloom]] | 3 | 11% | 67% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Liandry's Torment]] | 2 | 7% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 18 | 67% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 22% | 50% |
| Bottes : [[Boots of Swiftness]] | 2 | 7% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 56% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 10 | 37% | 40% |
| Sorts : Flash + Ghost | 26 | 96% | 54% |
| Sorts : Flash + Ignite | 1 | 4% | 100% |
| Compétences : Q>E>W (QEWQQRQEQEEERWWRWW) | 27 | 100% | 56% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Ability Haste, Move Speed, Health Scaling | 6 | 22% | 50% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Last Stand]] · [[Legend Haste]] · Ability Haste, Adaptive Force, Health Scaling | 5 | 18% | 60% |

**Objets les plus achetés** : [[Stormsurge]] 85% (52% V) · [[Rabadon's Deathcap]] 67% (67% V) · [[Void Staff]] 26% (71% V) · [[Liandry's Torment]] 22% (50% V) · [[Riftmaker]] 18% (60% V) · [[Zhonya's Hourglass]] 18% (100% V) · [[Cryptbloom]] 15% (75% V) · [[Shadowflame]] 7% (50% V) · [[Hextech Rocketbelt]] 7% (100% V) · [[Banshee's Veil]] 4% (100% V) · [[Cosmic Drive]] 4% (100% V)

**Face à (même poste)** : [[Jhin]] 0% (5) · [[Kai'Sa]] 100% (4) · [[Yunara]] 67% (3)

## Conseils
**Avec :**
- Transfusion instantly deals damage to the enemy before healing Vladimir, making it one of the best last hitting tools in the game.
- Cast Hemoplague where it will afflict the most units.
- Sanguine Pool pops incoming missiles, so it can be used to dodge disables.

**Contre :**
- Try to take Vladimir down before Hemoplague detonates, as it will heal him for each afflicted enemy Champion.
- Making Vladimir use Sanguine Pool at the start of a fight will maximize the Health cost of the ability to him.
- Items that counter Health stacking, such as Liandry's Torment and Blade of the Ruined King, are very effective against Vladimir.
