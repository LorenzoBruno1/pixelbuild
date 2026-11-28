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

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3227 apparitions : **97% de dégâts magiques**, soins 70/min, contrôle 1.9 s/min, encaisse 1188/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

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
Source : 2044 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Malzahar Mid]] : 1717 parties · 51% de victoires · 1er objet [[Blackfire Torch]]
- [[Malzahar Top]] : 193 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Malzahar ADC]] : 70 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Malzahar Support]] : 64 parties · 50% de victoires · 1er objet [[Blackfire Torch]]

## Conseils
**Avec :**
- Wait to cast Void Swarm until there are nearby enemies for the Voidling to attack or kill.
- Use Call of the Void and Nether Grasp to renew the duration of Malefic Visions on enemies.
- Avoiding damage in lane maximizes the uptime on Void Shift, increasing Malzahar's safety dramatically.

**Contre :**
- When Malzahar hits a spell on enemies affected by Malefic Visions, the Visions are refreshed.
- Avoid minion waves that have been affected by Malefic Visions. You never know when they may die and pass the Visions onto you.
- Malzahar is especially dangerous when he has built up his Void Swarm.
