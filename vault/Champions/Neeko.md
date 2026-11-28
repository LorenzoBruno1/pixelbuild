---
type: champion
id: Neeko
key: 518
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 1
magic: 9
difficulty: 5
---
# Neeko, the Curious Chameleon

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1687 apparitions : **92% de dégâts magiques**, soins 127/min, contrôle 1.5 s/min, encaisse 1156/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 104 |
| Régén PV | 7.5 | 0.75 |
| Mana | 450 | 30 |
| Régén ressource | 7 | 0.7 |
| Armure | 21 | 5.2 |
| RM | 30 | 1.3 |
| AD | 48 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Inherent Glamour
Neeko can look like an ally champion or as other units on the map. Receiving immobilizing crowd control, casting damaging spells, damaging enemy towers as a non-champion, or your disguise taking damage equal to its healthbar breaks the disguise.

- **Portée** : 0
- Valeurs : `MagicPen` 0.2 · `MagicPenDuration` 4 · `ChargeTime` 2 · `PassiveCooldown` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blooming Burst
Neeko throws a seed dealing magic damage. The seed blooms again on hitting champions or killing units.

**Infobulle** : Neeko throws a seed that blooms to deal {{ explosiondamage }} magic damage. If it kills a unit or hits a champion or large monster, it will bloom again, dealing {{ seconddamage }} magic damage. Max 2 extra blooms.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 800
- `ExplosionDamage` = 60 / 110 / 160 / 210 / 260 + 60% AP
- `SecondDamage` = 35 / 60 / 85 / 110 / 135 + 25% AP
- Valeurs : `SlowAmount` 40 · `SlowDuration` 1 · `ZoneDamage` 60 / 110 / 160 / 210 / 260 · `SecondaryDamage` 35 / 60 / 85 / 110 / 135 · `RepeatDelay` 0.75 · `MonsterBonus` 35 / 50 / 65 / 80 / 95

### W · Shapesplitter
Neeko passively deals bonus magic damage every third attack, briefly increasing her move speed. Neeko can activate to send a clone in a direction and recast to change the direction of the clone.

**Infobulle** : Passive: Every 3rd Attack deals an additional {{ passivebonusdamagecalc }} bonus magic damage and increases Neeko's Move Speed by {{ passivehaste }}% for {{ passivehasteduration }} second.

Active: Neeko becomes invisible for {{ stealthduration }} seconds and projects a clone that lasts {{ cloneduration }} seconds. Neeko and the clone gain {{ haste }}% Move Speed for {{ hasteduration }} seconds. 

The clone can be controlled using the Move Pet Click hotkey or by Recasting this Ability.
The clone mirrors her spellcasts, emotes, and recall.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Portée** : 900
- `PassiveBonusDamageCalc` = 30 / 65 / 100 / 135 / 170 + 60% AP
- Valeurs : `CloneDuration` 3 · `StealthDuration` 0.5 · `CloneDamageTimer` 0.75 · `Haste` 20 / 25 / 30 / 35 / 40 · `HasteDuration` 3 · `PassiveDamage` 30 / 65 / 100 / 135 / 170 · `PassiveHaste` 10 / 17.5 / 25 / 32.5 / 40 · `PassiveHasteDuration` 1 · `MonsterBonus` 75 · `APRatio` 0.6

### E · Tangle-Barbs
Neeko slings a tangle that damages and roots everything it passes through. If the tangle kills an enemy or passes through a champion, it becomes larger, faster, and roots for longer.

**Infobulle** : Neeko slings a tangle that deals {{ basedamage }} magic damage and Roots for {{ minrootduration }} seconds.

The tangle becomes empowered after hitting an enemy, growing larger, moving faster, and Rooting for {{ maxrootduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1000
- `BaseDamage` = 80 / 115 / 150 / 185 / 220 + 65% AP
- Valeurs : `Damage` 80 / 115 / 150 / 185 / 220 · `BaseRootDuration` 0.5 · `MinRootDuration` 0.7 / 0.9 / 1.1 / 1.3 / 1.5 · `TargetsRequiredForMaxValue` 2 · `MaxRootDuration` 2 / 2.25 / 2.5 / 2.75 / 3 · `EmpoweredWidth` 100 · `EmpoweredSpeed` 200

### R · Pop Blossom
After a short preparation, Neeko leaps into the air, knocking up all nearby enemies. Upon landing, nearby enemies are damaged and stunned. The preparation is hidden if Neeko is disguised.

**Infobulle** : After a delay Neeko leaps into the air, Knocking Up all nearby enemies for {{ delayuntilexplosion }} seconds. She then crashes down, dealing {{ totaldamage }} magic damage to all nearby enemies and Stunning them for {{ stunduration }} seconds.

This Ability can be prepared in secret if Neeko is disguised. {{ delaybeforepassiveremoval }} seconds after casting this ability Neeko breaks her disguise.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 600
- `TotalDamage` = 150 / 350 / 550 + 120% AP
- `BaseShield` = 75 / 100 / 125 + 75% AP
- `ShieldMultiplier` = 40 / 60 / 80 + 40% AP
- Valeurs : `Damage` 150 / 350 / 550 · `Duration` 2.5 · `StunDuration` 0.75 · `ShieldAmount` 75 / 100 / 125 · `ShieldDuration` 2 · `DelayUntilReveal` 1.25 · `DelayUntilExplosion` 0.6 · `ShieldPerChampion` 40 / 60 / 80 · `SlowAmount` 40 · `DelayBeforePassiveRemoval` 0.5

## Builds observés (haut niveau)
Source : 1191 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Neeko Support]] : 881 parties · 52% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Neeko Mid]] : 207 parties · 48% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Neeko Jungle]] : 59 parties · 52% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Neeko Top]] : 32 parties · 44% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Neeko ADC]] : 12 parties · 25% de victoires · 1er objet [[Hextech Rocketbelt]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You can set her passive to use hotkeys in the options menu. The default is Shift+F1~F5
- Try to use Inherent Glamour sparingly, ineffective uses will put enemies on the alert.

**Contre :**
- Standing behind minions against Neeko is very dangerous as Tangle-Barbs become stronger.
- Pop Blossom's warning visuals are invisible if Neeko is disguised.
