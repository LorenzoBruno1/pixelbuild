---
type: champion
id: Nautilus
key: 111
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 6
magic: 6
difficulty: 6
---
# Nautilus, the Titan of the Depths

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 905 apparitions : **68% de dégâts magiques**, soins 134/min, contrôle 2.2 s/min, encaisse 2016/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 646 | 100 |
| Régén PV | 8.5 | 0.55 |
| Mana | 400 | 47 |
| Régén ressource | 8.65 | 0.5 |
| Armure | 39 | 4.95 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.706 | 1% |
| Portée | 175 | |
| Vitesse | 325 | |

## Passif · Staggering Blow
Nautilus' first Attack against a target deals increased physical damage and roots them briefly.

- **Portée** : 0
- `BonusDamage` = ByCharLevelFormula
- `TotalDamageTooltip` = ByCharLevelFormula + 100% AD
- `RootDuration` = ByCharLevelBreakpoints
- Valeurs : `PerTargetCD` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dredge Line
Nautilus hurls his anchor forward.  Colliding with an enemy pulls them and Nautilus together, dealing magic damage.  Colliding with terrain pulls Nautilus towards it.

**Infobulle** : Nautilus hurls his anchor forward. If it hits an enemy, Nautilus drags himself and the target together, dealing {{ qdamagecalc }} magic damage and Stunning them briefly. If the anchor hits terrain, Nautilus will drag himself towards it.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 1150
- `QDamageCalc` = 85 / 125 / 165 / 205 / 245 + 90% AP
- Valeurs : `BaseDamage` 85 / 125 / 165 / 205 / 245 · `TerrainCDR` 0.5 · `TerrainMana` 0.5 · `TerrainReduction` 0.5 · `TerrainManaRefund` 0.5

### W · Titan's Wrath
Nautilus gains a temporary Shield.  While it persists, his Attacks deal damage over time to his target and surrounding enemies.

**Infobulle** : Nautilus gains a {{ shieldcalc }} Shield for {{ shieldduration }} seconds. While the Shield persists, Nautilus' Attacks deal an additional {{ dotdamagecalc }} magic damage over 2 seconds to his target and all surrounding enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60
- **Portée** : 350
- `DotDamageCalc` = 30 / 40 / 50 / 60 / 70 + 40% AP
- `ShieldCalc` = 50 / 60 / 70 / 80 / 90 + 8% / 9% / 10% / 11% / 12% Current HP
- Valeurs : `ShieldBase` 50 / 60 / 70 / 80 / 90 · `ShieldHealthRatio` 0.08 / 0.09 / 0.1 / 0.11 / 0.12 · `ShieldDuration` 6 · `DotDamageBase` 30 / 40 / 50 / 60 / 70 · `DotDamageAPRatio` 0.4

### E · Riptide
Nautilus creates three exploding waves around himself. Each explosion damages and slows enemies.

**Infobulle** : Nautilus creates three exploding waves around himself, each dealing {{ damagecalc }} magic damage to enemies in the area and Slows them by {{ slowpercent*100 }}% decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 600
- `DamageCalc` = 55 / 90 / 125 / 160 / 195 + 50% AP
- `MonsterBonusCalc` = 125 / 165 / 205 / 245 / 285 + 50% AP
- Valeurs : `DamageBase` 55 / 90 / 125 / 160 / 195 · `SlowPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `SlowDuration` 1.25 · `MultiHitReduction` 0.5 · `DamageMonsterMod` 1.5 · `DamageAPRatio` 0.5 · `ExtraWavePenalty` 0.5 · `DamageRadius` 125 · `MonsterBonusDamage` 125 / 165 / 205 / 245 / 285

### R · Depth Charge
Nautilus fires a shockwave into the earth that chases an opponent. This shockwave rips up the earth above it, knocking enemies into the air. When it reaches the opponent, the shockwave erupts, knocking his target into the air and stunning them.

**Infobulle** : Nautilus fires a shockwave that chases an enemy champion, dealing {{ primarytargetdamage }} magic damage, Knocking them Up and Stunning them for {{ stunduration }} seconds. Other enemies hit by the shockwave are also Knocked Up and Stunned and take {{ secondarytargetdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 825
- `PrimaryTargetDamage` = 150 / 275 / 400 + 80% AP
- `SecondaryTargetDamage` = 125 / 175 / 225 + 40% AP
- Valeurs : `PrimaryDamage` 150 / 275 / 400 · `SecondaryDamage` 125 / 175 / 225 · `StunDuration` 1 / 1.5 / 2

## Builds observés (haut niveau)
Source : 614 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 614 parties · 47% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 420 | 68% | 49% |
| 1er objet : [[Knight's Vow]] | 94 | 15% | 45% |
| 1er objet : [[Protoplasm Harness]] | 43 | 7% | 40% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 19 | 3% | 63% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Knight's Vow]] | 13 | 2% | 69% |
| Core : [[Locket of the Iron Solari]] → [[Thornmail]] → [[Knight's Vow]] | 10 | 2% | 80% |
| Bottes : [[Plated Steelcaps]] | 249 | 41% | 49% |
| Bottes : [[Mercury's Treads]] | 211 | 34% | 46% |
| Bottes : [[Boots of Swiftness]] | 70 | 11% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 213 | 35% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 191 | 31% | 46% |
| Sorts : Flash + Heal | 356 | 58% | 44% |
| Sorts : Flash + Ignite | 230 | 38% | 52% |
| Compétences : Q>W>E (QWEQQRQWQWR) | 471 | 77% | 46% |
| Compétences : Q>E>W (QWEQQRQEQE) | 27 | 4% | 41% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Ability Haste, Health Scaling, Health Scaling | 52 | 8% | 52% |
| Runes : [[Aftershock]] · [[Shield Bash]] · [[Bone Plating]] · [[Unflinching]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Attack Speed, Move Speed, Health | 47 | 8% | 38% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 80% (48% V) · [[Knight's Vow]] 58% (52% V) · [[Protoplasm Harness]] 15% (49% V) · [[Bandlepipes]] 9% (59% V) · [[Zeke's Convergence]] 6% (42% V) · [[Mikael's Blessing]] 5% (46% V) · [[Thornmail]] 4% (64% V) · [[Abyssal Mask]] 3% (70% V) · [[Kaenic Rookern]] 2% (70% V) · [[Randuin's Omen]] 2% (50% V) · [[Frozen Heart]] 1% (62% V) · [[Dead Man's Plate]] 0% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 127 parties, 49% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 166 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 35 parties, 43% V
- [[Boots of Swiftness]] si ≥ 2 healers ennemis : Anti-heal, 31 parties, 64% V

**Face à (même poste)** : [[Alistar]] 35% (57) · [[Lulu]] 48% (44) · [[Karma]] 60% (42) · [[Bard]] 47% (38) · [[Thresh]] 56% (32) · [[Rell]] 29% (31) · [[Braum]] 55% (31) · [[Leona]] 40% (30) · [[Nami]] 64% (22) · [[Janna]] 30% (20)

## Conseils
**Avec :**
- While ganking, consider aiming Dredge Line at nearby terrain and following it up with Riptide for a higher hit rate.
- Riptide has a delayed blast timing on activation - you can use this while running away or when enemies are incoming to serve as a deterrent.

**Contre :**
- If Nautilus uses Riptide right next to you, hold in place until the ripple effect finishes before running. Running early will run straight into the secondary explosions, causing you to take additional damage and slow.
- While Nautilus is shielded, he is capable of dealing large amounts of area of effect damage with his basic attacks - consider taking down the shield if you have time.
