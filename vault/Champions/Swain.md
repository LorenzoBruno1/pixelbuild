---
type: champion
id: Swain
key: 50
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 2
defense: 6
magic: 9
difficulty: 8
---
# Swain, the Noxian Grand General

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 276 apparitions : **92% de dégâts magiques**, soins 432/min, contrôle 1.8 s/min, encaisse 1935/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 595 | 99 |
| Régén PV | 3 | 0.5 |
| Mana | 400 | 29 |
| Régén ressource | 10 | 0.8 |
| Armure | 23 | 4.7 |
| RM | 34 | 1.55 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Ravenous Flock
Swain's ravens collect Soul Fragments that heal him and permanently increase his maximum health.

- **Portée** : 1150
- `PassiveHealPercent` = 0.06→0.06 (niv. 1→18)
- `MaxHealthGained` = BuffCounterByNamedDataValue
- Valeurs : `SoulCollectionRange` 1100 · `HealthIncrement` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Death's Hand
Swain unleashes several bolts of eldritch power that pierce through enemies. Enemies hit take more damage for each bolt they are struck by.

**Infobulle** : Swain unleashes 5 eldritch bolts, dealing {{ initialdamage }} magic damage plus {{ extraboltdamage }} magic damage per bolt past the first (max {{ maxdamage }} magic damage).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 750
- `InitialDamage` = 60 / 90 / 120 / 150 / 180 + 45% AP
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `FirstBoltAPRatio` 0.45 · `ExtraBoltRatio` 0.25 · `BoundaryCheckRange` 725 · `MaxDamageMultiTOOLTIP` 2

### W · Vision of Empire
Swain opens a demon eye that deals damage and slows enemies. Champions hit are revealed and also grant Swain a Soul Fragment.

**Infobulle** : Swain opens a demon eye, revealing a location for 1.5 seconds, then deals {{ totaldamage }} magic damage and Slows by {{ slow*-100 }}% for {{ slowduration }} seconds.

Champions hit grant Swain a Soul Fragment and are revealed for {{ revealduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 5500 / 6000 / 6500 / 7000 / 7500
- `TotalDamage` = 70 / 115 / 160 / 205 / 250 + 60% AP
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `APRatio` 0.6 · `MinionMod` 0.5 · `Slow` -0.5 · `SlowDuration` 1.5 · `RevealDuration` 6 · `EffectRadius` 325 · `VisionRadius` 420

### E · Nevermove
Swain launches a wave of demonic power forward. It then returns to Swain and roots enemies it hits. Swain can then choose to pull all rooted champions closer. This ability has a shorter cooldown during Demonic Ascension.

**Infobulle** : Swain launches a wave of demonic power that returns, detonating on the first enemy hit to deal {{ secondarydamage }} magic damage and Root enemies in the area for {{ rootduration }} seconds.

Rooting a champion allows Swain to reactivate this ability to pull all champions Rooted by Nevermove toward him, gaining a Soul Fragment for each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `SecondaryDamage` = 90 / 130 / 170 / 210 / 250 + 70% AP
- Valeurs : `E2Damage` 90 / 130 / 170 / 210 / 250 · `E2Ratio` 0.7 · `RootDuration` 1.5 · `PullDistance` 290 · `CooldownRefund` 0.2 · `ExplosionRadius` 205

### R · Demonic Ascension
Swain transforms into a demon and drains health from nearby enemy champions, minions, and neutral monsters. Swain can cast Demonflare to decimate and slow nearby enemies with a nova of soulfire. This form is indefinite as long as Swain drains enemy champions.

**Infobulle** : Swain frees the demon, which deals {{ damagecalc }} magic damage and drains {{ healingcalc }} Health per second from nearby enemies. His Demonic Energy depletes over time but can be recharged indefinitely by draining enemy Champions and is fully restored on Champion takedowns.

After {{ demonflarecastdelay }} seconds and every {{ demonflarecooldowntooltip }} seconds thereafter, Swain can cast Demonflare while transformed, which deals {{ demonflaredamagetotal }} magic damage and Slows enemies by {{ demonflareslowamount*100 }}%, decaying over {{ demonflareslowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Coût** : 100
- **Portée** : 650
- `DamageCalc` = 15 / 25 / 35 + 4% AP
- `HealingCalc` = 15 / 30 / 45 + 5% AP + 1.5% bonus Current HP
- `DemonflareDamageTotal` = 150 / 250 / 350 + 40% AP
- Valeurs : `DamagePerSecond` 15 / 25 / 35 · `DamageAPRatio` 0.04 · `HealPerSecond` 15 / 30 / 45 · `HealAPRatio` 0.05 · `HealHPRatio` 0.015 · `MinionMonsterHealReduction` 0.1 · `DemonPowerMax` 50 · `DemonPowerDegen` 10 · `DemonPowerRegen` 20 · `DemonflareDamageBase` 150 / 250 / 350 · `DemonflareDamageRatio` 0.4 · `DemonflareSlowAmount` 0.5 · `DemonflareSlowDuration` 1.5 · `AmpTime` 5 · `DegenAmpAmount` 15 · `DemonflareCastDelay` 2 · `MaxDemonflareCast` 100 · `TimeBetweenTicks` 0.5 · `DemonflareCooldownTooltip` 8

## Builds observés (haut niveau)
Source : 171 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Swain ADC]] : 71 parties · 51% de victoires · 1er objet [[Malignance]]
- [[Swain Support]] : 61 parties · 43% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Swain Mid]] : 24 parties · 42% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon
- [[Swain Top]] : 15 parties · 47% de victoires · 1er objet [[Rylai's Crystal Scepter]] ⚠️ petit échantillon

## Conseils
**Avec :**
- If you're having trouble rooting an enemy with Nevermove, try throwing it at opponents when they are near their minions so the explosion surprises them.
- While laning, try to use Death's Hand's piercing damage to damage opponents from a safe distance.
- Vision of Empire is quite difficult to land on its own, look for skirmishes around the map where enemies may be distracted or crowd controlled so you can land it more easily.
- Demonic Ascension may make Swain very hard to kill but he's pretty easy to get away from. Try building items that can slow opponents to keep them in range if their mobility is overwhelming.

**Contre :**
- Swain's passive is very potent if you are immobilized. Make sure to be extra careful around enemies who have immobilizing effects.
- High mobility counters all of Swain's basic abilities: Death's Hand does more damage the closer he is, Vision of Empire has a very long delay and Nevermove must start returning back to him to be dangerous.
- Buying an item with Grievous Wounds will make Swain much easier to kill during his Demonic Ascension.
