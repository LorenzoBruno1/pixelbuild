---
type: champion
id: Kennen
key: 85
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Energy
attack: 6
defense: 4
magic: 7
difficulty: 4
---
# Kennen, the Heart of the Tempest

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1204 apparitions : **87% de dégâts magiques**, soins 162/min, contrôle 0.9 s/min, encaisse 1330/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 98 |
| Régén PV | 5.5 | 0.65 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 29 | 4.95 |
| RM | 30 | 1.3 |
| AD | 48 | 0 |
| Vitesse d'attaque | 0.625 | 3.4% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Mark of the Storm
Kennen stuns enemies he hits 3 times with his abilities.

- **Portée** : 0
- Valeurs : `EnergyRestore` 25 · `StunDuration` 1.25 · `ReducedStunDuration` 0.5 · `MarkDuration` 6 · `DiminishingReturnDuration` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Thundering Shuriken
Kennen throws a fast moving shuriken towards a location, causing damage and adding a Mark of the Storm to any opponent that it hits.

**Infobulle** : Kennen throws a shuriken, dealing {{ totaldamage }} magic damage to the first enemy hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.25 / 5.5 / 4.75 / 4 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 950
- `TotalDamage` = 75 / 125 / 175 / 225 / 275 + 75% AP
- Valeurs : `BaseDamage` 75 / 125 / 175 / 225 / 275

### W · Electrical Surge
Kennen passively deals extra damage and adds a Mark of the Storm to his target every few attacks, and he can activate this ability to damage and add another Mark of the Storm to targets who are already marked.

**Infobulle** : Passive: Every 5th Attack deals an additional {{ totaldamagepassive }} magic damage %i:OnHit% On-Hit.

Active: Kennen sends out a blast of electricity, dealing {{ totaldamageactive }} magic damage to nearby enemies affected by Mark of the Storm.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11.2 / 9.5 / 7.75 / 6 s
- **Coût** : 40
- **Portée** : 725
- `TotalDamagePassive` = 35 / 45 / 55 / 65 / 75 + 35% AP + StatBySubPart
- `TotalDamageActive` = 70 / 95 / 120 / 145 / 170 + 80% AP
- Valeurs : `bADRatio` 0.8 / 0.9 / 1 / 1.1 / 1.2 · `BaseOnHitDamage` 35 / 45 / 55 / 65 / 75 · `BaseDamageActive` 70 / 95 / 120 / 145 / 170 · `APRatioActive` 0.8

### E · Lightning Rush
Kennen morphs into a lightning form, enabling him to pass through units and apply a Mark of the Storm. Kennen gains Move Speed when entering this form, and attack speed when leaving it.

**Infobulle** : Kennen turns into a ball of lightning, gaining {{ movementspeed*100 }}% Move Speed, dealing {{ totaldamage }} magic damage to enemies he passes through, and becoming Ghosted for {{ durationasball }} seconds. If Kennen damages at least one enemy, he gains {{ energyrefund }} Energy. 

After this ability ends, Kennen gains {{ totalas*100 }}% Attack Speed for {{ durationafterball }} seconds. Critical Strikes extend this duration by {{ critdurationbonus }} second(s). Kennen can Recast to end this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80
- **Portée** : 170
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `EnergyRefund` 40 · `MovementSpeed` 1 · `DurationAsBall` 2 · `TotalAS` 0.5 / 0.6 / 0.7 / 0.8 / 0.9 · `DurationAfterBall` 4 · `DamageToMinions` 0.65 · `DamageRadius` 200 · `linger` 0.15 · `CritDurationBonus` 1

### R · Slicing Maelstrom
Kennen summons a storm that strikes at nearby enemy champions for magical damage.

**Infobulle** : Kennen unleashes a magical storm, dealing {{ pertickdamagecalculated }} magic damage to all nearby enemies every {{ kennenrtickrate }} seconds, and gaining {{ kennenrdefenses }} Armor and {{ kennenrdefenses }} Magic Resist for {{ kennenrduration }} seconds. Successive hits deal {{ damageamp*100 }}% increased damage for each hit the enemy has already suffered.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 550
- `PerTickDamageCalculated` = 40 / 80 / 120 + 25% AP
- Valeurs : `BaseDamage` 40 / 80 / 120 · `APRatio` 0.25 · `DamageAmp` 0.1 · `KennenRTickRate` 0.5 · `KennenRDefenses` 25 / 50 / 75 · `KennenRDuration` 3

## Builds observés (haut niveau)
Source : 1030 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Kennen Top]] : 884 parties · 52% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Kennen Mid]] : 96 parties · 49% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Kennen Support]] : 39 parties · 41% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Kennen ADC]] : 11 parties · 55% de victoires · 1er objet [[Hextech Rocketbelt]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You can stun your opponents by inflicting 3 Marks of the Storm upon them.
- Lightning Rush can be used to initiate fights with its Energy return component, allowing him to use other abilities afterward.
- You can land an initial Mark of the Storm debuff on an opponent with Thundering Shuriken, and then add to it with Electrical Surge.

**Contre :**
- Consider playing a bit more cautiously around Kennen when you have a Mark of the Storm debuff. If he hits you with 3 Marks of the Storm, you will get stunned.
- Kennen is flimsy by nature - turn and attack him if he gets careless with Lightning Rush.
