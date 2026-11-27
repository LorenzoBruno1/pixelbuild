---
type: champion
id: Belveth
key: 200
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Healer, Tank]
resource: None
attack: 4
defense: 2
magic: 7
difficulty: 10
---
# Bel'Veth, the Empress of the Void

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 210 apparitions : **10% de dégâts magiques**, soins 543/min, contrôle 0.6 s/min, encaisse 2088/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 105 |
| Régén PV | 6 | 0.6 |
| Ressource | 45 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 28 | 5 |
| RM | 32 | 2.05 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.67 | 0% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · Death in Lavender 
Bel'Veth gains permanent attack speed stacks after taking down large minions and monsters and champions. She also gains temporary bonus attack speed after using an ability.

- **Portée** : 0
- `AttackSpeedPerStack` = {4ce08984}
- `SheenSpeedPerStack` = 0.2→0.2 (niv. 1→18)
- Valeurs : `MonsterStacks` 1 · `ChampionStacks` 2 · `ARAMBonusStacks` 1 · `TakedownDuration` 4 · `SheenDuration` 3 · `BaronBuffDuration` 180 · `SheenNumberOfAttacks` 2 · `AttackADRatio` 1 · `OnHitRatio` 1 · `BrawlBonusStacks` 2 · `ASPerStackLevel1Value` 0.1 · `ASPerStackInitialBonusPerLevel` 0.05 · `ASPerStackLevel6BonusPerLevel` 0.1 · `ASPerStackLevel11BonusPerLevel` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Void Surge
Bel'Veth dashes in a chosen direction and damages all enemies she passes through.

**Infobulle** : Bel'Veth dashes, dealing {{ basedamage }} physical damage to enemies she passes through.

Each direction has an unique Cooldown of {{ f1 }} seconds that scales down based on her Attack Speed.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 / 3.25 / 2.5 / 1.75 / 1 s
- **Portée** : 450
- `BaseDamage` = 12 / 14 / 16 / 18 / 20 + 105% AD
- `{290ee56e}` = 100% stat4
- Valeurs : `PerSideCooldown` 16 / 15 / 14 / 13 / 12 · `PerSideCDAttackSpeedMultiplier` 0.2 · `BaseDashSpeed` 850 · `DashDistance` 400 · `MaxDistanceOverWalls` 625 · `RiftDashSpeed` 1500 · `CDReduction` 0.5 · `AttackSpeed` 0.4 · `NumberOfAttacks` 2 · `SpeedDuration` 4 · `AttackSpeedDuration` 2 · `BaseHealthSteal` 0.01 / 0.02 / 0.03 / 0.04 / 0.05 · `ADRatio` 1.05 · `Damage` 12 / 14 / 16 / 18 / 20 · `MonsterMod` 70 · `MinonMod` 1

### W · Above and Below
Bel'Veth slams her tail to the ground, damaging, knocking up, and slowing her enemies.

**Infobulle** : Bel'Veth slams her tail, dealing {{ damage }} magic damage, Knocking Up foes for {{ duration }} seconds, and Slowing them by {{ slowpercent*100 }}% for {{ slowduration }} seconds. If a champion is hit, this refreshes the Cooldown of Void Surge in that direction.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 715
- `Damage` = 80 / 140 / 200 / 260 / 320 + 150% bonus AP
- Valeurs : `Duration` 0.6 / 0.7 / 0.8 / 0.9 / 1 · `BaseDamage` 80 / 140 / 200 / 260 / 320 · `SlowPercent` 0.3 · `SlowDuration` 2

### E · Royal Maelstrom
Bel'Veth roots herself in place, channeling a storm of slashes around her that targets the lowest-health enemy and grants her lifesteal and damage reduction.

**Infobulle** : Bel'Veth channels and slashes around herself, gaining {{ drpercent*100 }}% Damage Reduction, {{ totallifesteal }} Life Steal, and Attacking {{ f2.0 }} times over {{ totalduration }} seconds with the number of Attacks increasing based on her Attack Speed. Each Attack strikes the lowest-health enemy, dealing {{ damageperstrike }} to {{ maxdamageperstriketooltip }} physical damage based on the target's missing Health.

Using another Ability or Recasting ends this Ability early.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 21 / 18 / 15 / 12 s
- **Portée** : 500
- `TotalStrikes` = 6 + ProductOfSubParts
- `DamagePerStrike` = 10 / 12 / 14 / 16 / 18 + 12% AD
- `TotalLifesteal` = BonusLifesteal
- Valeurs : `TotalDuration` 1.5 · `AttackSpeedMult` 8 · `DamagePerHit` 10 / 12 / 14 / 16 / 18 · `OnHitRatio` 0.12 · `NumberOfStrikes` 6 · `MonsterMod` 2 · `MissingHealthMult` 1 · `DRPercent` 0.2 / 0.3 / 0.4 / 0.5 / 0.6 · `BonusLifeSteal` 0.2 / 0.25 / 0.3 / 0.35 / 0.4

### R · Endless Banquet
Bel'Veth consumes Void coral remnants, transforming into her true form and increasing her max health, attack range, and attack speed. Consuming the Void coral remnants of a Void epic monster will grant her the power to summon Void remora.

**Infobulle** : Passive: Attacks deal an additional {{ finalonhitdamage }} true damage, stacking infinitely. Takedowns against champions and epic monsters leave behind a piece of Void Coral.

Active: Bel'Veth consumes a Void Coral, gaining {{ passivestacksondevour }} Lavender stack and activating her true form. Void Coral from void epic monsters causes minions that die nearby to become Void Remora. While casting, Bel'Veth Slows nearby enemies before exploding, dealing {{ totalexplosiondamage }} + {{ missinghealthdamage*100 }}% missing-Health true damage.

In her true form, Bel'Veth gains {{ maxhealthondevour }} max Health, {{ bonusaarange }} Attack range, {{ totalasmod*100 }}% Total Attack Speed, and Void Surge can pass through walls.

True form lasts {{ steroidduration }} seconds, increased to {{ steroiddurationupgrade }} seconds at {{ stackthresholdforupgrade }} Lavender stacks. At {{ stackthresholdforpermanent }} Lavender stacks, true form lasts until death.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1 s
- **Portée** : 450
- `FinalOnHitDamage` = 2 / 4 / 6 + 3% bonus AD
- `MaxHealthOnDevour` = 100 / 250 / 400 + 150% bonus AD + 150% AP
- `TotalExplosionDamage` = 150 / 200 / 250 + 150% AP
- Valeurs : `PassiveStacksOnDevour` 1 · `OnHitDamage` 2 / 4 / 6 · `CorpseDuration` 15 · `BaseDamage` 150 / 200 / 250 · `MissingHealthDamage` 0.2 · `AoERange` 500 · `MaxExecuteVsMonsters` 1500 · `SteroidDuration` 45 · `SteroidDurationUpgrade` 90 · `StackThresholdForUpgrade` 40 · `StackThresholdForPermanent` 80 · `VoidDuration` 180 · `MinionRadius` 1000 · `BonusAARange` 25 / 75 / 125 · `RPassiveStackDuration` 5 · `BaseMaxHealth` 100 / 250 / 400 · `TotalASMod` 0.06 / 0.13 / 0.2 · `MaxEpicMonsterStacks` 8 · `VoidlingHPScale` 0.2 / 0.45 / 0.7 · `VoidlingADScale` 1.1 · `MeleeVoidlingSkinScaleMod` 0.15 · `VoidlingMovementSpeedMod` 100 · `SizeIncreasePercent` 0.05 / 0.13 / 0.21

## Builds observés (haut niveau)
Source : 120 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 120 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 119 | 99% | 53% |
| 1er objet : [[Yun Tal Wildarrows]] | 1 | 1% | 0% |
| Core : [[Kraken Slayer]] → [[Blade of The Ruined King]] → [[Death's Dance]] | 35 | 29% | 77% |
| Core : [[Kraken Slayer]] → [[Guinsoo's Rageblade]] → [[Blade of The Ruined King]] | 12 | 10% | 58% |
| Core : [[Kraken Slayer]] → [[Death's Dance]] → [[Stridebreaker]] | 5 | 4% | 80% |
| Bottes : [[Mercury's Treads]] | 46 | 38% | 61% |
| Bottes : [[Plated Steelcaps]] | 41 | 34% | 61% |
| Bottes : [[Gluttonous Greaves]] | 3 | 2% | 67% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 50 | 42% | 58% |
| Départ : [[Mosstomper Seedling]] + [[Stealth Ward]] | 13 | 11% | 54% |
| Sorts : Flash + Smite | 119 | 99% | 53% |
| Sorts : Exhaust + Smite | 1 | 1% | 0% |
| Compétences : Q>E>W (QEWQQRQEQEEREWWWRW) | 120 | 100% | 52% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cash Back]] · [[Triple Tonic]] · Adaptive Force, Adaptive Force, Health | 44 | 37% | 61% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cash Back]] · [[Triple Tonic]] · Adaptive Force, Adaptive Force, Health | 10 | 8% | 30% |

**Objets les plus achetés** : [[Kraken Slayer]] 99% (53% V) · [[Blade of The Ruined King]] 64% (61% V) · [[Death's Dance]] 47% (71% V) · [[Terminus]] 22% (69% V) · [[Guinsoo's Rageblade]] 20% (46% V) · [[Wit's End]] 12% (80% V) · [[Stridebreaker]] 8% (50% V) · [[Guardian Angel]] 8% (78% V) · [[Jak'Sho, The Protean]] 7% (62% V) · [[Randuin's Omen]] 5% (50% V) · [[Lord Dominik's Regards]] 3% (50% V) · [[Yun Tal Wildarrows]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Terminus]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 59% V, ×2.2 plus souvent
- [[Wit's End]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 78% V, ×2.0 plus souvent
- [[Guinsoo's Rageblade]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 21% V, ×1.9 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 29 parties, 52% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 26 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 19 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 65% V

**Face à (même poste)** : [[Qiyana]] 33% (9) · [[Nidalee]] 38% (8) · [[Taliyah]] 83% (6) · [[Jarvan IV]] 17% (6) · [[Kindred]] 33% (6) · [[Talon]] 60% (5) · [[Lee Sin]] 60% (5) · [[Viego]] 50% (4) · [[Rek'Sai]] 25% (4) · [[Shaco]] 50% (4)

## Conseils
**Avec :**
-

**Contre :**
-
