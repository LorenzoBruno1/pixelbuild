---
type: champion
id: Syndra
key: 134
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 8
---
# Syndra, the Dark Sovereign

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1085 apparitions : **96% de dégâts magiques**, soins 78/min, contrôle 1.4 s/min, encaisse 956/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 583 | 100 |
| Régén PV | 6.5 | 0.6 |
| Mana | 480 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 25 | 4 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Transcendent
Syndra collects Splinters of Wrath from gaining levels and damaging enemies which upgrade her abilities.

Dark Sphere: Syndra can hold an additional charge
Force of Will: Bonus true damage.
Scatter the Weak: Increased width and slows all targets
Unleashed Power: Executes low health targets

- **Portée** : 0
- `StacksPerProc` = ByCharLevelBreakpoints
- `ManaPerProc` = ByCharLevelBreakpoints
- Valeurs : `MarkDuration` 4 · `Q1UpgradeThreshold` 40 · `WUpgradeThreshold` 60 · `EUpgradeThreshold` 80 · `RUpgradeThreshold` 100 · `CapstoneAPPerc` 0.15 · `MaxStackAmount` 120 · `StackPerSiege` 1 · `PassiveMarkCooldown` 8 · `PassiveStacksPerLevel` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dark Sphere
Syndra conjures a Dark Sphere dealing magic damage. The sphere remains and can be manipulated by her other powers.

**Infobulle** : Syndra conjures a Dark Sphere, dealing {{ totaldamage }} magic damage. The Dark Sphere remains for {{ sphereduration }} seconds and can be manipulated by Syndra's other Abilities.

{{ spell.syndrapassive:q1upgradethreshold }} Splinters of Wrath: Syndra can store {{ upgrade1maxammo }} charges of Dark Sphere.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `TotalDamage` = 90 / 125 / 160 / 195 / 230 + 70% AP
- Valeurs : `Upgrade1MaxAmmo` 2 · `Upgrade2MaxAmmo` 3 · `SphereDuration` 6 · `BaseDamage` 90 / 125 / 160 / 195 / 230

### W · Force of Will
Syndra picks up and throws a Dark Sphere or enemy minion dealing magic damage and slowing the Move Speed of enemies.

**Infobulle** : Syndra grabs a Dark Sphere, enemy minion, or non-epic monster. She drags it with her and can Recast for up to 5 seconds.

Recast: Syndra hurls the object, dealing {{ throwdamage }} magic damage and Slowing by {{ totalslowamount }}% for {{ f2 }} seconds.

{{ spell.syndrapassive:wupgradethreshold }} Splinters of Wrath: This Ability deals an additional {{ tooltiponlypassivebonuspercent }} true damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 925
- `ThrowDamage` = 70 / 100 / 130 / 160 / 190 + 65% AP
- `TotalSlowAmount` = 25
- `TOOLTIPONLYPassiveBonusPercent` = 12 + 2% AP
- Valeurs : `BaseSlow` 25 · `SlowDuration` 1.5 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `ExtraSpherePickupRadius` 450

### E · Scatter the Weak
Syndra knocks enemies and Dark Spheres back dealing magic damage. Enemies hit by Dark Spheres become stunned.

**Infobulle** : Syndra projects a wave of force, Knocking Back enemies and Dark Spheres and dealing {{ totaldamage }} magic damage.

Dark Spheres that are pushed Stun enemies for {{ stunduration }} seconds and deal {{ totaldamage }} magic damage.

{{ spell.syndrapassive:eupgradethreshold }} Splinters of Wrath: This Ability's width is increased and Slows enemies by {{ upgradedslowamount*100 }}% for {{ upgradedslowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 60% AP
- Valeurs : `ConeAngle` 56 · `StunDuration` 1.25 · `UpgradedSlowDuration` 1.25 · `UpgradedSlowAmount` 0.7 · `UpgradedConeAngle` 84 · `BaseDamage` 60 / 95 / 130 / 165 / 200 · `APRatio` 0.6

### R · Unleashed Power
Syndra bombards an enemy Champion with all of her Dark Spheres.

**Infobulle** : Passive: Dark Sphere gains an additional {{ qhasteperrank }} Ability Haste for each rank of Unleashed Power.

Syndra draws on her full cataclysmic power, launching the 3 Dark Spheres orbiting her plus up to 4 more nearby at an enemy champion. Each Dark Sphere deals {{ damagecalc }} magic damage (max {{ maxdamagecalc }} magic damage).

{{ spell.syndrapassive:rupgradethreshold }} Splinters of Wrath: This Ability executes enemies below {{ upgradeexecutethreshold*100 }}% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 675
- `DamageCalc` = 80 / 120 / 160 + 20% AP
- Valeurs : `DamagePerSphere` 80 / 120 / 160 · `MaxSpheresToUse` 7 · `UpgradeExecuteThreshold` 0.15 · `QHastePerRank` 10 · `TOOLTIPONLYTotalQHaste` 10 / 20 / 30 · `MinSpheresToUse` 3 · `APRatio` 0.2

## Builds observés (haut niveau)
Source : 837 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Syndra Mid]] : 716 parties · 47% de victoires · 1er objet [[Blackfire Torch]]
- [[Syndra ADC]] : 92 parties · 44% de victoires · 1er objet [[Blackfire Torch]]
- [[Syndra Top]] : 17 parties · 59% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon
- [[Syndra Support]] : 12 parties · 58% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- To maximize your ultimate's damage use it when there are many spheres on the battlefield.
- After you hit an enemy champion with Force of Will follow up with Dark Sphere, they'll be slowed and have a hard time avoiding it.
- Get one of your spells to rank 5 as quickly as possible, they gain powerful bonus effects at max rank.

**Contre :**
- Get boots early when playing against Syndra, they'll help you avoid many of her spells.
- Attack Syndra after she's used Scatter the Weak, it has a long cooldown so she'll be vulnerable.
- At max rank Syndra's spells gain bonus effects and change in appearance.
