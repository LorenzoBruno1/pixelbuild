---
type: champion
id: Zilean
key: 26
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 5
magic: 8
difficulty: 6
---
# Zilean, the Chronokeeper

Classes : [[Classe Support]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 262 apparitions : **85% de dégâts magiques**, soins 402/min, contrôle 1.0 s/min, encaisse 1160/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 574 | 96 |
| Régén PV | 5.5 | 0.5 |
| Mana | 452 | 50 |
| Régén ressource | 11.35 | 0.8 |
| Armure | 24 | 5 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.658 | 2.13% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Time In A Bottle
Zilean stores time as Experience and can grant it to his allies. When he has enough Experience to finish an ally's level up, he can right-click them to impart it. Zilean receives as much Experience as he gives.

- **Portée** : 825
- `{e359ec0d}` = ByCharLevelBreakpoints
- `TotalXP` = BuffCounterByCoefficient
- Valeurs : `PassiveCooldown` 120 · `GamemodeInteger` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Time Bomb
Tosses a bomb to target area that sticks to units that come near it (prioritizes Champions). It detonates after 3 seconds, dealing area of effect damage. If a Time Bomb is detonated early by another Time Bomb, it also stuns enemies.

**Infobulle** : Zilean tosses a time-delayed bomb that sticks to the first unit which comes within a small area around it. After {{ fuseduration }} seconds it detonates, dealing {{ totaldamage }} magic damage.

Placing a second bomb on a unit that already has one detonates the first bomb immediately and Stuns enemies in the blast for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 900
- `TotalDamage` = 75 / 115 / 165 / 230 / 300 + 90% AP
- Valeurs : `BombBaseDamage` 75 / 115 / 165 / 230 / 300 · `APRatio` 0.9 · `StunDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `FuseDuration` 3

### W · Rewind
Zilean can prepare himself for future confrontations, reducing the cooldowns of his other basic abilities.

**Infobulle** : Zilean turns time, reducing his other basic Ability Cooldowns by {{ cooldownreduction }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- **Coût** : 35
- **Portée** : 600
- Valeurs : `CooldownReduction` 10 · `ManaCost` 35

### E · Time Warp
Zilean bends time around any unit, decreasing an enemy's Move Speed or increasing an ally's Move Speed for a short time.

**Infobulle** : Zilean Slows an enemy champion by {{ speedamount }}% or grants an allied champion {{ speedamount }}% Move Speed for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 50
- **Portée** : 550
- Valeurs : `Duration` 2.5 · `SpeedAmount` 40 / 55 / 70 / 85 / 99

### R · Chronoshift
Zilean places a protective time rune on an allied champion, teleporting the champion back in time if they take lethal damage.

**Infobulle** : Zilean grants a protective time rune to an allied champion for {{ rduration }} seconds. If the target would die, the rune rewinds their timeline, putting them into Stasis for {{ revivestateduration }} seconds, then reviving them and restoring {{ rtotalheal }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Coût** : 125 / 150 / 175
- **Portée** : 900
- `RTotalHeal` = 600 / 850 / 1100 + 200% AP
- Valeurs : `RBaseHeal` 600 / 850 / 1100 · `RDuration` 5 · `APRatio` 2 · `ReviveStateDuration` 3

## Builds observés (haut niveau)
Source : 137 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zilean Support]] : 95 parties · 41% de victoires · 1er objet [[Shurelya's Battlesong]]
- [[Zilean Mid]] : 24 parties · 38% de victoires · 1er objet [[Archangel's Staff]] ⚠️ petit échantillon
- [[Zilean Top]] : 18 parties · 72% de victoires · 1er objet [[Archangel's Staff]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You can combine the use of Time Bomb and Rewind to place two Time Bombs on a target quickly. Placing the second bomb will detonate the first and stun all nearby enemies.
- Time Warp is an effective way to enable allies to finish off enemies, or escape from a losing battle.
- Chronoshift is a powerful deterrent to attacking your carries, but casting Chronoshift too early in a fight can cause the enemy to switch targets too soon, making it less effective.

**Contre :**
- If you're able to match Zilean's speed, it can sometimes be beneficial to wait until his ultimate has faded before landing the killing blow.
- Zilean is fragile if a team focuses on him, but otherwise he's very difficult to kill. Commit to killing him as a team.
