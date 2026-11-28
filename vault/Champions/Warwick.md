---
type: champion
id: Warwick
key: 19
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [Healer, Tank]
resource: Mana
attack: 9
defense: 5
magic: 3
difficulty: 3
---
# Warwick, the Uncaged Wrath of Zaun

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2493 apparitions : **50% de dégâts magiques**, soins 644/min, contrôle 1.0 s/min, encaisse 2492/min.
Profils : [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 99 |
| Régén PV | 4 | 0.75 |
| Mana | 280 | 35 |
| Régén ressource | 7.45 | 0.6 |
| Armure | 33 | 4.4 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.638 | 2% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Eternal Hunger
Warwick's basic attacks deal bonus magic damage. If Warwick is below 50% health, he heals the same amount. If Warwick is below 25% health, this healing triples.

- **Portée** : 0
- `OnHitDamage` = 6→55 (niv. 1→18) + 15% bonus AD + 10% AP
- Valeurs : `HealingThreshold` 0.5 · `EmpoweredHealingThreshold` 0.25 · `HealingRatio` 1 · `EmpoweredHealingRatio` 2.5 · `HealthRestoreSlushTime` 1.55 · `ADRatio` 0.15 · `APRatio` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Jaws of the Beast
Warwick lunges forward and bites his target, dealing damage based on their maximum health and healing for damage dealt.

**Infobulle** : Tap: Warwick lunges forward and bites, dealing {{ basebitedamage }} plus {{ targetpercenthpdamage }}% max Health magic damage and healing for {{ lifestealpercent }}% of the damage dealt.

Hold: Warwick lunges and clamps his jaws on the target, leaping behind them. While clamped, Warwick follows all movement of the target. After releasing his hold, he does the same damage and healing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 365
- `BaseBiteDamage` = 120% AD + 100% AP
- Valeurs : `TargetPercentHPDamage` 6 / 7 / 8 / 9 / 10 · `ADRatio` 1.2 · `BiteZoneLength` 450 · `HPDamageCap` 150 / 165 / 180 / 195 / 210 · `APRatio` 1 · `LifestealPercent` 25 / 37.5 / 50 / 62.5 / 75 · `CheatLength` 200 · `CheatLengthMoveBlock` 300 · `QCastRangeOverride` 425

### W · Blood Hunt
Warwick senses enemies below 50% health, gaining Move Speed toward and attack speed against them. When they fall below 25% health, he frenzies and these bonuses triple.

**Infobulle** : Passive: Warwick can sense champions below 50% Health, gaining {{ passivemsbonus }}% Move Speed towards them. Spells and attacks against enemies below 50% Health grant {{ passiveasbonus }}% Attack Speed. These effects are increased by 200% against enemies below 25% Health. 

Active: Warwick can briefly sense all enemies, and gains this Ability's passive effect against the closest champion for 8 seconds, regardless of Health. If no champions are found, this Ability's cooldown is reduced by 30%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 80 / 70 / 60 / 50 / 40 s
- **Coût** : 55
- **Portée** : 4000
- Valeurs : `PassiveASBonus` 70 / 80 / 90 / 100 / 110 · `Duration` 8 · `MoveSpeedBonus` 15 / 20 / 25 / 30 / 35 · `PassiveMSBonus` 35 / 42.5 / 50 / 57.5 / 65 · `NoTargetCDReduction` 0.7 · `PassiveASDuration` 1.25 · `FirstHPThreshold` 0.5 · `SecondHPThreshold` 0.25 · `MSBonus` 35 / 42.5 / 50 / 57.5 / 65 · `ASBonus` 70 / 80 / 90 / 100 / 110

### E · Primal Howl
Warwick gains damage reduction for 2.5 seconds. At the end, or if re-activated, he howls, causing nearby enemies to flee for 1 second.

**Infobulle** : Warwick gains {{ dramount }}% damage reduction for {{ drduration }} seconds. After it ends, Warwick howls, Fearing nearby enemies for {{ fearduration }} second. Warwick can Recast to end the Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 40
- **Portée** : 375
- Valeurs : `DRAmount` 35 / 40 / 45 / 50 / 55 · `DRDuration` 2.75 · `RecastDelay` 1 · `FearDuration` 1 · `DRDurationTooltipOnly` 2.5

### R · Infinite Duress
Warwick leaps in a direction (scaling with his bonus Move Speed), suppressing the first champion he collides with for 1.5 seconds.

**Infobulle** : Warwick leaps a huge distance that scales with his Move Speed, Suppressing the first champion he collides with while he channels for {{ rduration }} seconds. He attacks that champion 3 times over the duration, dealing {{ damagecumulative }} magic damage. Warwick heals for 100% of all damage dealt during the channel.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 90 / 70 s
- **Coût** : 100
- `DamageCumulative` = 175 / 350 / 525 + 167% bonus AD
- Valeurs : `RDuration` 1.5 · `RBaseDamage` 175 / 350 / 525

## Builds observés (haut niveau)
Source : 1576 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Warwick Jungle]] : 1033 parties · 50% de victoires · 1er objet [[Stridebreaker]]
- [[Warwick Top]] : 509 parties · 49% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Warwick Mid]] : 23 parties · 44% de victoires · 1er objet [[Blade of The Ruined King]] ⚠️ petit échantillon
- [[Warwick Support]] : 11 parties · 36% de victoires · 1er objet [[Blade of The Ruined King]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Follow your Blood Hunt trails to low health enemy champions.
- Infinite Duress (R)'s distance scales with any Move Speed you gain, even from ally buffs and summoner spells.
- Jaws of the Beast (Q) will follow enemies who run, dash or teleport if you keep the button held down.

**Contre :**
- Warwick's attacks heal him at low health. Save your disables to finish him off.
- Warwick is empowered versus low health enemies. Manage your health to keep him at bay.
- Warwick's ultimate cast range scales with his Move Speed.
