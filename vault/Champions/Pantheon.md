---
type: champion
id: Pantheon
key: 80
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 4
magic: 3
difficulty: 4
---
# Pantheon, the Unbreakable Spear

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 871 apparitions : **4% de dégâts magiques**, soins 178/min, contrôle 0.8 s/min, encaisse 1567/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 109 |
| Régén PV | 6 | 0.65 |
| Mana | 317 | 31 |
| Régén ressource | 7.35 | 0.45 |
| Armure | 40 | 4.95 |
| RM | 28 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 2.95% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Mortal Will
Every few spells or attacks, Pantheon's next spell is empowered.

- Valeurs : `ActionsToEmpower` 5 · `PhalanxDuration` 3 · `QDamageAmp` 0.4 · `QDamageAmpMelee` 0.7 · `OutOfCombatTimer` 15 · `QExtraAttacks` 1 · `CritThreshold` -1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Comet Spear
Pantheon either thrusts his spear or throws his spear in the chosen direction.

**Infobulle** : Tap: Pantheon thrusts his spear, dealing {{ tapdamagecalc }} physical damage to enemies hit. Refunds {{ tapcooldownrefund*100 }}% of this Ability's Cooldown.

Hold: Pantheon hurls his spear, dealing {{ holddamagecalc }} physical damage to the first enemy hit and {{ damagefalloff*100 }}% less to further targets. 

This Ability is enhanced against enemies below {{ crithealththreshold*100 }}% Health to deal {{ executedamagecalcmodified }} physical damage instead.

Mortal Will Bonus: Deals an additional {{ empowereddamagecalc }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.2 / 9.5 / 8.75 / 8 s
- **Coût** : 25
- **Portée** : 575
- `HoldDamageCalc` = 70 / 100 / 130 / 160 / 190 + 115% bonus AD + 50% AP
- `TapDamageCalc` = 70 / 100 / 130 / 160 / 190 + 115% bonus AD
- `EmpoweredDamageCalc` = 20→240 (niv. 1→18) + 115% bonus AD
- `{6fc04dc0}` = 85 / 130 / 175 / 220 / 265 + 115% bonus AD
- `ExecuteDamageCalcModified` = SumOfSubParts + 230% bonus AD
- Valeurs : `HoldDamage` 70 / 100 / 130 / 160 / 190 · `TapDamage` 70 / 100 / 130 / 160 / 190 · `CritHealthThreshold` 0.2 · `HoldRange` 1200 · `DamageFalloff` 0.5 · `TapCooldownRefund` 0.6 · `HoldExecuteDamage` 85 / 130 / 175 / 220 / 265 · `SelfSlow` 0.1 · `MinTimeHoldCast` 0.35 · `MinionDamageMod` 0.7 · `ExecuteBaseDamage` 155 / 230 / 305 / 380 / 455 · `MonsterDamageMod` 0.8

### W · Shield Vault
Pantheon dashes to a target, damaging and stunning them.

**Infobulle** : Pantheon leaps on his target, Stunning for {{ stunduration }} second and dealing {{ maxhealthdamagecalc }} max Health physical damage.

Mortal Will Bonus: Pantheon's next Attack strikes {{ empowerednumhits }} times, dealing a total of {{ empowereddamagemultcalcmodified }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 55
- **Portée** : 600
- `DamageCalc` = 0 + 100% AP
- `{1b016817}` = StatBySubPart
- `MaxHealthDamageCalc` = 0.06 / 0.065 / 0.07 / 0.075 / 0.08 + 0.004% bonus Current HP + 0.015% AP
- Valeurs : `BaseDamage` 0 · `StunDuration` 1 · `BuffDuration` 4 · `EmpoweredNumHits` 3 · `EmpoweredDamageMult` 0.6 · `MaxHealthDamage` 0.06 / 0.065 / 0.07 / 0.075 / 0.08 · `MonsterDamageCap` 150 · `MonsterDamageMin` 60 · `MaxHealthPer100AP` 0.00015

### E · Aegis Assault
Pantheon sets his shield, becoming invulnerable to damage from the front and striking repeatedly with his spear.

**Infobulle** : Pantheon braces his shield and engages enemies in a chosen direction for {{ shieldduration }} seconds, becoming immune to non-tower damage from that direction and dealing {{ damagecalc }} physical damage over the duration. After channeling Pantheon slams with his shield, dealing {{ shielddamagecalc }} physical damage.

Mortal Will Bonus: When Pantheon slams his shield he gains {{ resistscalc }} Armor and {{ resistscalc }} Magic Resist for {{ resistsduration }} seconds, and {{ speedamount*100 }}% Move Speed for {{ speedduration }} seconds. 
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 80
- **Portée** : 400
- `DamageCalc` = 100% AD
- `ShieldDamageCalc` = 55 / 105 / 155 / 205 / 255 + 150% bonus AD
- `HealCalc` = ByCharLevelBreakpoints + 150% bonus AD
- `ResistsCalc` = 5→30 (niv. 1→18) + 2.5% bonus Current HP
- Valeurs : `ShieldDuration` 1.5 · `AttacksPerSecond` 4 · `ShieldBaseDamage` 55 / 105 / 155 / 205 / 255 · `SpearStrikesRadius` 525 · `ShieldSwipeRadius` 375 · `MinionDamageReduction` 0.5 · `RecastLockout` 0.3 · `SpeedDuration` 1.5 · `SpeedAmount` 0.6 · `ResistsDuration` 4

### R · Grand Starfall
Pantheon composes himself and then leaps into the air, landing at a chosen location as a comet.

**Infobulle** : Passive: Pantheon gains {{ armorpenetration*100 }}% Armor Penetration.

Active: Pantheon gathers his strength to leap high into the air. He throws his spear from above which in a small area deals {{ spell.pantheonq:holddamagecalc }} physical damage and Slows by {{ spearslow*100 }}% for {{ spearslowduration }} seconds. 

Pantheon then crashes down as a meteor at the target area. Deals up to {{ damagecalc }} magic damage to enemies in a line (decreased by up to {{ edgedamagereduction*100 }}% at the edges of the area).

This Ability instantly readies Mortal Will.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 165 / 150 s
- **Coût** : 100
- **Portée** : 5500
- `DamageCalc` = 300 / 500 / 700 + 100% AP
- Valeurs : `BaseDamage` 300 / 500 / 700 · `EdgeDamageReduction` 0.5 · `Radius` 450 · `SweetSpotRadius` 125 · `CancelCooldown` 30 · `SpearSlow` 0.5 · `SpearSlowDuration` 2 · `ArmorPenetration` 0.1 / 0.2 / 0.3 · `APRatio` 1

## Builds observés (haut niveau)
Source : 616 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Pantheon Top]] : 248 parties · 46% de victoires · 1er objet [[Eclipse]]
- [[Pantheon Support]] : 191 parties · 41% de victoires · 1er objet [[Umbral Glaive]]
- [[Pantheon Jungle]] : 89 parties · 40% de victoires · 1er objet [[Black Cleaver]]
- [[Pantheon Mid]] : 76 parties · 47% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Pantheon ADC]] : 12 parties · 50% de victoires · 1er objet [[Voltaic Cyclosword]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Mortal Will activates after 5 spells or basic attacks - plan your way through fights to allow you to activate it more than once.
- Whittle the enemy down with Comet Spears before you jump in.
- If an enemy is going to get out of range of your Aegis Assault, you can recast the spell to immediately fire the shield slam.

**Contre :**
- Pantheon's Aegis Assault makes him invulnerable from the front. Get behind him or wait it out.
- Be careful near Pantheon if your health is low - a thrown Comet Spear executes low health enemies.
- Grand Starfall gives several seconds of warning before Pantheon arrives. Use this time to get out of the way or to form a plan to deal with him.
