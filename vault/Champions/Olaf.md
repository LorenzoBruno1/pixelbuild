---
type: champion
id: Olaf
key: 2
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 9
defense: 5
magic: 3
difficulty: 3
---
# Olaf, the Berserker

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 385 apparitions : **1% de dégâts magiques**, soins 503/min, contrôle 0.5 s/min, encaisse 2201/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 119 |
| Régén PV | 6.5 | 0.6 |
| Mana | 316 | 50 |
| Régén ressource | 7.5 | 0.6 |
| Armure | 35 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.72 | 2.7% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Berserker Rage
Olaf gains Attack Speed and Life Steal based on his missing Health.

- **Cooldown** : 0 s
- **Portée** : 0
- `MaxAttackSpeed` = 0.5→1 (niv. 1→18)
- `MaxLifeSteal` = 0.08→0.25 (niv. 1→18)
- Valeurs : `AttackSpeedPerMissingHPPerc` 0.009 · `MaxStatsThreshold` 0.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Undertow
Olaf throws an axe into the ground at a target location, dealing damage to enemies it passes through and reducing their Armor and Move Speed. If Olaf picks up the axe, the ability's cooldown is reset.

**Infobulle** : Olaf throws an axe, dealing {{ totaldamage }} physical damage and Slowing by {{ slowamount*100 }}% for up to {{ maxslowduration }} seconds (based on distance travelled). Champions hit lose {{ shredamount*100 }}% Armor for {{ debuffduration }} seconds.

If Olaf picks up the axe, this Ability's Cooldown is reduced to {{ tooltipcdrefund }} seconds, or fully refunded if {{ tooltipcdrefund }} seconds has elapsed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1000
- `TotalDamage` = 70 / 120 / 170 / 220 / 270 + 100% bonus AD
- `TooltipCDRefund` = 2.5
- Valeurs : `MinimumRange` 425 · `SlowAmount` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `ShredAmount` 0.2 · `DebuffDuration` 4 · `MinimumCooldown` 2.5 · `BaseDamage` 70 / 120 / 170 / 220 / 270 · `MonsterDamage` 20 / 45 / 70 / 95 / 120 · `MaxSlowDuration` 3 · `MinSlowDuration` 1 · `MaxSlowDistance` 800 · `MinSlowDistance` 400

### W · Tough It Out
Olaf's Attack Speed is increased and he gains a Shield.

**Infobulle** : Olaf gains {{ attackspeed*100 }}% Attack Speed for {{ duration }} seconds, and {{ baseshield }} plus {{ shieldpercmissinghp*100 }}% missing Health Shield (up to a maximum of {{ maxshieldcalc }} Shield below {{ thresholdformax*100 }}% Health) for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50
- **Portée** : 700
- `ShieldCalc` = 10 / 40 / 70 / 100 / 130 + StatBySubPart
- `MaxShieldCalc` = 10 / 40 / 70 / 100 / 130 + StatBySubPart
- Valeurs : `Attackspeed` 0.4 / 0.5 / 0.6 / 0.7 / 0.8 · `Duration` 5 · `ShieldPercMissingHP` 0.175 · `ShieldDuration` 2.5 · `BaseShield` 10 / 40 / 70 / 100 / 130 · `ThresholdForMax` 0.3

### E · Reckless Swing
Olaf attacks with such force that it deals true damage to his target and himself, refunding the Health cost if he destroys the target.

**Infobulle** : Olaf ferociously swings his axes, dealing {{ totaldamage }} true damage. If the enemy dies, the cost is refunded.

Attacks lower the Cooldown of this Ability by 1 second, increased to 2 seconds when attacking monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 325
- `TotalDamage` = 70 / 115 / 160 / 205 / 250 + 50% AD
- `{fcf1daee}` = 28 / 46 / 64 / 82 / 100 + 20% AD
- Valeurs : `Cast_Time_Base` 0.25 · `Cast_Time_Min` 0.175 · `Cast_Time_Attack_Speed_Cap` 125 · `ADRatio` 0.5 · `BaseHealthCost` 28 / 46 / 64 / 82 / 100 · `HealthCostADRatio` 0.2 · `BaseDamage` 70 / 115 / 160 / 205 / 250 · `HealthCostPercent` 0.4 · `MonsterRefresh` 2 · `ChampionRefresh` 1

### R · Ragnarok
Olaf passively gains increased armor and magic resist. He can activate this ability to become immune to disables for as long as he keeps attacking.

**Infobulle** : Passive: Olaf gains {{ resists }} Armor and {{ resists }} Magic Resist.

Active: Olaf cleanses all Immobilizing and Disabling effects on himself and becomes immune to them for {{ duration }} seconds. While active, Olaf gains {{ ad }} Attack Damage. Hitting a champion with an Attack or Reckless Swing extends the duration by {{ durationextension }} seconds.

Additionally, Olaf gains {{ haste*100 }}% Move Speed towards enemy champions for {{ hasteduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- `AD` = 10 / 20 / 30 + 25% AD
- Valeurs : `Resists` 10 / 15 / 20 · `Duration` 3 · `FlatAD` 10 / 20 / 30 · `PercentTotalADAmp` 0.25 · `HasteDuration` 1 · `Haste` 0.2 / 0.45 / 0.7 · `DurationExtension` 2.5

## Builds observés (haut niveau)
Source : 265 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 237 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Experimental Hexplate]] | 99 | 42% | 48% |
| 1er objet : [[Stridebreaker]] | 95 | 40% | 50% |
| 1er objet : [[Ravenous Hydra]] | 37 | 16% | 65% |
| Core : [[Stridebreaker]] → [[Experimental Hexplate]] → [[Death's Dance]] | 27 | 11% | 59% |
| Core : [[Experimental Hexplate]] → [[Death's Dance]] → [[Stridebreaker]] | 21 | 9% | 43% |
| Core : [[Ravenous Hydra]] → [[Experimental Hexplate]] → [[Death's Dance]] | 8 | 3% | 50% |
| Bottes : [[Plated Steelcaps]] | 160 | 68% | 54% |
| Bottes : [[Boots of Swiftness]] | 27 | 11% | 48% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 2% | 33% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 88 | 37% | 53% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 70 | 30% | 49% |
| Sorts : Exhaust + Flash | 103 | 44% | 43% |
| Sorts : Flash + Ghost | 78 | 33% | 59% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 206 | 87% | 50% |
| Compétences : E>Q>W (QEWEEREQEQRQQWWRWW) | 30 | 13% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Biscuit Delivery]] · [[Approach Velocity]] · Adaptive Force, Adaptive Force, Health | 46 | 19% | 54% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Approach Velocity]] · [[Biscuit Delivery]] · Adaptive Force, Adaptive Force, Health | 28 | 12% | 46% |

**Objets les plus achetés** : [[Experimental Hexplate]] 71% (51% V) · [[Stridebreaker]] 62% (47% V) · [[Death's Dance]] 47% (56% V) · [[Ravenous Hydra]] 19% (58% V) · [[Maw of Malmortius]] 16% (49% V) · [[Fiendhunter Bolts]] 8% (68% V) · [[Sterak's Gage]] 5% (58% V) · [[Randuin's Omen]] 3% (25% V) · [[Sundered Sky]] 1% (100% V) · [[Thornmail]] 1% (33% V) · [[Immortal Shieldbow]] 1% (100% V) · [[Force of Nature]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 19 parties, 53% V, ×2.2 plus souvent
- [[Ravenous Hydra]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 55% V, ×1.7 plus souvent, **acheté en 1er**
- [[Ravenous Hydra]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 56% V, ×1.7 plus souvent, **acheté en 1er**
- [[Ravenous Hydra]] si ≥ 2 tanks ennemis : vs tanks, 26 parties, 58% V, ×1.6 plus souvent, **acheté en 1er**
- [[Boots of Swiftness]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 64% V
- [[Boots of Swiftness]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 58% V

**Face à (même poste)** : [[Jayce]] 57% (21) · [[Camille]] 47% (19) · [[Jax]] 56% (16) · [[K'Sante]] 67% (12) · [[Gnar]] 88% (8) · [[Mordekaiser]] 62% (8) · [[Akali]] 38% (8) · [[Kled]] 50% (8) · [[Pantheon]] 67% (6) · [[Ambessa]] 67% (6)

### Jungle : 18 parties · 72% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Sundered Sky]] | 7 | 39% | 86% |
| 1er objet : [[Experimental Hexplate]] | 7 | 39% | 71% |
| 1er objet : [[Stridebreaker]] | 2 | 11% | 100% |
| Core : [[Sundered Sky]] → [[Death's Dance]] → [[Stridebreaker]] | 5 | 28% | 80% |
| Core : [[Experimental Hexplate]] → [[Death's Dance]] → [[Stridebreaker]] | 2 | 11% | 50% |
| Core : [[Ravenous Hydra]] → [[Experimental Hexplate]] → [[Death's Dance]] | 1 | 6% | 0% |
| Bottes : [[Plated Steelcaps]] | 10 | 56% | 50% |
| Bottes : [[Gluttonous Greaves]] | 1 | 6% | 100% |
| Bottes : [[Boots of Swiftness]] | 1 | 6% | 100% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 8 | 44% | 88% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 22% | 75% |
| Sorts : Ghost + Smite | 10 | 56% | 90% |
| Sorts : Flash + Smite | 8 | 44% | 50% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWR) | 18 | 100% | 72% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Approach Velocity]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 7 | 39% | 86% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Approach Velocity]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 11% | 50% |

**Objets les plus achetés** : [[Death's Dance]] 78% (64% V) · [[Stridebreaker]] 67% (83% V) · [[Experimental Hexplate]] 50% (67% V) · [[Sundered Sky]] 39% (86% V) · [[Trinity Force]] 6% (0% V) · [[Ravenous Hydra]] 6% (0% V) · [[Sterak's Gage]] 6% (100% V) · [[Randuin's Omen]] 6% (100% V) · [[Mortal Reminder]] 6% (0% V) · [[Maw of Malmortius]] 6% (100% V)

### ADC : 10 parties · 40% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ravenous Hydra]] | 9 | 90% | 33% |
| 1er objet : [[Hubris]] | 1 | 10% | 100% |
| Core : [[Ravenous Hydra]] → [[Lord Dominik's Regards]] → [[Death's Dance]] | 2 | 20% | 50% |
| Core : [[Ravenous Hydra]] → [[Experimental Hexplate]] → [[Death's Dance]] | 1 | 10% | 100% |
| Core : [[Ravenous Hydra]] → [[Maw of Malmortius]] → [[Death's Dance]] | 1 | 10% | 100% |
| Bottes : [[Plated Steelcaps]] | 6 | 60% | 33% |
| Bottes : [[Boots of Swiftness]] | 1 | 10% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 6 | 60% | 33% |
| Départ : [[Long Sword]] + [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 1 | 10% | 100% |
| Sorts : Flash + Ghost | 10 | 100% | 40% |
| Compétences : Q>E>W (QWQEQRQEQE) | 10 | 100% | 40% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cash Back]] · [[Approach Velocity]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 30% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Approach Velocity]] · Adaptive Force, Adaptive Force, Health | 3 | 30% | 67% |

**Objets les plus achetés** : [[Ravenous Hydra]] 100% (40% V) · [[Death's Dance]] 60% (50% V) · [[Experimental Hexplate]] 30% (33% V) · [[Maw of Malmortius]] 30% (67% V) · [[Lord Dominik's Regards]] 30% (67% V) · [[Spirit Visage]] 10% (100% V) · [[Hubris]] 10% (100% V)

## Conseils
**Avec :**
- Olaf can combine Berserker Rage, Vicious Strikes, and Ragnarok at low life to become deceptively strong.
- The bonus healing granted by Vicious Strikes amplifies your Life Steal from all sources as well as heals from allies.

**Contre :**
- Olaf becomes more dangerous the lower life he is. Save your disables to finish him off.
- Preventing Olaf from reaching his axe will minimize the amount of harassment he can cause in the laning phase.
- Olaf has reduced defenses from damage during Ragnarok, despite being immune to disables. If you can't escape from Olaf during Ragnarok, try focusing your damage on him with your teammates.
