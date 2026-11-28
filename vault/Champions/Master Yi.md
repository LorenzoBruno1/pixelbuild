---
type: champion
id: MasterYi
key: 11
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 10
defense: 4
magic: 2
difficulty: 4
---
# Master Yi, the Wuju Bladesman

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5029 apparitions : **4% de dégâts magiques**, soins 352/min, contrôle 0.3 s/min, encaisse 1758/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 105 |
| Régén PV | 7.5 | 0.65 |
| Mana | 251 | 42 |
| Régén ressource | 7.25 | 0.45 |
| Armure | 33 | 5 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.679 | 2.5% |
| Portée | 175 | |
| Vitesse | 355 | |

## Passif · Double Strike
Every few consecutive basic attack, Master Yi strikes twice.

- **Portée** : 0
- `TotalDamage` = 50% AD
- Valeurs : `StackDuration` 4 · `AttackCount` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Alpha Strike
Master Yi teleports across the battlefield with blinding speed, dealing physical damage to multiple units in his path, while simultaneously becoming untargetable. Alpha Strike can critically strike and deals bonus physical damage to monsters. Basic attacks reduce Alpha Strike's cooldown.

**Infobulle** : Master Yi becomes Untargetable and teleports to rapidly strike enemies near his target, dealing {{ totaldamage }} physical damage to all enemies hit after {{ alphastrikebounces }} hits. 

This Ability can strike the same enemy repeatedly if there are no other targets, dealing {{ subsequenthitmultiplier*100 }}% damage for subsequent hits ({{ subesquentdamage }}), for a maximum single target total of {{ singletotaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19.5 / 19 / 18.5 / 18 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 600
- `TotalDamage` = 20 / 40 / 60 / 80 / 100 + 60% AD
- `SubesquentDamage` = SumOfSubParts
- `SingleCritTotalDamage` = ProductOfSubParts
- Valeurs : `SubsequentHitMultiplier` 0.25 · `BaseDamage` 20 / 40 / 60 / 80 / 100 · `BonusMonsterDamage` 60 / 85 / 110 / 135 / 160 · `AttackDamageRatio` 0.6 · `BonusCritDamageRatio` 1 · `BasicAttackCDR` 1 · `AlphaStrikeBounces` 4 · `BaseOnHitMultiplier` 0.75

### W · Meditate
Master Yi rejuvenates his body by focus of mind, restoring Health and taking reduced damage for a short time. In addition, Master Yi will gain stacks of Double Strike and pause the remaining duration on Wuju Style and Highlander for each second he channels.

**Infobulle** : Master Yi channels, restoring {{ totalheal }} Health over {{ healduration }} seconds. This healing is increased by up to {{ maxmissinghealthpercent*100 }}% based on Master Yi's missing Health.

While channeling and for {{ drlinger }} seconds afterwards, he takes {{ initialdr }} reduced damage, decreased to {{ damagereduction*100 }}% after the first {{ initialextradrduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Coût** : 40
- **Portée** : 20
- `TotalHeal` = 120 / 200 / 280 / 360 / 440 + 100% AP
- `InitialDR` = SumOfSubParts
- Valeurs : `BaseHeal` 120 / 200 / 280 / 360 / 440 · `HealDuration` 4 · `MaxMissingHealthPercent` 1 · `TickFrequency` 0.5 · `DamageReduction` 0.45 / 0.475 / 0.5 / 0.525 / 0.55 · `DamageReductionTowerMod` 0.5 · `BaseManaCost` 40 · `PercentManaCostPerSecond` 0.06 · `InitialExtraDR` 0.25 / 0.225 / 0.2 / 0.175 / 0.15 · `InitialExtraDRDuration` 0.5 · `DRLinger` 0.5

### E · Wuju Style
Grants bonus true damage on basic attacks.

**Infobulle** : Master Yi's Attacks deal an additional {{ totaldamage }} true damage for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Portée** : 20
- `TotalDamage` = 20 / 25 / 30 / 35 / 40 + 35% bonus AD
- Valeurs : `BaseDamage` 20 / 25 / 30 / 35 / 40 · `ADRatio` 0.35 · `Duration` 5 · `LegacySwordVFXDuration` 3

### R · Highlander
Master Yi moves with unparalleled agility, temporarily increasing his Move Speed and Attack Speed as well as making him immune to all slowing effects. While active, Champion kills or assists extend Highlander's duration. Passively reduces cooldown for his other abilities on a kill or assist.

**Infobulle** : Passive: Champion takedowns reduce the remaining Cooldown of Master Yi's basic Abilities by {{ rcooldownrefund*100 }}%.

Active: Master Yi enters a trance, gaining {{ rmsbonus }}% Move Speed, {{ rasbonus }}% Attack Speed, and immunity to Slows for {{ rduration }} seconds. Champion takedowns extend the duration of this Ability by {{ rkillassistextension }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 85 s
- **Coût** : 100
- **Portée** : 1
- Valeurs : `RDuration` 7 · `RASBonus` 25 / 45 / 65 · `RMSBonus` 40 / 50 / 60 · `RKillAssistExtension` 7 · `RCooldownRefund` 0.7

## Builds observés (haut niveau)
Source : 2978 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Master Yi Jungle]] : 2693 parties · 51% de victoires · 1er objet [[Kraken Slayer]]
- [[Master Yi Top]] : 159 parties · 46% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Master Yi Support]] : 63 parties · 57% de victoires · 1er objet [[Kraken Slayer]]
- [[Master Yi Mid]] : 46 parties · 50% de victoires · 1er objet [[Kraken Slayer]]
- [[Master Yi ADC]] : 17 parties · 47% de victoires · 1er objet [[Kraken Slayer]] ⚠️ petit échantillon

## Conseils
**Avec :**
- If you're in a lane against ranged players, leveling up Meditate can allow you to stay in the lane longer and gain levels faster than they will.
- Wuju Style is very strong early for last hitting minions.
- Try using Alpha Strike on a minion in front of an enemy champion so you are placed at a safe distance at the end of the spell.

**Contre :**
- Meditate is an effective method of healing damage over time, but Master Yi is susceptible to coordinated team ganks early in the game.
- If Master Yi tries to farm with Alpha Strike, hit him a few times so he has to use mana with Meditate to heal.
- Although Master Yi cannot be slowed while using Highlander, other disables can stop him in his tracks.
