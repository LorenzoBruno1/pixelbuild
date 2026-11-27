---
type: champion
id: Graves
key: 104
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 3
---
# Graves, the Outlaw

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 534 apparitions : **4% de dégâts magiques**, soins 303/min, contrôle 0.7 s/min, encaisse 1494/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 625 | 106 |
| Régén PV | 8 | 0.7 |
| Mana | 325 | 40 |
| Régén ressource | 8 | 0.7 |
| Armure | 33 | 4.6 |
| RM | 33 | 1.1 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.475 | 3% |
| Portée | 425 | |
| Vitesse | 340 | |

## Passif · New Destiny
Graves' shotgun has some unique properties. He must reload when he runs out of ammo. Attacks fire 4 bullets, which cannot pass through units. Non-champions struck by multiple bullets are knocked back.

- **Portée** : 0
- `SingleBulletDamage` = StatBySubPart
- `CritDamageMult` = ProductOfSubParts
- `{549cda4d}` = 100% stat9
- Valeurs : `CritDamageRatio` 0.5 · `StructureDamageReduction` 0.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · End of the Line
Graves fires an explosive shell that detonates after 1 second, or after colliding with terrain.

**Infobulle** : Graves fires a powder round dealing {{ totaldamage }} physical damage. After 1 second or after colliding with terrain, it detonates, dealing {{ totaldetonationdamage }} physical damage along the travel path again and to enemies near the blast.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11.2 / 9.5 / 7.75 / 6 s
- **Coût** : 80
- **Portée** : 925
- `TotalDamage` = 50 / 75 / 100 / 125 / 150 + 55% bonus AD
- `TotalDetonationDamage` = 80 / 125 / 170 / 215 / 260 + 45% / 60% / 75% / 90% / 105% bonus AD
- Valeurs : `BaseDamage` 50 / 75 / 100 / 125 / 150 · `FirstADRatio` 0.55 · `BaseDetonationDamage` 80 / 125 / 170 / 215 / 260 · `bADDetonationRatio` 0.45 / 0.6 / 0.75 / 0.9 / 1.05 · `TerrainCollisionDelay` 0.2

### W · Smoke Screen
Graves fires a smoke canister at the target area creating a cloud of smoke that reduces sight range. Enemies caught in the initial impact are dealt magic damage and have their Move Speed reduced briefly.

**Infobulle** : Graves creates a cloud of black smoke for 4 seconds, Slowing enemies inside by {{ slowamount }}% and blocking their vision outside the area. The initial impact deals {{ impactdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 24 / 22 / 20 / 18 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 950
- `ImpactDamage` = 60 / 110 / 160 / 210 / 260 + 60% AP
- Valeurs : `BaseDamage` 60 / 110 / 160 / 210 / 260 · `SlowAmount` 50 · `SmokeRadius` 200 · `SmokeDuration` 4 · `SlowDuration` 0.5

### E · Quickdraw
Graves dashes forward gaining an Armor and Magic Resist boost for several seconds. If Graves dashes towards an enemy champion, gain two stacks of True Grit instead. Hitting enemies with basic attacks lowers the cooldown of this skill and refreshes the resistance boost.

**Infobulle** : Graves dashes and reloads one Shell into his shotgun. He also gains a stack for {{ buffduration }} seconds (max {{ maxstacks }} stacks) or two stacks if he dashes towards an enemy champion. Stacks grant him {{ armorperstack }} Armor and {{ mrgrant }} Magic Resist. Stacks are refreshed when damaging a non-minion.

Each bullet hit from Graves' Attacks reduces this Ability's Cooldown by {{ cooldownperhit }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 40
- **Portée** : 425
- `MRGrant` = 7 / 10 / 13 / 16 / 19
- Valeurs : `ArmorPerStack` 7 / 10 / 13 / 16 / 19 · `MRGrantPercent` 0.5 · `BuffDuration` 4 · `CooldownPerHit` 0.5 · `MaxStacks` 8 · `DashSpeed` 750 · `DashMaxDistance` 375 · `DashMinDistance` 275 · `DashAngle` 60

### R · Collateral Damage
Graves fires an explosive shell dealing heavy damage to the first champion it hits. After hitting a champion or reaching the end of its range, the shell explodes dealing damage in a cone.

**Infobulle** : Graves fires an explosive cartridge, blasting himself backwards. The cartridge deals {{ damage }} physical damage to the first enemy hit. After hitting an enemy champion or reaching the end of its range, the cartridge explodes outward, dealing {{ falloffdamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- **Portée** : 1000
- `Damage` = 275 / 425 / 575 + 150% bonus AD
- `FalloffDamage` = 200 / 320 / 440 + 120% bonus AD
- Valeurs : `RBaseDamage` 275 / 425 / 575 · `RFalloffDamage` 200 / 320 / 440 · `RKnockbackDistance` 400

## Builds observés (haut niveau)
Source : 327 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 327 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 130 | 40% | 48% |
| 1er objet : [[Umbral Glaive]] | 93 | 28% | 47% |
| 1er objet : [[Hubris]] | 60 | 18% | 50% |
| Core : [[Youmuu's Ghostblade]] → [[Lord Dominik's Regards]] → [[The Collector]] | 51 | 16% | 53% |
| Core : [[Umbral Glaive]] → [[Lord Dominik's Regards]] → [[The Collector]] | 37 | 11% | 51% |
| Core : [[Hubris]] → [[Lord Dominik's Regards]] → [[The Collector]] | 31 | 10% | 55% |
| Bottes : [[Mercury's Treads]] | 107 | 33% | 50% |
| Bottes : [[Plated Steelcaps]] | 95 | 29% | 48% |
| Bottes : [[Gluttonous Greaves]] | 9 | 3% | 56% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 91 | 28% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 67 | 20% | 51% |
| Sorts : Flash + Smite | 326 | 100% | 48% |
| Sorts : Cleanse + Smite | 1 | 0% | 0% |
| Compétences : Q>E>W (EQQWQRQEQEREEWWRWW) | 322 | 98% | 48% |
| Compétences : E>Q>W (EQWQQRQEEEERQWWWRW) | 4 | 1% | 75% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 103 | 32% | 41% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 33 | 10% | 61% |

**Objets les plus achetés** : [[The Collector]] 86% (50% V) · [[Lord Dominik's Regards]] 53% (53% V) · [[Youmuu's Ghostblade]] 40% (48% V) · [[Immortal Shieldbow]] 37% (58% V) · [[Umbral Glaive]] 29% (48% V) · [[Hubris]] 18% (50% V) · [[Infinity Edge]] 18% (59% V) · [[Mortal Reminder]] 16% (50% V) · [[Guardian Angel]] 7% (64% V) · [[Sundered Sky]] 6% (43% V) · [[Black Cleaver]] 5% (50% V) · [[Serpent's Fang]] 4% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 67 parties, 52% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 62 parties, 53% V

**Face à (même poste)** : [[Lee Sin]] 48% (33) · [[Jarvan IV]] 50% (16) · [[Taliyah]] 44% (16) · [[Qiyana]] 46% (13) · [[Rammus]] 38% (13) · [[Nidalee]] 50% (12) · [[Kindred]] 55% (11) · [[Kha'Zix]] 55% (11) · [[Talon]] 80% (10) · [[Sylas]] 50% (10)

## Conseils
**Avec :**
- Smoke Screen can be used both to escape and to set up a kill.
- Using Quickdraw to get into range and delivering a point blank Buckshot can do lots of damage.

**Contre :**
- Graves deals mostly physical damage so Armor is an effective counter.
- Leaving the Smoke Screen's area of effect removes the harmful effect immediately.
