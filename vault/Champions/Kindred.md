---
type: champion
id: Kindred
key: 203
patch: "16.23.1"
classes: [Marksman]
profile: [AD, Healer]
resource: Mana
attack: 8
defense: 2
magic: 2
difficulty: 4
---
# Kindred, The Eternal Hunters

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 292 apparitions : **15% de dégâts magiques**, soins 616/min, contrôle 0.4 s/min, encaisse 1497/min.
Tags : #AD · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 595 | 104 |
| Régén PV | 7 | 0.55 |
| Mana | 300 | 35 |
| Régén ressource | 7 | 0.4 |
| Armure | 29 | 4.7 |
| RM | 33 | 1.1 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 500 | |
| Vitesse | 325 | |

## Passif · Mark of the Kindred
Kindred can mark targets to Hunt. Successfully completing a Hunt permanently empowers Kindred's basic abilities. Every 4 hunts completed also increases Kindred's basic attack range.

- **Portée** : 0
- `QMarkBonus` = BuffCounterByCoefficient
- `WMarkBonus` = BuffCounterByCoefficient
- `EMarkBonus` = BuffCounterByCoefficient
- `{d34fc902}` = 25
- Valeurs : `BaseHealAmount` 45 · `HealAmountPerLevel` 2 · `InitialMarkThreshold` 4 · `RangeIncrease` 25 · `FirstTierMultiplier` 3 · `ASPerMark` 0.05 · `EDamagePerMark` 0.5 · `AdditionalMarkThreshold` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dance of Arrows
Kindred tumbles and shoots up to three arrows at nearby targets.

**Infobulle** : Kindred vaults, firing an arrow at up to 3 enemies, dealing {{ totaldamage }} physical damage and gaining {{ totalqattackspeed }} Attack Speed for {{ baseasduration }} seconds.

While inside of Wolf's Frenzy, this Ability's Cooldown is reduced to {{ cdnewvalue }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 35
- **Portée** : 340
- `TotalQAttackSpeed` = 0.35 + BuffCounterByCoefficient
- `TotalDamage` = 40 / 65 / 90 / 115 / 140 + 75% bonus AD
- Valeurs : `DashSpeed` 500 · `DashSpeedScaling` 12 · `BaseASDuration` 4 · `CDNewValue` 4 / 3.5 / 3 / 2.5 / 2 · `BaseDamage` 40 / 65 / 90 / 115 / 140 · `BaseBonusAS` 0.35

### W · Wolf's Frenzy
Wolf enrages and attacks enemies around him.  Lamb passively gains stacks by moving and attacking. When fully charged, Lamb's next attack restores health.

**Infobulle** : Passive: Kindred gains stacks as they move and attack. At 100 stacks, Kindred's next Attack restores up to {{ attackheal }} Health based on their missing Health.

Active: Kindred claims a territory, ordering Wolf to bite at the last enemy Lamb Attacked. Wolf's bites deal {{ basewolfdamage }} plus {{ percentwolfdamage }} current Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 40
- **Portée** : 560
- `AttackHeal` = ByCharLevelBreakpoints
- `BaseWolfDamage` = 25 / 30 / 35 / 40 / 45 + 20% bonus AD + 20% AP
- `PercentWolfDamage` = 0.015 + BuffCounterByNamedDataValue
- Valeurs : `LambToWolfAttackSpeedConversionPercent` 0.25 · `RingRange` 800 · `APRatio` 0.2 · `CloneBasePercentDamage` 0.015 · `CloneDamageFlat` 25 / 30 / 35 / 40 / 45 · `CloneADRatio` 0.2 · `ClonePercentDamagePerBounty` 0.01 · `BaseCurrentHealthDamage` 1.5 · `ZoneDuration` 8.5 · `MonsterBonusDmg` 0.65 · `MonsterSlowAmount` 0.5

### E · Mounting Dread
Lamb fires a carefully placed shot, slowing the target. If Lamb attacks the target two more times, her third attack instead directs Wolf to pounce on the enemy, savaging them for massive damage.

**Infobulle** : Kindred weakens an enemy, Slowing them by {{ totalslow }}% for {{ slowduration }} second.

Kindred's third Attack against the target within {{ totalduration }} seconds of each other directs Wolf to pounce on the enemy, dealing an additional {{ basebitedamage }} plus {{ percentbitedamage }} missing Health physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12.5 / 11 / 9.5 / 8 s
- **Portée** : 500
- `BaseBiteDamage` = 80 / 110 / 140 / 170 / 200 + 100% bonus AD
- `PercentBiteDamage` = 0.05 + BuffCounterByCoefficient
- `TotalSlow` = 30 + 5% AP
- Valeurs : `MonsterCap` 200 · `BaseDamage` 80 / 110 / 140 / 170 / 200 · `SlowAmount` 30 · `SlowDuration` 1.5 · `TotalDuration` 4 · `StacksToProc` 4 · `SlowAPRatio` 0.05 · `BasePercentDamage` 0.05 · `CritMod` 0.5 · `BonusADRatio` 1

### R · Lamb's Respite
Lamb grants all living things inside a zone a respite from death. Until the effect ends, nothing can die. At the end, units are healed.

**Infobulle** : Kindred blesses the ground for {{ buffduration }} seconds, allowing no unit, ally, enemy, or neutral to die while inside. Upon reaching 10% Health, units can't be damaged or healed while still inside the zone.

When the blessing ends, all units inside heal for {{ healflat }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- **Portée** : 500
- Valeurs : `HealFlat` 225 / 300 / 375 · `BuffDuration` 4 · `AoERadius` 530

## Builds observés (haut niveau)
Source : 198 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 198 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 97 | 49% | 54% |
| 1er objet : [[Trinity Force]] | 93 | 47% | 50% |
| 1er objet : [[The Collector]] | 4 | 2% | 25% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[The Collector]] | 32 | 16% | 66% |
| Core : [[Trinity Force]] → [[Lord Dominik's Regards]] → [[The Collector]] | 15 | 8% | 40% |
| Core : [[Trinity Force]] → [[Mortal Reminder]] → [[The Collector]] | 13 | 7% | 62% |
| Bottes : [[Mercury's Treads]] | 57 | 29% | 53% |
| Bottes : [[Plated Steelcaps]] | 45 | 23% | 56% |
| Bottes : [[Berserker's Greaves]] | 17 | 9% | 59% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 74 | 37% | 60% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 28 | 14% | 39% |
| Sorts : Flash + Smite | 198 | 100% | 52% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEE) | 188 | 95% | 52% |
| Compétences : Q>E>W (WQEQQRQEQEREEWWR) | 9 | 4% | 44% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 30 | 15% | 60% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 17 | 9% | 47% |

**Objets les plus achetés** : [[The Collector]] 73% (55% V) · [[Kraken Slayer]] 49% (54% V) · [[Trinity Force]] 48% (49% V) · [[Lord Dominik's Regards]] 37% (60% V) · [[Hexoptics C44]] 23% (62% V) · [[Infinity Edge]] 18% (69% V) · [[Mortal Reminder]] 14% (59% V) · [[Rapid Firecannon]] 4% (56% V) · [[Guardian Angel]] 4% (56% V) · [[Serpent's Fang]] 2% (60% V) · [[Yun Tal Wildarrows]] 2% (60% V) · [[Wit's End]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 AD ennemis : vs physical damage, 44 parties, 59% V, ×1.6 plus souvent
- [[Infinity Edge]] si ≥ 2 assassins ennemis : vs burst, 21 parties, 57% V, ×1.6 plus souvent
- [[Hexoptics C44]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 62% V, ×1.5 plus souvent
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 58% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 34 parties, 56% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 29 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 27 parties, 63% V

**Face à (même poste)** : [[Lee Sin]] 53% (19) · [[Nidalee]] 55% (11) · [[Graves]] 46% (11) · [[Taliyah]] 27% (11) · [[Xin Zhao]] 50% (8) · [[Kayn]] 14% (7) · [[Qiyana]] 71% (7) · [[Jarvan IV]] 33% (6) · [[Viego]] 50% (6) · [[Bel'Veth]] 67% (6)

## Conseils
**Avec :**
- Moving around between attacks while jungling will help you avoid damage and also generate more heals from Wolf's Frenzy.
- Pick which Hunts you want to pursue carefully; getting many of them is the key to success as the game goes on.
- Don't go in first to a large team fight. Wait for your teammates to initiate.

**Contre :**
- Kindred is fragile - turn the pressure up on her, and she will be forced to play cautiously.
- Clear the Hunts Wolf activates on jungle camps to slow down Kindred's damage output.
- When Kindred uses Lamb's Respite get inside, it stops all champions from dying.
