---
type: champion
id: Seraphine
key: 147
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 0
defense: 0
magic: 0
difficulty: 0
---
# Seraphine, the Starry-Eyed Songstress

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 329 apparitions : **87% de dégâts magiques**, soins 442/min, contrôle 1.1 s/min, encaisse 984/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 95 |
| Régén PV | 6.5 | 0.6 |
| Mana | 360 | 40 |
| Régén ressource | 11.5 | 0.95 |
| Armure | 26 | 4.2 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.669 | 2% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Stage Presence
Every third basic spell will cast twice from Seraphine. Additionally, casting spells near allies grants her bonus magic damage and range on her next basic attack.

- **Portée** : 800
- `AutoDamage` = 4→25 (niv. 1→18) + 4% AP
- Valeurs : `EchoCastDelay` 0.01 · `AutoAPRatio` 0.075 · `MaxNotes` 4 · `AllyNoteDamagePercent` 0.25 · `NoteDuration` 6 · `BonusAARange` 25 · `DelayBetweenNoteCasts` 0.075 · `NoteRadius` 100 · `DelayBetweenNoteCastsDecayRate` 0.95 · `MinionDamageMultiplier` 1 · `NoteAPRatio` 0.04

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · High Note
Seraphine deals damage in an area.

**Infobulle** : Seraphine projects a pure note, dealing {{ explosiondamage }} magic damage, increased against champions and monsters by the target's missing Health percentage up to {{ totalempowereddamage }} damage below {{ executethreshold*100 }}% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 900
- `ExplosionDamage` = 60 / 85 / 110 / 135 / 160 + 40% AP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `APRatio` 0.4 · `ExecuteThreshold` 0.25 · `DamageAmp` 75

### W · Surround Sound
Seraphine Shields and Hastes nearby allies. If she is already Shielded she will Heal nearby allies as well.

**Infobulle** : Seraphine spurs her nearby allied champions in song, granting them {{ hastevalueallies }} Move Speed, herself {{ wmsbonustotal }} decaying Move Speed and both {{ shieldvalueseraphine }} Shield for {{ shieldduration }} seconds.

If Seraphine is already Shielded, she calls out to her allies to join her, restoring {{ wmissinghpheal }}% missing Health to them after a {{ whealsplitdelay }} second delay.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 800
- `TotalShieldStrength` = 60 / 80 / 100 / 120 / 140 + 20% AP
- `WMSBonusTotal` = 0.2 + 0.02% AP
- `WMissingHPHeal` = 8 / 10 / 12 / 14 / 16
- Valeurs : `ShieldDuration` 2.5 · `ShieldStrength` 60 / 80 / 100 / 120 / 140 · `ShieldAPRatio` 0.2 · `WMSBonus` 0.2 · `WMSBonusAPRatio` 0.0002 · `HasteValueForAllies` 0.4 · `WMissingHPBase` 8 / 10 / 12 / 14 / 16 · `WHealSplitDelay` 2.5 · `ShieldAmpForSeraphine` 1

### E · Beat Drop
Seraphine deals damage and impairs the movement of enemies in a line.

**Infobulle** : Seraphine unleashes a heavy soundwave, dealing {{ finaldamage }} magic damage to enemies in a line and Slowing them by {{ slowvalue }}% for {{ slowduration }} seconds.

Enemies that are already Slowed are Rooted instead, and Immobilized enemies are Stunned.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 60
- **Portée** : 1300
- `FinalDamage` = 70 / 100 / 130 / 160 / 190 + 50% AP
- Valeurs : `BaseDamage` 70 / 100 / 130 / 160 / 190 · `APRatio` 0.5 · `SlowValue` 99 · `SlowDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `MinionDamageMod` 0.7

### R · Encore
Seraphine deals damage and charms enemies hit, refreshing the range with every allied or enemy champion hit.

**Infobulle** : Seraphine takes the stage, projecting a captivating force that Charms for {{ rchannelduration }} seconds and deals {{ r1totaldamage }} magic damage.

Any champions struck (including allies) become part of the performance, extending the range of this Ability. Allied champions gain maximum Notes.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- `R1TotalDamage` = 150 / 200 / 250 + 40% AP
- Valeurs : `RChannelDuration` 1.25 / 1.5 / 1.75 · `R1BaseDamage` 150 / 200 / 250 · `R1APRatio` 0.4 · `RRange` 1200 · `RMinSlow` -0.4 · `RMaxSlow` -0.99

## Builds observés (haut niveau)
Source : 209 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 186 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Echoes of Helia]] | 93 | 50% | 48% |
| 1er objet : [[Rylai's Crystal Scepter]] | 53 | 28% | 58% |
| 1er objet : [[Imperial Mandate]] | 12 | 6% | 67% |
| Core : [[Rylai's Crystal Scepter]] → [[Malignance]] → [[Imperial Mandate]] | 5 | 3% | 100% |
| Core : [[Rylai's Crystal Scepter]] → [[Imperial Mandate]] → [[Echoes of Helia]] | 3 | 2% | 67% |
| Core : [[Echoes of Helia]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 2 | 1% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 168 | 90% | 51% |
| Bottes : [[Boots of Swiftness]] | 4 | 2% | 50% |
| Bottes : [[Mercury's Treads]] | 1 | 0% | 100% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 88 | 47% | 48% |
| Départ : [[Health Potion]] + [[Health Potion]] | 42 | 23% | 52% |
| Sorts : Flash + Heal | 159 | 86% | 51% |
| Sorts : Exhaust + Flash | 26 | 14% | 54% |
| Compétences : W>Q>E (QEWQQRWWWW) | 57 | 31% | 46% |
| Compétences : Q>W>E (QEWQQRQWQWRWW) | 46 | 25% | 52% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Font of Life]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health | 35 | 19% | 46% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Ability Haste, Adaptive Force, Health | 15 | 8% | 40% |

**Objets les plus achetés** : [[Echoes of Helia]] 59% (50% V) · [[Rylai's Crystal Scepter]] 40% (57% V) · [[Imperial Mandate]] 25% (61% V) · [[Moonstone Renewer]] 19% (50% V) · [[Mikael's Blessing]] 13% (54% V) · [[Redemption]] 5% (60% V) · [[Malignance]] 5% (80% V) · [[Knight's Vow]] 4% (62% V) · [[Dawncore]] 3% (17% V) · [[Locket of the Iron Solari]] 2% (75% V) · [[Shurelya's Battlesong]] 2% (25% V) · [[Staff of Flowing Water]] 2% (100% V)

**Face à (même poste)** : [[Thresh]] 36% (22) · [[Karma]] 62% (13) · [[Nami]] 31% (13) · [[Lulu]] 38% (13) · [[Nautilus]] 33% (12) · [[Rell]] 38% (8) · [[Blitzcrank]] 43% (7) · [[Alistar]] 33% (6) · [[Lux]] 67% (6) · [[Rakan]] 100% (6)

### ADC : 23 parties · 39% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 15 | 65% | 40% |
| 1er objet : [[Archangel's Staff]] | 4 | 17% | 50% |
| 1er objet : [[Imperial Mandate]] | 2 | 9% | 50% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Imperial Mandate]] | 5 | 22% | 40% |
| Core : [[Blackfire Torch]] → [[Archangel's Staff]] → [[Rylai's Crystal Scepter]] | 4 | 17% | 50% |
| Core : [[Blackfire Torch]] → [[Archangel's Staff]] → [[Imperial Mandate]] | 1 | 4% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 16 | 70% | 31% |
| Bottes : [[Sorcerer's Shoes]] | 5 | 22% | 40% |
| Bottes : [[Mercury's Treads]] | 1 | 4% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 56% | 38% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 9 | 39% | 44% |
| Sorts : Flash + Teleport | 18 | 78% | 39% |
| Sorts : Flash + Heal | 2 | 9% | 50% |
| Compétences : Q>E>W (QEWQQRQEQEREEWW) | 14 | 61% | 50% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEE) | 9 | 39% | 22% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Ability Haste, Adaptive Force, Health Scaling | 3 | 13% | 33% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Legend Haste]] · Ability Haste, Adaptive Force, Health | 1 | 4% | 0% |

**Objets les plus achetés** : [[Blackfire Torch]] 65% (40% V) · [[Rylai's Crystal Scepter]] 65% (47% V) · [[Imperial Mandate]] 56% (46% V) · [[Archangel's Staff]] 48% (64% V) · [[Dawncore]] 13% (33% V) · [[Staff of Flowing Water]] 9% (100% V) · [[Redemption]] 9% (100% V) · [[Echoes of Helia]] 9% (0% V) · [[Lich Bane]] 4% (0% V) · [[Cryptbloom]] 4% (100% V) · [[Shadowflame]] 4% (0% V) · [[Zhonya's Hourglass]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rylai's Crystal Scepter]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 44% V, ×1.9 plus souvent
- [[Blackfire Torch]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 22% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Ezreal]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
