---
type: champion
id: Jhin
key: 202
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 10
defense: 2
magic: 6
difficulty: 6
---
# Jhin, the Virtuoso

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 9639 apparitions : **6% de dégâts magiques**, soins 166/min, contrôle 1.0 s/min, encaisse 1095/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 107 |
| Régén PV | 3.75 | 0.55 |
| Mana | 300 | 50 |
| Régén ressource | 6 | 0.8 |
| Armure | 24 | 4.7 |
| RM | 33 | 1.1 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.625 | 0% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Whisper
Jhin's hand cannon, Whisper, is a precise instrument designed to deal superior damage. It fires at a fixed rate and carries only four shots. Jhin imbues the final bullet with dark magics to critically strike and deal bonus execute damage. Whenever Whisper crits, it inspires Jhin with a burst of Move Speed.

- **Portée** : 0
- `FourthShotExecutePercent` = ByCharLevelBreakpoints
- `TotalADPercent` = ByCharLevelBreakpoints + 35% Crit Dmg + 30% bonus stat4
- `CritMoveSpeedPercent` = 0.14 + 44% bonus stat4
- Valeurs : `MaxAmmo` 4 · `ReloadTime` 2.5 · `HasteDuration` 2 · `OutOfCombatTimeBeforeReload` 8 · `FourthShotDamageMult` 1.5 · `CritReductionPercent` 0.25 · `BaseAttackSpeed` 0.625 · `PercentAttackSpeedPerLevel` 0.03 · `CritMoveSpeedPercentASRatio` 0.44

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dancing Grenade
Jhin launches a magical cartridge at an enemy. It can hit up to four targets and gains damage each time it kills.

**Infobulle** : Jhin launches a cartridge that deals {{ totaldamage }} physical damage before bouncing to a nearby enemy that has not been hit yet.

The cartridge can hit a maximum of {{ tooltipmaxtargetshit }} times. Enemies that die shortly after being hit increase the damage of subsequent hits by {{ percentamponkill*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 550
- `TotalDamage` = 44 / 69 / 94 / 119 / 144 + 44% / 51.5% / 59% / 66.5% / 74% AD + 60% AP
- `TooltipMaxTargetsHit` = SumOfSubParts
- Valeurs : `BaseDamage` 44 / 69 / 94 / 119 / 144 · `ADRatio` 0.44 / 0.515 / 0.59 / 0.665 / 0.74 · `PercentAmpOnKill` 0.35 · `NumberOfBounces` 3 · `BounceRange` 450

### W · Deadly Flourish
Jhin brandishes his cane, firing a single shot with incredible range. It pierces through minions and monsters, but stops on the first champion hit. If the target was recently struck by Jhin's allies, lotus traps, or damaged by Jhin, they are rooted.

**Infobulle** : Jhin fires a long range shot dealing {{ totaldamage }} physical damage to the first champion hit and other enemies along the way.

If this skill strikes a champion that has been damaged by an allied champion within the last {{ spottingduration }} seconds, it will Root them for {{ rootduration }} seconds and grant Jhin Whisper's Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 3000
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 50% AD
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `RootDuration` 1.25 / 1.5 / 1.75 / 2 / 2.25 · `MinionMod` 0.75 · `SpottingDuration` 4

### E · Captive Audience
Jhin places an invisible lotus trap that blooms when walked over. It slows nearby enemies before dealing damage with an explosion of serrated petals. 

Beauty in Death - When Jhin kills an enemy champion, a lotus trap will bloom near their corpse.

**Infobulle** : Passive: Champions Jhin kills will create and detonate a Lotus Trap at their location.

Active: Jhin places an invisible Lotus Trap for {{ trapduration }} minutes that creates a zone that Slows by {{ trapslowamount*100 }}% when stepped on by an enemy. After {{ trapdetonationtime }} seconds, the trap detonates, dealing {{ totaldamage }} magic damage.

This ability has 2 charges ({{ ammorechargeratetooltip }} second refresh).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 2 s
- **Coût** : 30
- **Portée** : 750
- `TotalDamage` = 20 / 80 / 140 / 200 / 260 + 120% AD + 100% AP
- `AmmoRechargeRateTooltip` = SumOfSubParts
- Valeurs : `AmmoRechargeRateBaseTooltip` 24 / 21.5 / 19 / 16.5 / 14 · `TrapSlowAmount` 0.35 · `ReducedDamagePercent` 0.65 · `BaseDamage` 20 / 80 / 140 / 200 / 260 · `TrapDuration` 3 · `TrapAoERadius` 260 · `TrapTriggerRadius` 160 · `TrapDetonationTime` 2 · `TrapRevealDuration` 4 · `TrapArmTime` 0.75

### R · Curtain Call
Jhin channels, transforming Whisper into a shoulder-mounted mega-cannon. It is able to fire 4 super shots at extreme range that pierce through minions and monsters, but stop on the first champion impacted. Whisper cripples enemies hit, which slows them and deals execute damage. The 4th shot is perfectly crafted, epically powerful, and guaranteed to critically strike.

**Infobulle** : Jhin sets up and channels, enabling him to fire 4 super shots, each dealing between {{ damagecalc }} and {{ maxincreasecalc }} physical damage to the first champion hit based on their percentage missing health and Slowing them by {{ slowpercent*100 }}% for {{ slowduration }} seconds. The fourth shot critically strikes for {{ fourthshotmultiplier*100 }}% damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- `DamageCalc` = 64 / 128 / 192 + 25% AD
- Valeurs : `Damage` 64 / 128 / 192 · `FourthShotMultiplier` 2 · `SlowPercent` 0.8 · `SlowDuration` 0.5 · `PercentMissingAmp` 3 · `MInimumDelayBetweenShots` 1 · `ADRatio` 0.25

## Builds observés (haut niveau)
Source : 6509 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Jhin ADC]] : 6346 parties · 49% de victoires · 1er objet [[Hubris]]
- [[Jhin Mid]] : 78 parties · 55% de victoires · 1er objet [[Hubris]]
- [[Jhin Top]] : 37 parties · 51% de victoires · 1er objet [[The Collector]]
- [[Jhin Support]] : 35 parties · 43% de victoires · 1er objet [[The Collector]]
- [[Jhin Jungle]] : 13 parties · 38% de victoires · 1er objet [[The Collector]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Deadly Flourish has incredible range. When approaching a fight be sure to look ahead for enemies that could be rooted.
- Your ultimate deals significantly less damage to enemies with full health. Look to pick off weakened targets as they run away.
- You can still cast your spells while reloading. Use them to fill the down time.

**Contre :**
- Deadly Flourish only roots those hit by one of Jhin's basic attacks, traps, or allies within the last 4 seconds.
- Jhin places invisible traps around the map. Watch where you step!
- Jhin's attacks are quite potent, but he runs out of ammo after the 4th shot. Use this window to jump him and burst him down.
