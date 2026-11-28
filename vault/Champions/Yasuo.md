---
type: champion
id: Yasuo
key: 157
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Flow
attack: 8
defense: 4
magic: 4
difficulty: 10
---
# Yasuo, the Unforgiven

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 8355 apparitions : **9% de dégâts magiques**, soins 236/min, contrôle 0.8 s/min, encaisse 2024/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 110 |
| Régén PV | 6.5 | 0.9 |
| Flow | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.6 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.697 | 3.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Way of the Wanderer
Yasuo's Critical Strike Chance is increased. Additionally, Yasuo builds toward a shield whenever he is moving. The shield triggers when he takes damage from a champion or monster.

- **Portée** : 0
- `ShieldValue` = 125→600 (niv. 1→18)
- `{74ce5438}` = ByCharLevelBreakpoints
- `CurrentCritDamage` = 100% stat9
- Valeurs : `YasuoCritToAD` 50 · `CritChanceMultiplier` 1 · `CritDamageMod` 0.95

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Steel Tempest
Thrusts forward, damaging all enemies in a line.

On hit, grants a stack of Gathering Storm for a few seconds. At 2 stacks, Steel Tempest fires a whirlwind that knocks Airborne.

Steel Tempest is treated as a basic attack and scales with all the same things.

**Infobulle** : Yasuo thrusts, dealing {{ totaldamage }} physical damage. If he hits, he gains a stack for {{ gatheringstormduration }} seconds. While he has 2 stacks, his next use of this Ability fires a whirlwind from range, dealing the same damage and Knocking Up for {{ knockupdurationtooltiponly }} second.

If used while dashing, this Ability strikes in a circle rather than a stab.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 475
- `TotalDamage` = 20 / 45 / 70 / 95 / 120 + 100% AD
- `TotalDamageCrit` = 20 / 45 / 70 / 95 / 120 + StatBySubPart
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `StabRange` 450 · `TornadoRange` 1100 · `Cooldown` 4 · `StabWidth` 80 · `SpinWidth` 260 · `GatheringStormDuration` 6 · `KnockUpDurationTOOLTIPONLY` 1 · `ADRatio` 1

### W · Wind Wall
Creates a moving wall that blocks all enemy projectiles for 4 seconds.

**Infobulle** : Yasuo creates a drifting wall of wind that blocks all enemy projectiles for 4 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 25 / 23 / 21 / 19 / 17 s
- **Portée** : 400
- Valeurs : `WallLife` 4 · `Width` 320 / 390 / 460 / 530 / 600 · `TravelRange` 450 · `BubbleRadius` 300 · `Thickness` 100

### E · Sweeping Blade
Dashes through target enemy, dealing magic damage. Each cast increases subsequent dash's damage, up to a max amount.

Cannot be re-cast on the same enemy for a few seconds.

If Steel Tempest is cast while dashing, it will strike as a circle.

**Infobulle** : Yasuo dashes through a target, dealing {{ totaldamage }} magic damage. Each use of this Ability grants {{ bonusdamageperstack }} bonus damage to subsequent uses for {{ stackduration }} seconds, stacking up to {{ maxstacks }} times.

This Ability has a {{ pertargetcooldown }} second per-target Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 / 0.4 / 0.3 / 0.2 / 0.1 s
- **Portée** : 475
- `TotalDamage` = 70 / 85 / 100 / 115 / 130 + 20% bonus AD + 60% AP
- Valeurs : `MaxStacks` 4 · `StackDuration` 5 · `BaseDamage` 70 / 85 / 100 / 115 / 130 · `APRatio` 0.6 · `ADRatio` 0.2 · `PerTargetCooldown` 10 / 9 / 8 / 7 / 6 · `BaseDashSpeed` 750

### R · Last Breath
Blinks to an Airborne enemy champion, dealing physical damage and holding all Airborne enemies in the area in the air. Grants maximum Flow but resets all stacks of Gathering Storm.

For a moderate time afterwards, Yasuo's critical strikes gain significant Bonus Armor Penetration.

**Infobulle** : Yasuo teleports to an Airborne enemy champion, dealing {{ damage }} physical damage and holding all nearby Airborne enemies up for an additional {{ rknockupduration }} second. Yasuo also gains maximum Flow, but loses all Steel Tempest stacks.

Afterwards, Yasuo's critical strikes ignore {{ rpercentarmorpen }}% bonus Armor for {{ rbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 70 / 50 / 30 s
- **Portée** : 1400
- `Damage` = 200 / 350 / 500 + 150% bonus AD
- Valeurs : `RBaseDamage` 200 / 350 / 500 · `RPercentArmorPen` 60 · `RBuffDuration` 15 · `RKnockupDuration` 1 · `RRadius` 400 · `RCastSearchRadius` 1100

## Builds observés (haut niveau)
Source : 5181 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Yasuo Mid]] : 3092 parties · 51% de victoires · 1er objet [[Immortal Shieldbow]]
- [[Yasuo Top]] : 1376 parties · 50% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Yasuo ADC]] : 637 parties · 53% de victoires · 1er objet [[Immortal Shieldbow]]
- [[Yasuo Support]] : 48 parties · 48% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Yasuo Jungle]] : 28 parties · 29% de victoires · 1er objet [[Kraken Slayer]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Dash through a minion to have Sweeping Blade available to chase your opponent should they flee; Dash directly to your opponent to preserve a minion as your escape route.
- At level 18, Yasuo's Steel Tempest reaches its Attack Speed cap with 55% Attack Speed from items.
- Last Breath can be cast on any target that is knocked Airborne, even by one of your allies.

**Contre :**
- Steel Tempest is very narrow. Dodge laterally if possible. 
- When Yasuo lands two Steel Tempests in a row, his next will fire a tornado. Watch and listen for the associated sound to prepare to dodge.
- Yasuo is at his weakest just after he has launched a whirlwind. Engage at that point.
- Yasuo's shield from Resolve lasts only 2 seconds. Dealing damage to him will trigger it. Wait it out, then engage.
