---
type: champion
id: Aurora
key: 893
patch: "16.23.1"
classes: [Mage, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 3
defense: 4
magic: 8
difficulty: 5
---
# Aurora, the Witch Between Worlds

Classes : [[Classe Mage]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1502 apparitions : **94% de dégâts magiques**, soins 166/min, contrôle 0.3 s/min, encaisse 1162/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 607 | 110 |
| Régén PV | 6 | 0.55 |
| Mana | 475 | 30 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4.5 |
| RM | 32 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.668 | 2% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Spirit Abjuration
Aurora's spells and attacks exorcise spirits from the enemies she damages. Exorcised spirits follow Aurora around and heal her.

- **Portée** : 0
- `ProcDamage` = 0.01 + 0.027% AP
- `MoveSpeedCalc` = ByCharLevelBreakpoints + 0.03% AP
- `HealCalc` = 3→20 (niv. 1→18) + 2% AP
- `{394d1781}` = ByCharLevelBreakpoints + 90
- `BonusMSCalc` = 0.02 + 0.015% AP
- `CooldownDuration` = 5→5 (niv. 1→18)
- `{406b6e3e}` = StatBySubPart
- Valeurs : `DebuffDuration` 4 · `SpiritModeDuration` 4 · `BaseHPDamage` 0.01 · `MonsterMaxDamage` 90 · `MSIncrease` 5 · `BonusMsIncrease` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Twofold Hex
Aurora sends out a missile that curses any enemies it hits. She can then recast the ability to draw active curses back toward herself, damaging foes who are hit along the way.

**Infobulle** : Fire cursed energy in a direction, dealing {{ damage }} magic damage to enemies and cursing them for {{ markduration }} seconds.

Recast: End the curse, drawing back part of the enemy's spirit to Aurora, dealing up to {{ q2damagemax }} magic damage to enemies passed through based on their missing Health. Damage beyond the first hit is reduced to 20%.

If the duration runs out, Aurora will automatically Recast the Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 60
- **Portée** : 900
- `Damage` = 45 / 70 / 95 / 120 / 145 + 40% AP
- `{f7c018c7}` = 45 / 70 / 95 / 120 / 145 + 40% AP
- `Q2DamageMax` = 45 / 70 / 95 / 120 / 145 + 40% AP
- Valeurs : `BaseDamage` 45 / 70 / 95 / 120 / 145 · `DamageReduction` 0.2 · `Q2BaseDamage` 45 / 70 / 95 / 120 / 145 · `MarkDuration` 3.5 · `MinionDamageReduction` 0.1 · `MissingHealthPercentMod` 0.5 · `Q2MinionMod` 0.4

### W · Across the Veil
Aurora leaps in a direction of her choosing, entering the spirit realm upon landing, becoming invisible, and gaining Move Speed for a short duration of time.

**Infobulle** : Hop in a direction. Upon landing, enter the spirit realm, becoming Invisible for {{ invisduration }} seconds and entering Realm Hopper, gaining {{ movespeedbonus }}% Move Speed.

Scoring a takedown on an enemy champion resets this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 80
- **Portée** : 700
- Valeurs : `InvisDuration` 1 / 1.15 / 1.3 / 1.45 / 1.6 · `DashBonusSpeed` 350 · `JumpDistance` 300 · `WallCheatDistance` 450 · `MoveSpeedBonus` 20 / 25 / 30 / 35 / 40

### E · The Weirding
Aurora converges the realms, sending out a blast of spirit magic that damages and slows enemies before Aurora hops backward to safety.

**Infobulle** : Converge the realms, sending out a blast of spirit magic dealing {{ damagecalc }} magic damage to enemies in the area and Slowing them by {{ slowpercent*-100 }}% decaying over {{ slowduration }} second.

Aurora hops backwards a short distance after casting.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 80
- **Portée** : 825
- `DamageCalc` = 80 / 120 / 160 / 200 / 240 + 70% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowPercent` -0.8 · `SelfKnockBackDistance` 250 · `AoELength` 825 · `AoEWidth` 175 · `SlowDecay` 0.85 · `SlowDuration` 1

### R · Between Worlds
Aurora leaps in a direction of her choosing, releasing a shockwave that damages and slows any enemies it hits. Afterward, she creates an area that slows enemies within it and allows Aurora to teleport from one side of the area to the other.

**Infobulle** : Leap in a direction. Upon landing, Aurora converges the realms, sending out a pulse of spirit energy that deals {{ damagecalc }} magic damage and Slows enemies hit by {{ slowpercent*-100 }}% for 2 seconds.

The area of convergence stays active for {{ areaduration }} seconds, granting Aurora Realm Hopper for {{ areaduration }} seconds, allowing her to jump from one edge of the area to another.

Enemies attempting to enter or leave the area are Slowed by {{ exitslowpercent*-100 }}% for {{ stunduration }} seconds.

Aurora can Recast this Ability to end the effect early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 250
- `DamageCalc` = 175 / 275 / 375 + 70% AP
- Valeurs : `BaseDamage` 175 / 275 / 375 · `SlowPercent` -0.3 · `ExitBaseDamage` 50 / 100 / 150 · `ExitSlowPercent` -0.5 · `AreaDuration` 3 / 3.5 / 4 · `AoESize` 700 · `StunDuration` 1.5 / 1.75 / 2 · `MSMultiplier` 2 · `JumpMaxDistance` 250 · `JumpMinDistance` 25

## Builds observés (haut niveau)
Source : 1126 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Aurora Mid]] : 874 parties · 52% de victoires · 1er objet [[Stormsurge]]
- [[Aurora Top]] : 201 parties · 50% de victoires · 1er objet [[Stormsurge]]
- [[Aurora ADC]] : 41 parties · 54% de victoires · 1er objet [[Stormsurge]]
- [[Aurora Support]] : 10 parties · 50% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
