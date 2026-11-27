---
type: champion
id: Ekko
key: 245
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 5
defense: 3
magic: 7
difficulty: 8
---
# Ekko, the Boy Who Shattered Time

Classes : [[Classe Assassin]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 817 apparitions : **87% de dégâts magiques**, soins 350/min, contrôle 0.6 s/min, encaisse 1688/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 99 |
| Régén PV | 9 | 0.9 |
| Mana | 280 | 70 |
| Régén ressource | 7 | 0.8 |
| Armure | 32 | 4.2 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.688 | 3.3% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Z-Drive Resonance
Every third attack or damaging spell on the same target deals bonus magic damage, and grants Ekko a burst of speed if the target is a champion.

- **Portée** : 0
- `BonusMS` = ByCharLevelBreakpoints
- `ThreeHitDamage` = ByCharLevelBreakpoints + 80% AP
- `SpeedDuration` = ByCharLevelBreakpoints
- Valeurs : `ModesMultiplier` 1 · `MonsterMod` 2.7 · `LockoutTime` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Timewinder
Ekko throws a temporal grenade that expands into a time-distortion field upon hitting an enemy champion, slowing and damaging anyone caught inside. After a delay, the grenade rewinds back to Ekko, dealing damage on its return.

**Infobulle** : Ekko throws a device dealing {{ initialdamage }} magic damage. On hitting a champion or reaching the end of its range, it expands into a field that Slows enemies inside by {{ slowpercent*-100 }}%. After it expands, Ekko recalls it, dealing {{ recalldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1075
- `InitialDamage` = 80 / 95 / 110 / 125 / 140 + 30% AP
- `RecallDamage` = 40 / 65 / 90 / 115 / 140 + 70% AP
- Valeurs : `OutgoingDamage` 80 / 95 / 110 / 125 / 140 · `ReturnDamage` 40 / 65 / 90 / 115 / 140 · `SlowPercent` -0.4 / -0.45 / -0.5 / -0.55 / -0.6 · `SlowZoneRadius` 165 · `ExpandDuration` 1.75

### W · Parallel Convergence
Ekko's basic attacks deal bonus magic damage to low health enemies. He can cast Parallel Convergence to split the timeline, creating an anomaly after a few seconds that slows enemies caught inside. If Ekko enters the anomaly, he gains shielding and stuns enemies by suspending them in time.

**Infobulle** : Passive: Ekko's Attacks against enemies below {{ belowhealththreshold*100 }}% Health deal {{ missinghealthpercent }} missing Health magic damage.

Active: Ekko launches a chronosphere lasting {{ slowzoneduration }} seconds after a delay that Slows enemies inside by {{ slowpercent }}%. If Ekko enters the sphere, he detonates it, Stunning for {{ stunduration }} seconds and gaining {{ totalshield }} Shield.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 1600
- `MissingHealthPercent` = 3 + 3% AP
- `TotalShield` = 100 / 120 / 140 / 160 / 180 + 150% AP
- Valeurs : `BaseOnHitDamage` 3 · `BelowHealthThreshold` 0.3 · `OnHitMinMinionDamage` 15 · `OnHitMaxMinionDamage` 150 · `AoERadius` 375 · `StunDuration` 2.25 · `ShieldBase` 100 / 120 / 140 / 160 / 180 · `SlowZoneDuration` 1.5 · `DelayBeforeDetonation` 3 · `DelayBeforeEnemyCanSee` 2 · `SlowPercent` 40

### E · Phase Dive
Ekko rolls evasively while charging up his Z-Drive. His next attack deals bonus damage and warps reality, teleporting him to his target.

**Infobulle** : Ekko dashes and empowers his next Attack to have bonus range, teleport him to his target, and deal an additional {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 325
- `TotalDamage` = 50 / 75 / 100 / 125 / 150 + 40% AP
- Valeurs : `BaseDamage` 50 / 75 / 100 / 125 / 150 · `DashDistance` 350 · `BuffDuration` 3 · `AttackRangeIncrease` 300

### R · Chronobreak
Ekko shatters his timeline, becoming untargetable and rewinding to a more favorable point in time. He returns to whenever he was a few seconds ago, and heals for a percentage of the damage received in that duration. Enemies near his arrival zone take massive damage.

**Infobulle** : Ekko turns back time, entering Stasis while teleporting to where he was 4 seconds ago and dealing {{ totaldamage }} magic damage to nearby enemies. In addition, Ekko restores {{ totalbaseheal }} Health, increased by {{ percenthealampperpercentmissinghealth }}% for each 1% Health he lost in last 4 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 80 / 50 s
- **Coût** : 100
- **Portée** : 850
- `TotalDamage` = 200 / 350 / 500 + 175% AP
- `TotalBaseHeal` = 100 / 150 / 200 + 60% AP
- Valeurs : `Damage` 200 / 350 / 500 · `FlatHeal` 100 / 150 / 200 · `AoERadius` 375 · `PercentHealAmpPerPercentMissingHealth` 3

## Builds observés (haut niveau)
Source : 641 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ekko Mid]] : 374 parties · 55% de victoires · 1er objet [[Dusk and Dawn]]
- [[Ekko Jungle]] : 188 parties · 49% de victoires · 1er objet [[Dusk and Dawn]]
- [[Ekko ADC]] : 35 parties · 54% de victoires · 1er objet [[Dusk and Dawn]]
- [[Ekko Top]] : 32 parties · 53% de victoires · 1er objet [[Dusk and Dawn]]
- [[Ekko Support]] : 12 parties · 42% de victoires · 1er objet [[Stormsurge]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Chronobreak is a potent escape tool, but it can also be quite powerful when used offensively. Don't underestimate its damage potential.
- If you can proc Z-Drive Resonance on an enemy champion, it's worth taking risks to do so. The bonus Move Speed makes it easy to escape.
- Phase Dive's dash is a great tool for setting up Ekko's other abilities. Use it to get double hits with Timewinder or get into position to detonate Parallel Convergence.

**Contre :**
- Ekko is significantly weaker when his ultimate is down. Watch for the trail he leaves behind to determine if Chronobreak is available.
- Ekko's stun zone takes 3 seconds to arm. Watch for the image he creates on cast and try to guess where the zone was placed.
- The second hit of Timewinder does more damage than the first; try to avoid it.
