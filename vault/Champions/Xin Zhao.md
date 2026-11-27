---
type: champion
id: XinZhao
key: 5
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 8
defense: 6
magic: 3
difficulty: 2
---
# Xin Zhao, the Seneschal of Demacia

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 213 apparitions : **8% de dégâts magiques**, soins 646/min, contrôle 0.9 s/min, encaisse 2307/min.
Tags : #AD · #Healer · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 106 |
| Régén PV | 8 | 0.7 |
| Mana | 274 | 55 |
| Régén ressource | 7.25 | 0.45 |
| Armure | 35 | 4.4 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.645 | 3.5% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Determination
Every third attack deals bonus damage and heals Xin Zhao.

- **Portée** : 0
- `TotalDamage` = StatBySubPart + StatBySubPart
- `TotalHealing` = StatBySubPart + StatBySubPart
- `HealHPRatio` = ByCharLevelBreakpoints
- `HealAPRatio` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Three Talon Strike
Xin Zhao's next 3 standard attacks deal increased damage with the third attack knocking an opponent into the air.

**Infobulle** : Xin Zhao's next 3 Attacks deal an additional {{ bonusdamage }} physical damage and reduces his other Ability's Cooldowns by 1 second. The third Attack also Knocks Up for {{ knockupduration }} seconds.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 30
- **Portée** : 375
- `BonusDamage` = 15 / 30 / 45 / 60 / 75 + 45% bonus AD
- Valeurs : `BADRatio` 0.45 · `BaseDamage` 15 / 30 / 45 / 60 / 75 · `KnockUpDuration` 0.75

### W · Wind Becomes Lightning
Xin Zhao slashes in front of himself with his spear, then thrusts it forward, slowing affected enemies and marking them as Challenged.

**Infobulle** : Xin Zhao slashes, dealing {{ slashdamage }} physical damage, then thrusts, dealing {{ thrustdamage }}. Enemies hit by the thrust are Slowed by {{ e6 }}% for {{ totalslowduration }} seconds. 

Champions and Large Monsters hit by the thrust are marked as Challenged for {{ markduration }} seconds and revealed unless Stealthed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 1000
- `SlashDamage` = 30 / 40 / 50 / 60 / 70 + 30% AD
- `ThrustDamage` = 50 / 85 / 120 / 155 / 190 + 90% AD + 65% AP
- `MinionMod` = ByCharLevelBreakpoints
- `TotalSlowDuration` = 1.5 + 0.5% AP
- Valeurs : `SlashBaseDamage` 30 / 40 / 50 / 60 / 70 · `ThrustBaseDamage` 50 / 85 / 120 / 155 / 190 · `CritChanceAmp` 0.333 · `MarkDuration` 3 · `HitNum` 4 · `DelayTime` 0.05 · `BaseSlowDuration` 1.5

### E · Audacious Charge
Xin Zhao charges to an enemy, gaining increased Attack Speed and dealing damage to all enemies in the area, slowing them briefly. This Ability gains increased range against Challenged targets.

**Infobulle** : Xin Zhao charges an enemy, dealing {{ chargedamage }} magic damage to nearby enemies and Slowing them by {{ slowamount }}% for {{ slowduration }} seconds.

Xin Zhao grants himself {{ f1 }}% (%i:scaleAS%%i:scaleAP%) Attack Speed for {{ asduration }} seconds.

This Ability's range is increased on enemies that are Challenged.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 50
- **Portée** : 650
- `ChargeDamage` = 50 / 75 / 100 / 125 / 150 + 120% AP
- Valeurs : `APRatio` 1.2 · `ASMod` 0.38 / 0.46 / 0.54 / 0.62 / 0.7 · `BaseDamage` 50 / 75 / 100 / 125 / 150 · `ASDuration` 5 · `SlowDuration` 0.5 · `SlowAmount` 30 · `APToASRatio` 0.001 · `PermanentASToASRatio` 4 · `AoERadius` 250

### R · Crescent Guard
Xin Zhao passively challenges an enemy he damaged recently. When activated, Xin Zhao deals damage to nearby enemies based on their current Health and knocks non-challenged targets back, becoming impervious to damage dealt by champions outside of the circle created.

**Infobulle** : Passive: The last champion Xin Zhao damaged with an Attack or Audacious Charge is Challenged for {{ markduration }} seconds.

Active: Xin Zhao unleashes a sweep around him that deals {{ totaldamage }} plus {{ percentcurrenthealthdamage*100 }}% current Health physical damage and Knocks Back all non-Challenged enemies. 
  
Afterwards, Xin Zhao becomes immune to damage from enemies outside the sweep range for {{ missiledefensebaseduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 500
- `TotalDamage` = 75 / 175 / 275 + 100% bonus AD + 110% AP
- Valeurs : `BaseDamage` 75 / 175 / 275 · `PercentCurrentHealthDamage` 0.15 · `MissileDefenseBaseDuration` 4 · `MissileDefenseRadius` 450 · `MarkDuration` 3

## Builds observés (haut niveau)
Source : 134 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 122 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Titanic Hydra]] | 103 | 84% | 44% |
| 1er objet : [[Black Cleaver]] | 5 | 4% | 40% |
| 1er objet : [[Eclipse]] | 3 | 2% | 33% |
| Core : [[Titanic Hydra]] → [[Black Cleaver]] → [[Death's Dance]] | 38 | 31% | 42% |
| Core : [[Titanic Hydra]] → [[Guardian Angel]] → [[Black Cleaver]] | 6 | 5% | 67% |
| Core : [[Titanic Hydra]] → [[Sterak's Gage]] → [[Black Cleaver]] | 5 | 4% | 80% |
| Bottes : [[Plated Steelcaps]] | 51 | 42% | 49% |
| Bottes : [[Mercury's Treads]] | 44 | 36% | 59% |
| Bottes : [[Berserker's Greaves]] | 1 | 1% | 100% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 31 | 25% | 55% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 27 | 22% | 52% |
| Sorts : Flash + Smite | 122 | 100% | 46% |
| Compétences : W>E>Q (EWQWWRWEWEREEQQR) | 85 | 70% | 40% |
| Compétences : W>Q>E (WEQWWRWQWQRQQEER) | 36 | 30% | 58% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 32 | 26% | 38% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 11 | 9% | 55% |

**Objets les plus achetés** : [[Titanic Hydra]] 87% (43% V) · [[Black Cleaver]] 69% (48% V) · [[Death's Dance]] 52% (44% V) · [[Guardian Angel]] 14% (53% V) · [[Maw of Malmortius]] 7% (25% V) · [[Sterak's Gage]] 6% (57% V) · [[Spirit Visage]] 5% (83% V) · [[Sundered Sky]] 4% (60% V) · [[Dusk and Dawn]] 3% (25% V) · [[Eclipse]] 2% (33% V) · [[Lord Dominik's Regards]] 2% (67% V) · [[Trinity Force]] 2% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 27 parties, 59% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 37 parties, 54% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 31 parties, 48% V

**Face à (même poste)** : [[Lee Sin]] 27% (11) · [[Viego]] 50% (8) · [[Kindred]] 50% (8) · [[Jayce]] 71% (7) · [[Zed]] 60% (5) · [[Jarvan IV]] 40% (5) · [[Qiyana]] 20% (5) · [[Rengar]] 60% (5) · [[Nocturne]] 50% (4) · [[Hecarim]] 25% (4)

### Top : 12 parties · 42% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Black Cleaver]] | 4 | 33% | 50% |
| 1er objet : [[Statikk Shiv]] | 4 | 33% | 50% |
| 1er objet : [[Titanic Hydra]] | 2 | 17% | 0% |
| Core : [[Black Cleaver]] → [[Dusk and Dawn]] → [[Manamune]] | 1 | 8% | 0% |
| Core : [[Black Cleaver]] → [[Titanic Hydra]] → [[Death's Dance]] | 1 | 8% | 0% |
| Core : [[Statikk Shiv]] → [[Dusk and Dawn]] → [[Titanic Hydra]] | 1 | 8% | 100% |
| Bottes : [[Plated Steelcaps]] | 6 | 50% | 0% |
| Bottes : [[Mercury's Treads]] | 4 | 33% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 1 | 8% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 5 | 42% | 20% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 25% | 67% |
| Sorts : Flash + Ignite | 9 | 75% | 33% |
| Sorts : Flash + Teleport | 2 | 17% | 50% |
| Compétences : W>Q>E (WEQWWRWQWQRQQEERE) | 7 | 58% | 43% |
| Compétences : W>E>Q (WQEWWRWEWEEREQ) | 4 | 33% | 25% |
| Runes : [[Grasp of the Undying]] · [[Demolish]] · [[Conditioning]] · [[Unflinching]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health | 1 | 8% | 0% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health | 1 | 8% | 0% |

**Objets les plus achetés** : [[Titanic Hydra]] 50% (33% V) · [[Black Cleaver]] 33% (50% V) · [[Dusk and Dawn]] 33% (50% V) · [[Statikk Shiv]] 33% (50% V) · [[Riftmaker]] 17% (50% V) · [[Manamune]] 8% (0% V) · [[Death's Dance]] 8% (0% V) · [[Hextech Gunblade]] 8% (100% V) · [[Lich Bane]] 8% (100% V) · [[Zhonya's Hourglass]] 8% (100% V) · [[Nashor's Tooth]] 8% (0% V) · [[Maw of Malmortius]] 8% (100% V)

## Conseils
**Avec :**
- Xin Zhao is a great initiator to combat. Lead the front to start a fight and use your ultimate to do the most damage possible.
- Try to position yourself so your ultimate's knockback is most effective.

**Contre :**
- Xin Zhao is a powerful initiator with both his charge and ultimate dealing damage to all units around him. Try having your team stay spread out until he's used his ultimate.
- Xin Zhao relies heavily on his Three Talon Strikes for damage and cooldown resets, so preventing him from finishing his combo will have a dramatic effect.
