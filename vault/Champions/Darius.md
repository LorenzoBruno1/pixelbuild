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

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 359 apparitions : **0% de dégâts magiques**, soins 317/min, contrôle 0.8 s/min, encaisse 2135/min.
Tags : #AD · #Tank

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
Source : 187 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 155 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 85 | 55% | 48% |
| 1er objet : [[Stridebreaker]] | 41 | 26% | 49% |
| 1er objet : [[Trinity Force]] | 13 | 8% | 54% |
| Core : [[Youmuu's Ghostblade]] → [[Dead Man's Plate]] → [[Death's Dance]] | 12 | 8% | 67% |
| Core : [[Youmuu's Ghostblade]] → [[Force of Nature]] → [[Death's Dance]] | 8 | 5% | 50% |
| Core : [[Youmuu's Ghostblade]] → [[Sterak's Gage]] → [[Dead Man's Plate]] | 8 | 5% | 75% |
| Bottes : [[Plated Steelcaps]] | 92 | 59% | 55% |
| Bottes : [[Mercury's Treads]] | 36 | 23% | 36% |
| Bottes : [[Boots of Swiftness]] | 17 | 11% | 47% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 63 | 41% | 51% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 37 | 24% | 57% |
| Sorts : Flash + Ghost | 74 | 48% | 47% |
| Sorts : Flash + Ignite | 54 | 35% | 46% |
| Compétences : Q>E>W (WQEQQRQEQEREEWWRWW) | 149 | 96% | 50% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 6 | 4% | 33% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 20 | 13% | 40% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Axiom Arcanist]] · [[Celerity]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 9% | 50% |

**Objets les plus achetés** : [[Youmuu's Ghostblade]] 56% (48% V) · [[Dead Man's Plate]] 42% (57% V) · [[Death's Dance]] 30% (60% V) · [[Sterak's Gage]] 30% (65% V) · [[Stridebreaker]] 26% (49% V) · [[Force of Nature]] 24% (43% V) · [[Trinity Force]] 10% (60% V) · [[Spear of Shojin]] 10% (73% V) · [[Randuin's Omen]] 8% (69% V) · [[Black Cleaver]] 6% (50% V) · [[Kaenic Rookern]] 4% (83% V) · [[Spirit Visage]] 3% (80% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Force of Nature]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 46% V, ×2.7 plus souvent
- [[Stridebreaker]] si ≥ 2 tanks ennemis : vs tanks, 28 parties, 54% V, ×1.6 plus souvent, **acheté en 1er**
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 26 parties, 35% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 12% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 64 parties, 56% V

**Face à (même poste)** : [[Yone]] 57% (7) · [[Ambessa]] 57% (7) · [[Mordekaiser]] 50% (6) · [[Garen]] 17% (6) · [[Warwick]] 67% (6) · [[K'Sante]] 33% (6) · [[Yorick]] 100% (5) · [[Aatrox]] 40% (5) · [[Camille]] 80% (5) · [[Singed]] 60% (5)

### Jungle : 32 parties · 59% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 32 | 100% | 59% |
| Core : [[Youmuu's Ghostblade]] → [[Dead Man's Plate]] → [[Death's Dance]] | 5 | 16% | 80% |
| Core : [[Youmuu's Ghostblade]] → [[Dead Man's Plate]] → [[Force of Nature]] | 4 | 12% | 50% |
| Core : [[Youmuu's Ghostblade]] → [[Sterak's Gage]] → [[Dead Man's Plate]] | 2 | 6% | 50% |
| Bottes : [[Boots of Swiftness]] | 11 | 34% | 55% |
| Bottes : [[Plated Steelcaps]] | 10 | 31% | 50% |
| Bottes : [[Mercury's Treads]] | 9 | 28% | 78% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 9 | 28% | 44% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 19% | 50% |
| Sorts : Flash + Smite | 32 | 100% | 59% |
| Compétences : Q>E>W (WQEQQRQEQEREEWWR) | 31 | 97% | 61% |
| Compétences : Q>W>E (WQQEQRQEQWRWE) | 1 | 3% | 0% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Legend Alacrity]] · [[Triumph]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 16% | 60% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Celerity]] · [[Gathering Storm]] / [[Triumph]] · [[Legend Alacrity]] · Attack Speed, Adaptive Force, Tenacity & Slow Resist | 4 | 12% | 50% |

**Objets les plus achetés** : [[Youmuu's Ghostblade]] 100% (59% V) · [[Dead Man's Plate]] 59% (58% V) · [[Death's Dance]] 44% (64% V) · [[Force of Nature]] 38% (58% V) · [[Sterak's Gage]] 19% (50% V) · [[Spear of Shojin]] 6% (50% V) · [[Randuin's Omen]] 6% (50% V) · [[Spirit Visage]] 3% (100% V) · [[Edge of Night]] 3% (100% V) · [[Jak'Sho, The Protean]] 3% (100% V) · [[Mercurial Scimitar]] 3% (0% V) · [[Mortal Reminder]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Force of Nature]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 62% V, ×2.0 plus souvent
- [[Dead Man's Plate]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V, ×1.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V

**Face à (même poste)** : [[Cho'Gath]] 33% (3) · [[Bel'Veth]] 33% (3) · [[Lee Sin]] 67% (3)

## Conseils
**Avec :**
- Decimate is a powerful harassment ability. Strike an enemy from maximum range for the greatest effect.
- Noxian Guillotine does more damage the more attacks you can land prior to it. Use Noxian Might to deal maximum damage.
- Darius benefits greatly from enhanced survivability. The longer you can prolong a fight, the more powerful he becomes.

**Contre :**
- When Darius's axe grab is on cooldown, he is vulnerable to harassment attacks.
- Darius's ability to escape from fights is limited. If you have an advantage against him, press your lead.
