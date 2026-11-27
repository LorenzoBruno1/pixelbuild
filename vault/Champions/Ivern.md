---
type: champion
id: Ivern
key: 427
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 3
defense: 5
magic: 7
difficulty: 7
---
# Ivern, the Green Father

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 204 apparitions : **70% de dégâts magiques**, soins 190/min, contrôle 1.7 s/min, encaisse 1088/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 99 |
| Régén PV | 7 | 0.85 |
| Mana | 450 | 60 |
| Régén ressource | 6 | 0.75 |
| Armure | 27 | 4.7 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.644 | 3.4% |
| Portée | 475 | |
| Vitesse | 330 | |

## Passif · Friend of the Forest
Ivern cannot attack or be attacked by non-epic monsters. Ivern can create magical groves on jungle camps which grow over time. When the grove is fully grown, Ivern may free the monsters to receive gold and experience.

- **Portée** : 0
- `HarvestDuration` = ByCharLevelBreakpoints
- `HealthCostPercent` = ByCharLevelBreakpoints
- `{c6433908}` = ByCharLevelBreakpoints
- Valeurs : `LevelForBuffShare` 5 · `PickupDuration` 60 · `KrugExperience` 58 · `KrugGold` 84 · `ModeSpeedOverride` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rootcaller
Ivern conjures a vine, dealing damage and rooting enemy targets hit. Ivern's allies can dash to the rooted target.

**Infobulle** : Ivern conjures a vine dealing {{ totaldamage }} magic damage and Rooting the first enemy hit for {{ rootduration }} seconds. Allies that Attack a Rooted enemy dash into Attack Range. 

Recast: Ivern dashes directly onto the Rooted enemy.

Hitting non-epic monsters reduces Rootcaller's cooldown by 50%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 1125
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 70% AP
- Valeurs : `DashSpeed` 1500 · `BaseDamage` 80 / 125 / 170 / 215 / 260 · `RootDuration` 1.6 / 1.7 / 1.8 / 1.9 / 2 · `APRatio` 0.7

### W · Brushmaker
In brush, Ivern and his nearby allies attacks deal bonus magic damage. Ivern can activate this ability to create a patch of brush.

**Infobulle** : Passive: While in brush and for {{ buffduration }} seconds after leaving, Ivern's Attacks deal an additional {{ totaldamage }} magic damage. Nearby allies will gain this effect for {{ allybuffduration }} seconds and deal {{ totalallydamage }} magic damage.

Active: Ivern grows a patch of Brush, revealing the area for {{ revealduration }} seconds. The Brush persists until Ivern's team loses vision within it, or up to {{ maxbrushduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 30
- **Portée** : 1150
- `TotalDamage` = 20 / 27.5 / 35 / 42.5 / 50 + 20% AP
- `TotalAllyDamage` = 10 / 15 / 20 / 25 / 30 + 10% AP
- Valeurs : `BuffDuration` 3 · `AllyBuffDuration` 1.5 · `BaseDamage` 20 / 27.5 / 35 / 42.5 / 50 · `AllyBaseDamage` 10 / 15 / 20 / 25 / 30 · `RevealDuration` 8 · `MaxBrushDuration` 45 · `BrushRadius` 190 · `BrushSpacing` 90

### E · Triggerseed
Ivern places a shield on an ally which explodes after a short duration slowing and damaging enemies. The shield refreshes if it hits no enemies.

**Infobulle** : Ivern grants {{ totalshield }} Shield to an ally champion or Daisy. After {{ shieldduration }} seconds, it bursts, dealing {{ totaldamage }} magic damage and Slowing enemies by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If Triggerseed detonates and no enemy champions are hit while the shield still persists, the ally will be shielded for {{ totalshield }} for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 70
- **Portée** : 750
- `TotalShield` = 75 / 115 / 155 / 195 / 235 + 50% AP
- `TotalDamage` = 70 / 90 / 110 / 130 / 150 + 80% AP
- Valeurs : `BaseShield` 75 / 115 / 155 / 195 / 235 · `ShieldAPRatio` 0.5 · `BaseDamage` 70 / 90 / 110 / 130 / 150 · `DamageAPRatio` 0.8 · `SlowAmount` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `SlowDuration` 2 · `ShieldDuration` 2

### R · Daisy!
Ivern summons his Sentinel friend Daisy to fight with him. Re-cast command Daisy to attack or move.

**Infobulle** : Ivern summons his sentinel friend Daisy to leap into the fray for {{ daisyduration }} seconds.

Daisy, Slam!: Daisy's 3rd consecutive Attack on the same champion or epic monster will launch a shockwave, dealing {{ totalshockwavedamage }} magic damage to all enemies hit as well as Knocking Up for {{ shockwaveccduration }} second. This effect can only occur once every {{ shockwavecd }} seconds.

Recast: Instruct Daisy to Attack or move.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 130 / 120 s
- **Coût** : 100
- **Portée** : 600
- `TotalBonusResists` = ByCharLevelBreakpoints
- `TotalDaisyHP` = ByCharLevelBreakpoints + 50% AP
- `TotalDaisyAD` = 70 / 100 / 130 + 15% AP
- `TotalShockwaveDamage` = 90 / 140 / 190 + 50% AP
- Valeurs : `SpawnBuffDuration` 5 · `MSOnSpawn` 40 · `DROnSpawn` 25 · `DaisyAS` 30 / 45 / 60 · `DaisyAD` 70 / 100 / 130 · `DaisyAoeDR` 25 · `DaisyDuration` 45 · `ShockwaveBaseDamage` 90 / 140 / 190 · `ShockwaveCCDuration` 1 · `ShockwaveCD` 3

## Builds observés (haut niveau)
Source : 143 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 84 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Moonstone Renewer]] | 28 | 33% | 32% |
| 1er objet : [[Redemption]] | 26 | 31% | 50% |
| 1er objet : [[Malignance]] | 19 | 23% | 58% |
| Core : [[Redemption]] → [[Ardent Censer]] → [[Moonstone Renewer]] | 5 | 6% | 60% |
| Core : [[Redemption]] → [[Staff of Flowing Water]] → [[Moonstone Renewer]] | 4 | 5% | 50% |
| Core : [[Redemption]] → [[Moonstone Renewer]] → [[Dawncore]] | 4 | 5% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 78 | 93% | 49% |
| Bottes : [[Boots of Swiftness]] | 2 | 2% | 100% |
| Bottes : [[Mercury's Treads]] | 2 | 2% | 0% |
| Départ : [[Gustwalker Hatchling]] | 47 | 56% | 51% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 16 | 19% | 62% |
| Sorts : Flash + Smite | 80 | 95% | 49% |
| Sorts : Ghost + Smite | 2 | 2% | 50% |
| Compétences : E>Q>W (QEWEEREQEQRQQWWR) | 75 | 89% | 47% |
| Compétences : E>W>Q (QEWEEREWEWRWWQ) | 7 | 8% | 86% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Waterwalking]] / [[Cash Back]] · [[Cosmic Insight]] · Ability Haste, Move Speed, Health Scaling | 40 | 48% | 45% |
| Runes : [[Glacial Augment]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Font of Life]] · [[Revitalize]] · Ability Haste, Move Speed, Health Scaling | 5 | 6% | 40% |

**Objets les plus achetés** : [[Moonstone Renewer]] 68% (46% V) · [[Redemption]] 44% (51% V) · [[Malignance]] 24% (60% V) · [[Ardent Censer]] 19% (31% V) · [[Staff of Flowing Water]] 19% (25% V) · [[Shurelya's Battlesong]] 16% (46% V) · [[Dawncore]] 12% (60% V) · [[Mikael's Blessing]] 12% (40% V) · [[Echoes of Helia]] 11% (67% V) · [[Zhonya's Hourglass]] 8% (43% V) · [[Knight's Vow]] 8% (14% V) · [[Imperial Mandate]] 7% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shurelya's Battlesong]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 67% V, ×2.6 plus souvent
- [[Ardent Censer]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 27% V, ×1.7 plus souvent
- [[Malignance]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 60% V, ×1.5 plus souvent, **acheté en 1er**
- [[Staff of Flowing Water]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 38% V, ×1.5 plus souvent

**Face à (même poste)** : [[Talon]] 44% (9) · [[Jarvan IV]] 50% (8) · [[Lee Sin]] 88% (8) · [[Taliyah]] 40% (5) · [[Qiyana]] 0% (4) · [[Graves]] 0% (3) · [[Ambessa]] 67% (3)

### Top : 59 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Nashor's Tooth]] | 38 | 64% | 42% |
| 1er objet : [[Malignance]] | 19 | 32% | 53% |
| 1er objet : [[Imperial Mandate]] | 2 | 3% | 50% |
| Core : [[Nashor's Tooth]] → [[Malignance]] → [[Zhonya's Hourglass]] | 14 | 24% | 36% |
| Core : [[Malignance]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 2 | 3% | 100% |
| Core : [[Malignance]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 1 | 2% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 30 | 51% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 22 | 37% | 46% |
| Bottes : [[Plated Steelcaps]] | 1 | 2% | 100% |
| Départ : [[Doran's Helm]] + [[Health Potion]] | 30 | 51% | 40% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 20 | 34% | 55% |
| Sorts : Exhaust + Flash | 47 | 80% | 45% |
| Sorts : Flash + Teleport | 7 | 12% | 71% |
| Compétences : E>W>Q (WEQEEREWEWRWWQQRQQ) | 47 | 80% | 45% |
| Compétences : E>Q>W (EWQEEREQEQRQQWWR) | 12 | 20% | 50% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Shield Bash]] · [[Revitalize]] · Attack Speed, Adaptive Force, Health | 23 | 39% | 35% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Haste]] · [[Cut Down]] / [[Shield Bash]] · [[Bone Plating]] · Attack Speed, Adaptive Force, Health | 12 | 20% | 50% |

**Objets les plus achetés** : [[Malignance]] 83% (49% V) · [[Nashor's Tooth]] 64% (42% V) · [[Zhonya's Hourglass]] 30% (39% V) · [[Imperial Mandate]] 17% (40% V) · [[Rylai's Crystal Scepter]] 12% (43% V) · [[Bloodletter's Curse]] 7% (25% V) · [[Moonstone Renewer]] 7% (50% V) · [[Knight's Vow]] 5% (100% V) · [[Dusk and Dawn]] 3% (50% V) · [[Mikael's Blessing]] 3% (100% V) · [[Liandry's Torment]] 2% (0% V) · [[Shadowflame]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Nashor's Tooth]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 56% V, ×1.5 plus souvent, **acheté en 1er**
- [[Sorcerer's Shoes]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 50% V

**Face à (même poste)** : [[Jayce]] 40% (5) · [[Gragas]] 40% (5) · [[Yone]] 25% (4) · [[K'Sante]] 33% (3) · [[Fiora]] 100% (3)

## Conseils
**Avec :**
- Try to help allies follow up a good Rootcaller hit with Triggerseed!
- Use Brushmaker to set up future ambush spots!
- Daisy can block skillshots and slow down enemies. Use her to peel for your teammates!

**Contre :**
- Ivern can be deceptively slippery. Be careful chasing him too far.
- Ivern's brush has a long duration. Watch out for ambushes!
- Be careful when fighting Ivern alone if he has Daisy ready to help!
