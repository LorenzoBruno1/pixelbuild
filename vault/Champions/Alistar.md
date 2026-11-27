---
type: champion
id: Alistar
key: 12
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, Healer, HeavyCC, Tank]
resource: Mana
attack: 6
defense: 9
magic: 5
difficulty: 7
---
# Alistar, the Minotaur

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 791 apparitions : **84% de dégâts magiques**, soins 542/min, contrôle 2.1 s/min, encaisse 2069/min.
Tags : #AP · #Healer · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 120 |
| Régén PV | 8.5 | 0.85 |
| Mana | 350 | 40 |
| Régén ressource | 8.5 | 0.8 |
| Armure | 40 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 2.125% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Triumphant Roar
Alistar charges his roar by stunning or displacing enemy champions or when nearby enemies die. When fully charged he heals himself all nearby allied champions.

- **Cooldown** : 3 s
- **Portée** : 950
- `BaseHeal` = 5% Current HP
- Valeurs : `AlistarPassiveHealRatio` 0.05 · `AlistarPassiveAllyHealRatio` 1.4 · `PassiveCooldown` 3 · `PassiveMaxStacks` 7 · `PassiveStacksChampionKill` 7 · `PassiveAllyNumHeal` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Pulverize
Alistar smashes the ground, dealing damage to nearby enemies and tossing them into the air.

**Infobulle** : Alistar smashes the ground, Knocking Up enemies for {{ knockupduration }} second and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 365
- `TotalDamage` = 60 / 100 / 140 / 180 / 220 + 80% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `APRatio` 0.8 · `AoERadius` 375 · `KnockupDuration` 1

### W · Headbutt
Alistar rams a target with his head, dealing damage and knocking the target back.

**Infobulle** : Alistar rams into an enemy, Knocking them Back and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 650
- `TotalDamage` = 55 / 110 / 165 / 220 / 275 + 100% AP
- Valeurs : `KnockBackDistance` 700 · `Damage` 55 / 110 / 165 / 220 / 275 · `StunDuration` 0.75 · `KnockUpDuration` 0.75 · `APRatio` 1

### E · Trample
Alistar tramples nearby enemy units, ignoring unit collision and gaining stacks if he damages an enemy champion. At full stacks Alistar's next basic attack against an enemy champion deals additional magic damage and stuns them.

**Infobulle** : Alistar begins trampling the ground, becoming Ghosted and dealing {{ totaldamage }} magic damage over {{ duration }} seconds to nearby enemies. Each pulse that damages a champion grants a stack.

At {{ maxstacks }} stacks, Alistar's next Attack against champions Stuns for {{ stunduration }} second and deals an additional {{ attackbonusdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 350
- `TotalDamage` = 80 / 110 / 140 / 170 / 200 + 70% AP
- `AttackBonusDamage` = ByCharLevelBreakpoints
- Valeurs : `APRatio` 0.7 · `TrampleDamage` 80 / 110 / 140 / 170 / 200 · `BonusAARange` 50 · `Duration` 5 · `Radius` 350 · `MaxStacks` 5 · `StunDuration` 1 · `ProcDamageBase` 20 · `ProcDamageScale` 15 · `FullChargeDuration` 5

### R · Unbreakable Will
Alistar lets out a wild roar, removing all crowd control effects on himself, and reducing incoming physical and magical damage for the duration.

**Infobulle** : Alistar immediately cleanses all Disabling effects and takes {{ rdamagereduction }}% reduced damage for {{ rduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1
- Valeurs : `RDuration` 7 · `RDamageReduction` 55 / 65 / 75

## Builds observés (haut niveau)
Source : 572 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 572 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 309 | 54% | 58% |
| 1er objet : [[Locket of the Iron Solari]] | 109 | 19% | 62% |
| 1er objet : [[Knight's Vow]] | 71 | 12% | 55% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 21 | 4% | 71% |
| Core : [[Shurelya's Battlesong]] → [[Zeke's Convergence]] → [[Knight's Vow]] | 8 | 1% | 38% |
| Core : [[Zeke's Convergence]] → [[Bandlepipes]] → [[Knight's Vow]] | 7 | 1% | 86% |
| Bottes : [[Boots of Swiftness]] | 288 | 50% | 58% |
| Bottes : [[Ionian Boots of Lucidity]] | 133 | 23% | 53% |
| Bottes : [[Plated Steelcaps]] | 68 | 12% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 318 | 56% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 101 | 18% | 58% |
| Sorts : Flash + Heal | 436 | 76% | 55% |
| Sorts : Flash + Ignite | 96 | 17% | 58% |
| Compétences : Q>W>E (WQEQQRQWQWRW) | 418 | 73% | 57% |
| Compétences : W>Q>E (WQEWWRWQWQRQQ) | 61 | 11% | 59% |
| Runes : [[Unsealed Spellbook]] · [[Hextech Flashtraption]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Nimbus Cloak]] · [[Celerity]] · Ability Haste, Move Speed, Health | 145 | 25% | 60% |
| Runes : [[Aftershock]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Cosmic Insight]] · [[Hextech Flashtraption]] · Ability Haste, Health Scaling, Health Scaling | 44 | 8% | 52% |

**Objets les plus achetés** : [[Zeke's Convergence]] 68% (57% V) · [[Knight's Vow]] 43% (63% V) · [[Locket of the Iron Solari]] 35% (62% V) · [[Protoplasm Harness]] 7% (71% V) · [[Abyssal Mask]] 4% (67% V) · [[Bandlepipes]] 4% (62% V) · [[Shurelya's Battlesong]] 4% (52% V) · [[Mikael's Blessing]] 3% (71% V) · [[Thornmail]] 2% (79% V) · [[Dead Man's Plate]] 2% (33% V) · [[Frozen Heart]] 1% (62% V) · [[Imperial Mandate]] 1% (17% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 11 parties, 55% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 53 parties, 57% V

**Face à (même poste)** : [[Nautilus]] 65% (57) · [[Rell]] 44% (34) · [[Lulu]] 50% (34) · [[Leona]] 52% (33) · [[Thresh]] 59% (29) · [[Bard]] 54% (26) · [[Poppy]] 42% (26) · [[Rakan]] 54% (24) · [[Blitzcrank]] 63% (19) · [[Pyke]] 47% (19)

## Conseils
**Avec :**
- Using Pulverize can allow you to establish better positioning for Headbutt.
- Move Speed is very important on Alistar. Consider which boots to buy carefully.
- Using Flash can allow you catch your target off guard to knock them back into your allies with Pulverize and Headbutt.

**Contre :**
- Alistar is very disruptive but very tough - try to target more fragile damage dealers.
- Watch out for the Pulverize-Headbutt combo when around turrets.
- When Alistar uses his ultimate, it's often better to move back and wait until the effect wears off before attacking him.
