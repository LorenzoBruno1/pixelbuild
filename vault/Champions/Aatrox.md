---
type: champion
id: Aatrox
key: 266
patch: "16.23.1"
classes: [Fighter]
profile: [AD, Healer, Tank]
resource: Blood Well
attack: 8
defense: 4
magic: 3
difficulty: 4
---
# Aatrox, the Darkin Blade

Classes : [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3825 apparitions : **8% de dégâts magiques**, soins 515/min, contrôle 0.8 s/min, encaisse 2394/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 114 |
| Régén PV | 3 | 0.5 |
| Blood Well | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 38 | 4.8 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.651 | 2.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Deathbringer Stance
Periodically, Aatrox's next basic attack deals bonus magic damage and heals him, based on the target's max health.

- **Portée** : 0
- `PDamage` = 0.04→0.1 (niv. 1→18)
- `PCooldown` = 22→10 (niv. 1→18)
- `MonsterDamageCap` = 100→320 (niv. 1→18)
- Valeurs : `PBonusAARange` 50 · `PChargeRate` 2 · `PDamageTADBonusLevel1` 0.15 · `PDamageTADBonusLevel18` 0.25 · `PStructureCap` 100 · `PHealShieldReduction` 0.4 · `PDebuffDuration` 3 · `PHealingMinionMod` 0.25 · `PHealingRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · The Darkin Blade
Aatrox slams his greatsword down, dealing physical damage. He can swing three times, each with a different area of effect.

**Infobulle** : Aatrox slams his greatsword, dealing {{ qdamage }} physical damage. If they are hit on the edge, they are briefly Knocked Up and they take {{ qedgedamage }} instead. This Ability can be Recast twice, each one changing shape and dealing 25% more damage than the previous one.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- `QDamage` = 10 / 25 / 40 / 55 / 70 + 60% / 67.5% / 75% / 82.5% / 90% AD
- `QMinionDamage` = ByCharLevelBreakpoints
- Valeurs : `QBaseDamage` 10 / 25 / 40 / 55 / 70 · `QTotalADRatio` 0.6 / 0.675 / 0.75 / 0.825 / 0.9 · `QSweetSpotBonus` 0.75 · `QKnockupDuration` 0.25 · `QRampBonus` 0.25 · `QMonsterBonus` 25 · `QExtensionTime` 4

### W · Infernal Chains
Aatrox smashes the ground, dealing damage to the first enemy hit. Champions and large monsters have to leave the impact area quickly or they will be dragged to the center and take the damage again.

**Infobulle** : Aatrox fires a chain, Slowing the first enemy hit by {{ wslowpercentage*-100 }}% for {{ wslowduration }} seconds and dealing {{ wdamage }} physical damage. Champions and large jungle monsters have {{ wslowduration }} seconds to leave the impact area or be Pulled back to the center and damaged again for the same amount.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16.5 / 15 / 13.5 / 12 s
- **Portée** : 825
- `WDamage` = 30 / 40 / 50 / 60 / 70 + 40% AD
- Valeurs : `WBaseDamage` 30 / 40 / 50 / 60 / 70 · `WBonusADRatio` 0.4 · `WSlowPercentage` -0.25 / -0.275 / -0.3 / -0.325 / -0.35 · `WSlowDuration` 1.5 · `WTotalADRatio` 0.4

### E · Umbral Dash
Passively, Aatrox heals when damaging enemy champions. On activation, he dashes in a direction.

**Infobulle** : Passive: Aatrox heals for {{ totalevamp }} of the damage he deals to Champions.

Active: Aatrox dashes. He can use this Ability while winding up his other Abilities.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- `TotalEVamp` = 16 + 1.3% bonus Current HP
- Valeurs : `ESpellVamp` 16 · `EBonusAD` 15 / 25 / 35 / 45 / 55 · `EResistancePerAD` 10 / 15 / 20 / 25 / 30 · `EDashSpeed` 800 · `EMaxRange` 300 · `EDuration` 1.5 · `EBaseRechargeTime` 26 / 22 / 18 / 14 / 10 · `EMinRange` 75 · `ESpellVampEmpowered` 16 · `EVampHPRatio` 0.013

### R · World Ender
Aatrox unleashes his demonic form, fearing nearby enemy minions and gaining attack damage, increased healing, and Move Speed. If he gets a takedown, this effect is extended.

**Infobulle** : Aatrox reveals his true demonic form, Fearing nearby minions for {{ rminionfearduration }} seconds and gaining {{ rmovementspeedbonus*100 }}% Move Speed decaying over {{ rduration }} seconds. He also gains {{ rtotaladamp*100 }}% Attack Damage and increases self-healing by {{ rhealingamp*100 }}% for the duration.

Champion takedowns extend the duration of this effect by {{ rextension }} seconds and refresh the Move Speed effect.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `RDuration` 10 · `RERechargeBonus` 0.5 · `RMovementSpeed` 0.15 / 0.2 / 0.25 · `RMovementSpeedBonus` 0.6 / 0.8 / 1 · `RTotalADAmp` 0.2 / 0.3 / 0.4 · `RBonusADRange` 75 · `RSpeedMinDuration` 3 · `RFXExtraDuration` 0.6 · `RPercentBloodWellToBoostToMax` 0.8 · `RHealingAmp` 0.5 / 0.75 / 1 · `RExtension` 5 · `RFearRadius` 600 · `RMinionFearDuration` 3 · `RChampionFearDuration` 1

## Builds observés (haut niveau)
Source : 2467 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Aatrox Top]] : 2130 parties · 50% de victoires · 1er objet [[Eclipse]]
- [[Aatrox Jungle]] : 260 parties · 54% de victoires · 1er objet [[Hubris]]
- [[Aatrox Mid]] : 44 parties · 39% de victoires · 1er objet [[Eclipse]]
- [[Aatrox Support]] : 22 parties · 68% de victoires · 1er objet [[Voltaic Cyclosword]] ⚠️ petit échantillon
- [[Aatrox ADC]] : 11 parties · 55% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Use Umbral Dash while casting The Darkin Blade to increase your chances of hitting the enemy.
- Crowd Control abilities like Infernal Chains or your allies' immobilizing effects will help you set up The Darkin Blade.
- Cast World Ender when you are sure you can force a fight.

**Contre :**
- Aatrox's attacks are very telegraphed, so use the time to dodge the hit zones.
- Aatrox's Infernal Chains are easier to exit when running towards the sides or at Aatrox.
- Keep your distance when Aatrox uses his Ultimate to prevent him from reviving.
