---
type: champion
id: Xerath
key: 101
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 1
defense: 3
magic: 10
difficulty: 8
---
# Xerath, the Magus Ascendant

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4002 apparitions : **97% de dégâts magiques**, soins 84/min, contrôle 1.0 s/min, encaisse 891/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 575 | 106 |
| Régén PV | 5.5 | 0.55 |
| Mana | 400 | 22 |
| Régén ressource | 6.85 | 0.8 |
| Armure | 22 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 1.36% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Mana Surge
Xerath's basic attacks periodically restore Mana. Whenever Xerath kills a unit, this cooldown is reduced.

- **Portée** : 0
- `MinionManaRestoreTT` = ByCharLevelBreakpoints
- Valeurs : `CooldownKillRefund` 3.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Arcanopulse
Fires a long-range beam of energy, dealing magic damage to all targets hit.

**Infobulle** : Begin Charging: Xerath begins charging an arcane beam, Slowing himself gradually up to 50%. 

Release: Xerath fires the beam, dealing {{ tooltiptotaldamage }} magic damage. The range increases with time charged.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 750
- `TooltipTotalDamage` = 70 / 110 / 150 / 190 / 230 + 90% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `ChargeTime` 4 · `RectangleWidth` 145 · `ManaRefundFail` 0.5 · `StartingSelfSlow` -0.2 · `RampingSlow` 0.1 · `StartRangePercent` 0.5 · `RangeGrowthMult` 1.5

### W · Eye of Destruction
Calls down a barrage of arcane energy, slowing and dealing magic damage to all enemies in an area. Targets in the middle receive additional damage and a stronger slow.

**Infobulle** : Xerath calls down a blast of arcane energy, dealing {{ totaldamage }} magic damage and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds. Enemies in the center take {{ sweetspottotaldamage }} magic damage instead and are Slowed by {{ sweetspotslowamount*100 }}%, decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 1000
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 65% AP
- Valeurs : `BaseDamage` 50 / 85 / 120 / 155 / 190 · `SweetSpotMultiplier` 1.67 · `SlowAmount` 0.25 · `SweetSpotSlowAmount` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `MultiplicativeSlowDecayRate` 0.8 · `SlowDuration` 2.5 · `DamageDelay` 0.5

### E · Shocking Orb
Deals magic damage to an enemy and stuns them.

**Infobulle** : Xerath fires an orb of raw magic, Stunning the first enemy hit for up to {{ maxstunduration }} seconds based on distance travelled, and dealing {{ tooltiptotaldamage }} magic damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1050
- `TooltipTotalDamage` = 70 / 100 / 130 / 160 / 190 + 45% AP
- Valeurs : `MinStunDuration` 0.75 · `MaxStunDuration` 2.25 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `Range` 1125 · `StunScaling_RoughAverageWillBeThisNumber_Every100RangeForTheAdditionalStun_AddedTo_5_` 0.17

### R · Rite of the Arcane
Xerath immobilizes himself and gains numerous long-range barrages.

**Infobulle** : Xerath ascends to his true form and channels for {{ duration }} seconds. During this time he may Recast up to {{ numberofshots }} times.

Recast: Xerath launches a magical artillery, dealing {{ tooltiptotaldamage }} magic damage. For each champion hit, the artillery deals an additional {{ rampdamagecalc }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 5000
- `TooltipTotalDamage` = 170 / 220 / 270 + 45% AP
- `RampDamageCalc` = 20 / 25 / 30 + 5% AP
- Valeurs : `RampBaseDamage` 20 / 25 / 30 · `BaseDamage` 170 / 220 / 270 · `Duration` 10 · `NumberOfShots` 4 / 5 / 6 · `AoESize` 200 · `CDPerShot` 0.6 · `FailCastRefund` 0.5

## Builds observés (haut niveau)
Source : 2605 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Xerath Mid]] : 1309 parties · 53% de victoires · 1er objet [[Luden's Echo]]
- [[Xerath Support]] : 1090 parties · 50% de victoires · 1er objet [[Luden's Echo]]
- [[Xerath ADC]] : 194 parties · 47% de victoires · 1er objet [[Luden's Echo]]
- [[Xerath Top]] : 12 parties · 42% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- It's easier to land Arcanopulse on an enemy when they're moving toward or away from you, rather than side to side.
- Eye of Destruction will make landing Arcanopulse easier as the target will be slowed.
- If you stun an enemy with Shocking Orb, follow up with a guaranteed center hit on Eye of Destruction.

**Contre :**
- Xerath's range can be intimidating, but most champions who close distance with him can trade favorably.
- Xerath takes a long time to engage Rite of the Arcane. Watch for his spellcast animation and start dodging.
- Banshee's Veil will make it much harder for Xerath to land Shocking Orb on you.
