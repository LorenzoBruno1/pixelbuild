---
type: champion
id: Galio
key: 3
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 1
defense: 10
magic: 6
difficulty: 5
---
# Galio, the Colossus

Classes : [[Classe Tank]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 753 apparitions : **98% de dégâts magiques**, soins 123/min, contrôle 1.4 s/min, encaisse 2171/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 126 |
| Régén PV | 8 | 0.8 |
| Mana | 410 | 40 |
| Régén ressource | 9.5 | 0.7 |
| Armure | 24 | 4.7 |
| RM | 32 | 2.05 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.625 | 1.5% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · Colossal Smash
Every few seconds, Galio's next basic attack deals bonus magic damage in an area.

- **Portée** : 0
- `TotalDamage` = 15→115 (niv. 1→18) + 100% AD + 40% AP + 60% bonus MS
- `PassiveCooldownModified` = ProductOfSubParts
- Valeurs : `ChargeRatePerHit` 3 · `PassiveCooldown` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Winds of War
Galio fires two windblasts that converge into a large tornado that deals damage over time.

**Infobulle** : Galio fires two windblasts that deal {{ qmissiledamage }} magic damage each. When the windblasts meet, they combine into a tornado that deals {{ percentsuperqdamagett }}% max Health magic damage over {{ superqduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 825
- `QMissileDamage` = 70 / 105 / 140 / 175 / 210 + 70% AP
- `{85f4c0e9}` = 2 + 1% AP
- `SuperQMonsterMaxDamageTotal` = ProductOfSubParts
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SuperQDuration` 2 · `SuperQMonsterMaxDamage` 50 · `SuperQBasePercentage` 2 · `TornadoTicks` 4

### W · Shield of Durand
Galio charges a defensive stance, moving slowly. Upon releasing the charge, Galio will taunt and damage nearby enemies.

**Infobulle** : Passive: Galio gains a {{ totalpassiveshield }} Magic Shield after not taking damage for {{ passiveshieldooctimer }} seconds.

Begin Charging: Galio reduces incoming magic damage by {{ magicdamagereduction }} and incoming physical damage by {{ physicaldamagereduction }} and Slows himself by {{ selfslowpercent }}%.

Release: Galio Taunts enemy champions for between {{ ccdurationmin }} to {{ ccdurationmax }} seconds, deals between {{ mintotaldamage }} and {{ maxtotaldamage }} magic damage, and refreshes the damage reduction for {{ drlingerduration }} seconds. Taunt duration, damage, and range increase with charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 50
- **Portée** : 275
- `TotalPassiveShield` = 8% / 11% / 14% / 17% / 20% Current HP
- `MagicDamageReduction` = 0.25 / 0.3 / 0.35 / 0.4 / 0.45 + APRatio × AP + 0.08% bonus MS + HPRatio × bonus Current HP
- `MinTotalDamage` = 20 / 30 / 40 / 50 / 60 + 30% AP
- `PassiveShieldOOCTimer` = ByCharLevelBreakpoints
- Valeurs : `MinimumWBaseDamage` 20 / 30 / 40 / 50 / 60 · `MaximumWBaseDamage` 60 / 90 / 120 / 150 / 180 · `PassiveShieldHealthRatio` 0.08 / 0.11 / 0.14 / 0.17 / 0.2 · `MRRatio` 0.0008 · `PhysicalDRPercent` 0.5 · `DamageReductionBase` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `MaxChargeDuration` 2 · `SelfSlowPercent` 15 · `CCDurationMin` 0.5 · `HpRatio` 0.0001 · `CCDurationMax` 1.5 · `DRLingerDuration` 2 · `ApRatio` 0.0004

### E · Justice Punch
Galio will briefly step back and charge, knocking up the first enemy champion he encounters.

**Infobulle** : Galio lunges forward with a mighty blow, Knocking Up for {{ knockupduration }} seconds and dealing {{ totaldamage }} magic damage to the first champion hit. Other enemies in the way take {{ pvedamage }} magic damage.

Galio's dash stops on hitting terrain.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 100 / 135 / 170 / 205 / 240 + 100% AP
- Valeurs : `BaseDamage` 100 / 135 / 170 / 205 / 240 · `KnockupDuration` 0.75 · `MinRange` 250

### R · Hero's Entrance
Galio designates an ally's position as his landing spot, granting all allies in the area a magic shield. After a delay Galio smashes down location, knocking up nearby enemies.

**Infobulle** : Galio designates an allied champion's position as his landing spot, granting all allied champions in the area Shield of Durand's passive Shield for {{ temporarywshieldduration }} seconds. Galio then flies to his landing zone.

When Galio lands, he Knocks Up for {{ stundurationouter }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 160 / 140 s
- **Coût** : 100
- **Portée** : 4000 / 4750 / 5500
- `TotalDamage` = 150 / 250 / 350 + 70% AP + 100% bonus MS
- Valeurs : `BaseDamage` 150 / 250 / 350 · `StunDurationOuter` 0.75 · `TemporaryWShieldDuration` 5

## Builds observés (haut niveau)
Source : 575 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Galio Mid]] : 438 parties · 52% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Galio Support]] : 81 parties · 43% de victoires · 1er objet [[Locket of the Iron Solari]]
- [[Galio Top]] : 56 parties · 43% de victoires · 1er objet [[Hextech Rocketbelt]]

## Conseils
**Avec :**
- You can release Shield of Durand even while crowd controlled.
- You can use the minimap ally icons to cast Hero's Entrance.
- You can use the step back from Justice Punch to dodge enemy spells.

**Contre :**
- Galio moves slower when he is charging Shield of Durand.
- Hero's Entrance can be interrupted before Galio jumps into the air.
- Galio cannot traverse walls with Justice Punch.
