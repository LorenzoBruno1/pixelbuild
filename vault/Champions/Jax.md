---
type: champion
id: Jax
key: 24
patch: "16.23.1"
classes: [Fighter]
profile: []
resource: Mana
attack: 7
defense: 5
magic: 7
difficulty: 5
---
# Jax, Grandmaster at Arms

Classes : [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4302 apparitions : **44% de dégâts magiques**, soins 257/min, contrôle 0.7 s/min, encaisse 2039/min.
Profils : -

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 103 |
| Régén PV | 8.5 | 0.55 |
| Mana | 339 | 52 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 36 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.638 | 3.4% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Relentless Assault
Jax's consecutive basic attacks continuously increase his Attack Speed.

- **Portée** : 0
- `AttackSpeedPerStack` = ByCharLevelBreakpoints
- `BelvethVsJaxQuestRewardAttackSpeedPerStack` = ByCharLevelBreakpoints
- Valeurs : `BuffDuration` 2.5 · `MaxStacks` 8 · `FallOffRate` 0.35 · `BelvethVsJaxQuestRewardStacks` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Leap Strike
Jax leaps toward a unit. If they are an enemy, he strikes them with his weapon.

**Infobulle** : Jax leaps to a friendly or enemy unit or ward, dealing {{ totaldamage }} physical damage if it is an enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 65
- **Portée** : 700
- `TotalDamage` = 65 / 105 / 145 / 185 / 225 + 100% bonus AD
- Valeurs : `Damage` 65 / 105 / 145 / 185 / 225

### W · Empower
Jax charges his weapon with energy, causing his next attack to deal additional damage.

**Infobulle** : Jax charges his weapon with energy, causing his next Attack or Leap Strike to deal an additional {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 30
- **Portée** : 300
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 60% AP
- Valeurs : `Damage` 50 / 85 / 120 / 155 / 190 · `StructureMod` 0.5

### E · Counter Strike
Jax's combat prowess allows him to dodge all incoming attacks for a short duration and then quickly counterattack, stunning all surrounding enemies.

**Infobulle** : Jax enters a defensive stance for up to {{ dodgeduration }} seconds, dodging incoming Attacks and taking {{ aoedamagereduction }}% less damage from area of effect Abilities. After {{ dodgeduration }} seconds or Recasting, Jax deals {{ totaldamage }} + {{ percenthealthdamage }}% max Health magic damage and Stuns nearby enemies for {{ stunduration }} second. 

The damage is increased by {{ percentincreasedperdodge*100 }}% per Attack dodged, up to a maximum of {{ maxdamage }} + {{ maxpercenthealthdamage }}% max Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 15 / 13 / 11 / 9 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 300
- `TotalDamage` = 40 / 70 / 100 / 130 / 160 + 70% bonus AP
- `MaxPercentHealthDamage` = 4
- `MonsterDamageCap` = 9000→9000 (niv. 1→18)
- Valeurs : `BaseDamage` 40 / 70 / 100 / 130 / 160 · `StunDuration` 1 · `PercentIncreasedPerDodge` 0.2 · `MaxDodgesForDamageIncrease` 5 · `PercentHealthDamage` 4 · `DodgeDuration` 2 · `AoEDamageReduction` 25 · `APRatio` 0.7

### R · Grandmaster-at-Arms
Every third consecutive attack deals additional Magic Damage. Additionally, Jax can activate this ability to deal damage around himself and strengthen his resolve, increasing his Armor and Magic Resist for a short duration.

**Infobulle** : Passive: Every third Attack within {{ passivefallofftime }} seconds deals an additional {{ onhitdamage }} magic damage.

Active: Jax slams his lantern down, dealing {{ swingdamagetotal }} magic damage to nearby enemies. If he hits a champion he gains {{ basearmor }} Armor and {{ basemr }} Magic Resist plus {{ bonusarmor }} Armor and {{ bonusmr }} Magic Resist per additional champion hit for {{ duration }} seconds. During this time every second Attack deals additional magic damage instead of every third.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 100 / 90 s
- **Coût** : 100
- **Portée** : 260
- `OnHitDamage` = 75 / 130 / 185 + 60% AP
- `BaseArmor` = 45 / 60 / 75 + 40% bonus AD
- `BonusArmor` = 20 / 25 / 30 + 10% bonus AD
- `SwingDamageTotal` = 100 / 175 / 250 + 100% bonus AP
- Valeurs : `Duration` 8 · `PassiveBaseDamage` 75 / 130 / 185 · `PassiveFallOffTime` 2.5 · `BaseResists` 45 / 60 / 75 · `ResistsPerExtraTarget` 20 / 25 / 30 · `MRMult` 0.6 · `SwingDamageBase` 100 / 175 / 250 · `AoESize` 375 · `StructureMod` 0.5

## Builds observés (haut niveau)
Source : 2740 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Jax Top]] : 2188 parties · 51% de victoires · 1er objet [[Trinity Force]]
- [[Jax Jungle]] : 458 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Jax Mid]] : 54 parties · 48% de victoires · 1er objet [[Trinity Force]]
- [[Jax Support]] : 40 parties · 60% de victoires · 1er objet [[Trinity Force]]

## Conseils
**Avec :**
- Jax can Leap Strike to friendly units, including wards. You can use them to plan your escape.
- Jax benefits greatly from items that have both Ability Power and Attack Damage such as Guinsoo's Rageblade and Hextech Gunblade.

**Contre :**
- Try to engage him in short bursts instead of going toe-to-toe with him. Preventing him from attacking consecutively drastically lowers his damage output.
- Jax can dodge all incoming attacks for a very short amount of time and stuns enemies in melee range when it ends. Wait to strike him until after his dodge is finished.
