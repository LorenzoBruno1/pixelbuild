---
type: champion
id: Sona
key: 37
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 5
defense: 2
magic: 8
difficulty: 4
---
# Sona, Maven of the Strings

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 273 apparitions : **78% de dégâts magiques**, soins 949/min, contrôle 0.6 s/min, encaisse 1152/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 550 | 91 |
| Régén PV | 5.5 | 0.55 |
| Mana | 340 | 45 |
| Régén ressource | 11.5 | 0.4 |
| Armure | 26 | 4.2 |
| RM | 30 | 1.3 |
| AD | 49 | 0 |
| Vitesse d'attaque | 0.644 | 2.3% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Power Chord
Accelerando: Sona gains non-Ultimate ability haste permanently for her basic abilities as she uses her abilities well, up to a cap. Beyond that cap, further successful uses reduce her ultimate's remaining cooldown instead.

Power Chord: Every few spell casts, Sona's next attack will deal bonus magic damage in addition to an additional effect based on what basic Ability Sona last activated.

- **Portée** : 0
- `PowerChordDamage` = ByCharLevelBreakpoints + 20% AP
- `AccelerandoAHCurrent` = BuffCounterByNamedDataValue
- Valeurs : `TempoDuration` 2 · `PowerChordPassiveCountMax` 3 · `AccelerandoAHPerStack` 0.5 · `AccelerandoCap` 60 · `AccelerandoUltCDR` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Hymn of Valor
Sona plays the Hymn of Valor, sends out bolts of sound, dealing magic damage to two nearby enemies, prioritizing champions and monsters. Sona gains a temporary aura that grants allies tagged by the zone bonus damage on their next attack against enemies.

**Infobulle** : Sona deals {{ totaldamage }} magic damage to the nearest two enemies, prioritizing champions. She then begins a new Melody. Gain a stack of Accelerando for every champion you damage with this.

Melody: Sona gains an aura for {{ auraduration }} seconds, granting allied champions an additional {{ totalonhitdamage }} magic damage %i:OnHit% on their next Attack within {{ onhitduration }} seconds.

Power Chord - Staccato: Power Chord bonus damage ({{ totalstaccatodamage }} total magic damage).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 825
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 40% AP
- `TotalOnHitDamage` = 10 / 15 / 20 / 25 / 30 + 10% AP
- `TotalStaccatoDamage` = ByCharLevelBreakpoints + 30% AP
- Valeurs : `BaseDamage` 50 / 85 / 120 / 155 / 190 · `BaseOnHitDamage` 10 / 15 / 20 / 25 / 30 · `AuraRange` 400 · `OnHitDuration` 5 · `EnemiesToHit` 2 · `AuraDuration` 3 · `BaseGlobalCD` 0.5 · `OnHitProcs` 1 · `OnHitRatio` 0.1

### W · Aria of Perseverance
Sona plays the Aria of Perseverance, sending out protective melodies, healing Sona and a nearby wounded ally. Sona gains a temporary aura that grants allies tagged by the zone a temporary shield.

**Infobulle** : Active: Sona restores {{ totalheal }} Health to herself and a nearby allied champion, prioritizing the most wounded. She then begins a new Melody.

Melody: Sona gains an aura for {{ auraduration }} seconds, granting allied champions {{ totalshield }} Shield for {{ shieldduration }} seconds.

Gain a stack of Accelerando whenever you heal another injured ally and every time you protect another ally from at least {{ accelerandoshieldbreakpoint }} damage with this shield.

Power Chord - Diminuendo: Power Chord also reduces physical and magic damage dealt by the target by {{ totaldiminuendoweakenpercent }} for {{ diminuendoduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 1000
- `TotalHeal` = 30 / 45 / 60 / 75 / 90 + 30% AP
- `TotalShield` = 25 / 45 / 65 / 85 / 105 + 25% AP
- `TotalDiminuendoWeakenPercent` = 0.25 + 0.04% AP
- Valeurs : `BaseHeal` 30 / 45 / 60 / 75 / 90 · `BaseShield` 25 / 45 / 65 / 85 / 105 · `AuraDuration` 3 · `AuraRange` 400 · `BaseGlobalCD` 0.5 · `DiminuendoDuration` 3 · `HealRange` 1000 · `ShieldDuration` 1.5 · `AccelerandoShieldBreakpoint` 25 / 45 / 65 / 85 / 105 · `HealRatio` 0.3 · `ShieldRatio` 0.25

### E · Song of Celerity
Sona plays the Song of Celerity, granting nearby allies bonus Move Speed. Sona gains a temporary aura that grants allied champions tagged by the zone bonus Move Speed.

**Infobulle** : Active: She begins a new Melody and grants herself {{ totalselfmovementspeed }} Move Speed for {{ selfmovementspeeddurationmin }} seconds, extended to up to {{ selfmovementspeeddurationmax }} seconds if she doesn't take damage. 

Melody: Sona gains an aura for {{ auraduration }} seconds that grants allied champions {{ totalallymovementspeed }} Move Speed for {{ allymovementspeedduration }} seconds.

Power Chord - Tempo: Power Chord also Slows the target by {{ totaltempomovespeedslow }} for {{ tempoduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 65
- **Portée** : 430
- `TotalSelfMovementSpeed` = 0.2 + 0.02% AP
- `TotalAllyMovementSpeed` = 0.1 / 0.12 / 0.14 / 0.16 / 0.18 + 0.02% AP
- `TotalTempoMoveSpeedSlow` = 0.5 + 0.04% AP
- Valeurs : `SelfBaseMovementSpeed` 0.2 · `AllyBaseMovementSpeed` 0.1 / 0.12 / 0.14 / 0.16 / 0.18 · `SelfMovementSpeedDurationMin` 3 · `SelfMovementSpeedDurationMax` 7 · `AllyMovementSpeedDuration` 3 · `AuraRange` 400 · `AuraDuration` 3 · `BaseGlobalCD` 0.5 · `TempoDuration` 2

### R · Crescendo
Sona plays her ultimate chord, stunning enemy champions and forcing them to dance and dealing magic damage to them.

**Infobulle** : Sona strikes an irresistible chord, Stunning enemy for {{ stunduration }} seconds and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 900
- `TotalDamage` = 150 / 250 / 350 + 50% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `StunDuration` 1.5

## Builds observés (haut niveau)
Source : 175 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 175 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Echoes of Helia]] | 94 | 54% | 53% |
| 1er objet : [[Archangel's Staff]] | 33 | 19% | 46% |
| 1er objet : [[Winter's Approach]] | 17 | 10% | 71% |
| Core : [[Echoes of Helia]] → [[Archangel's Staff]] → [[Staff of Flowing Water]] | 6 | 3% | 83% |
| Core : [[Echoes of Helia]] → [[Archangel's Staff]] → [[Moonstone Renewer]] | 4 | 2% | 50% |
| Core : [[Echoes of Helia]] → [[Archangel's Staff]] → [[Dawncore]] | 3 | 2% | 100% |
| Bottes : [[Boots of Swiftness]] | 120 | 69% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 38 | 22% | 34% |
| Bottes : [[Plated Steelcaps]] | 3 | 2% | 100% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 113 | 65% | 53% |
| Départ : [[Health Potion]] + [[Health Potion]] | 39 | 22% | 49% |
| Sorts : Flash + Heal | 164 | 94% | 52% |
| Sorts : Exhaust + Flash | 6 | 3% | 17% |
| Compétences : W>Q>E (QWEQQRWWWWRQ) | 90 | 51% | 54% |
| Compétences : Q>W>E (QWEQQRQWQWRWW) | 67 | 38% | 52% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Magical Footwear]] · [[Jack Of All Trades]] · Ability Haste, Move Speed, Health | 16 | 9% | 81% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Legend Haste]] · Ability Haste, Move Speed, Health | 14 | 8% | 36% |

**Objets les plus achetés** : [[Echoes of Helia]] 63% (51% V) · [[Archangel's Staff]] 34% (54% V) · [[Staff of Flowing Water]] 29% (72% V) · [[Moonstone Renewer]] 22% (42% V) · [[Winter's Approach]] 12% (71% V) · [[Dawncore]] 4% (57% V) · [[Ardent Censer]] 3% (67% V) · [[Mikael's Blessing]] 3% (20% V) · [[Locket of the Iron Solari]] 2% (0% V) · [[Redemption]] 2% (33% V) · [[Lich Bane]] 1% (100% V) · [[Frozen Heart]] 1% (0% V)

**Face à (même poste)** : [[Lulu]] 56% (18) · [[Nami]] 55% (11) · [[Nautilus]] 64% (11) · [[Thresh]] 40% (10) · [[Senna]] 70% (10) · [[Karma]] 22% (9) · [[Bard]] 38% (8) · [[Alistar]] 29% (7) · [[Janna]] 71% (7) · [[Pyke]] 17% (6)

## Conseils
**Avec :**
- Make sure to tag your allies while Sona's auras are active, but avoid getting caught out by enemies.
- Save Crescendo for the game-altering moment.
- Well-timed uses of Aria of Perseverance will grant you maximum survivability.

**Contre :**
- Spread out when you see Sona so she can't make your entire team dance.
- Kill Sona first, as she will heal up her team if left alone for too long.
