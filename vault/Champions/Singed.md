---
type: champion
id: Singed
key: 27
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 7
difficulty: 5
---
# Singed, the Mad Chemist

Classes : [[Tank]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 205 apparitions : **95% de dégâts magiques**, soins 194/min, contrôle 1.3 s/min, encaisse 2004/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 96 |
| Régén PV | 9.5 | 0.55 |
| Mana | 330 | 45 |
| Régén ressource | 7.5 | 0.55 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.7 | 1.9% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Noxious Slipstream
Singed drafts off nearby champions, gaining a burst of Move Speed when passing them.

- **Portée** : 225
- Valeurs : `MSPercent` 0.25 · `MSDuration` 2 · `PerTargetCD` 8 · `TriggerArea` 225

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Poison Trail
Leaves a trail of poison behind Singed, dealing damage to enemies caught in the path.

**Infobulle** : Toggle: Singed lays a poisonous trail that deals {{ damagepersecond }} magic damage per second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 13
- **Portée** : 20
- `DamagePerSecond` = 20 / 30 / 40 / 50 / 60 + 42.5% AP
- Valeurs : `BaseDamagePerSecond` 20 / 30 / 40 / 50 / 60 · `APRatioPerSecond` 0.425 · `ToggleCooldown` 1 · `CloudDuration` 3.25 · `PoisonDuration` 2 · `TicksPerSecond` 4 · `MaxLingerTicks` 8

### W · Mega Adhesive
Throws a vial of mega adhesive on the ground, slowing and grounding enemies who walk on it.

**Infobulle** : Singed hurls a cask of sticky liquid, Grounding and Slowing enemies in the area by {{ slowpercent }}% for {{ wduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16 / 15 / 14 / 13 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 1000
- Valeurs : `SlowPercent` 50 / 55 / 60 / 65 / 70 · `WDuration` 3 · `WRadius` 265 · `DelayExecute` 0.375

### E · Fling
Damages target enemy unit and flings them into the air behind Singed. If the target Singed flings lands in his Mega Adhesive, they are also rooted.

**Infobulle** : Singed flings an enemy over his shoulder, dealing {{ basedamage }} plus {{ maxhpdamage }}% max Health magic damage.

If Singed flings a target into his Mega Adhesive, they are Rooted for {{ rootduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 125
- `BaseDamage` = 50 / 60 / 70 / 80 / 90 + 55% AP
- Valeurs : `BaseDamageValue` 50 / 60 / 70 / 80 / 90 · `RootDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `MaxHPDamage` 6 / 6.5 / 7 / 7.5 / 8 · `FlingDistance` 420 · `NonChampionDamageCap` 300

### R · Insanity Potion
Singed drinks a potent brew of chemicals, granting him increased combat stats, and making his Poison Trail apply Grievous Wounds.

**Infobulle** : Singed drinks a potent brew of chemicals, granting him {{ statamount }} Ability Power, Armor, Magic Resist, Move Speed, Health Regen, and Mana Regen for {{ duration }} seconds. During this effect, Singed's Poison Trail also applies {{ grievousamount*100 }}% Grievous Wounds for {{ grievousduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 s
- **Coût** : 100
- **Portée** : 20
- Valeurs : `StatAmount` 25 / 55 / 85 · `Duration` 25 · `GrievousAmount` 0.4 · `GrievousDuration` 1

## Builds observés (haut niveau)
Source : 121 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 110 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 57 | 52% | 53% |
| 1er objet : [[Rylai's Crystal Scepter]] | 36 | 33% | 58% |
| 1er objet : [[Hextech Rocketbelt]] | 3 | 3% | 67% |
| Core : [[Liandry's Torment]] → [[Protoplasm Harness]] → [[Rylai's Crystal Scepter]] | 9 | 8% | 67% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Randuin's Omen]] | 5 | 4% | 20% |
| Core : [[Rylai's Crystal Scepter]] → [[Protoplasm Harness]] → [[Liandry's Torment]] | 5 | 4% | 80% |
| Bottes : [[Boots of Swiftness]] | 60 | 55% | 48% |
| Bottes : [[Plated Steelcaps]] | 30 | 27% | 57% |
| Bottes : [[Mercury's Treads]] | 14 | 13% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 51 | 46% | 53% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 32% | 54% |
| Sorts : Flash + Ghost | 53 | 48% | 53% |
| Sorts : Flash + Ignite | 36 | 33% | 50% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRWW) | 100 | 91% | 53% |
| Compétences : Q>W>E (QEQWQRQWQWRWWEER) | 8 | 7% | 75% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Last Stand]] · [[Triumph]] · Adaptive Force, Adaptive Force, Health | 9 | 8% | 67% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Cash Back]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 8 | 7% | 50% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 70% (56% V) · [[Liandry's Torment]] 68% (53% V) · [[Protoplasm Harness]] 29% (62% V) · [[Dead Man's Plate]] 13% (50% V) · [[Jak'Sho, The Protean]] 9% (70% V) · [[Bloodletter's Curse]] 7% (50% V) · [[Randuin's Omen]] 6% (43% V) · [[Zeke's Convergence]] 6% (57% V) · [[Riftmaker]] 6% (67% V) · [[Hextech Rocketbelt]] 6% (67% V) · [[Zhonya's Hourglass]] 6% (100% V) · [[Kaenic Rookern]] 4% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Dead Man's Plate]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 55% V, ×3.4 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 70% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 21 parties, 62% V
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 50% V
- [[Boots of Swiftness]] si ≥ 2 healers ennemis : Anti-heal, 29 parties, 55% V

**Face à (même poste)** : [[Ambessa]] 62% (8) · [[Camille]] 67% (6) · [[Kayle]] 67% (6) · [[Fiora]] 40% (5) · [[Darius]] 40% (5) · [[Irelia]] 25% (4) · [[Rumble]] 25% (4) · [[Garen]] 25% (4) · [[K'Sante]] 75% (4) · [[Nasus]] 33% (3)

### Mid : 11 parties · 73% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Liandry's Torment]] | 8 | 73% | 75% |
| 1er objet : [[Protoplasm Harness]] | 1 | 9% | 0% |
| 1er objet : [[Rylai's Crystal Scepter]] | 1 | 9% | 100% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Dead Man's Plate]] | 1 | 9% | 0% |
| Core : [[Liandry's Torment]] → [[Protoplasm Harness]] → [[Riftmaker]] | 1 | 9% | 100% |
| Core : [[Liandry's Torment]] → [[Protoplasm Harness]] → [[Rylai's Crystal Scepter]] | 1 | 9% | 100% |
| Bottes : [[Boots of Swiftness]] | 8 | 73% | 75% |
| Bottes : [[Mercury's Treads]] | 2 | 18% | 50% |
| Bottes : [[Plated Steelcaps]] | 1 | 9% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 46% | 60% |
| Départ : [[Dark Seal]] + [[Refillable Potion]] | 2 | 18% | 50% |
| Sorts : Flash + Ghost | 5 | 46% | 80% |
| Sorts : Flash + Ignite | 4 | 36% | 75% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 11 | 100% | 73% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Triumph]] · [[Last Stand]] · Adaptive Force, Adaptive Force, Health | 2 | 18% | 50% |
| Runes : [[Deathfire Touch]] · [[Nimbus Cloak]] · [[Celerity]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 1 | 9% | 100% |

**Objets les plus achetés** : [[Liandry's Torment]] 82% (78% V) · [[Rylai's Crystal Scepter]] 55% (83% V) · [[Protoplasm Harness]] 46% (80% V) · [[Dead Man's Plate]] 36% (75% V) · [[Riftmaker]] 18% (100% V) · [[Randuin's Omen]] 9% (0% V) · [[Hextech Rocketbelt]] 9% (100% V) · [[Zhonya's Hourglass]] 9% (100% V)

## Conseils
**Avec :**
- Poison Trail is very effective at farming and harassing, allowing Singed to dominate the flow of whatever lane he's in.
- Use Insanity Potion to trick your opponents into chasing you through your Poison Trail.
- Flinging enemies into your tower can deal heavy amounts of damage to them.

**Contre :**
- Keep your distance to avoid being Flung back into Singed's allies.
- Singed needs to run close to your team to be effective. Try to take advantage of this by using crowd control effects on him while attacking his allies.
- Be careful when chasing Singed. He's very difficult to bring down, and can leave his Poison Trail to damage you in your pursuit.
