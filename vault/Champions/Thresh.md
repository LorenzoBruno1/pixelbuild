---
type: champion
id: Thresh
key: 412
patch: "16.23.1"
classes: [Support, Tank]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 5
defense: 6
magic: 6
difficulty: 7
---
# Thresh, the Chain Warden

Classes : [[Support]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 744 apparitions : **83% de dégâts magiques**, soins 147/min, contrôle 1.4 s/min, encaisse 1591/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 120 |
| Régén PV | 7 | 0.55 |
| Mana | 274 | 44 |
| Régén ressource | 6 | 0.8 |
| Armure | 33 | 0 |
| RM | 30 | 1.55 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 450 | |
| Vitesse | 330 | |

## Passif · Damnation
Thresh can harvest the souls of enemies that die near him, permanently granting him Armor and Ability Power.

- **Portée** : 0
- `CurrentSoulBonus` = BuffCounterByNamedDataValue
- Valeurs : `StatValuePerSoul` 1 · `SoulsToGainOnPickUp` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Death Sentence
Thresh binds an enemy in chains and pulls them toward him. Activating this ability a second time pulls Thresh to the enemy.

**Infobulle** : Thresh throws out his scythe, Stunning the first unit hit and Pulling them towards Thresh for {{ tauntlength }} seconds. The scythe does {{ totaldamage }} magic damage and also grants True Sight for the duration.

Thresh can Recast this Ability to pull himself to the enemy.

If this Ability hits, its Cooldown is reduced by {{ hitbonuscooldown }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 19 / 16.5 / 14 / 11.5 / 9 s
- **Coût** : 70
- **Portée** : 1075
- `TotalDamage` = 100 / 150 / 200 / 250 / 300 + 90% AP
- Valeurs : `BaseDamage` 100 / 150 / 200 / 250 / 300 · `APRatio` 0.9 · `TauntLength` 1.5 · `SlowPercent` 75 · `HitBonusCooldown` 2

### W · Dark Passage
Thresh throws out a lantern that shields nearby allied Champions from damage. Allies can click the lantern to dash to Thresh.

**Infobulle** : Thresh throws his lantern, allowing an ally to click on it to dash to Thresh.

The lantern also grants {{ totalshield }} Shield for {{ shieldduration }} seconds to Thresh and the first ally champion to come in contact with it.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 20 / 19 / 18 / 17 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 950
- `TotalShield` = 50 / 70 / 90 / 110 / 130 + BuffCounterByNamedDataValue
- Valeurs : `ShieldPerSoul` 2 · `LanternDuration` 6 · `BaseShieldValue` 50 / 70 / 90 / 110 / 130 · `ShieldDuration` 4

### E · Flay
Thresh's attacks wind up, dealing more damage the longer he waits between attacks. When activated, Thresh sweeps his chain, knocking all enemies hit in the direction of the blow.

**Infobulle** : Passive: Thresh's Attacks deal additional damage based on how long since he last Attacked. They deal between {{ pattackdamagemin }} and {{ pattackdamagemax }} magic damage.

Active: Thresh whips his chains, Pulling or Pushing enemies in the direction of the swing. Enemies hit are also Slowed by {{ activeslowpercentage }}% for {{ slowduration }} second and take {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.2 / 11.5 / 10.8 / 10 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 500
- `PAttackDamageMin` = BuffCounterByCoefficient
- `PAttackDamageMax` = BuffCounterByCoefficient + 90% / 120% / 150% / 180% / 210% AD
- `TotalDamage` = 65 / 110 / 155 / 200 / 245 + 60% AP
- Valeurs : `PassiveADRatioTT` 0.9 / 1.2 / 1.5 / 1.8 / 2.1 · `PassiveADRatio` 90 / 120 / 150 / 180 / 210 · `APRatio` 0.6 · `ActiveBaseDamage` 65 / 110 / 155 / 200 / 245 · `ActiveSlowPercentage` 20 / 25 / 30 / 35 / 40 · `SlowDuration` 1 · `PassiveDmgPerSoul` 1.5 · `DmgPerSoul` 1.7 · `FullChargeDuration` 10 · `Icon1ThresholdPercentage` 0.3 · `Icon2ThresholdPercentage` 0.6 · `Icon3ThresholdPercentage` 0.975

### R · The Box
A prison of walls that slow and deal damage if broken.

**Infobulle** : Thresh creates a prison of spectral walls, Slowing champions by {{ slowamount }}% for {{ slowduration }} seconds and dealing {{ totaldamage }} magic damage. Walls break after one collision, and after one is broken, the rest deal no damage and Slow for half duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 450
- `TotalDamage` = 200 / 350 / 500 + 100% AP
- Valeurs : `ThreshRCageRadius` 400 · `ThreshRWallThickness` 30 · `ThreshRWallLength` 470 · `APRatio` 1 · `Damage` 200 / 350 / 500 · `SlowDuration` 2 · `SlowAmount` 99 · `WallDuration` 4

## Builds observés (haut niveau)
Source : 414 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 414 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 277 | 67% | 51% |
| 1er objet : [[Knight's Vow]] | 59 | 14% | 49% |
| 1er objet : [[Mikael's Blessing]] | 30 | 7% | 53% |
| Core : [[Locket of the Iron Solari]] → [[Zeke's Convergence]] → [[Knight's Vow]] | 22 | 5% | 55% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 12 | 3% | 58% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Knight's Vow]] | 9 | 2% | 89% |
| Bottes : [[Boots of Swiftness]] | 222 | 54% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 82 | 20% | 45% |
| Bottes : [[Mercury's Treads]] | 54 | 13% | 46% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 151 | 36% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 148 | 36% | 51% |
| Sorts : Flash + Heal | 182 | 44% | 53% |
| Sorts : Flash + Ignite | 177 | 43% | 51% |
| Compétences : Q>E>W (QEWQQRQEQEREE) | 230 | 56% | 50% |
| Compétences : Q>W>E (EQWQQRQWQWRW) | 129 | 31% | 57% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 51 | 12% | 43% |
| Runes : [[Glacial Augment]] · [[Hextech Flashtraption]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Bone Plating]] · [[Unflinching]] · Adaptive Force, Adaptive Force, Health Scaling | 30 | 7% | 63% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 80% (52% V) · [[Knight's Vow]] 54% (49% V) · [[Mikael's Blessing]] 19% (63% V) · [[Zeke's Convergence]] 12% (62% V) · [[Frozen Heart]] 9% (56% V) · [[Bandlepipes]] 9% (69% V) · [[Protoplasm Harness]] 2% (44% V) · [[Kaenic Rookern]] 2% (56% V) · [[Thornmail]] 2% (50% V) · [[Abyssal Mask]] 1% (100% V) · [[Randuin's Omen]] 1% (100% V) · [[Imperial Mandate]] 1% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zeke's Convergence]] si ≥ 2 healers ennemis : Anti-heal, 23 parties, 70% V, ×1.6 plus souvent
- [[Mikael's Blessing]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 50% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 28 parties, 50% V

**Face à (même poste)** : [[Nautilus]] 44% (32) · [[Alistar]] 41% (29) · [[Lulu]] 57% (28) · [[Karma]] 38% (24) · [[Seraphine]] 64% (22) · [[Blitzcrank]] 33% (18) · [[Janna]] 41% (17) · [[Rakan]] 50% (16) · [[Bard]] 47% (15) · [[Braum]] 57% (14)

## Conseils
**Avec :**
- Communication is key when making use of Thresh's lantern. Let your teammates know how you like to use it.
- Death Sentence and Flay can be combined in either cast order for powerful combinations.
- Thresh can collect souls without needing to kill units himself. Planning your map position to be near the most deaths will help to maximize soul collection.

**Contre :**
- Thresh's Death Sentence has a long cast time. Watch for the cast to begin to take evasive actions.
- Intentionally breaking a wall of The Box can allow a vulnerable ally to escape unscathed.
- Thresh relies on collecting souls for a portion of his defense and damage. Try punishing him when he moves to collect them.
