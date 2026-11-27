---
type: champion
id: Lucian
key: 236
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Lucian, the Purifier

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 512 apparitions : **10% de dégâts magiques**, soins 190/min, contrôle 0.1 s/min, encaisse 1243/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 641 | 100 |
| Régén PV | 3.75 | 0.65 |
| Mana | 320 | 43 |
| Régén ressource | 7 | 0.8 |
| Armure | 28 | 4.2 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.638 | 2.5% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Lightslinger
Whenever Lucian uses an ability, his next attack becomes a double-shot. When Lucian is healed or shielded by an ally, or when a nearby enemy Champion is immobilized, his next 2 basic attacks will deal bonus magic damage.

- **Portée** : 0
- `TotalDamage` = StatBySubPart
- `MinionDamage` = 100% AD
- `PassiveTotalDamage` = 5 + 15% AD
- Valeurs : `PassiveDuration` 3.5 · `PassiveDamageBase` 5 · `OnhitPassiveDuration` 6 · `NumAuto` 2 · `MaxAutos` 4 · `CCRange` 1000

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piercing Light
Lucian shoots a bolt of piercing light through a target.

**Infobulle** : Lucian shoots a bolt of piercing light, dealing {{ totaldamage }} physical damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 48 / 56 / 64 / 72 / 80
- **Portée** : 500
- `TotalDamage` = 90 / 130 / 170 / 210 / 250 + 100% bonus AD
- Valeurs : `BaseDamage` 90 / 130 / 170 / 210 / 250 · `BonusADRatio` 1 · `Range` 1000 · `Width` 100

### W · Ardent Blaze
Lucian shoots a missile that explodes in a star shape, marking and briefly revealing enemies. Lucian gains Move Speed for attacking marked enemies.

**Infobulle** : Lucian fires a shot that explodes at the end of its range or on the first enemy hit, dealing {{ totaldamage }} magic damage, briefly revealing enemies and marking them for 6 seconds.

When Lucian or an ally damages a marked enemy, Lucian gains {{ movespeedamount }} Move Speed for 1 second. Allies triggering this effect will also grant Lucian Vigilance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 900
- `TotalDamage` = 75 / 110 / 145 / 180 / 215 + 90% AP
- Valeurs : `BaseDamage` 75 / 110 / 145 / 180 / 215 · `MoveSpeedAmount` 60 / 65 / 70 / 75 / 80 · `BuffDuration` 1 · `VisionBubbleSize` 200 · `VisionBubbleDuration` 1 · `DebuffDuration` 6 · `DebuffMarkerDuration` 1 · `ImpactRangeCheck` 700

### E · Relentless Pursuit
Lucian quickly dashes a short distance. Lightslinger attacks reduce Relentless Pursuit's cooldown.

**Infobulle** : Lucian dashes.

Cooldown is reduced by {{ cdrefundbase }} second whenever Lucian hits an enemy with Lightslinger ({{ cdrefundchampion }} seconds for champions). {{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15.5 / 15 / 14.5 / 14 s
- **Coût** : 32 / 24 / 16 / 8 / 0
- **Portée** : 445
- Valeurs : `CDRefundBase` 1 · `CDRefundChampion` 2 · `MaxDistance` 425 · `MinDistance` 200 · `DashSpeed` 1350

### R · The Culling
Lucian unleashes a torrent of shots from his weapons.

**Infobulle** : Lucian rapidly fires {{ totalnumshots }} shots in a direction for {{ duration }} seconds or until he Recasts. Each shot deals {{ damageperbullet }} physical damage to the first enemy hit.

While firing, Lucian may use Relentless Pursuit.

Total Damage: {{ totaldamage }} physical damage
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 1400
- `DamagePerBullet` = 15 / 30 / 45 + 25% AD + 15% AP
- `TotalNumShots` = SumOfSubParts
- Valeurs : `BaseDamage` 15 / 30 / 45 · `DamageADRatio` 0.25 · `DamageAPRatio` 0.15 · `CritValueMod` 1 · `PercentDamageAmpToMinions` 200 · `NumShots` 22 · `Duration` 3 · `RecastLockout` 0.75 · `RangeCheck` 1050 · `VisionBubbleRadius` 100 · `VisionBubbleDuration` 1

## Builds observés (haut niveau)
Source : 323 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Lucian ADC]] : 261 parties · 53% de victoires · 1er objet [[Essence Reaver]]
- [[Lucian Mid]] : 51 parties · 37% de victoires · 1er objet [[Essence Reaver]]
- [[Lucian Top]] : 11 parties · 73% de victoires · 1er objet [[Essence Reaver]] ⚠️ petit échantillon

## Conseils
**Avec :**
- For optimal burst, try to combine Relentless Pursuit into Piercing Light.
- Ardent Blaze actually explodes in a star pattern. Try to line it up so the spokes hit enemy champions.
- Once you have chosen an angle for The Culling, you cannot change it. Pick your moment well!
- Because of Lightslinger, Lucian benefits more from Attack Damage than he does from Attack Speed.

**Contre :**
- Lucian has strong burst, but little sustained damage.
- Lucian cannot change the aim of The Culling. Take advantage of this by avoiding the angle of the bullets.
- Piercing Light does not give Lucian extra Attack Range. He still needs to find a target in range to line up his shot. Avoid Piercing Light by anticipating the angle Lucian will choose.
