---
type: champion
id: Lucian
key: 236
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Lucian, the Purifier

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 512 apparitions : **10% de dégâts magiques**, soins 190/min, contrôle 0.1 s/min, encaisse 1243/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 641 | 100 |
| Régén PV | 3.75 | 0.65 |
| Mana | 320 | 43 |
| Régén ressource | 7 | 0.8 |
| Armure | 28 | 4.2 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.638 | 2.5% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Lightslinger
Whenever Lucian uses an ability, his next attack becomes a double-shot. When Lucian is healed or shielded by an ally, or when a nearby enemy Champion is immobilized, his next 2 basic attacks will deal bonus magic damage.

- **Portée** : 0
- `TotalDamage` = StatBySubPart
- `MinionDamage` = 100% AD
- `PassiveTotalDamage` = 5 + 15% AD
- Valeurs : `PassiveDuration` 3.5 · `PassiveDamageBase` 5 · `OnhitPassiveDuration` 6 · `NumAuto` 2 · `MaxAutos` 4 · `CCRange` 1000

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piercing Light
Lucian shoots a bolt of piercing light through a target.

**Infobulle** : Lucian shoots a bolt of piercing light, dealing {{ totaldamage }} physical damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 48 / 56 / 64 / 72 / 80
- **Portée** : 500
- `TotalDamage` = 90 / 130 / 170 / 210 / 250 + 100% bonus AD
- Valeurs : `BaseDamage` 90 / 130 / 170 / 210 / 250 · `BonusADRatio` 1 · `Range` 1000 · `Width` 100

### W · Ardent Blaze
Lucian shoots a missile that explodes in a star shape, marking and briefly revealing enemies. Lucian gains Move Speed for attacking marked enemies.

**Infobulle** : Lucian fires a shot that explodes at the end of its range or on the first enemy hit, dealing {{ totaldamage }} magic damage, briefly revealing enemies and marking them for 6 seconds.

When Lucian or an ally damages a marked enemy, Lucian gains {{ movespeedamount }} Move Speed for 1 second. Allies triggering this effect will also grant Lucian Vigilance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 900
- `TotalDamage` = 75 / 110 / 145 / 180 / 215 + 90% AP
- Valeurs : `BaseDamage` 75 / 110 / 145 / 180 / 215 · `MoveSpeedAmount` 60 / 65 / 70 / 75 / 80 · `BuffDuration` 1 · `VisionBubbleSize` 200 · `VisionBubbleDuration` 1 · `DebuffDuration` 6 · `DebuffMarkerDuration` 1 · `ImpactRangeCheck` 700

### E · Relentless Pursuit
Lucian quickly dashes a short distance. Lightslinger attacks reduce Relentless Pursuit's cooldown.

**Infobulle** : Lucian dashes.

Cooldown is reduced by {{ cdrefundbase }} second whenever Lucian hits an enemy with Lightslinger ({{ cdrefundchampion }} seconds for champions). {{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15.5 / 15 / 14.5 / 14 s
- **Coût** : 32 / 24 / 16 / 8 / 0
- **Portée** : 445
- Valeurs : `CDRefundBase` 1 · `CDRefundChampion` 2 · `MaxDistance` 425 · `MinDistance` 200 · `DashSpeed` 1350

### R · The Culling
Lucian unleashes a torrent of shots from his weapons.

**Infobulle** : Lucian rapidly fires {{ totalnumshots }} shots in a direction for {{ duration }} seconds or until he Recasts. Each shot deals {{ damageperbullet }} physical damage to the first enemy hit.

While firing, Lucian may use Relentless Pursuit.

Total Damage: {{ totaldamage }} physical damage
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 1400
- `DamagePerBullet` = 15 / 30 / 45 + 25% AD + 15% AP
- `TotalNumShots` = SumOfSubParts
- Valeurs : `BaseDamage` 15 / 30 / 45 · `DamageADRatio` 0.25 · `DamageAPRatio` 0.15 · `CritValueMod` 1 · `PercentDamageAmpToMinions` 200 · `NumShots` 22 · `Duration` 3 · `RecastLockout` 0.75 · `RangeCheck` 1050 · `VisionBubbleRadius` 100 · `VisionBubbleDuration` 1

## Builds observés (haut niveau)
Source : 323 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 261 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 225 | 86% | 52% |
| 1er objet : [[The Collector]] | 21 | 8% | 71% |
| 1er objet : [[Kraken Slayer]] | 8 | 3% | 62% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 74 | 28% | 60% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 24 | 9% | 54% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Navori Flickerblade]] | 21 | 8% | 62% |
| Bottes : [[Gluttonous Greaves]] | 80 | 31% | 54% |
| Bottes : [[Plated Steelcaps]] | 52 | 20% | 64% |
| Bottes : [[Ionian Boots of Lucidity]] | 28 | 11% | 54% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 103 | 40% | 56% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 77 | 30% | 48% |
| Sorts : Flash + Barrier | 138 | 53% | 49% |
| Sorts : Exhaust + Flash | 98 | 38% | 57% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 175 | 67% | 51% |
| Compétences : Q>W>E (WEQQQRQWQWRWWE) | 81 | 31% | 59% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Biscuit Delivery]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 34 | 13% | 53% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 23 | 9% | 48% |

**Objets les plus achetés** : [[Essence Reaver]] 90% (52% V) · [[Navori Flickerblade]] 66% (55% V) · [[Infinity Edge]] 62% (60% V) · [[Lord Dominik's Regards]] 36% (63% V) · [[The Collector]] 11% (69% V) · [[Mortal Reminder]] 10% (63% V) · [[Black Cleaver]] 8% (59% V) · [[Guardian Angel]] 8% (65% V) · [[Maw of Malmortius]] 3% (56% V) · [[Rapid Firecannon]] 3% (78% V) · [[Bloodthirster]] 3% (62% V) · [[Kraken Slayer]] 3% (62% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[The Collector]] si ≥ 3 AD ennemis : vs physical damage, 22 parties, 68% V, ×3.0 plus souvent, **acheté en 1er**
- [[The Collector]] si ≥ 2 tanks ennemis : vs tanks, 20 parties, 80% V, ×2.2 plus souvent, **acheté en 1er**
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 14 parties, 86% V, ×1.8 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 33 parties, 61% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 34 parties, 65% V

**Face à (même poste)** : [[Kai'Sa]] 47% (32) · [[Ezreal]] 41% (27) · [[Yunara]] 39% (23) · [[Jhin]] 41% (22) · [[Corki]] 60% (15) · [[Tristana]] 75% (12) · [[Kalista]] 55% (11) · [[Zeri]] 60% (10) · [[Ashe]] 60% (10) · [[Miss Fortune]] 75% (8)

### Mid : 51 parties · 37% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 45 | 88% | 38% |
| 1er objet : [[Kraken Slayer]] | 3 | 6% | 33% |
| 1er objet : [[The Collector]] | 2 | 4% | 50% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 9 | 18% | 56% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 5 | 10% | 80% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Navori Flickerblade]] | 5 | 10% | 60% |
| Bottes : [[Mercury's Treads]] | 17 | 33% | 41% |
| Bottes : [[Berserker's Greaves]] | 10 | 20% | 30% |
| Bottes : [[Gluttonous Greaves]] | 8 | 16% | 38% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 15 | 29% | 53% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 26% | 15% |
| Sorts : Flash + Teleport | 19 | 37% | 26% |
| Sorts : Exhaust + Flash | 15 | 29% | 40% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 34 | 67% | 29% |
| Compétences : Q>W>E (QEQWQRQWQWWRWEEER) | 17 | 33% | 53% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 5 | 10% | 80% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Triple Tonic]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 4 | 8% | 25% |

**Objets les plus achetés** : [[Essence Reaver]] 90% (39% V) · [[Navori Flickerblade]] 55% (46% V) · [[Infinity Edge]] 45% (48% V) · [[Lord Dominik's Regards]] 26% (62% V) · [[Black Cleaver]] 10% (60% V) · [[Mortal Reminder]] 8% (50% V) · [[Guardian Angel]] 8% (75% V) · [[The Collector]] 6% (33% V) · [[Kraken Slayer]] 6% (33% V) · [[Bloodthirster]] 4% (50% V) · [[Rapid Firecannon]] 2% (100% V) · [[Hexoptics C44]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 67% V, ×2.3 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 40% V

**Face à (même poste)** : [[Ekko]] 0% (4) · [[Viktor]] 33% (3) · [[Locke]] 67% (3) · [[Kassadin]] 33% (3) · [[Zoe]] 33% (3)

### Top : 11 parties · 73% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Essence Reaver]] | 11 | 100% | 73% |
| Core : [[Essence Reaver]] → [[Black Cleaver]] → [[Navori Flickerblade]] | 2 | 18% | 100% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 2 | 18% | 100% |
| Core : [[Essence Reaver]] → [[Lord Dominik's Regards]] → [[Navori Flickerblade]] | 1 | 9% | 0% |
| Bottes : [[Plated Steelcaps]] | 5 | 46% | 80% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 27% | 67% |
| Bottes : [[Berserker's Greaves]] | 1 | 9% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 3 | 27% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 3 | 27% | 33% |
| Sorts : Exhaust + Flash | 6 | 55% | 100% |
| Sorts : Flash + Teleport | 4 | 36% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 6 | 55% | 50% |
| Compétences : Q>W>E (QEQWQRQWQWWRWEE) | 5 | 46% | 100% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 1 | 9% | 100% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 1 | 9% | 100% |

**Objets les plus achetés** : [[Essence Reaver]] 100% (73% V) · [[Navori Flickerblade]] 64% (71% V) · [[Infinity Edge]] 36% (100% V) · [[Black Cleaver]] 27% (100% V) · [[Lord Dominik's Regards]] 9% (0% V) · [[Guardian Angel]] 9% (100% V)

## Conseils
**Avec :**
- For optimal burst, try to combine Relentless Pursuit into Piercing Light.
- Ardent Blaze actually explodes in a star pattern. Try to line it up so the spokes hit enemy champions.
- Once you have chosen an angle for The Culling, you cannot change it. Pick your moment well!
- Because of Lightslinger, Lucian benefits more from Attack Damage than he does from Attack Speed.

**Contre :**
- Lucian has strong burst, but little sustained damage.
- Lucian cannot change the aim of The Culling. Take advantage of this by avoiding the angle of the bullets.
- Piercing Light does not give Lucian extra Attack Range. He still needs to find a target in range to line up his shot. Avoid Piercing Light by anticipating the angle Lucian will choose.
