---
type: champion
id: Darius
key: 122
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 9
defense: 5
magic: 1
difficulty: 2
---
# Darius, the Hand of Noxus

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4263 apparitions : **0% de dégâts magiques**, soins 311/min, contrôle 0.8 s/min, encaisse 2317/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 652 | 114 |
| Régén PV | 10 | 0.95 |
| Mana | 263 | 58 |
| Régén ressource | 6.6 | 0.35 |
| Armure | 37 | 5.2 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.625 | 1% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Hemorrhage
Darius' attacks and damaging abilities cause enemies to bleed for physical damage over 5 seconds, stacking up to 5 times. Darius enrages and gains massive Attack Damage when his target reaches max stacks.

- `BleedDamagePerStack` = 13→30 (niv. 1→18) + 30% bonus AD
- `NoxianMightBonusAD` = ByCharLevelBreakpoints
- Valeurs : `MonsterMod` 2.5 · `SecondsPerTick` 1.26 · `BleedDuration` 5 · `MaxStacks` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Decimate
Darius winds up and swings his axe in a wide circle. Enemies struck by the blade take more damage than those struck by the handle. Darius heals based on enemy champions and large monsters hit by the blade.

**Infobulle** : Darius hefts his axe then swings it around, dealing {{ bladedamage }} physical damage with the edge and {{ handledamage }} damage with the handle. Enemies hit with the handle do not take a Hemorrhage stack.

Darius restores {{ missinghealthheal }}% missing Health per enemy champion and large jungle monster hit with the edge, up to a max of {{ missinghealpercent }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 25 / 30 / 35 / 40 / 45
- **Portée** : 1
- `BladeDamage` = 50 / 80 / 110 / 140 / 170 + StatBySubPart
- Valeurs : `MissingHealthHeal` 17 · `TotalADRatio` 100 / 110 / 120 / 130 / 140 · `BaseDamage` 50 / 80 / 110 / 140 / 170 · `InnerCircleDamagePercent` 35 · `MissingHealPercent` 51

### W · Crippling Strike
Darius's next attack strikes an enemy's crucial artery. As they bleed out, their Move Speed is slowed.

**Infobulle** : Darius' next Attack deals {{ empoweredattackdamage }} physical damage and Slows by {{ slowpercent }}% for {{ slowduration }} second.

This Ability refunds its Mana cost and reduces its Cooldown by {{ percentcdrefund }}% if it kills the target.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 40
- **Portée** : 300
- `EmpoweredAttackDamage` = StatBySubPart
- Valeurs : `SlowPercent` 90 · `PercentCDRefund` 50 · `ADRatio` 1.4 / 1.45 / 1.5 / 1.55 / 1.6 · `SlowDuration` 1

### E · Apprehend
Darius hones his axe, passively causing his physical damage to ignore a percentage of his target's Armor. When activated, Darius sweeps up his enemies with his axe's hook and pulls them to him.

**Infobulle** : Passive: Darius gains {{ passivepercentarmorpen }}% Armor Penetration.

Active: Darius hooks with his axe, Pulling, and Knocking Up and Slowing by {{ slowpercent }}% for {{ slowduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 23.5 / 21 / 18.5 / 16 s
- **Coût** : 70 / 60 / 50 / 40 / 30
- **Portée** : 535
- Valeurs : `PassivePercentArmorPen` 20 / 25 / 30 / 35 / 40 · `SlowPercent` 40 · `SlowDuration` 1

### R · Noxian Guillotine
Darius leaps to an enemy champion and strikes a lethal blow, dealing true damage. This damage is increased for each stack of Hemorrhage on the target. If Noxian Guillotine is a killing blow, its cooldown is refreshed for a brief duration.

**Infobulle** : Darius leaps to an enemy and strikes a lethal blow, dealing {{ damage }} true damage. For each Hemorrhage on the target, this Ability deals an additional {{ rdamagepercentperhemostack*100 }}% damage, up to a max of {{ maximumdamage }} damage.

If this kills the target, Darius may Recast this Ability once within {{ rrecastduration }} seconds. At rank 3, this Ability has no Mana cost and kills refresh the Cooldown completely.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100 / 100 / 0
- **Portée** : 460
- `Damage` = 125 / 250 / 375 + 75% bonus AD
- Valeurs : `RBaseDamage` 125 / 250 / 375 · `RDamagePercentPerHemoStack` 0.2 · `RRecastDuration` 20

## Builds observés (haut niveau)
Source : 2078 parties Maître+ (patchs 16.22, 16.23), patch de référence 16.23.

- [[Darius Top]] : 1799 parties · 48% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Darius Jungle]] : 218 parties · 53% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Darius Mid]] : 25 parties · 48% de victoires · 1er objet [[Youmuu's Ghostblade]] ⚠️ petit échantillon
- [[Darius Support]] : 24 parties · 46% de victoires · 1er objet [[Youmuu's Ghostblade]] ⚠️ petit échantillon
- [[Darius ADC]] : 12 parties · 25% de victoires · 1er objet [[Youmuu's Ghostblade]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Decimate is a powerful harassment ability. Strike an enemy from maximum range for the greatest effect.
- Noxian Guillotine does more damage the more attacks you can land prior to it. Use Noxian Might to deal maximum damage.
- Darius benefits greatly from enhanced survivability. The longer you can prolong a fight, the more powerful he becomes.

**Contre :**
- When Darius's axe grab is on cooldown, he is vulnerable to harassment attacks.
- Darius's ability to escape from fights is limited. If you have an advantage against him, press your lead.
