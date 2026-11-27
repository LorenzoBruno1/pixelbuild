---
type: champion
id: Varus
key: 110
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 7
defense: 3
magic: 4
difficulty: 2
---
# Varus, the Arrow of Retribution

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 263 apparitions : **38% de dégâts magiques**, soins 142/min, contrôle 0.9 s/min, encaisse 1127/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 105 |
| Régén PV | 3.5 | 0.55 |
| Mana | 320 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 24 | 4 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.658 | 3.5% |
| Portée | 575 | |
| Vitesse | 330 | |

## Passif · Living Vengeance
On kill or assist, Varus temporarily gains Attack Damage and Ability Power. This bonus is larger if the enemy is a champion.

- **Portée** : 650
- `MinionAS` = ByCharLevelBreakpoints
- `ChampionAS` = 0.3
- `ASDuration` = ByCharLevelBreakpoints
- `MinionAD` = 1400% bonus stat4
- `MinionAP` = 1400% bonus stat4
- `ChampionAD` = 4200% bonus stat4
- `ChampionAP` = 4200% bonus stat4
- Valeurs : `PassiveAS` 0.3 · `PassiveASMinion` 0.1 · `PassiveASRatio` 0.4 · `PassiveASRatioMinion` 0.2 · `AStoADMinion` 14 · `AStoAPMinion` 14 · `AStoADChampion` 42 · `AStoAPChampion` 42 · `NewASCap` 3.33

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piercing Arrow
Varus readies and then fires a powerful shot that gains extra range and damage the longer he spends preparing to fire.

**Infobulle** : Begin Charging: Varus draws back his next shot, Slowing himself by {{ movespeedmod*-100 }}%. After {{ maxchannelduration }} seconds, if not fired, Varus will cancel the Ability and refund {{ manarefund*100 }}% of its Mana cost.

Release: Varus releases the arrow, dealing {{ totaldamagemin }} physical damage, reduced by {{ falloffpercent*100 }}% per enemy hit (minimum {{ mindamagepercent*100 }}%). Damage and Blight detonation effects are increased by up to {{ maxchannelamp*100 }}% based on charge time (up to to {{ totaldamagemax }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 925
- `{b3ef3984}` = 50 / 100 / 150 / 200 / 250 + 80% bonus AD
- Valeurs : `BaseDamageMin` 50 / 100 / 150 / 200 / 250 · `tADRatioMin` 0.8 · `MaxChannelAmp` 0.7 · `FalloffPercent` 0.15 · `ManaRefund` 0.5 · `MaxChannelDuration` 4 · `CDRefund` 3 · `MoveSpeedMod` -0.2 · `MinDamagePercent` 0.33

### W · Blighted Quiver
Passive: Varus' basic attacks deal bonus magic damage and apply Blight. Varus' other abilities detonate Blight, dealing magic damage based on the target's maximum Health. Active: Varus empowers his next Piercing Arrow.

**Infobulle** : Passive: Varus' Attacks deal an additional {{ onhitdamage }} magic damage and apply a Blight stack for {{ debuffduration }} seconds (max {{ maxstacks }} stacks).

Varus' other Abilities detonate Blight stacks dealing {{ percenthpperstack }} max Health magic damage per stack (max {{ maxpercenthpperstack }} max Health damage). Detonating Blight on champions and epic monsters also reduces his basic Abilities' Cooldowns by {{ cdrperblightstack*100 }}% of their Maximum per stack.

Active: Varus' next Piercing Arrow deals an additional {{ qempowerpercenthp }} missing Health magic damage, increased up to {{ maxqempowerpercenthp }} missing Health damage based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 40 s
- **Portée** : 750
- `PercentHPPerStack` = 0.025 / 0.03 / 0.035 / 0.04 / 0.045 + StatBySubPart
- `QEmpowerPercentHP` = 0.06 / 0.07 / 0.08 / 0.09 / 0.1
- `OnHitDamage` = 4 / 10 / 16 / 22 / 28 + 30% AP + 20% bonus AD
- Valeurs : `VarusWDebuffDuration` 6 · `VarusWMaxStacks` 3 · `MaxMonsterDamage` 120 · `BasePercentHPPerStack` 0.025 / 0.03 / 0.035 / 0.04 / 0.045 · `QEmpowerMonsterCap` 360 · `VarusWOnHitDamage` 4 / 10 / 16 / 22 / 28 · `CDRPerBlightStack` 0.11 · `VarusWMaxChargeHPDamage` 1.7 · `OnHitRatio` 0.3 · `OnHitADRatio` 0.2 · `WQHealthDamage` 0.06 / 0.07 / 0.08 / 0.09 / 0.1 · `DebuffDuration` 6 · `MaxStacks` 3

### E · Hail of Arrows
Varus fires a hail of arrows that deal physical damage and desecrate the ground. Desecrated ground slows enemies' Move Speed and reduces their self healing and regeneration.

**Infobulle** : Varus fires a hail of arrows that deals {{ totaldamage }} physical damage and desecrates the ground for {{ groundduration }} seconds, Slowing enemies by {{ slowpercent*-100 }}% and applying {{ grievousamount*100 }}% Grievous Wounds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Coût** : 90
- **Portée** : 925
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `GrievousAmount` 0.4 · `GrievousDuration` 0.5 · `BonusADRatio` 0.9 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `SlowPercent` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `AoERange` 300 · `DebuffDuration` 4 · `GroundDuration` 4

### R · Chain of Corruption
Varus flings out a damaging tendril of corruption that immobilizes the first enemy champion hit and then spreads towards nearby uninfected champions, immobilizing them too on contact.

**Infobulle** : Varus flings out a tendril of corruption, Rooting the first champion hit for {{ rootduration }} seconds and dealing {{ totaldamage }} magic damage. Rooted enemies gain {{ passivestacks }} Blight stacks over the duration.

The corruption spreads from its target to uninfected enemy champions. If it reaches them, they take the same damage and Root.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- **Portée** : 1300
- `TotalDamage` = 150 / 250 / 350 + 100% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `RootDuration` 2 · `VarusRTargetAcquisitionRange` 650 · `PassiveStacksAdded` 3 · `TimeBetweenStackAddition` 0.5 · `VarusRTargetLeashRange` 600 · `VarusRLeashTimer` 1.75 · `VarusWDebuffDuration` 6 · `VarusWMaxStacks` 3 · `PassiveStacks` 3

## Builds observés (haut niveau)
Source : 167 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 139 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 83 | 60% | 51% |
| 1er objet : [[Youmuu's Ghostblade]] | 36 | 26% | 44% |
| 1er objet : [[Voltaic Cyclosword]] | 7 | 5% | 57% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 43 | 31% | 51% |
| Core : [[Youmuu's Ghostblade]] → [[Manamune]] → [[Edge of Night]] | 12 | 9% | 58% |
| Core : [[Statikk Shiv]] → [[Dusk and Dawn]] → [[Guinsoo's Rageblade]] | 3 | 2% | 100% |
| Bottes : [[Gluttonous Greaves]] | 60 | 43% | 55% |
| Bottes : [[Boots of Swiftness]] | 26 | 19% | 42% |
| Bottes : [[Ionian Boots of Lucidity]] | 16 | 12% | 62% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 49 | 35% | 51% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 48 | 34% | 54% |
| Sorts : Flash + Barrier | 64 | 46% | 53% |
| Sorts : Exhaust + Flash | 39 | 28% | 41% |
| Compétences : Q>W>E (QWEQQRQWQWRWW) | 88 | 63% | 53% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 37 | 27% | 46% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 19 | 14% | 53% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 8 | 6% | 62% |

**Objets les plus achetés** : [[Statikk Shiv]] 60% (51% V) · [[Guinsoo's Rageblade]] 50% (53% V) · [[Terminus]] 35% (49% V) · [[Youmuu's Ghostblade]] 27% (43% V) · [[Manamune]] 25% (54% V) · [[Jak'Sho, The Protean]] 16% (52% V) · [[Edge of Night]] 15% (48% V) · [[Voltaic Cyclosword]] 11% (40% V) · [[Zhonya's Hourglass]] 9% (69% V) · [[Serylda's Grudge]] 9% (33% V) · [[Serpent's Fang]] 8% (46% V) · [[Bastionbreaker]] 5% (43% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 73% V, ×5.0 plus souvent
- [[Edge of Night]] si ≥ 2 assassins ennemis : vs burst, 16 parties, 50% V, ×2.9 plus souvent
- [[Edge of Night]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 40% V, ×2.1 plus souvent
- [[Voltaic Cyclosword]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 38% V, ×1.9 plus souvent
- [[Jak'Sho, The Protean]] si ≥ 2 assassins ennemis : vs burst, 15 parties, 47% V, ×1.7 plus souvent
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 46% V

**Face à (même poste)** : [[Jhin]] 35% (20) · [[Caitlyn]] 64% (11) · [[Kalista]] 82% (11) · [[Yunara]] 46% (11) · [[Kai'Sa]] 30% (10) · [[Ezreal]] 50% (8) · [[Tristana]] 71% (7) · [[Corki]] 71% (7) · [[Jinx]] 33% (6) · [[Aphelios]] 60% (5)

### Top : 28 parties · 68% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 10 | 36% | 60% |
| 1er objet : [[Experimental Hexplate]] | 9 | 32% | 56% |
| 1er objet : [[Dusk and Dawn]] | 9 | 32% | 89% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 5 | 18% | 60% |
| Core : [[Dusk and Dawn]] → [[Hextech Rocketbelt]] → [[Shadowflame]] | 1 | 4% | 100% |
| Core : [[Experimental Hexplate]] → [[Dusk and Dawn]] → [[Riftmaker]] | 1 | 4% | 0% |
| Bottes : [[Plated Steelcaps]] | 11 | 39% | 91% |
| Bottes : [[Mercury's Treads]] | 6 | 21% | 17% |
| Bottes : [[Gluttonous Greaves]] | 5 | 18% | 60% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 25% | 71% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 6 | 21% | 83% |
| Sorts : Exhaust + Flash | 14 | 50% | 79% |
| Sorts : Flash + Ghost | 6 | 21% | 67% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEEREE) | 21 | 75% | 71% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 7 | 25% | 57% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 2 | 7% | 0% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health | 2 | 7% | 100% |

**Objets les plus achetés** : [[Statikk Shiv]] 61% (65% V) · [[Dusk and Dawn]] 50% (79% V) · [[Experimental Hexplate]] 36% (60% V) · [[Guinsoo's Rageblade]] 32% (56% V) · [[Terminus]] 25% (71% V) · [[Zhonya's Hourglass]] 21% (67% V) · [[Riftmaker]] 14% (75% V) · [[Hextech Rocketbelt]] 7% (100% V) · [[Shadowflame]] 4% (100% V) · [[Jak'Sho, The Protean]] 4% (100% V) · [[Banshee's Veil]] 4% (0% V) · [[Void Staff]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 88% V

**Face à (même poste)** : [[Sion]] 67% (3) · [[Ambessa]] 67% (3) · [[Jax]] 100% (3)

## Conseils
**Avec :**
- An early point in Blighted Quiver helps harass enemy champions and get killing blows on minions.
- During short range fights it's sometimes best to fire Piercing Arrow quickly, rather than charging it to full power.
- Try to take advantage of Piercing Arrow's very long range to snipe at enemy champions before a fight or as they're trying to flee.

**Contre :**
- If you are affected by Blight, Varus' abilities will deal extra damage to you.
- When he gets a kill or assist, Varus temporarily gains Attack Speed and is much more dangerous.
- You'll get bound in place if a tendril from Varus' ultimate, Chain of Corruption, reaches you. You can cause the tendril to die however by running far enough away from it.
