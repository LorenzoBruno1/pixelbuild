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

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 212 apparitions : **52% de dégâts magiques**, soins 640/min, contrôle 0.9 s/min, encaisse 2589/min.
Tags : #Healer · #Tank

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
Source : 148 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 122 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Terminus]] | 47 | 38% | 57% |
| 1er objet : [[Blade of The Ruined King]] | 28 | 23% | 46% |
| 1er objet : [[Kraken Slayer]] | 14 | 12% | 43% |
| Core : [[Guinsoo's Rageblade]] → [[Terminus]] → [[Immortal Shieldbow]] | 9 | 7% | 44% |
| Core : [[Terminus]] → [[Death's Dance]] → [[Immortal Shieldbow]] | 8 | 7% | 88% |
| Core : [[Terminus]] → [[Titanic Hydra]] → [[Immortal Shieldbow]] | 5 | 4% | 60% |
| Bottes : [[Boots of Swiftness]] | 86 | 70% | 57% |
| Bottes : [[Plated Steelcaps]] | 15 | 12% | 53% |
| Bottes : [[Mercury's Treads]] | 8 | 7% | 25% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 103 | 84% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 6% | 29% |
| Sorts : Flash + Barrier | 115 | 94% | 50% |
| Sorts : Exhaust + Barrier | 3 | 2% | 67% |
| Compétences : W>Q>E (QWEWWRWQWQRQQEEREE) | 92 | 75% | 53% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 24 | 20% | 33% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Conditioning]] · [[Revitalize]] · Adaptive Force, Health Scaling, Health Scaling | 27 | 22% | 48% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Second Wind]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health | 16 | 13% | 56% |

**Objets les plus achetés** : [[Terminus]] 58% (55% V) · [[Immortal Shieldbow]] 42% (59% V) · [[Blade of The Ruined King]] 27% (39% V) · [[Death's Dance]] 26% (69% V) · [[Titanic Hydra]] 19% (52% V) · [[Guinsoo's Rageblade]] 17% (57% V) · [[Stridebreaker]] 12% (33% V) · [[Kraken Slayer]] 12% (47% V) · [[Endless Hunger]] 12% (64% V) · [[Profane Hydra]] 7% (75% V) · [[Experimental Hexplate]] 5% (33% V) · [[Spirit Visage]] 3% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Endless Hunger]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 50% V, ×2.3 plus souvent
- [[Kraken Slayer]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 25% V, ×2.1 plus souvent, **acheté en 1er**
- [[Guinsoo's Rageblade]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 55% V, ×1.6 plus souvent, **acheté en 1er**
- [[Stridebreaker]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 38% V, ×1.6 plus souvent, **acheté en 1er**
- [[Kraken Slayer]] si ≥ 3 AD ennemis : vs physical damage, 9 parties, 56% V, ×1.6 plus souvent, **acheté en 1er**
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 44% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 50% V

**Face à (même poste)** : [[Ambessa]] 62% (8) · [[Garen]] 12% (8) · [[K'Sante]] 29% (7) · [[Darius]] 33% (6) · [[Shen]] 33% (6) · [[Olaf]] 20% (5) · [[Yorick]] 75% (4) · [[Jax]] 25% (4) · [[Jayce]] 75% (4) · [[Renekton]] 50% (4)

### Jungle : 26 parties · 42% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Stridebreaker]] | 10 | 38% | 40% |
| 1er objet : [[Blade of The Ruined King]] | 6 | 23% | 33% |
| 1er objet : [[Titanic Hydra]] | 5 | 19% | 80% |
| Core : [[Stridebreaker]] → [[Blade of The Ruined King]] → [[Kraken Slayer]] | 2 | 8% | 100% |
| Core : [[Stridebreaker]] → [[Thornmail]] → [[Blade of The Ruined King]] | 1 | 4% | 0% |
| Core : [[Blade of The Ruined King]] → [[Zeke's Convergence]] → [[Death's Dance]] | 1 | 4% | 0% |
| Bottes : [[Mercury's Treads]] | 10 | 38% | 50% |
| Bottes : [[Boots of Swiftness]] | 7 | 27% | 29% |
| Bottes : [[Plated Steelcaps]] | 7 | 27% | 43% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] | 5 | 19% | 20% |
| Départ : [[Gustwalker Hatchling]] | 5 | 19% | 40% |
| Sorts : Flash + Smite | 24 | 92% | 38% |
| Sorts : Ghost + Smite | 2 | 8% | 100% |
| Compétences : W>Q>E (QWEWWRWQWQRQQEE) | 22 | 85% | 36% |
| Compétences : Q>W>E (QWEQQRQEQWRWEWWRE) | 4 | 15% | 75% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Celerity]] · [[Waterwalking]] · Attack Speed, Adaptive Force, Health Scaling | 7 | 27% | 29% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Celerity]] · [[Waterwalking]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 8% | 50% |

**Objets les plus achetés** : [[Blade of The Ruined King]] 62% (31% V) · [[Stridebreaker]] 46% (42% V) · [[Death's Dance]] 38% (30% V) · [[Titanic Hydra]] 23% (67% V) · [[Kraken Slayer]] 23% (50% V) · [[Spirit Visage]] 19% (40% V) · [[Experimental Hexplate]] 12% (67% V) · [[Thornmail]] 8% (50% V) · [[Maw of Malmortius]] 8% (0% V) · [[Randuin's Omen]] 8% (100% V) · [[Terminus]] 8% (0% V) · [[Zeke's Convergence]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blade of The Ruined King]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 36% V, ×2.6 plus souvent
- [[Stridebreaker]] si ≥ 2 tanks ennemis : vs tanks, 10 parties, 50% V, ×1.8 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 62% V

**Face à (même poste)** : [[Ekko]] 67% (3) · [[Lee Sin]] 33% (3)

## Conseils
**Avec :**
- Follow your Blood Hunt trails to low health enemy champions.
- Infinite Duress (R)'s distance scales with any Move Speed you gain, even from ally buffs and summoner spells.
- Jaws of the Beast (Q) will follow enemies who run, dash or teleport if you keep the button held down.

**Contre :**
- Warwick's attacks heal him at low health. Save your disables to finish him off.
- Warwick is empowered versus low health enemies. Manage your health to keep him at bay.
- Warwick's ultimate cast range scales with his Move Speed.
