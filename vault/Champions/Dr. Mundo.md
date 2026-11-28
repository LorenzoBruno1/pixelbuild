---
type: champion
id: DrMundo
key: 36
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [Healer, Tank]
resource: None
attack: 5
defense: 7
magic: 6
difficulty: 5
---
# Dr. Mundo, the Madman of Zaun

Classes : [[Classe Tank]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1805 apparitions : **54% de dégâts magiques**, soins 666/min, contrôle 0.6 s/min, encaisse 3564/min.
Profils : [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 103 |
| Régén PV | 7 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.5 |
| RM | 29 | 2.3 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.67 | 3.3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Goes Where He Pleases
Dr. Mundo resists the first Immobilizing effect that hits him, instead losing Health and dropping a chemical cannister nearby. Dr. Mundo can pick it up by walking over it, restoring Health and reducing this Ability's Cooldown.

Dr. Mundo also has significantly increased Health regeneration.

- **Cooldown** : 0 s
- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `MaxHealthRegen` = ByCharLevelBreakpoints
- Valeurs : `CannisterGroundDuration` 7 · `CannisterPickupRadius` 115 · `CannisterDistanceAway` 525 · `CannisterMaxAngle` 70 · `VFXLineIndicatorRange` 1000 · `PassiveCooldownRefund` 15 · `CurrentHealthLoss` 0.04 · `MaxHealthGain` 0.04

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Infected Bonesaw
Dr. Mundo throws an infected bonesaw, dealing damage to the first enemy hit based on their current health and slowing them.

**Infobulle** : Dr. Mundo hurls his bonesaw, dealing {{ currenthealthdamage*100 }}% current Health magic damage to the first enemy hit and Slowing them by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If the bonesaw hits a champion or monster, Dr. Mundo restores {{ healthrestoreonhitchampionmonster }} Health. If it hits a non-champion or non-monster, Dr. Mundo instead restores {{ healthrestoreonhitminion }} Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Portée** : 975
- `HealthRestoreOnHitChampionMonster` = ProductOfSubParts
- `HealthRestoreOnHitMinion` = ProductOfSubParts
- Valeurs : `SlowDuration` 2 · `SlowAmount` 0.4 · `CurrentHealthDamage` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `MinimumDamage` 80 / 130 / 180 / 230 / 280 · `MaximumMonsterDamage` 250 / 325 / 400 / 475 / 550 · `HealthCost` 50 / 60 / 70 / 80 / 90 · `HealthRefundOnHitChampionMonsterPercent` 1 · `HealthRefundOnHitMinionPercent` 0.5

### W · Heart Zapper
Dr. Mundo electrocutes himself, dealing persistent damage to nearby enemies and storing a portion of damage he takes. At the end of the duration or on Recast, Dr. Mundo deals a burst of damage to nearby enemies. If the burst hit an enemy, he heals a percentage of the stored damage.

**Infobulle** : Dr. Mundo charges up a defibrilator, dealing {{ damagepertick*4 }} magic damage each second for up to {{ duration }} seconds to nearby enemies. Additionally he stores {{ grayhealthstorageinitial }} of damage taken for the first {{ grayhealthinitialduration }} seconds and {{ grayhealthstorage*100 }}% for the remaining duration as gray health and can Recast.

Recast: Detonate the defibrilator, dealing {{ totaldamage }} magic damage to nearby enemies. If this hits at least one champion, Dr. Mundo restores {{ grayhealthbigmod*100 }}% of gray health, otherwise he instead restores {{ grayhealthsmallmod*100 }}% of gray health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16.5 / 16 / 15.5 / 15 s
- **Portée** : 325
- `TotalDamage` = 20 / 35 / 50 / 65 / 80 + 7% bonus Current HP
- `GrayHealthStorageInitial` = 0.8→0.95 (niv. 1→18)
- Valeurs : `Duration` 3 · `CurrentHealthCost` 0.08 · `GrayHealthStorage` 0.25 · `GrayHealthInitialDuration` 0.75 · `GrayHealthBigMod` 1 · `GrayHealthSmallMod` 0.5 · `SecondCastRange` 325 · `SecondCastLockout` 0.5 · `DamagePerTick` 5 / 8.75 / 12.5 / 16.2 / 20 · `RecastBaseDamage` 20 / 35 / 50 / 65 / 80

### E · Blunt Force Trauma
Passive - Dr. Mundo gains bonus Attack Damage, increasing based on his max Health.

Active - Dr. Mundo slams his “medical” bag into an enemy, dealing additional damage based on his missing Health. If the enemy dies they are swatted away, dealing damage to enemies they pass through.

**Infobulle** : Passive: Dr Mundo gains {{ passivebonusad }} Attack Damage.

Active: Dr Mundo violently swings his "medical" bag, causing his next Attack to deal an additional {{ additionaldamage }} physical damage, increased by up to {{ maxdamageamptooltip }} based on his missing Health. If the enemy is killed, Mundo swats them away, dealing {{ additionaldamage }} physical damage to enemies they pass through.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.25 / 7.5 / 6.75 / 6 s
- **Portée** : 0
- `AdditionalDamage` = 5 / 15 / 25 / 35 / 45 + 5% bonus Current HP
- `MaxDamageAmpTooltip` = 1.4 + -1
- `PassiveBonusAD` = 200% / 230% / 260% / 290% / 320% Current HP
- Valeurs : `AttackOverrideDuration` 4 · `FlatHealthCost` 10 / 25 / 40 / 55 / 70 · `BaseDamage` 5 / 15 / 25 / 35 / 45 · `BonusHealthRatio` 0.05 · `MaxMissingHealthThreshold` 0.7 · `MaxDamageAmp` 1.4 · `MinionMod` 1.4 · `MissileDistance` 800 · `MonsterMod` 1.4 · `HealthToADRatio` 2 / 2.3 / 2.6 / 2.9 / 3.2

### R · Maximum Dosage
Dr. Mundo pumps himself with chemicals, instantly healing a percent of his missing Health. He then gains Move Speed and regenerates a portion of his maximum Health over a long duration.

**Infobulle** : Dr. Mundo pumps himself with chemicals, gaining {{ missinghealthheal*100 }}% of his missing Health as max Health, {{ speedboostamount*100 }}% Move Speed, and regenerating {{ maxhealthhot*100 }}% max Health over {{ duration }} seconds.

At Rank 3, both healing effects are increased by an additional {{ bonuspernearbychampion*100 }}% per nearby enemy champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 20
- Valeurs : `Duration` 10 · `SpeedBoostAmount` 0.15 / 0.25 / 0.35 · `MissingHealthHeal` 0.15 / 0.2 / 0.25 · `MaxHealthHoT` 0.2 / 0.4 / 0.6 · `TakedownDurationExtension` 2 · `BonusPerNearbyChampion` 0.05

## Builds observés (haut niveau)
Source : 1206 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Dr. Mundo Top]] : 947 parties · 51% de victoires · 1er objet [[Heartsteel]]
- [[Dr. Mundo Jungle]] : 211 parties · 50% de victoires · 1er objet [[Heartsteel]]
- [[Dr. Mundo Mid]] : 31 parties · 58% de victoires · 1er objet [[Heartsteel]]
- [[Dr. Mundo Support]] : 17 parties · 47% de victoires · 1er objet [[Heartsteel]] ⚠️ petit échantillon

## Conseils
**Avec :**
- A well-timed Sadism can bait enemy champions into attacking you even when they lack the damage to finish you.
- Spirit Visage will increase the healing done by your ultimate and lower cooldowns on all of your abilities.
- Cleavers are a powerful tool for killing neutral monsters. Instead of returning to base, farm neutral monsters until your ultimate can heal you.

**Contre :**
- Try to coordinate high-damage abilities with your allies right after Dr. Mundo uses his ultimate, but if you're unable to kill him quickly with burst he will heal through the damage.
- Try casting Ignite when Dr. Mundo uses Sadism to negate a large portion of its healing.
