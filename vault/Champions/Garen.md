---
type: champion
id: Garen
key: 86
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, HeavyCC, Tank]
resource: None
attack: 7
defense: 7
magic: 1
difficulty: 5
---
# Garen, The Might of Demacia

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3717 apparitions : **0% de dégâts magiques**, soins 122/min, contrôle 1.3 s/min, encaisse 2648/min.
Profils : [[Profil AD]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 690 | 98 |
| Régén PV | 8 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 38 | 4.2 |
| RM | 32 | 1.55 |
| AD | 69 | 0 |
| Vitesse d'attaque | 0.625 | 3.65% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Perseverance
If Garen has not recently been struck by damage or enemy abilities, he regenerates a percentage of his total health each second.

- **Portée** : 0
- `RegenCalc` = ByCharLevelBreakpoints
- Valeurs : `DamageTimer` 8

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Decisive Strike
Garen gains a burst of Move Speed, breaking free of all slows affecting him. His next attack strikes a vital area of his foe, dealing bonus damage and silencing them.

**Infobulle** : Garen removes all Slowing effects on him and gains {{ movementspeedamount*100 }}% Move Speed for {{ movementspeedduration }} second(s).

His next Attack Silences for {{ silenceduration }} seconds and does {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Portée** : 300
- `TotalDamage` = 30 / 60 / 90 / 120 / 150 + 150% AD
- Valeurs : `BaseDamage` 30 / 60 / 90 / 120 / 150 · `SilenceDuration` 1.5 · `MovementSpeedDuration` 1.4 / 1.95 / 2.5 / 3.05 / 3.6 · `MovementSpeedAmount` 0.35 · `AttackWindow` 4.5 · `tADRatio` 1.5

### W · Courage
Garen passively increases his Armor and Magic Resist by killing enemies. He may also activate this ability to give him a shield and tenacity for a brief moment followed by a lesser amount of damage reduction for a longer duration.

**Infobulle** : Passive: Garen has {{ resistsfortooltip }} bonus Armor and {{ resistsfortooltip }} bonus Magic Resist. Killing units permanently grants {{ resistgainonkilltooltip }} resists, up to a max of {{ resistmax }}.

Active: Garen steels his courage for {{ drduration }} seconds, reducing incoming damage by {{ drpercent*100 }}%. He also gains {{ totalshield }} Shield and {{ upfronttenacity*100 }}% Tenacity for {{ upfrontduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19.5 / 17 / 14.5 / 12 s
- **Portée** : 0
- `TotalShield` = 65 / 85 / 105 / 125 / 145 + 18% bonus Current HP
- `ResistsForTooltip` = BuffCounterByNamedDataValue
- Valeurs : `BuffCounterPerKill` 1 · `ResistGainOnKill` 0.2 · `ResistGainOnKillTooltip` 0.2 · `ResistMax` 30 · `DRPercent` 0.25 / 0.29 / 0.33 / 0.37 / 0.41 · `DRDuration` 4 · `UpfrontTenacity` 0.6 · `UpfrontDuration` 0.75 · `LargeMonsterStacks` 1 · `EpicMonsterStacks` 1 · `ShieldHealthRatio` 0.18 · `BaseShield` 65 / 85 / 105 / 125 / 145

### E · Judgment
Garen rapidly spins his sword around his body, dealing physical damage to nearby enemies.

**Infobulle** : Garen rapidly spins his sword for {{ duration }} seconds, dealing {{ totaldamage }} physical damage {{ f1 }} times over the duration. The nearest enemy takes {{ nearestenemybonus*100 }}% increased damage. Champions hit by {{ stackstoshred }} strikes lose {{ shredamount*100 }}% Armor for {{ shredduration }} seconds.

Recast: Garen ends this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.25 / 7.5 / 6.75 / 6 s
- **Portée** : 325
- `TotalDamage` = 4 / 7 / 10 / 13 / 16 + 40% / 43% / 46% / 49% / 52% AD
- `NumberOfStrikes` = 7
- Valeurs : `NumTicks` 7 · `ASPerTick` 0.25 · `BaseDamagePerTick` 4 / 7 / 10 / 13 / 16 · `ADRatioPerTick` 0.4 / 0.43 / 0.46 / 0.49 / 0.52 · `ShredDuration` 6 · `StacksToShred` 6 · `Duration` 3 · `ShredAmount` 0.25 · `NearestEnemyBonus` 0.25 · `CritMod` 0.3

### R · Demacian Justice
Garen calls upon the might of Demacia to attempt to execute an enemy champion.

**Infobulle** : Garen calls upon the might of Demacia to slay his enemy, dealing {{ basedamage }} plus {{ executedamage*100 }}% missing Health true damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `BaseDamage` 125 / 200 / 275 · `ExecuteDamage` 0.25 / 0.3 / 0.35 · `RevealDuration` 1

## Builds observés (haut niveau)
Source : 2254 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Garen Top]] : 2005 parties · 52% de victoires · 1er objet [[Stridebreaker]]
- [[Garen Mid]] : 175 parties · 54% de victoires · 1er objet [[Stridebreaker]]
- [[Garen Jungle]] : 52 parties · 36% de victoires · 1er objet [[Stridebreaker]]
- [[Garen Support]] : 22 parties · 32% de victoires · 1er objet [[Stridebreaker]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Garen's regeneration greatly increases if he can avoid receiving damage for several seconds.
- Judgment deals maximum damage when only hitting a single target. For effective trading, try to position such that only the enemy champion is hit.
- Garen is only constrained by cooldowns, making items such as Black Cleaver very effective for him.

**Contre :**
- Stack armor items to lower the large amount of physical damage that Garen deals out.
- Try to run away from Garen as your health gets lower, as he can execute you quickly with Demacian Justice.
- Be careful about attacking Garen in brush. It often will lead to taking full damage from Judgment.
- Judgment deals maximum damage when only hitting a single target. If getting out of its radius isn't possible, move through allied minions to reduce damage taken.
