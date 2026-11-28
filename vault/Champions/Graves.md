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

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4511 apparitions : **4% de dégâts magiques**, soins 299/min, contrôle 0.7 s/min, encaisse 1523/min.
Profils : [[Profil AD]]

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
Source : 2781 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Graves Jungle]] : 2717 parties · 49% de victoires · 1er objet [[Hubris]]
- [[Graves Top]] : 46 parties · 50% de victoires · 1er objet [[Essence Reaver]]
- [[Graves Mid]] : 18 parties · 56% de victoires · 1er objet [[The Collector]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Smoke Screen can be used both to escape and to set up a kill.
- Using Quickdraw to get into range and delivering a point blank Buckshot can do lots of damage.

**Contre :**
- Graves deals mostly physical damage so Armor is an effective counter.
- Leaving the Smoke Screen's area of effect removes the harmful effect immediately.
