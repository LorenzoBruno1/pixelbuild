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

Classes : [[Fighter]]

## Profil mesuré en partie
Mesuré sur 445 apparitions : **46% de dégâts magiques**, soins 216/min, contrôle 0.6 s/min, encaisse 1929/min.
Tags : -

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
Source : 274 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 245 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 196 | 80% | 55% |
| 1er objet : [[Dusk and Dawn]] | 27 | 11% | 67% |
| 1er objet : [[Blade of The Ruined King]] | 7 | 3% | 43% |
| Core : [[Trinity Force]] → [[Zhonya's Hourglass]] → [[Sundered Sky]] | 6 | 2% | 50% |
| Core : [[Trinity Force]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 5 | 2% | 60% |
| Core : [[Trinity Force]] → [[Zhonya's Hourglass]] → [[Stridebreaker]] | 4 | 2% | 50% |
| Bottes : [[Plated Steelcaps]] | 98 | 40% | 58% |
| Bottes : [[Mercury's Treads]] | 85 | 35% | 51% |
| Bottes : [[Ionian Boots of Lucidity]] | 28 | 11% | 71% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 67 | 27% | 46% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 44 | 18% | 57% |
| Sorts : Flash + Ignite | 120 | 49% | 52% |
| Sorts : Flash + Teleport | 102 | 42% | 54% |
| Compétences : W>E>Q (EQWWWRWEWEREEQQRQQ) | 224 | 91% | 55% |
| Compétences : W>Q>E (EWQWWRWQWQRQQEEREE) | 15 | 6% | 47% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Overgrowth]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 19 | 8% | 58% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Second Wind]] · [[Unflinching]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 13 | 5% | 38% |

**Objets les plus achetés** : [[Trinity Force]] 82% (55% V) · [[Riftmaker]] 17% (63% V) · [[Zhonya's Hourglass]] 16% (62% V) · [[Stridebreaker]] 13% (55% V) · [[Dusk and Dawn]] 13% (68% V) · [[Hextech Gunblade]] 8% (63% V) · [[Death's Dance]] 8% (42% V) · [[Spear of Shojin]] 7% (61% V) · [[Blade of The Ruined King]] 6% (38% V) · [[Sundered Sky]] 6% (38% V) · [[Sterak's Gage]] 6% (56% V) · [[Black Cleaver]] 5% (54% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Stridebreaker]] si ≥ 2 assassins ennemis : vs burst, 22 parties, 68% V, ×2.2 plus souvent
- [[Riftmaker]] si ≥ 2 tanks ennemis : vs tanks, 26 parties, 58% V, ×2.0 plus souvent
- [[Riftmaker]] si ≥ 3 AD ennemis : vs physical damage, 27 parties, 59% V, ×1.7 plus souvent
- [[Dusk and Dawn]] si ≥ 2 tanks ennemis : vs tanks, 18 parties, 67% V, ×1.6 plus souvent, **acheté en 1er**
- [[Stridebreaker]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 58% V, ×1.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 72 parties, 58% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 40% V
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 48 parties, 54% V
- [[Ionian Boots of Lucidity]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 55% V

**Face à (même poste)** : [[Olaf]] 44% (16) · [[Ambessa]] 60% (15) · [[Jayce]] 54% (13) · [[K'Sante]] 50% (12) · [[Fiora]] 50% (8) · [[Malphite]] 38% (8) · [[Kennen]] 62% (8) · [[Yone]] 57% (7) · [[Yorick]] 100% (7) · [[Renekton]] 43% (7)

### Jungle : 19 parties · 32% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 18 | 95% | 28% |
| 1er objet : [[Stridebreaker]] | 1 | 5% | 100% |
| Core : [[Trinity Force]] → [[Death's Dance]] → [[Sundered Sky]] | 1 | 5% | 0% |
| Core : [[Trinity Force]] → [[Kaenic Rookern]] → [[Experimental Hexplate]] | 1 | 5% | 0% |
| Core : [[Trinity Force]] → [[Randuin's Omen]] → [[Sundered Sky]] | 1 | 5% | 100% |
| Bottes : [[Mercury's Treads]] | 12 | 63% | 25% |
| Bottes : [[Plated Steelcaps]] | 4 | 21% | 50% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 8 | 42% | 12% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] | 4 | 21% | 25% |
| Sorts : Flash + Smite | 19 | 100% | 32% |
| Compétences : W>E>Q (EWQWWRWEWERE) | 17 | 90% | 35% |
| Compétences : E>W>Q (WEQWWRWEEEREWQ) | 1 | 5% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 10% | 50% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 10% | 0% |

**Objets les plus achetés** : [[Trinity Force]] 100% (32% V) · [[Experimental Hexplate]] 26% (20% V) · [[Sundered Sky]] 21% (25% V) · [[Death's Dance]] 21% (50% V) · [[Stridebreaker]] 10% (100% V) · [[Spear of Shojin]] 10% (0% V) · [[Wit's End]] 5% (0% V) · [[Kaenic Rookern]] 5% (0% V) · [[Randuin's Omen]] 5% (100% V) · [[Zhonya's Hourglass]] 5% (100% V) · [[Riftmaker]] 5% (0% V) · [[Abyssal Mask]] 5% (0% V)

### Mid : 10 parties · 40% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 8 | 80% | 25% |
| 1er objet : [[Stridebreaker]] | 1 | 10% | 100% |
| 1er objet : [[Dusk and Dawn]] | 1 | 10% | 100% |
| Core : [[Trinity Force]] → [[Zeke's Convergence]] → [[Stridebreaker]] | 1 | 10% | 0% |
| Core : [[Trinity Force]] → [[Zeke's Convergence]] → [[Sterak's Gage]] | 1 | 10% | 0% |
| Core : [[Dusk and Dawn]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 1 | 10% | 100% |
| Bottes : [[Mercury's Treads]] | 4 | 40% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 30% | 0% |
| Bottes : [[Plated Steelcaps]] | 2 | 20% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 30% | 33% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 3 | 30% | 0% |
| Sorts : Flash + Ignite | 5 | 50% | 60% |
| Sorts : Flash + Teleport | 3 | 30% | 0% |
| Compétences : W>E>Q (EQWWWRWEWEREEQ) | 10 | 100% | 40% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Nimbus Cloak]] · [[Transcendence]] · Attack Speed, Adaptive Force, Tenacity & Slow Resist | 1 | 10% | 100% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Nimbus Cloak]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 1 | 10% | 0% |

**Objets les plus achetés** : [[Trinity Force]] 80% (25% V) · [[Zhonya's Hourglass]] 50% (40% V) · [[Zeke's Convergence]] 30% (33% V) · [[Stridebreaker]] 20% (50% V) · [[Endless Hunger]] 20% (0% V) · [[Riftmaker]] 20% (50% V) · [[Wit's End]] 10% (0% V) · [[Sterak's Gage]] 10% (0% V) · [[Dusk and Dawn]] 10% (100% V) · [[Hextech Rocketbelt]] 10% (100% V) · [[Experimental Hexplate]] 10% (0% V) · [[Ravenous Hydra]] 10% (0% V)

## Conseils
**Avec :**
- Jax can Leap Strike to friendly units, including wards. You can use them to plan your escape.
- Jax benefits greatly from items that have both Ability Power and Attack Damage such as Guinsoo's Rageblade and Hextech Gunblade.

**Contre :**
- Try to engage him in short bursts instead of going toe-to-toe with him. Preventing him from attacking consecutively drastically lowers his damage output.
- Jax can dodge all incoming attacks for a very short amount of time and stuns enemies in melee range when it ends. Wait to strike him until after his dodge is finished.
