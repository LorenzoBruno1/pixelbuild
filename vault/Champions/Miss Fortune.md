---
type: champion
id: MissFortune
key: 21
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 8
defense: 2
magic: 5
difficulty: 1
---
# Miss Fortune, the Bounty Hunter

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 283 apparitions : **6% de dégâts magiques**, soins 181/min, contrôle 0.3 s/min, encaisse 1175/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 100 |
| Régén PV | 3.75 | 0.65 |
| Mana | 300 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 25 | 4 |
| RM | 33 | 1.1 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.656 | 3% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Love Tap
Miss Fortune deals bonus physical damage whenever she basic attacks a new target.

- **Cooldown** : 0 s
- **Portée** : 0
- `TotalDamage` = StatBySubPart

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Double Up
Miss Fortune fires a bullet at an enemy, damaging them and a target behind them. Both strikes can also apply Love Tap.

**Infobulle** : Miss Fortune fires a bouncing shot, dealing {{ totaldamagetooltip }} physical damage to an enemy and to another one behind them. 

The second shot can critically strike for {{ totaldamagecrit }} physical damage. It always critically strikes if the first shot kills its target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 40
- **Portée** : 650
- `TotalDamageTooltip` = 20 / 45 / 70 / 95 / 120 + 100% AD + 35% AP
- `{5a1fd353}` = 100% stat9
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `ADRatio` 1 · `APRatio` 0.35 · `BounceCriticalMod` 0.5

### W · Strut
Miss Fortune passively gains Move Speed when not attacked. This ability can be activated to grant bonus Attack Speed for a short duration. While it's on cooldown, Love Taps reduce the remaining cooldown of Strut.

**Infobulle** : Passive: After {{ passivebasemsooc }} seconds of not taking damage, Miss Fortune gains {{ passivebasems }} Move Speed. After another {{ passivemaxmsextraooc }} seconds, this increases to {{ passivemaxms }}.

Active: Gain the passive effect's full Move Speed bonus and {{ activeas*100 }}% Attack Speed for {{ activeduration }} seconds.

Love Taps reduce the Cooldown of this Ability by {{ lovetaprefund }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 45
- **Portée** : 600
- `LoveTapRefund` = 2
- Valeurs : `PassiveBaseMS` 30 / 35 / 40 / 45 / 50 · `PassiveMaxMS` 60 / 70 / 80 / 90 / 100 · `LoveTapBaseRefund` 2 · `ActiveAS` 0.4 / 0.55 / 0.7 / 0.85 / 1 · `ActiveDuration` 4 · `PassiveBaseMSOOC` 4 · `PassiveMaxMSExtraOOC` 3

### E · Make It Rain
Miss Fortune reveals an area with a flurry of bullets, dealing waves of damage to opponents and slowing them.

**Infobulle** : Miss Fortune rains bullets, revealing an area, Slowing by {{ totalslowamount }} and dealing {{ totaldamagepersecond }} magic damage per second for {{ baseduration }} seconds (total {{ totaldamage }} magic damage).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 80
- **Portée** : 1000
- `TotalDamagePerSecond` = 45 / 60 / 75 / 90 / 105 + 60% AP
- `TotalSlowAmount` = 0.4 + 0.06% AP
- Valeurs : `BaseDamagePerSecond` 45 / 60 / 75 / 90 / 105 · `BaseDuration` 2 · `BaseSlowAmount` 0.4 · `APRatioPerSecond` 0.6 · `TicksPerSecond` 4 · `CastDelay` 0.25 · `SlowPer100AP` 0.0006

### R · Bullet Time
Miss Fortune channels a barrage of bullets into a cone in front of her, dealing large amounts of damage to enemies. Each wave of Bullet Time can critically strike

**Infobulle** : Miss Fortune channels a barrage of bullets, firing {{ basewaves }} waves over {{ basechannelduration }} seconds, dealing {{ physicaldamageperwave }} physical damage per wave (total {{ totalphysicaldamage }} physical damage).

Each wave can critically strike for %i:scaleCrit% {{ critdamageperwave }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- `PhysicalDamagePerWave` = 20 / 30 / 40 + 60% AD + 25% AP
- Valeurs : `BaseWaves` 14 / 16 / 18 · `BaseDamage` 20 / 30 / 40 · `tADRatio` 0.6 · `APRatio` 0.25 · `CritDamageMultiplier` 0.45 · `BaseChannelDuration` 3

## Builds observés (haut niveau)
Source : 143 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 143 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Bloodthirster]] | 88 | 62% | 46% |
| 1er objet : [[The Collector]] | 27 | 19% | 52% |
| 1er objet : [[Hubris]] | 13 | 9% | 46% |
| Core : [[Bloodthirster]] → [[Infinity Edge]] → [[The Collector]] | 34 | 24% | 65% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 6 | 4% | 50% |
| Core : [[Bloodthirster]] → [[Mortal Reminder]] → [[The Collector]] | 6 | 4% | 50% |
| Bottes : [[Boots of Swiftness]] | 53 | 37% | 42% |
| Bottes : [[Plated Steelcaps]] | 17 | 12% | 53% |
| Bottes : [[Berserker's Greaves]] | 16 | 11% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 43 | 30% | 49% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 33 | 23% | 46% |
| Sorts : Flash + Barrier | 100 | 70% | 47% |
| Sorts : Exhaust + Flash | 23 | 16% | 52% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 133 | 93% | 48% |
| Compétences : Q>E>W (QWEEERQQQQEREWWWRW) | 6 | 4% | 67% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 10% | 43% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 7 | 5% | 43% |

**Objets les plus achetés** : [[The Collector]] 73% (54% V) · [[Bloodthirster]] 70% (46% V) · [[Infinity Edge]] 57% (60% V) · [[Lord Dominik's Regards]] 32% (54% V) · [[Mortal Reminder]] 11% (50% V) · [[Hubris]] 10% (53% V) · [[Guardian Angel]] 8% (58% V) · [[Hexoptics C44]] 8% (64% V) · [[Youmuu's Ghostblade]] 7% (90% V) · [[Edge of Night]] 6% (67% V) · [[Serpent's Fang]] 6% (38% V) · [[Rapid Firecannon]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Boots of Swiftness]] si ≥ 2 tanks ennemis : vs tanks, 32 parties, 41% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 56% V

**Face à (même poste)** : [[Ezreal]] 33% (12) · [[Kai'Sa]] 58% (12) · [[Yunara]] 64% (11) · [[Jhin]] 55% (11) · [[Zeri]] 55% (11) · [[Lucian]] 25% (8) · [[Corki]] 43% (7) · [[Draven]] 50% (6) · [[Sivir]] 80% (5) · [[Caitlyn]] 40% (5)

## Conseils
**Avec :**
- Miss Fortune ramps up speed if she hasn't recently taken damage. Avoid getting hit to move very fast.
- Use Double Up on the furthest enemy minion if enemy champions are hiding in back; it will bounce to them for lots of damage.
- Make sure to utilize Love Tap while Strut is on cooldown to maximize the active's availability.

**Contre :**
- Miss Fortune's speed boost is removed if she is damaged by an enemy.
- Miss Fortune is easy to kill if you can reach her; target her first in team fights.
