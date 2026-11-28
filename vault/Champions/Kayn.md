---
type: champion
id: Kayn
key: 141
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Assassin]
resource: Mana
attack: 10
defense: 6
magic: 1
difficulty: 8
---
# Kayn, the Shadow Reaper

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4183 apparitions : **6% de dégâts magiques**, soins 495/min, contrôle 0.6 s/min, encaisse 1991/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 103 |
| Régén PV | 8 | 0.75 |
| Mana | 410 | 50 |
| Régén ressource | 11.5 | 0.95 |
| Armure | 38 | 4.5 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.669 | 2.7% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · The Darkin Scythe
Kayn wields an ancient weapon and fights Rhaast, the darkin within it, for control. Either the Darkin will triumph, or Kayn will master Rhaast and become the Shadow Assassin.

Darkin: Heal for a percentage of spell damage dealt to champions.

Shadow Assassin: For the first few seconds in combat with enemy champions, deal bonus damage.

- **Portée** : 0
- `KaynSlayerHealing` = 0.25 + 5e-05 × bonus Current HP
- `KaynAssBonusDamage` = {ee18a47b}
- Valeurs : `TransformationVariable` 0.6 · `PAmpCooldownAss` 8 · `PAmpDurationAss` 3 · `PAmpPercentBaseAss` 18.8 · `PAmpPercentPerLvlAss` 1.18 · `BonusHealRatio` 5e-05 · `SlayerHealing` 0.25 · `PassiveSecondFormDelayTooltip` 4 · `KaynAssMinValue` 0.2 · `KaynAssMaxValue` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Reaping Slash
Kayn dashes, then slashes. Both deal damage.

**Infobulle** : Kayn dashes then spins his scythe, dealing {{ totaldamage }} physical damage to enemies he passes through, then deals the damage again to nearby enemies.

Darkin Slayer: Instead deal {{ darkinflatdamage }} plus {{ darkinpercentdamage }} max Health physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 40
- **Portée** : 350
- `TotalDamage` = 75 / 105 / 135 / 165 / 195 + 85% bonus AD
- `DarkinPercentDamage` = 6 + 3.5% bonus AD
- `DarkinFlatDamage` = 65% AD
- Valeurs : `SlayerBaseMaxHPDamage` 6 · `SlayerMaxHPPer100BAD` 3.5 · `SlayerMaxHPPer100BADTOOLTIPONLY` 0.035 · `BonusADRatio` 0.85 · `BaseDamage` 75 / 105 / 135 / 165 / 195 · `SlayTADRatio` 0.65 · `MaxDmgToMonsters` 200 / 250 / 300 / 350 / 400 · `FlatBonusDmgToMonsters` 40 · `AoERadius` 300

### W · Blade's Reach
Kayn damages and slows targets in a line.

**Infobulle** : Kayn swipes his scythe upward, dealing {{ totaldamage }} physical damage and Slowing enemies hit by {{ e3 }}%, decaying over {{ e5 }} seconds.

Shadow Assassin: Kayn can move while using this Ability and increases its range.

Darkin Slayer: Additionally Knocks Up enemies hit for {{ e2 }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 700
- `TotalDamage` = 85 / 130 / 175 / 220 / 265 + 110% bonus AD
- Valeurs : `BaseDamage` 85 / 130 / 175 / 220 / 265 · `KnockupDuration` 1 · `SlowIntensity` -0.9 · `BoxWidth` 160 · `SlowDuration` 1.5 · `AssRange` 900

### E · Shadow Step
Kayn can walk through terrain.

**Infobulle** : Kayn gains {{ e1 }}% Move Speed, becomes Ghosted, and can move through Terrain for {{ e2 }} seconds. When he first enters terrain, he restores {{ totalhealing }} Health.

Being Immobilized and spending more than {{ e3 }} consecutive seconds outside of Terrain ends this Ability early.

Shadow Assassin: Gain {{ e5 }}% Move Speed, Slow immunity, and reduce the Cooldown to {{ assassincdreduction }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 21 / 19 / 17 / 15 / 13 s
- **Coût** : 90
- `TotalHealing` = 90 / 100 / 110 / 120 / 130 + 45% bonus AD
- Valeurs : `AssassinCDReduction` 10 · `AssMS` 70 · `MS` 40 · `WallWalkDuration` 7 / 7.5 / 8 / 8.5 / 9 · `LingerTime` 1.5 · `WarningParticleRange` 1250 · `MaxInCombatTime` 1.5 · `HealAmount` 90 / 100 / 110 / 120 / 130 · `HealBADRatio` 0.45

### R · Umbral Trespass
Kayn hides in an enemy's body, dealing massive damage when he bursts out.

**Infobulle** : Passive: Champions damaged by Kayn are marked for 3.15 seconds.

Kayn infests a marked enemy, becoming Untargetable. After {{ infestduration }} seconds or after Recasting, Kayn bursts out, dealing {{ damage }} physical damage to the enemy.

Shadow Assassin: Increases this Ability's range, the distance Kayn exits, and refreshes The Darkin Scythe's Cooldown on exit.

Darkin Slayer: Instead deals {{ slayerdamage }} max Health physical damage and restores {{ healvalue }} Health ({{ slayerhealpercent*100 }}% damage amount).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 550
- `Damage` = 150 / 250 / 350 + 150% bonus AD
- `SlayerDamage` = 0.15 + 0.1% bonus AD
- Valeurs : `BaseDamage` 150 / 250 / 350 · `MinimumInfestTime` 0.5 · `InfestDuration` 2.5 · `JumpOutDistance` 300 · `SlayerMaxHPBaseDamage` 0.15 · `SlayerMaxHPDamagerPer100AD` 0.001 · `SlayerHealPercent` 0.75 · `AssassinCastRange` 750 · `BaseCastRange` 550 · `AssassinJumpOutDistance` 500 · `AssCastRange` 750

## Builds observés (haut niveau)
Source : 2579 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Kayn Jungle]] : 2466 parties · 49% de victoires · 1er objet [[Hubris]]
- [[Kayn Top]] : 113 parties · 50% de victoires · 1er objet [[Eclipse]]

## Conseils
**Avec :**
- Look at the line-up of both your team and the enemy's team when picking your form.
- Remember that nearby enemies can see which wall you're in.

**Contre :**
- Umbral Trespass requires Kayn to damage a target first. Try to dodge Blade's Reach to deny him a long range cast of Umbral Trespass.
- When Kayn is in terrain near you, you will get a visual warning on the edge of the terrain he's in.
- Damage Kayn while he's in Shadow Step to shorten its duration, or apply hard crowd control (stun, charm, knockup, etc) to end Shadow Step immediately.
