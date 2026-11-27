---
type: champion
id: Malzahar
key: 90
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 2
magic: 9
difficulty: 6
---
# Malzahar, the Prophet of the Void

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 169 apparitions : **97% de dégâts magiques**, soins 62/min, contrôle 2.0 s/min, encaisse 1163/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 101 |
| Régén PV | 6 | 0.6 |
| Mana | 375 | 28 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 1.5% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Void Shift
When he hasn't recently taken damage or been crowd controlled, Malzahar gains massive damage reduction and crowd control immunity, lingering for a short period after taking damage.

- **Portée** : 0
- `ShieldCooldown` = ByCharLevelBreakpoints
- Valeurs : `DRPercent` 90 · `LingerDuration` 0.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Call of the Void
Malzahar opens up two portals to the Void. After a short delay, they fire projectiles that deal Magic Damage and silence enemy champions.

**Infobulle** : Malzahar opens two portals to the Void that fire projectiles inward, dealing {{ totaldamagetooltip }} magic damage and Silencing for {{ silenceduration }} second(s).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 900
- `TotalDamageTooltip` = 70 / 105 / 140 / 175 / 210 + 55% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SilenceDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `DelayPostCast` 0.4

### W · Void Swarm
Malzahar summons Voidlings to attack nearby enemies.

**Infobulle** : Passive: Malzahar's other Abilities give him a stack when cast (max {{ stackcap }}).

Active: Malzahar summons a Voidling plus an additional Voidling per stack. Voidlings last {{ voidlingduration }} seconds and deal {{ voidlingbonusdamagetooltip }} magic damage each hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 150
- `{c2505620}` = 5→64.5 (niv. 1→18)
- `VoidlingBonusDamageTooltip` = 12 / 14 / 16 / 18 / 20 + 5→64.5 (niv. 1→18) + 40% bonus AD + 20% AP
- Valeurs : `VoidlingDuration` 8 / 8 / 9 / 9 / 10 · `VoidlingBaseDamage` 12 / 14 / 16 / 18 / 20 · `LaneMinionMod` 3 · `EpicMonsterMod` 0.5 · `StackCap` 2 · `ADRatio` 0.4 · `SummonDelay` 0.5 · `APRatio` 0.2 · `StackDuration` 25000 · `MaxStacks` 2

### E · Malefic Visions
Malzahar infects his target's mind with cruel visions of their demise, dealing damage over time. Using Malzahar's other spells on the target will refresh the visions.

If the target dies while afflicted by the visions, they pass on to a nearby enemy unit and Malzahar gains Mana. Malzahar's Voidlings are attracted to affected units.

**Infobulle** : Malzahar inflicts terrible visions, dealing {{ totaldamage }} magic damage over {{ duration }} seconds. Applying Call of the Void or Nether Grasp to the victim during this time refreshes the visions.

If the victim dies, Malzahar gains {{ manarestore }} Mana and the visions spread to the nearest enemy.

Malefic Visions executes minions below {{ minionexecutethreshold }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 650
- `TotalDamage` = 80 / 115 / 150 / 185 / 220 + 80% AP
- `ManaRestore` = AbilityResourceByCoefficient
- `MinionExecuteThreshold` = ByCharLevelBreakpoints
- Valeurs : `BaseDamage` 80 / 115 / 150 / 185 / 220 · `SecondsPerTick` 0.25 · `Duration` 4

### R · Nether Grasp
Malzahar channels the essence of the Void to suppress an enemy champion over a zone of damaging negative energy.

**Infobulle** : Malzahar Suppresses an enemy champion and deals {{ totaldamagetooltip }} magic damage over {{ ccduration }} seconds. A zone of negative energy is created around his target dealing {{ zonedamagetooltip }} max Health magic damage over {{ poolduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 110 / 80 s
- **Coût** : 100
- **Portée** : 700
- `ZoneDamageTooltip` = 2 / 3 / 4 + 0.5% AP
- `TotalDamageTooltip` = 125 / 200 / 275 + 80% AP
- Valeurs : `BeamDamage` 125 / 200 / 275 · `BeamAPRatio` 0.8 · `BeamDamageTicks` 10 · `SuppressDuration` 2.5 · `NeutralMonsterDamageCap` 120 · `ZoneDuration` 5 · `MaxHealthDamage` 2 / 3 / 4 · `MaxHealthRatio` 0.005 · `BeamTetherRange` 1250 · `PoolDuration` 5 · `CCDuration` 2.5

## Builds observés (haut niveau)
Source : 93 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 93 parties · 41% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 69 | 74% | 44% |
| 1er objet : [[Malignance]] | 16 | 17% | 44% |
| 1er objet : [[Rylai's Crystal Scepter]] | 3 | 3% | 0% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 29 | 31% | 59% |
| Core : [[Malignance]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 6 | 6% | 50% |
| Core : [[Blackfire Torch]] → [[Shadowflame]] → [[Liandry's Torment]] | 4 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 47 | 50% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 36 | 39% | 42% |
| Bottes : [[Mercury's Treads]] | 6 | 6% | 33% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 44 | 47% | 46% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 39 | 42% | 44% |
| Sorts : Flash + Teleport | 80 | 86% | 41% |
| Sorts : Flash + Ignite | 7 | 8% | 29% |
| Compétences : E>Q>W (EWQEEREQEQRQQWW) | 87 | 94% | 42% |
| Compétences : E>W>Q (EWQEEREWEWRWWQQ) | 5 | 5% | 20% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 7 | 8% | 43% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 6% | 67% |

**Objets les plus achetés** : [[Blackfire Torch]] 81% (43% V) · [[Rylai's Crystal Scepter]] 61% (51% V) · [[Liandry's Torment]] 58% (48% V) · [[Zhonya's Hourglass]] 17% (31% V) · [[Malignance]] 17% (44% V) · [[Shadowflame]] 11% (40% V) · [[Rabadon's Deathcap]] 8% (57% V) · [[Archangel's Staff]] 6% (33% V) · [[Void Staff]] 5% (60% V) · [[Stormsurge]] 5% (40% V) · [[Hextech Rocketbelt]] 4% (50% V) · [[Bloodletter's Curse]] 3% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 33% V, ×1.8 plus souvent
- [[Malignance]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 40% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Twisted Fate]] 43% (7) · [[LeBlanc]] 50% (6) · [[Zed]] 33% (6) · [[Yone]] 80% (5) · [[Vladimir]] 40% (5) · [[Lissandra]] 40% (5) · [[Akali]] 50% (4) · [[Fizz]] 100% (3) · [[Xerath]] 0% (3) · [[Kog'Maw]] 0% (3)

## Conseils
**Avec :**
- Wait to cast Void Swarm until there are nearby enemies for the Voidling to attack or kill.
- Use Call of the Void and Nether Grasp to renew the duration of Malefic Visions on enemies.
- Avoiding damage in lane maximizes the uptime on Void Shift, increasing Malzahar's safety dramatically.

**Contre :**
- When Malzahar hits a spell on enemies affected by Malefic Visions, the Visions are refreshed.
- Avoid minion waves that have been affected by Malefic Visions. You never know when they may die and pass the Visions onto you.
- Malzahar is especially dangerous when he has built up his Void Swarm.
