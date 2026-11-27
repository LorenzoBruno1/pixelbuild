---
type: champion
id: Lulu
key: 117
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 5
magic: 7
difficulty: 5
---
# Lulu, the Fae Sorceress

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 862 apparitions : **83% de dégâts magiques**, soins 181/min, contrôle 1.2 s/min, encaisse 916/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 565 | 92 |
| Régén PV | 6 | 0.6 |
| Mana | 350 | 55 |
| Régén ressource | 11 | 0.6 |
| Armure | 26 | 4.6 |
| RM | 30 | 1.3 |
| AD | 47 | 0 |
| Vitesse d'attaque | 0.625 | 2.25% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Pix, Faerie Companion
Pix fires magical bolts of energy whenever the champion he's following attacks another enemy unit. These bolts are homing, but can be intercepted by other units.

- **Portée** : 0
- `TotalDamage` = 5→39 (niv. 1→18) + 5% AP
- Valeurs : `NumberOfBolts` 3 · `APRatioPerHit` 0.05

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Glitterlance
Pix and Lulu each fire a bolt of magical energy that damages and heavily slows all enemies it hits.

**Infobulle** : Lulu and Pix each fire a piercing bolt dealing {{ totaldamage }} magic damage and Slowing by {{ slowamount*-100 }}%, decaying over {{ slowduration }} seconds.

Enemies take {{ bonusmissiledamage }} magic damage from additional bolts.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 925
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 50% AP
- `BonusMissileDamage` = 60 / 95 / 130 / 165 / 200 + 50% AP
- Valeurs : `MinionMod` 0.7 · `DoubleHitBonus` 0.5 · `APRatio` 0.5 · `BaseDamage` 60 / 95 / 130 / 165 / 200 · `SlowAmount` -0.8 · `SlowDuration` 2 · `SlowDecayTicks` 8

### W · Whimsy
If cast on an ally, grants them Attack Speed and Move Speed for a short time. If cast on an enemy, turns them into an adorable critter that can't attack or cast spells.

**Infobulle** : When used on an ally, Lulu grants {{ totalms }} Move Speed and {{ asbonus*100 }}% Attack Speed for {{ msduration }} seconds.

When used on an enemy, Lulu Polymorphs them for {{ ccduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 s
- **Coût** : 65
- **Portée** : 650
- `TotalMS` = 0.25 + 0.05% AP
- Valeurs : `BaseMS` 0.25 · `CCDuration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `SlowAmount` -60 · `MSDuration` 3 / 3.25 / 3.5 / 3.75 / 4 · `AmountToMultiplyCoefficient2ByForPurposesOfCalculatingMovementSpeed` 0.01 · `ASBonus` 0.2 / 0.225 / 0.25 / 0.275 / 0.3

### E · Help, Pix!
If cast on an ally, commands Pix to jump to an ally and shield them. He then follows them and aids their attacks. If cast on an enemy, commands Pix to jump to an enemy and damage them. He then follows them and grants you vision of that enemy.

**Infobulle** : When used on an ally, Pix jumps to them and grants Pix, Faerie Companion for {{ pixonallyduration }} seconds. If the ally is a champion, Pix also grants {{ totalshield }} Shield for {{ shieldduration }} seconds.

When used on an enemy champion, Pix hampers them, dealing {{ totaldamage }} magic damage and granting True Sight of them for {{ pixonenemyduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 650
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 50% AP
- `TotalShield` = 70 / 110 / 150 / 190 / 230 + 50% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `DamageAPRatio` 0.5 · `BaseShield` 70 / 110 / 150 / 190 / 230 · `ShieldAPRatio` 0.5 · `ShieldDuration` 2.5 · `PixOnAllyDuration` 6 · `PixOnEnemyDuration` 4

### R · Wild Growth
Lulu enlarges an ally, knocking nearby enemies into the air and granting the ally a large amount of bonus health. For the next few seconds, that ally gains an aura that slows nearby enemies.

**Infobulle** : Lulu enlarges an ally, Knocking Up surrounding enemies for {{ knockbackduration }} second. The enlarged ally gains {{ totalbonushealth }} max Health and Slows surrounding enemies by {{ slowpercent }}% for {{ buffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 900
- `TotalBonusHealth` = 275 / 425 / 575 + 55% AP
- Valeurs : `BonusHealth` 275 / 425 / 575 · `SlowPercent` 30 / 45 / 60 · `BuffDuration` 7 · `AoERadius` 400 · `KnockbackDuration` 1 · `KnockbackDistance` 275

## Builds observés (haut niveau)
Source : 555 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 555 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ardent Censer]] | 372 | 67% | 54% |
| 1er objet : [[Mikael's Blessing]] | 62 | 11% | 50% |
| 1er objet : [[Moonstone Renewer]] | 43 | 8% | 54% |
| Core : [[Ardent Censer]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 30 | 5% | 63% |
| Core : [[Ardent Censer]] → [[Shurelya's Battlesong]] → [[Mikael's Blessing]] | 18 | 3% | 72% |
| Core : [[Ardent Censer]] → [[Mikael's Blessing]] → [[Moonstone Renewer]] | 17 | 3% | 71% |
| Bottes : [[Ionian Boots of Lucidity]] | 476 | 86% | 56% |
| Bottes : [[Boots of Swiftness]] | 26 | 5% | 46% |
| Bottes : [[Plated Steelcaps]] | 4 | 1% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 272 | 49% | 51% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 94 | 17% | 49% |
| Sorts : Flash + Heal | 508 | 92% | 54% |
| Sorts : Exhaust + Flash | 31 | 6% | 52% |
| Compétences : E>W>Q (QEWEEREWEWRWW) | 348 | 63% | 54% |
| Compétences : W>E>Q (QEWEERWWWWREEQ) | 147 | 26% | 56% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health Scaling | 103 | 19% | 50% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 35 | 6% | 54% |

**Objets les plus achetés** : [[Ardent Censer]] 79% (55% V) · [[Mikael's Blessing]] 39% (57% V) · [[Knight's Vow]] 32% (60% V) · [[Moonstone Renewer]] 24% (56% V) · [[Shurelya's Battlesong]] 19% (57% V) · [[Redemption]] 9% (49% V) · [[Locket of the Iron Solari]] 6% (53% V) · [[Imperial Mandate]] 2% (46% V) · [[Staff of Flowing Water]] 2% (36% V) · [[Echoes of Helia]] 1% (60% V) · [[Dawncore]] 0% (0% V) · [[Bandlepipes]] 0% (100% V)

**Face à (même poste)** : [[Nautilus]] 52% (44) · [[Blitzcrank]] 51% (39) · [[Alistar]] 50% (34) · [[Nami]] 52% (31) · [[Thresh]] 43% (28) · [[Karma]] 78% (27) · [[Bard]] 52% (27) · [[Rell]] 54% (26) · [[Leona]] 48% (21) · [[Yuumi]] 53% (19)

## Conseils
**Avec :**
- Glitterlance can be fired at odd angles depending on where your cursor is - Moving your cursor closer to Pix and Lulu will change your area of effect size considerably.
- Consider casting Help, Pix! on ranged attackers for the Pix boost and Wild Growth on Tanks or Fighters for the added initiation power.

**Contre :**
- The shots from Lulu's faerie can be intercepted - hide behind your minions to avoid the additional Faerie attacks.
- Lulu excels when opponents heavily commit. Don't give her this chance! Use heavy harass tactics instead to force Lulu and her partner out of lane.
