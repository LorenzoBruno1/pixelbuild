---
type: champion
id: Ashe
key: 22
patch: "16.23.1"
classes: [Marksman, Support]
profile: [AD, HeavyCC]
resource: Mana
attack: 7
defense: 3
magic: 2
difficulty: 4
---
# Ashe, the Frost Archer

Classes : [[Marksman]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 255 apparitions : **12% de dégâts magiques**, soins 109/min, contrôle 1.6 s/min, encaisse 992/min.
Tags : #AD · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 101 |
| Régén PV | 3.5 | 0.55 |
| Mana | 280 | 35 |
| Régén ressource | 7 | 0.65 |
| Armure | 26 | 4.6 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.658 | 3% |
| Portée | 600 | |
| Vitesse | 325 | |

## Passif · Frost Shot
Ashe's attacks slow their target, causing her to deal increased damage to these targets.

Ashe's critical strikes deal no bonus damage but apply an empowered slow to the target.

- **Portée** : 0
- `SlowAmount` = 0.2→0.3 (niv. 1→18)
- `EmpoweredSlowAmount` = 0.4→0.6 (niv. 1→18)
- `DamageBonus` = 1 + StatBySubPart
- Valeurs : `SlowDuration` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ranger's Focus
Ashe builds up Focus by attacking. At maximum Focus, Ashe can cast Ranger's Focus to consume all stacks of Focus, temporarily increasing her Attack Speed and transforming her basic attack into a powerful flurry attack for the duration.

**Infobulle** : Passive: Ashe's Attacks grant a stack for {{ stackduration }} seconds. At {{ maxstacks }} stacks, she may activate this Ability.

Active: Ashe gains {{ bonusas }}% Attack Speed and her Attacks deal {{ empowereddamage }} damage instead for {{ buffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 30
- `EmpoweredDamage` = 110% / 115% / 120% / 125% / 130% AD
- Valeurs : `DamagePerStrike` 1.1 / 1.15 / 1.2 / 1.25 / 1.3 · `ShotsPerStrike` 5 · `StackDuration` 4 · `MaxStacks` 4 · `BuffDuration` 6 · `BonusAS` 20 / 30 / 40 / 50 / 60 · `TimerDuration` 1 · `StackFalloffDuration` 1

### W · Volley
Ashe fires arrows in a cone for increased damage. Also applies Frost Shot.

**Infobulle** : Ashe fires a volley of {{ numberofarrowstooltip }} arrows, each dealing {{ totaldamage }} physical damage. Enemies can be hit by multiple arrows, but only take damage from the first.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 14.5 / 11 / 7.5 / 4 s
- **Coût** : 75 / 70 / 65 / 60 / 55
- **Portée** : 1200
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 100% bonus AD
- Valeurs : `BaseDamage` 60 / 95 / 130 / 165 / 200 · `NumberOfArrowsTooltip` 7 / 8 / 9 / 10 / 11 · `ADRatio` 1

### E · Hawkshot
Ashe sends her Hawk Spirit on a scouting mission anywhere on the map.

**Infobulle** : Ashe sends forth a hawk to grant vision for 5 seconds anywhere on the map. It also reveals the area around it as it flies.

This Ability has 2 charges ({{ chargecooldown }} second recharge).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- `ChargeCooldown` = ProductOfSubParts
- Valeurs : `BaseCooldown` 90 / 80 / 70 / 60 / 50 · `VisionDuration` 5

### R · Enchanted Crystal Arrow
Ashe fires a missile of ice in a straight line. If the arrow collides with an enemy Champion, it deals damage and stuns the Champion, stunning for longer the farther arrow has traveled. In addition, surrounding enemy units take damage and are slowed.

**Infobulle** : Ashe launches a crystal arrow of ice that Stuns the first champion hit and deals {{ rmaindamage }} magic damage. The Stun duration increases with distance travelled, up to {{ maxstunduration }} seconds. Surrounding enemies are Slowed by Frost Shot.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- `RMainDamage` = 200 / 400 / 600 + 120% AP
- Valeurs : `RBaseDamage` 200 / 400 / 600 · `MinStunDuration` 1 · `MaxStunDuration` 3.5 · `SlowRadius` 400 · `AoECoefficient` 1 · `APRatio` 1.2

## Builds observés (haut niveau)
Source : 132 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 132 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hexoptics C44]] | 80 | 61% | 50% |
| 1er objet : [[Kraken Slayer]] | 23 | 17% | 56% |
| 1er objet : [[Yun Tal Wildarrows]] | 23 | 17% | 44% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Phantom Dancer]] | 23 | 17% | 61% |
| Core : [[Hexoptics C44]] → [[Mortal Reminder]] → [[Phantom Dancer]] | 10 | 8% | 70% |
| Core : [[Hexoptics C44]] → [[Lord Dominik's Regards]] → [[Phantom Dancer]] | 7 | 5% | 71% |
| Bottes : [[Berserker's Greaves]] | 111 | 84% | 49% |
| Bottes : [[Plated Steelcaps]] | 6 | 4% | 17% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 60% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 66 | 50% | 47% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 46 | 35% | 50% |
| Sorts : Flash + Barrier | 63 | 48% | 48% |
| Sorts : Flash + Ghost | 40 | 30% | 52% |
| Compétences : W>Q>E (WQEWWRWQWQRQ) | 120 | 91% | 49% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEERE) | 11 | 8% | 55% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Approach Velocity]] · Attack Speed, Adaptive Force, Health | 34 | 26% | 59% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Approach Velocity]] · [[Biscuit Delivery]] · Attack Speed, Adaptive Force, Health | 30 | 23% | 50% |

**Objets les plus achetés** : [[Phantom Dancer]] 73% (55% V) · [[Hexoptics C44]] 67% (55% V) · [[Infinity Edge]] 46% (55% V) · [[Lord Dominik's Regards]] 23% (60% V) · [[Yun Tal Wildarrows]] 19% (48% V) · [[Kraken Slayer]] 18% (58% V) · [[Mortal Reminder]] 17% (50% V) · [[Runaan's Hurricane]] 14% (22% V) · [[Guardian Angel]] 5% (71% V) · [[Stormrazor]] 4% (60% V) · [[Bloodthirster]] 4% (40% V) · [[Mercurial Scimitar]] 3% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Runaan's Hurricane]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 14% V, ×3.7 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 71% V, ×1.6 plus souvent
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 70% V, ×1.6 plus souvent
- [[Mortal Reminder]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 50% V, ×1.5 plus souvent
- [[Mortal Reminder]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 46% V, ×1.5 plus souvent
- [[Yun Tal Wildarrows]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 46% V, ×1.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Kai'Sa]] 73% (15) · [[Ezreal]] 50% (14) · [[Jhin]] 46% (11) · [[Tristana]] 40% (10) · [[Lucian]] 40% (10) · [[Caitlyn]] 57% (7) · [[Kalista]] 83% (6) · [[Yunara]] 33% (6) · [[Draven]] 20% (5) · [[Jinx]] 40% (5)

## Conseils
**Avec :**
- Try to fire Enchanted Crystal Arrow in the same direction enemies are moving, so it is more likely to hit.
- Volley arrows are blocked by the first enemy they hit, so keep your distance to avoid having them all absorbed by enemy frontliners.
- Hawkshot reveals units in brush. If a team fight is occuring in the jungle it can give you a significant advantage.

**Contre :**
- Ashe has very few defensive options, and she's a good target to gank.
- Be wary of moving around the map alone if Ashe has not recently cast her Enchanted Crystal Arrow.
