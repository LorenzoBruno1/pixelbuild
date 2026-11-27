---
type: champion
id: Aatrox
key: 266
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Healer, Tank]
resource: Blood Well
attack: 8
defense: 4
magic: 3
difficulty: 4
---
# Aatrox, the Darkin Blade

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 421 apparitions : **8% de dégâts magiques**, soins 511/min, contrôle 0.8 s/min, encaisse 2298/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 114 |
| Régén PV | 3 | 0.5 |
| Blood Well | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 38 | 4.8 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.651 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Deathbringer Stance
Periodically, Aatrox's next basic attack deals bonus magic damage and heals him, based on the target's max health.

- **Portée** : 0
- `PDamage` = 0.04→0.1 (niv. 1→18)
- `PCooldown` = 22→10 (niv. 1→18)
- `MonsterDamageCap` = 100→320 (niv. 1→18)
- Valeurs : `PBonusAARange` 50 · `PChargeRate` 2 · `PDamageTADBonusLevel1` 0.15 · `PDamageTADBonusLevel18` 0.25 · `PStructureCap` 100 · `PHealShieldReduction` 0.4 · `PDebuffDuration` 3 · `PHealingMinionMod` 0.25 · `PHealingRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · The Darkin Blade
Aatrox slams his greatsword down, dealing physical damage. He can swing three times, each with a different area of effect.

**Infobulle** : Aatrox slams his greatsword, dealing {{ qdamage }} physical damage. If they are hit on the edge, they are briefly Knocked Up and they take {{ qedgedamage }} instead. This Ability can be Recast twice, each one changing shape and dealing 25% more damage than the previous one.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- `QDamage` = 10 / 25 / 40 / 55 / 70 + 60% / 67.5% / 75% / 82.5% / 90% AD
- `QMinionDamage` = ByCharLevelBreakpoints
- Valeurs : `QBaseDamage` 10 / 25 / 40 / 55 / 70 · `QTotalADRatio` 0.6 / 0.675 / 0.75 / 0.825 / 0.9 · `QSweetSpotBonus` 0.75 · `QKnockupDuration` 0.25 · `QRampBonus` 0.25 · `QMonsterBonus` 25 · `QExtensionTime` 4

### W · Infernal Chains
Aatrox smashes the ground, dealing damage to the first enemy hit. Champions and large monsters have to leave the impact area quickly or they will be dragged to the center and take the damage again.

**Infobulle** : Aatrox fires a chain, Slowing the first enemy hit by {{ wslowpercentage*-100 }}% for {{ wslowduration }} seconds and dealing {{ wdamage }} physical damage. Champions and large jungle monsters have {{ wslowduration }} seconds to leave the impact area or be Pulled back to the center and damaged again for the same amount.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16.5 / 15 / 13.5 / 12 s
- **Portée** : 825
- `WDamage` = 30 / 40 / 50 / 60 / 70 + 40% AD
- Valeurs : `WBaseDamage` 30 / 40 / 50 / 60 / 70 · `WBonusADRatio` 0.4 · `WSlowPercentage` -0.25 / -0.275 / -0.3 / -0.325 / -0.35 · `WSlowDuration` 1.5 · `WTotalADRatio` 0.4

### E · Umbral Dash
Passively, Aatrox heals when damaging enemy champions. On activation, he dashes in a direction.

**Infobulle** : Passive: Aatrox heals for {{ totalevamp }} of the damage he deals to Champions.

Active: Aatrox dashes. He can use this Ability while winding up his other Abilities.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- `TotalEVamp` = 16 + 1.3% bonus Current HP
- Valeurs : `ESpellVamp` 16 · `EBonusAD` 15 / 25 / 35 / 45 / 55 · `EResistancePerAD` 10 / 15 / 20 / 25 / 30 · `EDashSpeed` 800 · `EMaxRange` 300 · `EDuration` 1.5 · `EBaseRechargeTime` 26 / 22 / 18 / 14 / 10 · `EMinRange` 75 · `ESpellVampEmpowered` 16 · `EVampHPRatio` 0.013

### R · World Ender
Aatrox unleashes his demonic form, fearing nearby enemy minions and gaining attack damage, increased healing, and Move Speed. If he gets a takedown, this effect is extended.

**Infobulle** : Aatrox reveals his true demonic form, Fearing nearby minions for {{ rminionfearduration }} seconds and gaining {{ rmovementspeedbonus*100 }}% Move Speed decaying over {{ rduration }} seconds. He also gains {{ rtotaladamp*100 }}% Attack Damage and increases self-healing by {{ rhealingamp*100 }}% for the duration.

Champion takedowns extend the duration of this effect by {{ rextension }} seconds and refresh the Move Speed effect.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `RDuration` 10 · `RERechargeBonus` 0.5 · `RMovementSpeed` 0.15 / 0.2 / 0.25 · `RMovementSpeedBonus` 0.6 / 0.8 / 1 · `RTotalADAmp` 0.2 / 0.3 / 0.4 · `RBonusADRange` 75 · `RSpeedMinDuration` 3 · `RFXExtraDuration` 0.6 · `RPercentBloodWellToBoostToMax` 0.8 · `RHealingAmp` 0.5 / 0.75 / 1 · `RExtension` 5 · `RFearRadius` 600 · `RMinionFearDuration` 3 · `RChampionFearDuration` 1

## Builds observés (haut niveau)
Source : 217 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 176 parties · 61% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 76 | 43% | 59% |
| 1er objet : [[Spear of Shojin]] | 36 | 20% | 61% |
| 1er objet : [[Black Cleaver]] | 18 | 10% | 72% |
| Core : [[Eclipse]] → [[Spear of Shojin]] → [[Death's Dance]] | 5 | 3% | 60% |
| Core : [[Eclipse]] → [[Death's Dance]] → [[Sundered Sky]] | 4 | 2% | 50% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 4 | 2% | 100% |
| Bottes : [[Plated Steelcaps]] | 113 | 64% | 61% |
| Bottes : [[Mercury's Treads]] | 46 | 26% | 59% |
| Bottes : [[Gluttonous Greaves]] | 3 | 2% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 43 | 24% | 58% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 43 | 24% | 58% |
| Sorts : Flash + Ignite | 98 | 56% | 57% |
| Sorts : Flash + Teleport | 63 | 36% | 65% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 175 | 99% | 61% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Bone Plating]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health Scaling | 50 | 28% | 52% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 4 | 2% | 75% |

**Objets les plus achetés** : [[Eclipse]] 45% (61% V) · [[Spear of Shojin]] 38% (61% V) · [[Death's Dance]] 32% (59% V) · [[Black Cleaver]] 25% (73% V) · [[Sundered Sky]] 24% (60% V) · [[Voltaic Cyclosword]] 14% (72% V) · [[Maw of Malmortius]] 11% (75% V) · [[Sterak's Gage]] 10% (78% V) · [[Serylda's Grudge]] 6% (70% V) · [[Edge of Night]] 5% (56% V) · [[Spirit Visage]] 4% (88% V) · [[Serpent's Fang]] 4% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Voltaic Cyclosword]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 68% V, ×2.6 plus souvent
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 67% V, ×2.4 plus souvent
- [[Black Cleaver]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 73% V, ×1.6 plus souvent
- [[Death's Dance]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 38% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 32 parties, 66% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 40% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 78 parties, 65% V

**Face à (même poste)** : [[Yone]] 67% (9) · [[Irelia]] 67% (9) · [[Renekton]] 100% (7) · [[Camille]] 29% (7) · [[Jayce]] 71% (7) · [[K'Sante]] 71% (7) · [[Fiora]] 83% (6) · [[Mordekaiser]] 40% (5) · [[Darius]] 60% (5) · [[Dr. Mundo]] 60% (5)

### Jungle : 41 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hubris]] | 15 | 37% | 73% |
| 1er objet : [[Voltaic Cyclosword]] | 10 | 24% | 50% |
| 1er objet : [[Profane Hydra]] | 6 | 15% | 17% |
| Core : [[Hubris]] → [[Death's Dance]] → [[Sundered Sky]] | 5 | 12% | 100% |
| Core : [[Voltaic Cyclosword]] → [[Death's Dance]] → [[Sundered Sky]] | 2 | 5% | 50% |
| Core : [[Hubris]] → [[Lord Dominik's Regards]] → [[Sundered Sky]] | 2 | 5% | 50% |
| Bottes : [[Plated Steelcaps]] | 22 | 54% | 50% |
| Bottes : [[Mercury's Treads]] | 12 | 29% | 67% |
| Bottes : [[Gluttonous Greaves]] | 1 | 2% | 100% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 16 | 39% | 75% |
| Départ : [[Scorchclaw Pup]] | 7 | 17% | 29% |
| Sorts : Flash + Smite | 41 | 100% | 56% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRW) | 41 | 100% | 56% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 8 | 20% | 75% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 15% | 83% |

**Objets les plus achetés** : [[Sundered Sky]] 68% (68% V) · [[Death's Dance]] 44% (61% V) · [[Hubris]] 37% (73% V) · [[Voltaic Cyclosword]] 34% (43% V) · [[Maw of Malmortius]] 17% (100% V) · [[Lord Dominik's Regards]] 15% (67% V) · [[Profane Hydra]] 15% (17% V) · [[Serpent's Fang]] 12% (40% V) · [[Spear of Shojin]] 12% (80% V) · [[Edge of Night]] 10% (25% V) · [[Mortal Reminder]] 7% (67% V) · [[Serylda's Grudge]] 7% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 50% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 43% V

**Face à (même poste)** : [[Lee Sin]] 60% (5) · [[Udyr]] 100% (4) · [[Jarvan IV]] 33% (3) · [[Elise]] 33% (3) · [[Graves]] 67% (3)

## Conseils
**Avec :**
- Use Umbral Dash while casting The Darkin Blade to increase your chances of hitting the enemy.
- Crowd Control abilities like Infernal Chains or your allies' immobilizing effects will help you set up The Darkin Blade.
- Cast World Ender when you are sure you can force a fight.

**Contre :**
- Aatrox's attacks are very telegraphed, so use the time to dodge the hit zones.
- Aatrox's Infernal Chains are easier to exit when running towards the sides or at Aatrox.
- Keep your distance when Aatrox uses his Ultimate to prevent him from reviving.
