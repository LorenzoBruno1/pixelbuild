---
type: champion
id: Jayce
key: 126
patch: "16.23.1"
classes: [Fighter, Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 4
magic: 3
difficulty: 7
---
# Jayce, the Defender of Tomorrow

Classes : [[Classe Fighter]] · [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5545 apparitions : **19% de dégâts magiques**, soins 175/min, contrôle 0.6 s/min, encaisse 1468/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 109 |
| Régén PV | 6 | 0.6 |
| Mana | 375 | 45 |
| Régén ressource | 6 | 0.8 |
| Armure | 22 | 5 |
| RM | 30 | 1.3 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.658 | 3% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Hextech Capacitor
When Jayce swaps weapons he gains Move Speed for a short duration.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `FlatMovementSpeed` 30 · `MovementSpeedDuration` 0.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · To the Skies! / Shock Blast
Hammer Stance: Leaps to an enemy dealing physical damage and slowing enemies.

Cannon Stance: Fires an orb of electricity that detonates upon hitting an enemy (or reaching the end of its path) dealing physical damage to all enemies hit.

**Infobulle** : Mercury Hammer: Jayce leaps to an enemy, dealing {{ spell.jaycetotheskies:damage }} physical damage to surrounding enemies and Slowing them by {{ spell.jaycetotheskies:slow*-100 }}% for {{ spell.jaycetotheskies:slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Coût** : 40
- **Portée** : 600
- `Damage` = 60 / 110 / 160 / 210 / 260 + 135% bonus AD
- Valeurs : `BaseDamage` 60 / 110 / 160 / 210 / 260 · `Slow` -0.35 / -0.4 / -0.45 / -0.5 / -0.55 · `SlowDuration` 2 · `MonsterBonusDamage` 10

### W · Lightning Field / Hyper Charge
Hammer Stance: Passive: Restores Mana per strike. Active: Creates a field of lightning damaging nearby enemies for several seconds.

Cannon Stance: Gains a burst of energy, increasing Attack Speed to maximum for several attacks.

**Infobulle** : Mercury Hammer - Passive: Jayce's Hammer Attacks grant {{ spell.jaycestaticfield:managain }} Mana.

Mercury Hammer - Active: Jayce creates an electric aura dealing {{ spell.jaycestaticfield:damage }} magic damage over {{ spell.jaycestaticfield:duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Coût** : 40
- **Portée** : 285
- `Damage` = 140 / 200 / 260 / 320 / 380 + 100% AP
- Valeurs : `ManaGain` 15 / 17 / 19 / 21 / 23 · `BaseDamage` 140 / 200 / 260 / 320 / 380 · `Duration` 4

### E · Thundering Blow / Acceleration Gate
Hammer Stance: Deals magic damage to an enemy and knocks them back a short distance.

Cannon Stance: Deploys an Acceleration Gate increasing the Move Speed of all allied champions who pass through it. If Shock Blast is fired through the gate the missile speed, range, and damage will increase.

**Infobulle** : Hammer Form: Jayce swings his hammer, Knocking Back his target and dealing {{ spell.jaycethunderingblow:flatdamage }} plus {{ spell.jaycethunderingblow:perchpdamage*100 }}% max Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 55
- **Portée** : 240
- `FlatDamage` = 100% bonus AD
- Valeurs : `MonsterCap` 200 / 300 / 400 / 500 / 600 · `PercHPDamage` 0.08 / 0.108 / 0.136 / 0.164 / 0.192 · `KnockbackDistance` 600 · `KnockbackDuration` 0.35

### R · Mercury Cannon / Mercury Hammer
Hammer Stance: Transforms the Mercury Hammer into the Mercury Cannon gaining new abilities and increased range. The first attack in this form reduces the target's Armor and Magic Resist.

Cannon Stance: Transforms the Mercury Cannon into the Mercury Hammer gaining new abilities and increasing Armor and Magic Resist. The first attack in this form deals additional magic damage.

**Infobulle** : Mercury Hammer: Jayce transforms his weapon into the Mercury Cannon, gaining Attack Range and new Abilities. Jayce's next Attack removes {{ spell.jaycestancehtg:rangedformshred }} Armor and Magic Resist for {{ spell.jaycestancehtg:shredduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Portée** : 600
- `RangedFormShred` = ByCharLevelBreakpoints
- `Damage` = ByCharLevelBreakpoints + 30% bonus AD
- `Resists` = ByCharLevelBreakpoints + 7.5% bonus AD
- Valeurs : `RangedFormRangeIncrease` 375 · `ShredDuration` 5 · `ADRatio` 0.3

## Builds observés (haut niveau)
Source : 3733 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Jayce Top]] : 2322 parties · 48% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Jayce Jungle]] : 1098 parties · 46% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Jayce Mid]] : 280 parties · 49% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Jayce Support]] : 21 parties · 48% de victoires · 1er objet [[Youmuu's Ghostblade]] ⚠️ petit échantillon
- [[Jayce ADC]] : 12 parties · 67% de victoires · 1er objet [[Youmuu's Ghostblade]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Be sure to switch stances often. It will enhance your attacks and grant you quick bursts of speed.
- If you find yourself taking lots of damage, try using Jayce's Hammer Stance, as it grants you additional defenses.
- For increased range and damage, try casting Shock Blast through the Acceleration Gate.

**Contre :**
- Jayce can attack in melee or at range. Pay attention to his stance and weapon color to know how he is going to attack.
- If you see Jayce drop his Acceleration Gate, be careful, he is probably about to cast Shock Blast.
- Jayce is strong in the early game. If he gains the advantage, play defensively.
