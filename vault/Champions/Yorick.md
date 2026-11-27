---
type: champion
id: Yorick
key: 83
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 6
defense: 6
magic: 4
difficulty: 6
---
# Yorick, Shepherd of Souls

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 210 apparitions : **28% de dégâts magiques**, soins 356/min, contrôle 0.3 s/min, encaisse 1986/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 114 |
| Régén PV | 8 | 0.8 |
| Mana | 300 | 60 |
| Régén ressource | 7.5 | 0.75 |
| Armure | 36 | 4.5 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Shepherd of Souls
The Cursed Horde: Yorick can summon Mist Walkers to swarm and attack nearby enemies.

- **Portée** : 0
- `YorickPassiveGhoulHealth` = 100→300 (niv. 1→18) + 15% bonus Current HP
- `YorickPassiveGhoulDamage` = 15→100 (niv. 1→18) + 20% bonus AD
- `YorickPassiveSpawnThreshold` = ByCharLevelBreakpoints
- `AOEDamageModifier` = ByCharLevelBreakpoints
- `BonusAttackSpeed` = 0.08→0.8 (niv. 1→18)
- Valeurs : `YorickPassiveGhoulMax` 4 · `YorickGhoulDamageReductionVsTowers` 0.5 · `YorickGhoulLeashRange` 1600 · `YorickGhoulSpawnDelay` 1 · `CherryGhoulHPMod` 0.8 · `GhoulADRatio` 0.2 · `GraveDuration` 300 · `MinionMoveBonus` 40 · `MeleeAttackDamageModifier` 2 · `MinionDamageTakenMod` 0.6 · `ProcDamageModifier` 0.5 · `ARAMPassiveSpawnThreshold` 5 · `GhoulMonsterDamageMod` 0.6 · `GhoulHealthRatio` 0.15 · `MonsterDamageTakenMod` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Last Rites
Yorick deals bonus damage on his next attack and heals himself. If the target is a champion or large monster or if the target dies, a grave will be dug.

**Infobulle** : Yorick's next Attack deals an additional {{ bonusdamage }} physical damage and restores {{ qheal }} plus {{ missinghealthratio }}% of his missing Health, reduced by {{ healreduction }}% against non-Champions. If this Attack hits a Champion or large Monster or kills the target, it leaves a grave.

When there are 3 or more graves nearby and this Ability has already been used, Yorick can Recast to raise Mist Walkers from all nearby graves.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 20
- **Portée** : 0
- `QHeal` = ByCharLevelBreakpoints
- `BonusDamage` = 30 / 50 / 70 / 90 / 110 + 50% AD
- Valeurs : `CherryGhoulPassiveSpawnRate` 8 · `BaseDamage` 30 / 50 / 70 / 90 / 110 · `MissingHealthRatio` 6 / 7 / 8 / 9 / 10 · `BuffDuration` 5 · `HealReduction` 50 · `BonusDamageAD` 0.5

### W · Dark Procession
Yorick summons a destructible wall at target location that will block enemy movement.

**Infobulle** : Yorick summons a wall of spirits blocking enemies' path, but not allies'. The wall has {{ wallhealthtooltip }} Health and disappears after {{ circleduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 70
- **Portée** : 600
- Valeurs : `CircleDuration` 4 · `GhoulNumber` 18 · `Delay` 0.75 · `HPBonus` 0 / 0 / 1 / 1 / 2 · `WallHealthTooltip` 2 / 2 / 3 / 3 / 4

### E · Mourning Mist
Yorick throws a globule of Black Mist that reduces armor, damages, slows and marks enemies. Summoned units gain move speed when moving towards marked targets.

**Infobulle** : Yorick throws a globule of Black Mist that deals {{ calc_healthdamage }} max Health magic damage, Slows by {{ calc_slow }} for {{ slowduration }} seconds and marks champions and monsters for {{ markduration }} seconds. Marked enemies continuously Awaken nearby graves (but not exceeding the maximum of {{ spell.yorickpassive:yorickpassiveghoulmax }}) and suffer {{ armorshred*100 }}% reduced Armor.

Yorick and his summoned units gain {{ hasteamount*100 }}% Move Speed toward the mark. Mist Walkers will leap once at marked enemies that get away from them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 700
- `Calc_MinimumDamage` = 70 / 105 / 140 / 175 / 210 + 100% AP
- `Calc_HealthDamage` = 6 / 6.5 / 7 / 7.5 / 8 + 3% AP
- `Calc_Slow` = 0.3
- `Calc_MonsterCapDamage` = 50 / 75 / 100 / 125 / 150 + 100% AP
- Valeurs : `SlowAmount` 0.3 · `SlowDuration` 1.5 · `MarkDuration` 4 · `MarkRange` 1500 · `HealthDamage` 6 / 6.5 / 7 / 7.5 / 8 · `HealthAPRatio` 0.03 · `MinimumMinionDamage` 70 / 105 / 140 / 175 / 210 · `MonsterMaxDamage` 50 / 75 / 100 / 125 / 150 · `ArmorShred` 0.13 / 0.16 / 0.19 / 0.22 / 0.25 · `HasteAmount` 0.18 / 0.21 / 0.24 / 0.27 / 0.3

### R · Eulogy of the Isles
Yorick summons the Maiden of the Mist that causes Yorick's attacks against the Maiden's target to deal bonus damage. The Maiden will also automatically raise Walkers from dead enemies.

**Infobulle** : Yorick summons the Maiden of the Mist with {{ yorickbigghoulhealth }} Health and {{ yorickbigghouldamage }} Magic Attack Damage plus {{ rghoulnumbers }} Mist Walkers. The Maiden automatically raises Mist Walkers from nearby enemy deaths and marks enemy Champions with her attacks. When Yorick damages the Maiden's target, he deals {{ rmarkdamagepercent }}% max Health magic damage.

After 10 seconds, Yorick can Recast this Ability to free the Maiden, sending her down the nearest lane.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 130 / 100 s
- **Coût** : 100
- **Portée** : 600
- `YorickBigGhoulHealth` = ByCharLevelBreakpoints + 60% bonus Current HP
- `YorickBigGhoulDamage` = 50 / 75 / 100 + 30% bonus AD
- `YorickMaidenResists` = ByCharLevelBreakpoints
- Valeurs : `RGhoulNumbers` 2 / 3 / 4 · `RBigGhoulBonusAD` 50 / 75 / 100 · `RMarkDamagePercent` 2 / 2.5 / 3 · `RMarkMaxDamage` 30 · `RRadius` 700 · `RSummonDelay` 1 · `RControlTime` 25000 · `MinionDamageTakenModifier` 0.3 · `MaidenHealthRatio` 0.6 · `MaidenADRatio` 0.3

## Builds observés (haut niveau)
Source : 163 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 163 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 84 | 52% | 48% |
| 1er objet : [[Profane Hydra]] | 36 | 22% | 50% |
| 1er objet : [[Black Cleaver]] | 9 | 6% | 44% |
| Core : [[Profane Hydra]] → [[Bastionbreaker]] → [[Serylda's Grudge]] | 14 | 9% | 64% |
| Core : [[Trinity Force]] → [[Hullbreaker]] → [[Serylda's Grudge]] | 9 | 6% | 56% |
| Core : [[Trinity Force]] → [[Spear of Shojin]] → [[Jak'Sho, The Protean]] | 5 | 3% | 40% |
| Bottes : [[Plated Steelcaps]] | 96 | 59% | 46% |
| Bottes : [[Mercury's Treads]] | 21 | 13% | 62% |
| Bottes : [[Gluttonous Greaves]] | 14 | 9% | 36% |
| Départ : [[Doran's Helm]] + [[Health Potion]] + [[Stealth Ward]] | 43 | 26% | 49% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 31 | 19% | 32% |
| Sorts : Flash + Ignite | 85 | 52% | 46% |
| Sorts : Flash + Teleport | 56 | 34% | 52% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 151 | 93% | 46% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEER) | 10 | 6% | 70% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Cash Back]] · [[Approach Velocity]] · Attack Speed, Adaptive Force, Health | 12 | 7% | 42% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Bone Plating]] · [[Overgrowth]] / [[Legend Bloodline]] · [[Presence of Mind]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 5% | 38% |

**Objets les plus achetés** : [[Trinity Force]] 58% (46% V) · [[Serylda's Grudge]] 25% (51% V) · [[Profane Hydra]] 23% (50% V) · [[Black Cleaver]] 20% (33% V) · [[Spear of Shojin]] 20% (53% V) · [[Bastionbreaker]] 17% (54% V) · [[Sterak's Gage]] 14% (61% V) · [[Hullbreaker]] 14% (64% V) · [[Death's Dance]] 10% (50% V) · [[Randuin's Omen]] 7% (50% V) · [[Titanic Hydra]] 7% (58% V) · [[Serpent's Fang]] 7% (55% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Bastionbreaker]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 50% V, ×2.1 plus souvent
- [[Profane Hydra]] si ≥ 2 tanks ennemis : vs tanks, 22 parties, 50% V, ×2.0 plus souvent, **acheté en 1er**
- [[Profane Hydra]] si ≥ 2 healers ennemis : Anti-heal, 16 parties, 69% V, ×2.0 plus souvent, **acheté en 1er**
- [[Bastionbreaker]] si ≥ 2 tanks ennemis : vs tanks, 16 parties, 56% V, ×1.9 plus souvent
- [[Serylda's Grudge]] si ≥ 2 tanks ennemis : vs tanks, 22 parties, 55% V, ×1.7 plus souvent
- [[Black Cleaver]] si ≥ 2 tanks ennemis : vs tanks, 17 parties, 29% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 59% V

**Face à (même poste)** : [[Jayce]] 56% (16) · [[Kled]] 50% (8) · [[Yone]] 50% (8) · [[Gwen]] 29% (7) · [[Gangplank]] 57% (7) · [[Ambessa]] 57% (7) · [[Jax]] 0% (7) · [[Darius]] 0% (5) · [[Kennen]] 80% (5) · [[Fiora]] 20% (5)

## Conseils
**Avec :**
- You do not need to cast Awakening to regain the ability to cast Last Rites.
- The Maiden will attempt to assist you in a fight, so choose your targets well.
- You can send the Maiden down a lane alone, be careful though, as she represents a large portion of your combat power.

**Contre :**
- You can cast Smite on Mist Walkers and the Maiden of the Mist to damage or kill them.
- Try to thin out Yorick's minions before you engage him, Mist Walkers will die from a basic attack or a single target spell.
- You can attack Dark Procession to break the wall down.
