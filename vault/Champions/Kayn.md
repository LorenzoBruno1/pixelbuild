---
type: champion
id: Kayn
key: 141
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Assassin]
resource: Mana
attack: 10
defense: 6
magic: 1
difficulty: 8
---
# Kayn, the Shadow Reaper

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 199 apparitions : **7% de dégâts magiques**, soins 488/min, contrôle 0.5 s/min, encaisse 1822/min.
Tags : #AD · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 103 |
| Régén PV | 8 | 0.75 |
| Mana | 410 | 50 |
| Régén ressource | 11.5 | 0.95 |
| Armure | 38 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.669 | 2.7% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · The Darkin Scythe
Kayn wields an ancient weapon and fights Rhaast, the darkin within it, for control. Either the Darkin will triumph, or Kayn will master Rhaast and become the Shadow Assassin.

Darkin: Heal for a percentage of spell damage dealt to champions.

Shadow Assassin: For the first few seconds in combat with enemy champions, deal bonus damage.

- **Portée** : 0
- `KaynSlayerHealing` = 0.25 + 5e-05 × bonus Current HP
- `KaynAssBonusDamage` = {ee18a47b}
- Valeurs : `TransformationVariable` 0.6 · `PAmpCooldownAss` 8 · `PAmpDurationAss` 3 · `PAmpPercentBaseAss` 18.8 · `PAmpPercentPerLvlAss` 1.18 · `BonusHealRatio` 5e-05 · `SlayerHealing` 0.25 · `PassiveSecondFormDelayTooltip` 4 · `KaynAssMinValue` 0.2 · `KaynAssMaxValue` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Reaping Slash
Kayn dashes, then slashes. Both deal damage.

**Infobulle** : Kayn dashes then spins his scythe, dealing {{ totaldamage }} physical damage to enemies he passes through, then deals the damage again to nearby enemies.

Darkin Slayer: Instead deal {{ darkinflatdamage }} plus {{ darkinpercentdamage }} max Health physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 40
- **Portée** : 350
- `TotalDamage` = 75 / 105 / 135 / 165 / 195 + 85% bonus AD
- `DarkinPercentDamage` = 6 + 3.5% bonus AD
- `DarkinFlatDamage` = 65% AD
- Valeurs : `SlayerBaseMaxHPDamage` 6 · `SlayerMaxHPPer100BAD` 3.5 · `SlayerMaxHPPer100BADTOOLTIPONLY` 0.035 · `BonusADRatio` 0.85 · `BaseDamage` 75 / 105 / 135 / 165 / 195 · `SlayTADRatio` 0.65 · `MaxDmgToMonsters` 200 / 250 / 300 / 350 / 400 · `FlatBonusDmgToMonsters` 40 · `AoERadius` 300

### W · Blade's Reach
Kayn damages and slows targets in a line.

**Infobulle** : Kayn swipes his scythe upward, dealing {{ totaldamage }} physical damage and Slowing enemies hit by {{ e3 }}%, decaying over {{ e5 }} seconds.

Shadow Assassin: Kayn can move while using this Ability and increases its range.

Darkin Slayer: Additionally Knocks Up enemies hit for {{ e2 }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 700
- `TotalDamage` = 85 / 130 / 175 / 220 / 265 + 110% bonus AD
- Valeurs : `BaseDamage` 85 / 130 / 175 / 220 / 265 · `KnockupDuration` 1 · `SlowIntensity` -0.9 · `BoxWidth` 160 · `SlowDuration` 1.5 · `AssRange` 900

### E · Shadow Step
Kayn can walk through terrain.

**Infobulle** : Kayn gains {{ e1 }}% Move Speed, becomes Ghosted, and can move through Terrain for {{ e2 }} seconds. When he first enters terrain, he restores {{ totalhealing }} Health.

Being Immobilized and spending more than {{ e3 }} consecutive seconds outside of Terrain ends this Ability early.

Shadow Assassin: Gain {{ e5 }}% Move Speed, Slow immunity, and reduce the Cooldown to {{ assassincdreduction }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 19 / 17 / 15 / 13 s
- **Coût** : 90
- `TotalHealing` = 90 / 100 / 110 / 120 / 130 + 45% bonus AD
- Valeurs : `AssassinCDReduction` 10 · `AssMS` 70 · `MS` 40 · `WallWalkDuration` 7 / 7.5 / 8 / 8.5 / 9 · `LingerTime` 1.5 · `WarningParticleRange` 1250 · `MaxInCombatTime` 1.5 · `HealAmount` 90 / 100 / 110 / 120 / 130 · `HealBADRatio` 0.45

### R · Umbral Trespass
Kayn hides in an enemy's body, dealing massive damage when he bursts out.

**Infobulle** : Passive: Champions damaged by Kayn are marked for 3.15 seconds.

Kayn infests a marked enemy, becoming Untargetable. After {{ infestduration }} seconds or after Recasting, Kayn bursts out, dealing {{ damage }} physical damage to the enemy.

Shadow Assassin: Increases this Ability's range, the distance Kayn exits, and refreshes The Darkin Scythe's Cooldown on exit.

Darkin Slayer: Instead deals {{ slayerdamage }} max Health physical damage and restores {{ healvalue }} Health ({{ slayerhealpercent*100 }}% damage amount).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 550
- `Damage` = 150 / 250 / 350 + 150% bonus AD
- `SlayerDamage` = 0.15 + 0.1% bonus AD
- Valeurs : `BaseDamage` 150 / 250 / 350 · `MinimumInfestTime` 0.5 · `InfestDuration` 2.5 · `JumpOutDistance` 300 · `SlayerMaxHPBaseDamage` 0.15 · `SlayerMaxHPDamagerPer100AD` 0.001 · `SlayerHealPercent` 0.75 · `AssassinCastRange` 750 · `BaseCastRange` 550 · `AssassinJumpOutDistance` 500 · `AssCastRange` 750

## Builds observés (haut niveau)
Source : 114 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 114 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hubris]] | 51 | 45% | 55% |
| 1er objet : [[Voltaic Cyclosword]] | 45 | 40% | 49% |
| 1er objet : [[Eclipse]] | 8 | 7% | 62% |
| Core : [[Hubris]] → [[Lord Dominik's Regards]] → [[Voltaic Cyclosword]] | 10 | 9% | 70% |
| Core : [[Hubris]] → [[Serpent's Fang]] → [[Voltaic Cyclosword]] | 5 | 4% | 60% |
| Core : [[Hubris]] → [[Serylda's Grudge]] → [[Voltaic Cyclosword]] | 4 | 4% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 31 | 27% | 58% |
| Bottes : [[Mercury's Treads]] | 25 | 22% | 64% |
| Bottes : [[Plated Steelcaps]] | 14 | 12% | 57% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 23 | 20% | 56% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 11% | 46% |
| Sorts : Flash + Smite | 105 | 92% | 52% |
| Sorts : Smite + Ignite | 9 | 8% | 67% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEEREE) | 92 | 81% | 53% |
| Compétences : W>Q>E (QEWQQRWWWWQRQEEERE) | 22 | 19% | 55% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Adaptive Force, Adaptive Force, Health Scaling | 15 | 13% | 33% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Axiom Arcanist]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 8% | 33% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 75% (54% V) · [[Hubris]] 49% (54% V) · [[Lord Dominik's Regards]] 30% (65% V) · [[Serpent's Fang]] 26% (43% V) · [[Edge of Night]] 25% (68% V) · [[Axiom Arc]] 24% (67% V) · [[Bastionbreaker]] 18% (65% V) · [[Serylda's Grudge]] 17% (47% V) · [[Black Cleaver]] 14% (56% V) · [[Death's Dance]] 12% (71% V) · [[Eclipse]] 8% (56% V) · [[Guardian Angel]] 7% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Black Cleaver]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 64% V, ×7.0 plus souvent
- [[Serpent's Fang]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 50% V, ×1.9 plus souvent
- [[Edge of Night]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 65% V, ×1.8 plus souvent
- [[Serylda's Grudge]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×1.6 plus souvent
- [[Axiom Arc]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 79% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 60% V
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 75% V

**Face à (même poste)** : [[Graves]] 38% (8) · [[Lee Sin]] 75% (8) · [[Kindred]] 86% (7) · [[Wukong]] 33% (6) · [[Kha'Zix]] 20% (5) · [[Udyr]] 20% (5) · [[Shyvana]] 50% (4) · [[Jarvan IV]] 75% (4) · [[Nidalee]] 100% (4) · [[Naafiri]] 33% (3)

## Conseils
**Avec :**
- Look at the line-up of both your team and the enemy's team when picking your form.
- Remember that nearby enemies can see which wall you're in.

**Contre :**
- Umbral Trespass requires Kayn to damage a target first. Try to dodge Blade's Reach to deny him a long range cast of Umbral Trespass.
- When Kayn is in terrain near you, you will get a visual warning on the edge of the terrain he's in.
- Damage Kayn while he's in Shadow Step to shorten its duration, or apply hard crowd control (stun, charm, knockup, etc) to end Shadow Step immediately.
